---
title: "IC 3: MUSIC, DMO와 baryon"
description: 같은 seed에서 DMO와 hydro의 IC가 갈리는 자리
date: 2026-12-26 13:20:00 +0900
categories:
  - Cosmology
math: true
---

[1편]({% post_url 2026-12-26-ic-gaussian-random-field %})에서 density field를 만들었고 [2편]({% post_url 2026-12-26-ic-lagrangian-perturbation %})에서 그것을 입자의 위치와 속도로 바꿨다. 실제 연구에서는 이 일을 직접 짠 code로 하지 않고 검증된 도구에 맡긴다. 그 가운데 널리 쓰이는 것이 MUSIC이다. 이 글에서는 MUSIC이 앞의 두 편과 같은 일을 어떻게 하는지 소스를 따라가며 맞춰 보고, dark matter only(DMO) simulation과 baryon을 넣은 hydrodynamic simulation의 initial condition이 어디서 갈리는지 본다.

미리 밝혀 둘 것이 있다. MUSIC은 두 가지가 있다. Hahn과 Abel의 2011년 논문에 해당하는 원래 판은 version 1.53이고 Bitbucket의 `ohahn/music`에 있다. GitHub의 `cosmo-sims/MUSIC`은 지금 version 2이고 growth factor를 구하는 방법과 radiation을 다루는 방법, 소스 안의 이름이 다르다. 이 글은 원래 판의 소스와 manual을 읽고 썼다. 설정 파일의 key는 두 판이 거의 같지만 결과가 완전히 같지는 않다. 그리고 이 글에는 MUSIC을 실제로 돌린 결과가 없다. 아래에 인용한 code와 문장은 모두 소스에서 옮긴 것이고, 숫자는 그 식을 직접 계산한 것이다.

## 전체 그림

소스를 읽기 전에, 이 글에 나올 것들이 서로 어떤 관계인지부터 쭉 이야기해 두려고 한다.

MUSIC이 하는 일의 순서는 앞의 두 편과 같다. white noise를 뽑고, transfer function으로 density field를 만들고, Poisson equation을 풀어서 displacement와 속도를 구한 뒤 파일로 쓴다. 그래서 글의 앞쪽 절반은 1편과 2편의 식이 MUSIC의 소스 어디에 있는지를 하나씩 맞춰 보는 일이다. 뒤쪽 절반은 같은 seed에서 DMO와 baryon을 넣은 IC가 어디서 갈리는지인데, 갈리는 자리를 미리 표로 적으면 다음과 같다.

| | DMO | baryon을 넣은 경우 |
|---|---|---|
| 입자 | matter 전체를 나타내는 한 종류 | dark matter와 gas, 두 종류 |
| 입자의 질량 | $$\Omega_m$$ 전체, 2편의 식 (41) | $$\Omega_m - \Omega_b$$와 $$\Omega_b$$로 나눈다, 식 (10) |
| transfer function | total matter의 것 하나 | 종류마다 다른 것 |
| 입자를 놓는 자리 | grid | gas는 cell의 절반만큼 어긋난 grid, 식 (11) |
| 더 필요한 숫자 | 없다 | gas의 internal energy, 식 (9) |

여기서 가장 헷갈리기 쉬운 것은 DMO가 baryon이 없는 우주가 아니라는 점이다. DMO에서도 baryon은 power spectrum의 모양과 입자의 질량에 그대로 들어 있고, 다만 dark matter와 구분하지 않을 뿐이다. baryon을 따로 넣어야 하는 이유는 IC를 만드는 시각에 두 fluid의 요동이 서로 다르기 때문인데, 그 차이가 어떻게 변하는지가 식 (6)이다.

표기는 앞의 두 편과 같고, 식을 가리킬 때는 "1편의 식 (21)"처럼 어느 글의 것인지 적는다.

## MUSIC이 하는 일

MUSIC은 MUlti-Scale Initial Conditions의 줄임말이다. 하는 일의 순서는 앞의 두 편과 같다.

1. grid 위에 real space의 white noise를 뽑는다.
2. white noise를 transfer function에서 만든 kernel과 convolution해서 density contrast를 얻는다. 1편의 식 (22)다.
3. Poisson equation을 풀어서 potential을 얻는다. 2편의 식 (23)이다.
4. potential의 gradient로 displacement와 속도를 구한다. 원하면 2LPT의 항을 더한다. 2편의 식 (39)와 식 (40)이다.
5. simulation code가 읽는 형식으로 쓴다. 형식마다 output plugin이 따로 있다.

이름에 multi-scale이 들어간 것은 2번과 3번 때문이다. MUSIC은 box의 일부만 resolution을 높인 zoom simulation의 IC를 만들려고 짠 code다. 그래서 grid가 하나가 아니고 여러 겹이다. 한 변의 cell 수가 $$2^\ell$$인 grid를 level $$\ell$$이라고 부르고, box 전체를 덮는 가장 거친 level이 `levelmin`, 관심 있는 영역만 덮는 가장 고운 level이 `levelmax`다. Fourier space에서는 box의 일부만 다룰 수 없으므로 white noise와 convolution을 real space에서 하고, Poisson equation은 여러 겹의 grid를 오가는 multigrid 방법으로 푼다.

이 글에서는 zoom을 하지 않는다. `levelmin`과 `levelmax`를 같게 두면 grid가 하나뿐인 보통의 box가 되고, 이때 MUSIC은 Poisson equation을 FFT로 푼다. 소스의 `main.cc`에 그 분기가 있다.

```cpp
//... if in unigrid mode, use k-space instead of hybrid
```

그러므로 이 경우에 MUSIC이 하는 계산은 1편과 2편의 `numpy` code와 구조가 같다.

## 앞의 두 편과 맞춰 보기

단계마다 견주면 다음과 같다.

| 단계 | 1편과 2편 | MUSIC |
|---|---|---|
| white noise | `default_rng(42)`로 한 번에 | level마다 `seed[N]`, $$32^3$$짜리 조각 단위로 |
| transfer function | Eisenstein-Hu, wiggle 없음 | `transfer`로 고른다 |
| 진폭 | $$\sigma_8$$, 1편의 식 (34) | 같다 |
| growth factor | 2편의 식 (12) | 같은 적분 |
| displacement | 2편의 식 (24) | 같다 |
| 속도 | $$a H f\,\boldsymbol{\Psi}$$ | 같다. 소스에서는 `vfact` |
| 2LPT | $$-\tfrac{3}{7}$$, $$f_2 \approx 2\,\Omega_m(a)^{6/11}$$ | $$\tfrac{3}{7}$$과 $$\tfrac{6}{7}$$, 곧 $$f_2 = 2 f_1$$ |
| 입자의 자리 | grid | grid 또는 glass |

몇 가지는 소스를 직접 보는 편이 분명하다.

**진폭.** $$\sigma_8$$ normalization은 1편의 식 (33)과 식 (34) 그대로다. `cosmology.hh`의 적분에 들어가는 함수가 다음과 같다. 반지름 8, top-hat window, $$k^{n_s}$$와 transfer function의 제곱이 차례로 보인다.

```cpp
double x = k*8.0;
double w = 3.0*(sin(x)-x*cos(x))/(x*x*x);
static double nspect = (double)ptf->cosmo_.nspect;

double tf = ptf->compute(k, total);

//... no growth factor since we compute at z=0 and normalize so that D+(z=0)=1
return k*k * w*w * pow((double)k,(double)nspect) * tf*tf;
```

여기서 `total`이라는 단어를 기억해 두자. normalization은 언제나 total matter의 transfer function으로 한다. 이렇게 오늘의 진폭을 맞춘 다음 `main.cc`에서 growth factor의 제곱을 곱해서 시작 시각으로 되돌린다. 1편의 식 (35)다.

```cpp
cosmo.pnorm *= cosmo.dplus*cosmo.dplus;
```

**Growth factor.** `cosmo.dplus`는 $$D(a_{\rm start})/D(1)$$이고, $$D$$는 2편의 식 (12)의 적분을 수치로 계산한 것이다. 소스의 주석이 식을 그대로 적어 두었다.

```cpp
*   D+(a) = 5/2 H(a) * |  [a'^3 * H(a')^3]^(-1) da'
```

원래 판의 $$H(a)$$에는 matter, curvature, dark energy만 들어가고 radiation 항이 없다. 2편에서 쓴 것과 같은 가정이다.

**속도.** `vfact`는 displacement에 곱해서 속도를 만드는 factor다. 소스는 $$a H f$$를 조금 다른 꼴로 적었다.

```cpp
return ( a2 * Hp + 2.5 / ( a * Dp * H ) ) * 100.0;
```

`H`는 $$E(a)$$, `Hp`는 $$dE/da$$, `Dp`는 2편의 식 (12)에서 앞의 $$\Omega_m$$만 뺀 것이다. 소스에서는 $$\tfrac{5}{2}$$가 적분 안에 들어 있고 $$\Omega_m$$은 곱하지 않는다. growth factor로 쓸 때는 $$D(1)$$로 나누므로 이 상수가 결과에 남지 않는다. 이 식이 $$a H f$$와 같다는 것은 식 (12)를 미분해 보면 안다. $$D = \tfrac{5}{2}\Omega_m\,E\,I$$라고 쓰고 $$I$$를 적분이라고 하면 $$dI/da = (aE)^{-3}$$이므로 다음과 같다.

$$
a E f = a E\,\frac{d \ln D}{d \ln a}
= a^2 E \left[ \frac{1}{E}\frac{dE}{da} + \frac{1}{I}\frac{dI}{da} \right]
= a^2\,\frac{dE}{da} + \frac{1}{a\,E^2\,I}
\tag{1}
$$

둘째 항에 $$I = D_p / (\tfrac{5}{2} E)$$, 곧 소스의 `Dp`가 $$\tfrac{5}{2}\,E\,I$$라는 것을 넣으면 $$\tfrac{5}{2} / (a\,D_p\,E)$$가 되어 소스의 식과 같다. 끝의 100은 $$H_0 = 100\,h\ \mathrm{km\,s^{-1}\,Mpc^{-1}}$$이고, 길이를 $$h^{-1}\,\mathrm{Mpc}$$로 재면 속도가 km/s로 나온다. 소스의 주석에는 이 양이 $$a^2 H f$$라고 적혀 있지만 식 (1)에서 보듯이 계산하는 것은 $$a H f$$다.

**2LPT.** source는 2편의 식 (35)와 같다. `cosmology.cc`에서 $$\phi^{(1)}$$의 2차 미분을 `D[i][j]`에 담은 다음 이렇게 쓴다.

```cpp
(*pvar)(ix,iy,iz) =  ( D[0][0]*D[1][1] - D[0][1]*D[0][1]
                     + D[0][0]*D[2][2] - D[0][2]*D[0][2]
                     + D[1][1]*D[2][2] - D[1][2]*D[1][2] );
```

계수는 $$\Omega_m(a)$$에 따른 보정 없이 displacement에 $$\tfrac{3}{7}$$, 속도에 $$\tfrac{6}{7}$$을 쓴다. 2편에서 본 대로 potential의 부호 약속이 반대여서 부호가 양수다. `main.cc`에서 `u1`이 1차 potential, `u2LPT`가 2차 potential이다. 속도를 만드는 자리가 이렇고,

```cpp
//... add the 2LPT contribution
u2LPT *= 6.0/7.0/vfac2lpt;
u1 += u2LPT;
```

displacement를 만드는 자리가 이렇다.

```cpp
u2LPT *= 3.0/7.0;
u1 += u2LPT;
```

## 설정 파일: DMO

MUSIC은 설정 파일 하나를 받아서 돈다. $$L = 100\,h^{-1}\,\mathrm{Mpc}$$에 입자 $$256^3$$개인 DMO의 IC를 $$z = 49$$에서 만드는 설정은 다음과 같다.

```ini
[setup]
boxlength   = 100
zstart      = 49
levelmin    = 8
levelmin_TF = 8
levelmax    = 8
baryons     = no
use_2LPT    = yes

[cosmology]
Omega_m  = 0.315
Omega_L  = 0.685
Omega_b  = 0.0493
H0       = 67.4
sigma_8  = 0.811
nspec    = 0.965
transfer = eisenstein

[random]
seed[8] = 12345

[output]
format   = gadget2
filename = ics_dmo.dat
```

한 줄씩 읽는다.

- `boxlength`는 box의 한 변이고 단위는 comoving $$h^{-1}\,\mathrm{Mpc}$$이다.
- `levelmin`과 `levelmax`가 둘 다 8이므로 grid는 $$2^8 = 256$$짜리 하나다. 입자 수는 $$256^3$$이다.
- `levelmin_TF`는 convolution을 할 때의 가장 거친 level이다. zoom이 아니면 `levelmin`과 같게 둔다.
- `baryons`는 기본값이 없어서 반드시 적어야 한다.
- `use_2LPT`를 켜지 않으면 Zel'dovich approximation만 쓴다.
- `transfer = eisenstein`은 Eisenstein과 Hu의 fitting formula이고, 1편에서 쓴 것과 달리 baryon acoustic oscillation의 wiggle이 들어 있는 꼴이다.
- `seed[8]`은 level 8의 white noise를 만드는 seed다.
- `format = gadget2`는 GADGET-2의 snapshot 형식으로 쓰라는 뜻이다.

`[poisson]` section은 적지 않았다. zoom이 아닐 때는 위에서 본 대로 FFT로 풀기 때문이다. 저장소에 들어 있는 `ics_example.conf`는 zoom의 예이고 `[poisson]`까지 적혀 있으니 zoom을 할 때는 그것에서 시작하면 된다. 실행은 설정 파일을 인자로 준다.

```bash
./MUSIC ics_dmo.conf
```

여기서 눈여겨볼 줄은 `Omega_b`다. DMO인데도 baryon의 양을 적었다. **DMO는 baryon이 없는 우주가 아니다.** matter 전체, 곧 dark matter와 baryon을 합친 것을 한 종류의 입자로 나타낸 것이다. baryon은 power spectrum의 모양에 그대로 들어 있다. `transfer_eisenstein.cc`가 돌려주는 값이 baryon과 CDM의 transfer function을 질량 비율로 더한 것이다.

```cpp
return fb_*tfb+fc_*tfcdm;
```

입자의 질량도 그렇다. GADGET-2 plugin은 `baryons = no`일 때 $$\Omega_m$$ 전체를 dark matter 입자에 싣는다. 2편의 식 (41)이고, 소스의 `Omega0`가 $$\Omega_m$$이다.

```cpp
header_.mass[1] = header_.Omega0 * rhoc * pow(header_.BoxSize,3.)/pow(2,3*levelmax_);
```

`rhoc`는 $$27.75\ h^2\,10^{10}M_\odot\,\mathrm{Mpc}^{-3}$$이고 GADGET의 질량 단위 $$10^{10}\,h^{-1}M_\odot$$에 맞춘 critical density다. 위의 설정에서는 입자 하나가 $$0.521$$, 곧 $$5.21 \times 10^9\,h^{-1}M_\odot$$이다.

DMO일 때 density, displacement, 속도는 모두 total matter의 transfer function 하나에서 나온다. `main.cc`가 transfer function의 종류를 고르는 자리가 이것이다.

```cpp
tf_type my_tf_type = cdm;
if( !do_baryons || !the_transfer_function_plugin->tf_is_distinct() )
    my_tf_type = total;
```

baryon을 켜지 않았거나, 켰더라도 transfer function이 종류를 구분하지 못하면 `total`을 쓴다. 이 두 줄이 이 글의 나머지를 요약한다. baryon을 넣으면 무엇이 달라지는지를 보려면 `cdm`과 `total`이 왜 다른지부터 알아야 한다.

## Baryon은 무엇이 다른가

dark matter와 baryon은 gravity만 보면 같은 matter다. 그런데 IC를 만드는 시각까지 겪은 일이 다르다.

### 늦게 출발했다

recombination 전에 baryon은 photon과 한 덩어리로 묶여 있었다. photon의 pressure 때문에 이 덩어리의 요동은 자라지 못하고 sound wave로 진동했다. 그 사이 dark matter의 요동은 계속 자랐다. baryon이 photon에서 풀려난 것은 $$z \approx 1000$$ 무렵이고, 그때 baryon의 요동은 작은 scale에서 dark matter보다 훨씬 작았다.

그 뒤에는 baryon도 gravity를 따라 dark matter가 만든 potential로 떨어진다. 그 과정을 2편의 방법으로 적어 보자. CDM과 baryon의 density contrast를 $$\delta_c$$, $$\delta_b$$라 하고 질량 비율을 $$f_b = \Omega_b/\Omega_m$$, $$f_c = 1 - f_b$$라고 하면 total matter의 density contrast는 다음과 같다.

$$
\delta_m = f_c\,\delta_c + f_b\,\delta_b
\tag{2}
$$

pressure를 무시할 수 있는 scale에서는 두 fluid가 같은 gravity를 받는다. gravity의 source는 total matter이므로 2편의 식 (7)이 두 개가 된다.

$$
\ddot\delta_c + 2H\,\dot\delta_c = \frac{3}{2}\,\Omega_m(a)\,H^2\,\delta_m,
\qquad
\ddot\delta_b + 2H\,\dot\delta_b = \frac{3}{2}\,\Omega_m(a)\,H^2\,\delta_m
\tag{3}
$$

두 식을 $$f_c$$와 $$f_b$$로 곱해서 더하면 $$\delta_m$$이 2편의 식 (7)을 그대로 만족한다는 것이 나온다. total matter는 한 종류일 때와 똑같이 자란다. 이번에는 두 식을 뺀다. $$\delta_{bc} = \delta_b - \delta_c$$라고 하면 우변이 지워진다.

$$
\ddot\delta_{bc} + 2H\,\dot\delta_{bc} = 0
\tag{4}
$$

gravity 항이 없다. 한 번 적분하면 $$\dot\delta_{bc} \propto a^{-2}$$이므로 해는 상수 하나와 줄어드는 항 하나다.

$$
\delta_{bc}(t) = A + B \int^{t} \frac{dt'}{a^2(t')}
\tag{5}
$$

matter era에는 둘째 항이 $$a^{-1/2}$$로 줄어든다. 그러므로 두 fluid의 차이는 없어지지 않고 일정한 값 $$A$$로 남는다. 그 사이 $$\delta_m$$은 $$D$$에 비례해서 자라므로 상대적인 차이가 줄어든다.

<div class="box" markdown="1">

$$
\frac{\delta_b - \delta_c}{\delta_m} \propto \frac{1}{D(a)}
\tag{6}
$$

</div>

baryon이 dark matter를 따라잡는다는 말의 정확한 뜻이 이것이다. 차이가 줄어드는 것이 아니고, 차이는 그대로인데 전체가 커져서 차이가 눈에 띄지 않게 된다. 그리고 따라잡는 속도는 $$1/D$$로 느리다.

얼마나 느린지 어림해 보자. baryon이 photon에서 풀려난 시각을 $$a_d$$라고 하자. $$z_d \approx 1060$$이다. 작은 scale에서는 그때 baryon의 요동과 그 성장 속도가 둘 다 0이었다고 보아도 된다. matter era이고 $$f_b$$가 작다고 보면 식 (3)의 우변은 $$\delta_c$$와 같고 $$\delta_c = C\,a$$로 자란다. 식 (5)의 둘째 항은 $$a^{-1/2}$$에 비례하므로 $$\delta_b = C\,a + A + B\,a^{-1/2}$$이다. $$a = a_d$$에서 $$\delta_b = 0$$, $$d\delta_b/da = 0$$이라는 조건을 넣으면 $$B = 2C\,a_d^{3/2}$$, $$A = -3C\,a_d$$가 나온다.

$$
\frac{\delta_b}{\delta_c} = 1 - 3\,\frac{a_d}{a} + 2 \left( \frac{a_d}{a} \right)^{3/2}
\tag{7}
$$

$$z = 49$$에서는 $$a_d/a = 50/1061$$이므로 이 비가 0.88이고, $$z = 99$$에서는 0.78이다. 시작 시각에 baryon의 요동은 작은 scale에서 dark matter보다 10%에서 20%쯤 작다. 이 어림은 recombination 때의 sound horizon보다 작은 scale의 이야기다. 그보다 큰 scale에서는 baryon이 처음부터 dark matter와 같이 움직였으므로 차이가 없다.

결론은 이렇다. IC를 만드는 시각에 dark matter와 baryon의 transfer function은 서로 다르다. 그리고 식 (5)의 둘째 항이 아직 남아 있으므로 속도의 transfer function도 서로 다르다.

### Pressure가 있다

baryon은 gas이므로 pressure가 있다. Jeans scale보다 작은 scale에서는 pressure가 gravity를 이겨서 요동이 자라지 못한다. IC를 만드는 시각의 gas는 차갑고 Jeans scale은 보통의 cosmological box가 풀어내는 scale보다 훨씬 작다. 그래서 displacement를 구할 때는 pressure를 무시하고 식 (3)을 쓴다.

대신 gas에는 dark matter에 없는 숫자가 하나 더 필요하다. 온도, 곧 internal energy다.

### 온도

gas의 온도는 두 단계로 변한다. recombination 뒤에도 남아 있는 소량의 free electron이 CMB photon과 산란하면서 gas의 온도를 CMB의 온도에 묶어 둔다. 이 묶임은 $$z_{\rm dec}$$ 무렵에 풀리고, 그 뒤 gas는 adiabatic하게 식는다. monatomic gas의 온도는 adiabatic 팽창에서 $$a^{-2}$$로 떨어지므로 CMB의 $$a^{-1}$$보다 빠르게 식는다.

$$
T_{\rm gas}(a) =
\begin{cases}
T_{\rm CMB}\,a^{-1} & (a < a_{\rm dec}) \\
T_{\rm CMB}\,a_{\rm dec}\,a^{-2} & (a > a_{\rm dec})
\end{cases}
\qquad
1 + z_{\rm dec} = 160 \left( \frac{\Omega_b h^2}{0.022} \right)^{2/5}
\tag{8}
$$

MUSIC의 GADGET-2 plugin이 이 식을 그대로 쓴다.

```cpp
const double adec  = 1.0/(160.*pow(omegab_*h2/0.022,2.0/5.0));
const double Tcmb0 = 2.726;
const double Tini  = astart<adec? Tcmb0/astart : Tcmb0/astart/astart*adec;
```

온도는 specific internal energy로 바꿔서 쓴다. $$\mu$$는 mean molecular weight이고 helium의 질량 비율을 $$Y$$라고 하면 neutral gas에서 $$\mu = 4/(1 + 3(1 - Y))$$이다.

<div class="box" markdown="1">

$$
u = \frac{k_B\,T_{\rm gas}}{(\gamma - 1)\,\mu\,m_p}
\tag{9}
$$

</div>

여기의 $$z_{\rm dec}$$는 식 (7)의 $$z_d$$와 다른 시각이다. $$z_d$$는 baryon의 운동이 photon에서 풀린 때이고 $$z_{\rm dec}$$는 gas의 온도가 CMB에서 풀린 때다. 이 글의 cosmology에서는 $$1 + z_{\rm dec} = 161$$이다. $$z = 49$$에서 시작하면 $$T_{\rm gas} = 42\,\mathrm{K}$$로 그때의 CMB 온도 136 K보다 한참 낮고, $$Y = 0.248$$, $$\gamma = 5/3$$일 때 $$\mu = 1.23$$, $$u = 0.43\ (\mathrm{km/s})^2$$이다. 모든 gas 입자가 같은 값으로 시작한다.

## Baryon을 넣은 IC

이제 `baryons = yes`일 때 MUSIC이 하는 일을 본다. 달라지는 것은 넷이다.

### 입자가 두 종류가 된다

질량이 둘로 나뉜다. plugin의 `else` 쪽이다. `mass[0]`이 gas, `mass[1]`이 dark matter다.

```cpp
header_.mass[0] = (omegab_) * rhoc * pow(header_.BoxSize,3.)/pow(2,3*levelmax_);
header_.mass[1] = (header_.Omega0-omegab_) * rhoc * pow(header_.BoxSize,3.)/pow(2,3*levelmax_);
```

<div class="box" markdown="1">

$$
m_{\rm gas} = \Omega_b\,\rho_{\rm crit}\,\frac{L^3}{N^3},
\qquad
m_{\rm dm} = (\Omega_m - \Omega_b)\,\rho_{\rm crit}\,\frac{L^3}{N^3}
\tag{10}
$$

</div>

gas 입자의 수는 dark matter 입자의 수와 같다. 그러므로 입자는 모두 $$2N^3$$개가 된다. 같은 box로 견주면 다음과 같다.

| | DMO | baryon 포함 |
|---|---|---|
| dark matter 입자 | $$256^3$$개, $$5.21 \times 10^9$$ | $$256^3$$개, $$4.40 \times 10^9$$ |
| gas 입자 | 없음 | $$256^3$$개, $$8.16 \times 10^8$$ |

질량의 단위는 $$h^{-1}M_\odot$$이다. 둘의 비는 $$(\Omega_m - \Omega_b)/\Omega_b = 5.4$$이다. DMO의 입자 하나가 dark matter 입자 하나와 gas 입자 하나로 갈라진 셈이고, 두 질량을 더하면 DMO의 질량이 된다.

### Gas 입자는 반 칸 어긋나게 놓는다

gas 입자를 dark matter 입자와 같은 자리에 겹쳐 놓으면 입자가 둘씩 뭉친 배치가 된다. 입자가 띄엄띄엄 있다는 것에서 오는 오차를 줄이려면 두 종류를 합친 배치가 공간을 고르게 채워야 한다. MUSIC은 gas 입자를 같은 grid에 놓되 세 방향으로 모두 cell의 절반씩 옮긴다. GADGET-2 plugin에서 gas의 위치를 쓰는 자리다.

```cpp
//... shift particle positions (this has to be done as the same shift
//... is used when computing the convolution kernel for SPH baryons)
xx[coord] += 0.5*h;
```

`h`는 가장 고운 level의 cell 크기이고 같은 함수의 위쪽에서 `1.0/(1ul<<gh.levelmax())`로 정해진다. box의 한 변을 1로 잡은 단위다.

{% include ic_stagger.html %}

이렇게 하면 gas 입자는 dark matter 입자 여덟 개가 이루는 정육면체의 한가운데에 놓인다. 두 종류가 서로 가장 멀리 떨어지는 배치다.

주석이 말하듯이 자리만 옮기면 안 된다. gas의 displacement는 옮긴 자리에서의 값이어야 한다. field를 $$\mathbf{s}$$만큼 옮긴 자리에서 읽는 것은 Fourier space에서 phase를 돌리는 것과 같다.

$$
f(\mathbf{x} + \mathbf{s}) = \frac{1}{V} \sum_{\mathbf{k}} \left[ f_{\mathbf{k}}\,e^{i\mathbf{k}\cdot\mathbf{s}} \right] e^{i\mathbf{k}\cdot\mathbf{x}},
\qquad
\mathbf{s} = \frac{\Delta}{2}\,(1, 1, 1)
\quad\Longrightarrow\quad
\mathbf{k}\cdot\mathbf{s} = \frac{\Delta}{2}\,(k_x + k_y + k_z)
\tag{11}
$$

MUSIC은 baryon의 field를 만들 때 convolution kernel에 이 phase를 곱한다. `convolution_kernel.cc`에 식 (11)이 그대로 있다.

```cpp
dstag = stagfact * 2.0 * M_PI / cparam_.nx * dxmax / dxcur;
```

```cpp
double arg = (kx + ky + kz) * dstag;
std::complex<double> carg(cos(arg), sin(arg));
```

`stagfact`는 설정의 `baryon_staggering`이고 기본값이 0.5다. `[output]`에 `glass`를 주면 이 어긋남을 쓰지 않는다.

### Transfer function이 갈린다

여기가 핵심이다. 위에서 본 두 줄을 다시 보자.

```cpp
tf_type my_tf_type = cdm;
if( !do_baryons || !the_transfer_function_plugin->tf_is_distinct() )
    my_tf_type = total;
```

`baryons = yes`이고 transfer function이 종류를 구분하면, dark matter의 displacement는 `cdm`의 transfer function으로, gas의 displacement는 `baryon`의 transfer function으로 따로 만든다. white noise는 하나를 같이 쓰므로 phase는 같고 scale마다의 진폭만 다르다. 식 (6)에서 본 차이가 그렇게 IC에 들어간다.

그런데 transfer function이 종류를 구분하는지는 무엇을 골랐느냐에 달렸다. `eisenstein`은 구분하지 못한다. 어떤 종류를 물어도 같은 값을 돌려준다.

```cpp
inline double compute( double k, tf_type type ){
    return etf_.at_k( k );
```

fitting formula는 total matter의 것 하나뿐이기 때문이다. 이 상태로 `baryons = yes`를 주면 MUSIC이 경고를 내도록 되어 있다. `main.cc`가 화면에 쓰는 문장이 이렇다.

```text
 - WARNING: The selected transfer function does not support
            distinct amplitudes for baryon and DM fields!
            Perturbation amplitudes will be identical!
```

이때 gas 입자는 dark matter 입자와 같은 field를 반 칸 옆에서 읽은 displacement를 받는다. 두 fluid의 차이는 IC에 없다.

구분하려면 Boltzmann code의 출력을 넣는다. `transfer = camb_file`이 그것이고, CAMB가 쓰는 transfer function 파일의 열을 읽는다.

```cpp
ss >> k;
ss >> Tkc;   // cdm
ss >> Tkb;   // baryon
ss >> dummy; // photon
ss >> dummy; // nu
ss >> dummy; // mass_nu
ss >> Tktot; // total
ss >> dummy; // no_nu
ss >> dummy; // total_de
ss >> dummy; // Weyl
ss >> Tkvc;  //>[150609SH: add] // v_cdm
ss >> Tkvb;  //>[150609SH: add] // v_b
ss >> dummy; // v_b-v_cdm
```

둘째 열이 CDM, 셋째 열이 baryon, 일곱째 열이 total이고, 열한째와 열두째 열이 CDM과 baryon의 속도다. density뿐 아니라 속도의 transfer function도 종류마다 따로 있다. 식 (5)의 둘째 항까지 넣는다는 뜻이다. manual에는 이 plugin의 이름이 `CAMB`라고 적혀 있지만 소스에 등록된 이름은 `camb_file`이다. 이 plugin은 파일을 읽으면서 다음 문장을 내도록 되어 있다. `%f` 자리에 `zstart`가 들어간다.

```cpp
LOGINFO("CAUTION: make sure that this transfer function \n\t has been output for z=%f!",m_zstart);
```

두 fluid의 차이는 식 (6)에 따라 시각마다 다르므로 오늘의 transfer function이 아니고 시작 시각의 것을 넣어야 한다.

세 경우를 모으면 다음과 같다. 칸에 적은 것은 그 양을 만들 때 쓰는 transfer function의 종류다.

| | DMO | baryon, `eisenstein` | baryon, `camb_file` |
|---|---|---|---|
| normalization | total | total | total |
| dark matter의 displacement | total | total | cdm |
| dark matter의 속도 | total | total | vcdm |
| gas의 displacement | 없음 | total, 반 칸 옆 | baryon, 반 칸 옆 |
| gas의 속도 | 없음 | total, 반 칸 옆 | vbaryon, 반 칸 옆 |
| dark matter 입자의 질량 | $$\Omega_m$$ | $$\Omega_m - \Omega_b$$ | $$\Omega_m - \Omega_b$$ |
| gas 입자의 질량 | 없음 | $$\Omega_b$$ | $$\Omega_b$$ |

가운데 열과 오른쪽 열의 차이가 흔히 놓치는 부분이다. 둘 다 gas 입자가 있는 IC이지만 가운데 것은 두 fluid를 구분하지 않는다.

### Grid code에서는 입자 대신 field를 쓴다

지금까지는 gas를 입자로 나타내는 code, 곧 GADGET이나 AREPO, GIZMO 계열의 이야기다. Enzo나 RAMSES처럼 gas를 grid 위의 field로 다루는 code에서는 gas 입자가 없다. 대신 cell마다 baryon의 density와 속도를 써야 한다.

density를 쓰는 방법이 둘이다. 하나는 baryon의 transfer function으로 만든 $$\delta_b$$를 그대로 쓰는 것이다. 다른 하나는 `use_LLA = yes`로 켜는 local Lagrangian approximation이다. baryon의 displacement potential에서 Jacobian을 구해서 density를 정한다.

```cpp
(*pvar)(ix,iy,iz) = 1.0/det-1.0;
```

`det`는 $$\delta^{\rm K}_{ij} + \partial_i \partial_j \phi$$의 determinant이고, 이 식은 2편의 식 (16)이다. 입자를 옮겼다면 얻었을 density를 grid에서 흉내 내는 것이다. 이렇게 하면 density와 속도가 같은 displacement에서 나온 것이 되어 서로 맞는다. 입자를 쓰는 GADGET-2 형식에서는 이 option이 아무 일도 하지 않는다. 입자의 위치가 이미 그 일을 하기 때문이다.

## 설정 파일: baryon

DMO의 설정에서 바꿀 것은 몇 줄뿐이다.

```ini
[setup]
boxlength   = 100
zstart      = 49
levelmin    = 8
levelmin_TF = 8
levelmax    = 8
baryons     = yes
use_2LPT    = yes

[cosmology]
Omega_m       = 0.315
Omega_L       = 0.685
Omega_b       = 0.0493
H0            = 67.4
sigma_8       = 0.811
nspec         = 0.965
transfer      = camb_file
transfer_file = camb_transfer_z49.dat

[random]
seed[8] = 12345

[output]
format   = gadget2
filename = ics_hydro.dat
```

- `baryons = yes`로 gas 입자가 생긴다. GADGET-2 형식에서 gas는 type 0, dark matter는 type 1이다.
- `transfer = camb_file`과 `transfer_file`로 두 fluid의 transfer function을 따로 준다. 파일은 CAMB를 같은 cosmology로 돌려서 $$z = 49$$에서 출력한 것이어야 한다.
- gas의 internal energy는 식 (8)과 식 (9)로 정해진다. helium의 비율과 $$\gamma$$를 바꾸려면 `[cosmology]`에 `YHe`와 `gamma`를 적는다. 기본값은 0.248과 5/3이다.

`seed[8]`은 DMO와 같게 두었다. white noise가 같으므로 두 IC는 같은 우주의 DMO판과 hydro판이다. 같은 자리에 같은 구조가 생기므로 halo 하나하나를 짝지어서 baryon이 무엇을 바꿨는지 볼 수 있다. baryonic effect를 다루는 연구가 DMO와 hydro를 쌍으로 돌리는 이유가 이것이다. 다만 위의 표에서 보듯이 `camb_file`을 쓰면 hydro판의 dark matter는 `cdm`으로, DMO판은 `total`로 옮기므로 dark matter 입자의 자리가 두 IC에서 완전히 같지는 않다.

## Seed와 level

`seed[N]`의 `N`은 level이다. `seed[8] = 12345`는 $$256^3$$짜리 white noise의 seed가 12345라는 뜻이다. MUSIC은 white noise를 $$32^3$$짜리 조각으로 나눠서 조각마다 base seed에 번호를 더한 seed로 뽑는다. random number generator는 GSL의 MT19937이다.

```cpp
long cubeseed = baseseed_ + icube; //... each cube gets its unique seed
```

seed는 level에 묶여 있다. 같은 숫자를 다른 level에 주면 다른 우주가 된다. manual은 phase를 같게 유지하려면 두 simulation이 함께 가진 level의 seed를 하나도 바꾸지 말라고 적었다.

이 구조 덕분에 같은 우주를 resolution만 바꿔서 다시 만들 수 있다. seed가 주어진 가장 거친 level이 phase를 정하고, 그보다 고운 level의 white noise는 거친 level의 것과 어긋나지 않도록 제약을 걸어서 뽑는다. 그러므로 $$512^3$$으로 올릴 때는 `levelmin`과 `levelmax`를 9로 바꾸고, `seed[8]`을 그대로 둔 채 `seed[9]`를 더한다. 큰 scale의 구조는 그대로이고 작은 scale의 요동만 새로 더해진다. resolution에 따라 결과가 수렴하는지 볼 때 쓰는 방법이다.

## 만든 뒤에 확인할 것

IC 파일이 나왔다고 끝이 아니다. simulation을 돌리기 전에 다음을 본다.

- **입자 수와 질량.** header의 입자 수가 $$N^3$$ 또는 $$2N^3$$인지, 질량이 2편의 식 (41)이나 이 글의 식 (10)과 같은지 본다. 단위가 $$10^{10}\,h^{-1}M_\odot$$인 것을 잊지 않는다.
- **길이의 단위.** GADGET-2 plugin의 기본 단위는 $$h^{-1}\,\mathrm{Mpc}$$이다. simulation code의 설정이 kpc를 기대하면 `gadget_lunit`으로 맞추거나 code 쪽의 단위를 바꾼다. 단위가 어긋나면 code는 돌지만 결과는 전혀 다른 우주다.
- **속도.** 2편의 식 (42)대로 $$\sqrt{a}$$로 나눈 값이 들어 있다. plugin의 `isqrta = 1.0f/sqrt(header_.time)`이 그것이다.
- **Power spectrum.** 입자를 grid에 담아서 power spectrum을 재고 1편의 식 (35)와 견준다. 1편과 2편의 마지막 code가 이 일을 한다. 큰 scale에서 맞지 않으면 normalization이나 growth factor가 틀린 것이다.
- **Gas의 자리.** gas 입자와 dark matter 입자의 평균 위치가 cell의 절반만큼 어긋나 있는지 본다.
- **Displacement의 크기.** 2편에서 본 대로 displacement의 rms가 cell 크기에 견주어 작은지 본다. 크면 더 일찍 시작해야 한다.

이렇게 만든 파일을 GADGET-4로 읽어서 돌리는 방법은 [GADGET-4: compile과 source code 구조]({% post_url 2026-12-26-gadget4-compile-and-source %})에 따로 적었다.

## 한계

지금까지 본 방법, 곧 두 fluid를 각자의 transfer function으로 따로 옮기는 방법은 단순하고 널리 쓰이지만 정확하지는 않다. 알려진 문제가 셋 있다.

- **Back-scaling과 맞지 않는다.** 1편에서 total matter의 spectrum은 오늘의 것을 growth factor로 되돌렸다. 그런데 두 fluid의 차이는 식 (5)에서 보듯이 growth factor를 따라 변하지 않는다. 시작 시각의 transfer function을 그대로 쓰는 것과 되돌리는 것을 섞으면 어긋남이 생긴다. Valkenburg와 Villaescusa-Navarro는 이런 지름길들이 오늘의 power spectrum에 몇 퍼센트에서 10%의 오차를 낼 수 있다고 보고했다.
- **두 종류의 입자가 서로를 흩뜨린다.** 질량이 다른 두 종류의 입자가 가까이 있으면 입자끼리의 two-body force가 식 (4)에 없는 가짜 성장을 만든다. Angulo, Hahn, Abel은 force softening이 평균 입자 간격보다 작으면 이런 spurious coupling이 생긴다고 보였다.
- **어긋난 grid 자체가 문제다.** Bird 등은 두 grid를 어긋나게 놓는 배치 때문에 대부분의 simulation이 linear 이론의 CDM과 baryon의 차이를 재현하지 못한다고 보고했고, baryon을 glass에 놓는 것을 해법으로 냈다.

Hahn, Rampf, Uhlemann은 2LPT와 3LPT를 두 fluid로 일반화하고 입자의 질량을 조금씩 다르게 주어 차이 mode를 나타내는 방법을 냈다. 이것이 MUSIC의 뒤를 잇는 monofonIC에 들어 있다. 두 fluid의 차이가 중요한 연구, 예를 들어 Lyman-alpha forest나 첫 별과 galaxy의 형성을 다룬다면 이쪽을 봐야 한다.

반대쪽의 선택도 있다. 많은 hydrodynamic simulation은 두 fluid의 차이를 아예 넣지 않는다. total matter의 transfer function 하나로 IC를 만들고 입자를 dark matter와 gas로 나눈다. 위 표의 가운데 열이다. 큰 scale의 구조와 낮은 redshift의 통계에는 이 근사의 영향이 작다. 어느 쪽을 고르든 중요한 것은 자기가 쓰는 IC가 세 열 가운데 어느 것인지 아는 것이다.

## 정리

- MUSIC이 하는 일은 1편과 2편의 순서 그대로다. white noise, convolution, Poisson equation, displacement와 속도, 그리고 출력이다. zoom이 아니면 계산도 FFT로 한다.
- DMO는 baryon이 없는 우주가 아니고 total matter를 한 종류의 입자로 나타낸 것이다. transfer function도 질량도 total이다.
- baryon은 늦게 출발했다. 식 (4)에 따라 두 fluid의 차이는 일정하게 남고, 식 (6)에 따라 상대적인 차이만 $$1/D$$로 줄어든다. 식 (7)로 어림하면 $$z = 49$$에서 작은 scale의 baryon은 dark matter보다 12%쯤 작다. 그래서 시작 시각에는 transfer function이 서로 다르다.
- `baryons = yes`는 입자를 두 종류로 나누고 식 (10)의 질량을 주고, gas를 반 칸 옮겨 놓고, 식 (8)의 온도를 준다.
- 두 fluid를 실제로 구분하는지는 `transfer`가 정한다. `eisenstein`은 구분하지 않고 `camb_file`은 구분한다.
- 같은 seed를 쓰면 DMO와 hydro가 같은 우주의 두 판이 된다.

## 참고 문서

- O. Hahn, T. Abel, [Multi-scale initial conditions for cosmological simulations](https://arxiv.org/abs/1103.6031), 2011
- MUSIC의 원래 판: [bitbucket.org/ohahn/music](https://bitbucket.org/ohahn/music), version 2: [github.com/cosmo-sims/MUSIC](https://github.com/cosmo-sims/MUSIC)
- R. E. Angulo, O. Hahn, T. Abel, [How closely do baryons follow dark matter on large scales?](https://arxiv.org/abs/1301.7426), 2013
- W. Valkenburg, F. Villaescusa-Navarro, [Accurate initial conditions in mixed Dark Matter–Baryon simulations](https://arxiv.org/abs/1610.08501), 2017
- S. Bird, Y. Feng, C. Pedersen, A. Font-Ribera, [More accurate simulations with separate initial conditions for baryons and dark matter](https://arxiv.org/abs/2002.00015), 2020
- O. Hahn, C. Rampf, C. Uhlemann, [Higher-order initial conditions for mixed baryon–CDM simulations](https://arxiv.org/abs/2008.09124), 2021
