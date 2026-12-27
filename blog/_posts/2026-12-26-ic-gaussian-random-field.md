---
title: "IC 1: Gaussian random field"
description: Power spectrum 하나에서 density field를 뽑기까지
date: 2026-12-26 13:00:00 +0900
categories:
  - Cosmology
math: true
---

N-body simulation은 입자의 위치와 속도를 받아서 시작한다. 그 숫자들을 initial condition, 줄여서 IC라고 부른다. IC는 아무렇게나 정하는 값이 아니고, 초기 우주의 통계를 그대로 담은 표본이어야 한다. 이 글부터 세 편에 걸쳐서 그 표본을 만드는 과정을 처음부터 끝까지 따라간다.

- 1편(이 글): power spectrum에서 density field를 뽑는다.
- 2편: [Zel'dovich approximation과 2LPT]({% post_url 2026-12-26-ic-lagrangian-perturbation %})로 density field를 입자의 위치와 속도로 바꾼다.
- 3편: [MUSIC]({% post_url 2026-12-26-ic-music-dmo-baryon %})이 같은 일을 어떻게 하는지, dark matter only(DMO)와 baryon을 넣은 경우가 어디서 갈리는지 본다.

## 전체 그림

식을 적기 전에, 이 글에 나올 것들이 서로 어떤 관계인지부터 쭉 이야기해 두려고 한다.

초기 우주의 density contrast는 Gaussian random field이고, 이런 field의 통계는 power spectrum $$P(k)$$ 하나로 모두 정해진다. 그러므로 IC를 만든다는 것은 결국 주어진 power spectrum을 가진 field를 하나 뽑는 일이다. 방법은 생각보다 단순해서, cell마다 독립인 Gaussian random number인 white noise를 뽑고 Fourier space에서 mode마다 power spectrum의 제곱근을 곱하면 된다. 다만 이 한 줄을 실제 code로 옮기려면 두 가지를 정확히 알아야 한다. 하나는 무한한 공간에서 정의한 power spectrum을 유한한 box와 grid로 옮길 때 붙는 factor이고, 다른 하나는 넣어 줄 power spectrum 자체를 어떻게 정하는지이다.

| 단계 | 하는 일 | 식 |
|---|---|---|
| 통계를 정한다 | two-point function과 power spectrum의 정의 | (1), (7) |
| 연속에서 box로 | mode 하나의 variance | (14) |
| box에서 grid로 | FFT의 convention으로 옮기기 | (19) |
| field를 뽑는다 | white noise에 power spectrum의 제곱근을 곱하기 | (21) |
| power spectrum을 정한다 | primordial spectrum, transfer function, growth factor | (26), (34), (35) |

표의 위쪽 네 줄은 power spectrum이 무엇이든 성립하는 이야기이고, 마지막 줄에서 비로소 cosmology가 들어온다. inflation이 준 primordial spectrum에 transfer function과 growth factor를 곱한 것이 linear power spectrum인데, 진폭은 $$\sigma_8$$로 맞추고 시작 redshift로는 growth factor로 되돌린다. 이렇게 만든 density field가 2편에서 입자의 displacement가 된다.

단위와 기호는 이렇게 쓴다. 길이는 $$h^{-1}\,\mathrm{Mpc}$$, wavenumber는 $$h\,\mathrm{Mpc}^{-1}$$로 재고 여기서 $$h = H_0 / (100\ \mathrm{km\,s^{-1}\,Mpc^{-1}})$$이다. box는 한 변이 $$L$$인 정육면체이고 부피는 $$V = L^3$$이며, 한 변을 $$N$$개의 cell로 나누면 cell의 크기는 $$\Delta = L/N$$이다. density contrast는 comoving coordinate $$\mathbf{x}$$에서 $$\delta(\mathbf{x}) = \rho(\mathbf{x})/\bar\rho - 1$$이고, $$\langle\,\cdot\,\rangle$$는 ensemble average, 곧 같은 통계를 가진 우주를 아주 많이 만들어서 낸 평균이다. cosmology는 flat ΛCDM이고 숫자는 Planck 2018의 값인 $$h = 0.674$$, $$\Omega_m = 0.315$$, $$\Omega_b = 0.0493$$, $$n_s = 0.965$$, $$\sigma_8 = 0.811$$을 쓴다.

## 무엇을 만들어야 하는가

CMB를 보면 recombination 무렵의 우주는 십만 분의 일 수준으로 균일했다. 그 작은 요동이 gravity로 자라서 지금의 galaxy와 cluster가 되었다. simulation은 이 과정을 계산하므로, 시작할 때 필요한 것은 그 작은 요동이다.

요동의 구체적인 모양, 예를 들어 어느 자리가 조금 더 빽빽했는지는 이론이 정해 주지 않는다. 이론이 주는 것은 통계다. 그리고 관측에 따르면 초기 요동의 통계는 아주 단순하다.

- **Statistically homogeneous하고 isotropic하다.** 통계가 자리와 방향에 따라 달라지지 않는다.
- **Gaussian이다.** 지금까지의 관측으로는 Gaussian에서 벗어난 정도를 찾지 못했다.

이 두 조건을 만족하는 field를 **Gaussian random field**라고 하고, 뒤에서 보겠지만 이런 field의 통계는 함수 하나로 모두 정해진다. 그 함수가 power spectrum이다. 그러므로 할 일은 다음 한 줄이다. power spectrum $$P(k)$$가 주어졌을 때, 그것을 power spectrum으로 가지는 Gaussian random field의 realization 하나를 grid 위에 만든다.

## Two-point function과 power spectrum

$$\delta$$의 평균은 정의에 따라 0이다. 그다음으로 단순한 통계는 두 점의 곱의 평균이고, 이것을 two-point correlation function이라고 한다.

$$
\xi(\mathbf{r}) = \langle \delta(\mathbf{x})\,\delta(\mathbf{x} + \mathbf{r}) \rangle
\tag{1}
$$

homogeneous하므로 우변은 $$\mathbf{x}$$에 의존하지 않고, isotropic하므로 $$\mathbf{r}$$의 방향에도 의존하지 않는다. 곧 $$\xi(\mathbf{r}) = \xi(r)$$이다.

Fourier transform은 다음과 같이 정의해서 쓴다.

$$
\delta(\mathbf{k}) = \int d^3x\;\delta(\mathbf{x})\,e^{-i\mathbf{k}\cdot\mathbf{x}},
\qquad
\delta(\mathbf{x}) = \int \frac{d^3k}{(2\pi)^3}\;\delta(\mathbf{k})\,e^{i\mathbf{k}\cdot\mathbf{x}}
\tag{2}
$$

$$\delta(\mathbf{x})$$가 실수이므로 식 (2)의 첫째 식에 complex conjugate를 취하면 조건이 하나 나온다.

$$
\delta(-\mathbf{k}) = \delta^*(\mathbf{k})
\tag{3}
$$

이제 Fourier mode 두 개의 곱의 평균을 계산한다. 식 (2)를 두 번 넣는다.

$$
\langle \delta(\mathbf{k})\,\delta^*(\mathbf{k}') \rangle
= \int d^3x \int d^3x'\;\langle \delta(\mathbf{x})\,\delta(\mathbf{x}') \rangle\;
e^{-i\mathbf{k}\cdot\mathbf{x}}\,e^{i\mathbf{k}'\cdot\mathbf{x}'}
\tag{4}
$$

$$\mathbf{x}' = \mathbf{x} + \mathbf{r}$$로 바꾸면 평균은 식 (1)의 $$\xi(r)$$이 되고, 지수는 $$\mathbf{x}$$에 대한 것과 $$\mathbf{r}$$에 대한 것으로 갈라진다.

$$
\langle \delta(\mathbf{k})\,\delta^*(\mathbf{k}') \rangle
= \int d^3x\;e^{-i(\mathbf{k} - \mathbf{k}')\cdot\mathbf{x}}
\int d^3r\;\xi(r)\,e^{i\mathbf{k}'\cdot\mathbf{r}}
\tag{5}
$$

첫째 적분은 $$(2\pi)^3\,\delta_{\rm D}(\mathbf{k} - \mathbf{k}')$$이다. 둘째 적분은 $$\xi$$의 Fourier transform이고, $$\xi$$가 $$r$$에만 의존하므로 결과는 $$k'$$의 크기에만 의존한다. 이것을 **power spectrum**이라고 부른다.

$$
P(k) = \int d^3r\;\xi(r)\,e^{-i\mathbf{k}\cdot\mathbf{r}}
\tag{6}
$$

<div class="box" markdown="1">

$$
\langle \delta(\mathbf{k})\,\delta^*(\mathbf{k}') \rangle = (2\pi)^3\,\delta_{\rm D}(\mathbf{k} - \mathbf{k}')\,P(k)
\tag{7}
$$

</div>

식 (7)이 말하는 것은 두 가지다. 서로 다른 mode는 correlation이 없고, 같은 mode의 variance는 $$P(k)$$로 정해진다. real space에서는 가까운 두 점이 서로 얽혀 있어서 다루기 어렵지만 Fourier space에서는 mode가 하나씩 따로 논다. IC를 Fourier space에서 만드는 이유가 이것이다.

$$\delta$$에는 dimension이 없으므로 식 (2)에서 $$\delta(\mathbf{k})$$의 dimension은 부피이고, 식 (7)에서 $$P(k)$$의 dimension도 부피다. dimension을 없앤 양도 자주 쓴다.

$$
\Delta^2(k) = \frac{k^3 P(k)}{2\pi^2}
\tag{8}
$$

이 양의 뜻은 variance에서 드러난다. 식 (1)에 $$r = 0$$을 넣고 식 (6)을 거꾸로 쓰면 다음과 같다.

$$
\sigma^2 = \langle \delta^2 \rangle = \xi(0) = \int \frac{d^3k}{(2\pi)^3}\,P(k)
= \int_0^\infty \frac{4\pi k^2\,dk}{(2\pi)^3}\,P(k)
= \int_{-\infty}^{\infty} d\ln k\;\Delta^2(k)
\tag{9}
$$

곧 $$\Delta^2(k)$$는 $$\ln k$$의 한 구간이 variance에 보태는 양이다.

## Gaussian이라는 말

field가 Gaussian이라는 것은, 점을 몇 개 골라도 그 점들에서의 $$\delta$$ 값이 multivariate Gaussian distribution을 따른다는 뜻이다. Fourier mode는 그 값들의 linear combination이므로 mode도 Gaussian이고, 식 (7)에 따라 서로 correlation이 없으므로 독립이다. 그러므로 mode 하나하나를 따로 뽑으면 된다.

mode 하나는 complex number다. real part와 imaginary part가 variance가 같은 독립인 Gaussian이므로, 크기와 phase로 $$\delta(\mathbf{k}) = A\,e^{i\theta}$$라고 쓰면 두 가지가 따라 나온다.

- phase $$\theta$$는 0과 $$2\pi$$ 사이에서 uniform하다.
- 크기 $$A$$는 Rayleigh distribution을 따른다. $$\langle A^2 \rangle = s^2$$이라고 하면 다음과 같다.

$$
p(A)\,dA = \frac{2A}{s^2}\,\exp\!\left( -\frac{A^2}{s^2} \right) dA
\tag{10}
$$

두 가지를 나눠서 보면 구조가 어디에 생기는지는 phase가 정하고, 요동이 scale마다 얼마나 센지는 power spectrum이 정한다. 그리고 Gaussian distribution은 평균과 variance로 완전히 정해지므로 three-point 이상의 통계는 모두 $$P(k)$$로 쓸 수 있다. $$P(k)$$ 하나면 충분하다는 말의 근거가 이것이다.

## Box에 넣기

컴퓨터에는 무한한 공간을 넣을 수 없으므로 한 변이 $$L$$인 periodic box를 쓴다. periodic한 함수는 Fourier series로 펴지고, 허용되는 wavevector는 띄엄띄엄하다.

$$
\mathbf{k} = k_f\,\mathbf{n}, \qquad k_f = \frac{2\pi}{L}, \qquad \mathbf{n} \in \mathbb{Z}^3
\tag{11}
$$

$$k_f$$를 fundamental mode라고 한다. box에서의 Fourier pair는 식 (2)의 적분을 box 안으로 제한하고, 역변환의 적분을 합으로 바꾼 것이다.

$$
\delta_{\mathbf{k}} = \int_V d^3x\;\delta(\mathbf{x})\,e^{-i\mathbf{k}\cdot\mathbf{x}},
\qquad
\delta(\mathbf{x}) = \frac{1}{V} \sum_{\mathbf{k}} \delta_{\mathbf{k}}\,e^{i\mathbf{k}\cdot\mathbf{x}}
\tag{12}
$$

식 (2)와 견주면 바뀐 것은 $$\int d^3k/(2\pi)^3 \to V^{-1}\sum_{\mathbf{k}}$$ 하나다. mode 하나가 $$\mathbf{k}$$ space에서 차지하는 부피가 $$k_f^3 = (2\pi)^3/V$$이기 때문이다. 같은 이유로 Dirac delta는 Kronecker delta로 바뀐다.

$$
(2\pi)^3\,\delta_{\rm D}(\mathbf{k} - \mathbf{k}') \;\to\; V\,\delta^{\rm K}_{\mathbf{k}\mathbf{k}'}
\tag{13}
$$

이것을 식 (7)에 넣으면 box에서 mode 하나의 variance가 나온다. IC를 만들 때 쓰는 식은 사실상 이것 하나다.

<div class="box" markdown="1">

$$
\langle \lvert \delta_{\mathbf{k}} \rvert^2 \rangle = V\,P(k)
\tag{14}
$$

</div>

box에 넣으면서 잃는 것도 분명히 해 두자. 식 (9)의 variance는 box에서 합으로 바뀐다.

$$
\sigma^2 = \frac{1}{V} \sum_{\mathbf{k} \neq 0} P(k)
\tag{15}
$$

합에는 $$k_f$$보다 작은 $$k$$가 없다. box보다 긴 파장의 요동은 처음부터 들어 있지 않다는 뜻이다. $$\mathbf{k} = 0$$인 mode도 뺐는데, 이것은 box 전체의 평균 density가 우주의 평균과 같다고 둔 것이다. 작은 box에서는 이 두 가지가 무시하기 어려운 오차가 된다.

## Grid에 넣기

다음은 box를 $$N^3$$개의 cell로 나누는 것이다. grid point는 $$\mathbf{x}_{\mathbf{m}} = \Delta\,\mathbf{m}$$이고 $$\mathbf{m}$$의 각 component는 0부터 $$N-1$$까지 달린다. 점이 한 방향에 $$N$$개뿐이므로 구분할 수 있는 mode도 한 방향에 $$N$$개뿐이다. $$\mathbf{n}$$의 각 component는 $$-N/2$$부터 $$N/2 - 1$$까지이고, 표현할 수 있는 가장 큰 wavenumber를 Nyquist frequency라고 한다.

$$
k_{\rm Ny} = \frac{\pi}{\Delta} = \frac{N}{2}\,k_f
\tag{16}
$$

`numpy`를 비롯한 대부분의 FFT library는 discrete Fourier transform을 다음과 같이 정의한다. 앞에 붙는 factor가 없다는 점이 중요하다.

$$
\hat\delta_{\mathbf{n}} = \sum_{\mathbf{m}} \delta(\mathbf{x}_{\mathbf{m}})\,e^{-i\mathbf{k}_{\mathbf{n}}\cdot\mathbf{x}_{\mathbf{m}}},
\qquad
\delta(\mathbf{x}_{\mathbf{m}}) = \frac{1}{N^3} \sum_{\mathbf{n}} \hat\delta_{\mathbf{n}}\,e^{i\mathbf{k}_{\mathbf{n}}\cdot\mathbf{x}_{\mathbf{m}}}
\tag{17}
$$

식 (12)의 적분을 cell에 대한 합으로 바꾸면 $$d^3x \to \Delta^3$$이므로 둘의 관계는 다음과 같다.

$$
\delta_{\mathbf{k}} = \Delta^3\,\hat\delta_{\mathbf{n}} = \frac{V}{N^3}\,\hat\delta_{\mathbf{n}}
\tag{18}
$$

식 (18)을 식 (14)에 넣으면 FFT가 돌려주는 숫자의 variance가 나온다.

<div class="box" markdown="1">

$$
\langle \lvert \hat\delta_{\mathbf{n}} \rvert^2 \rangle = \frac{N^6}{V}\,P(k_{\mathbf{n}}) = \frac{N^3}{\Delta^3}\,P(k_{\mathbf{n}})
\tag{19}
$$

</div>

IC를 만드는 code마다 앞에 붙는 factor가 다르게 보이는 것은 거의 모두 식 (17)의 약속을 어떻게 잡았는지의 차이다. 식 (14)에서 출발해서 자기가 쓰는 FFT의 약속으로 옮기면 틀릴 일이 없다.

## White noise에서 시작하기

식 (19)를 만족하는 $$\hat\delta$$를 뽑는 방법은 두 가지다.

하나는 Fourier space에서 mode를 직접 뽑는 것이다. mode마다 phase를 uniform하게, 크기를 식 (10)의 Rayleigh distribution에서 뽑고, 식 (3)을 만족하도록 $$-\mathbf{k}$$의 값을 conjugate로 맞춘다.

다른 하나는 real space의 **white noise**에서 시작하는 것이고, 이 글과 MUSIC이 쓰는 방법이다. cell마다 평균이 0이고 variance가 1인 Gaussian random number $$w(\mathbf{x}_{\mathbf{m}})$$를 독립으로 하나씩 뽑는다. 이것의 discrete Fourier transform의 variance를 식 (17)로 계산하면 다음과 같다.

$$
\langle \hat w_{\mathbf{n}}\,\hat w^*_{\mathbf{n}'} \rangle
= \sum_{\mathbf{m}} \sum_{\mathbf{m}'} \langle w(\mathbf{x}_{\mathbf{m}})\,w(\mathbf{x}_{\mathbf{m}'}) \rangle\,
e^{-i\mathbf{k}_{\mathbf{n}}\cdot\mathbf{x}_{\mathbf{m}}}\,e^{i\mathbf{k}_{\mathbf{n}'}\cdot\mathbf{x}_{\mathbf{m}'}}
= \sum_{\mathbf{m}} e^{-i(\mathbf{k}_{\mathbf{n}} - \mathbf{k}_{\mathbf{n}'})\cdot\mathbf{x}_{\mathbf{m}}}
= N^3\,\delta^{\rm K}_{\mathbf{n}\mathbf{n}'}
\tag{20}
$$

둘째 등호에서는 cell끼리 독립이라는 것, 곧 $$\langle w(\mathbf{x}_{\mathbf{m}})\,w(\mathbf{x}_{\mathbf{m}'}) \rangle = \delta^{\rm K}_{\mathbf{m}\mathbf{m}'}$$을 썼다. 결과를 보면 white noise는 모든 mode의 variance가 $$N^3$$으로 같다. 모든 scale에 같은 세기로 들어 있다는 뜻이고, white라는 이름이 여기서 왔다.

식 (20)과 식 (19)를 견주면 할 일이 보인다. $$\hat w$$에 $$k$$에만 의존하는 실수를 곱해서 variance를 맞추면 된다.

<div class="box" markdown="1">

$$
\hat\delta_{\mathbf{n}} = \hat w_{\mathbf{n}}\,\sqrt{\frac{N^3}{V}\,P(k_{\mathbf{n}})} = \hat w_{\mathbf{n}}\,\sqrt{\frac{P(k_{\mathbf{n}})}{\Delta^3}}
\tag{21}
$$

</div>

이 방법의 좋은 점은 세 가지다.

- $$w$$가 실수이므로 $$\hat w$$는 식 (3)을 저절로 만족한다. 실수를 곱해도 그대로이므로 $$\delta$$도 실수가 된다.
- Gaussian의 linear combination은 Gaussian이므로 $$\hat w$$의 real part와 imaginary part는 Gaussian이다. 크기와 phase를 따로 뽑을 필요가 없다.
- white noise는 real space에서 정의되므로 자리마다 다룰 수 있다. box의 일부만 resolution을 높이는 zoom simulation에서 이 점이 결정적이다. 그 자리의 white noise만 더 잘게 뽑으면 되기 때문이다.

Fourier space의 곱은 real space의 convolution이다. 그러므로 식 (21)은 white noise를 어떤 kernel로 번지게 한 것과 같다.

$$
\delta(\mathbf{x}_{\mathbf{m}}) = \sum_{\mathbf{m}'} K(\mathbf{x}_{\mathbf{m}} - \mathbf{x}_{\mathbf{m}'})\,w(\mathbf{x}_{\mathbf{m}'}),
\qquad
\hat K_{\mathbf{n}} = \sqrt{\frac{P(k_{\mathbf{n}})}{\Delta^3}}
\tag{22}
$$

independent한 숫자의 개수도 세어 보자. white noise는 실수 $$N^3$$개다. Fourier space에서는 complex number $$N^3$$개, 곧 실수 $$2N^3$$개가 있지만 식 (3)이 절반을 묶으므로 독립인 것은 역시 $$N^3$$개다. 두 방법은 같은 양의 정보를 다른 자리에서 뽑는 것이다. random number generator의 seed를 정하면 이 $$N^3$$개가 정해지고, 그것이 곧 우주 하나를 고르는 일이다.

## Linear power spectrum

이제 $$P(k)$$ 자체를 정한다. 재료는 셋이다. 초기 우주가 준 primordial spectrum, radiation era를 지나면서 scale마다 달라진 정도를 적은 transfer function, 그 뒤 모든 scale이 함께 자란 정도를 적은 growth factor다.

### Primordial spectrum

inflation이 남긴 요동은 curvature perturbation $$\mathcal{R}$$로 적고, 그 power spectrum은 dimension을 없앤 꼴이 거의 평평한 power law다.

$$
\Delta^2_{\mathcal{R}}(k) = A_s \left( \frac{k}{k_p} \right)^{n_s - 1}
\tag{23}
$$

$$k_p$$는 진폭을 재는 기준 scale이고 Planck은 $$k_p = 0.05\ \mathrm{Mpc}^{-1}$$를 쓴다. 이때 $$A_s \approx 2.1 \times 10^{-9}$$이다. $$n_s = 1$$이면 모든 scale의 요동이 같은 세기이고, 측정값 0.965는 큰 scale 쪽이 조금 더 세다는 뜻이다.

### Density로 옮기기

matter era 이후의 density contrast는 primordial curvature perturbation에 비례한다. 유도는 Dodelson의 책에 있고 여기서는 결과를 받아 쓴다.

$$
\delta(\mathbf{k}, a) = \frac{2}{5}\,\frac{k^2 c^2}{\Omega_m H_0^2}\;\mathcal{R}(\mathbf{k})\;T(k)\;D(a)
\tag{24}
$$

$$k^2$$은 Poisson equation에서 온다. potential에서 density를 얻으려면 두 번 미분해야 하기 때문이다. $$T(k)$$는 **transfer function**이고 $$k \to 0$$에서 1이 되도록 정한다. $$D(a)$$는 **growth factor**이고 여기서는 matter era에 $$D = a$$가 되도록 정한다. 식 (24)를 제곱해서 평균을 내고 식 (8)과 식 (23)을 쓰면 linear power spectrum이 나온다.

$$
P(k, a) = \frac{2\pi^2}{k^3}\,\Delta^2_{\mathcal{R}}(k) \left( \frac{2}{5}\,\frac{k^2 c^2}{\Omega_m H_0^2} \right)^2 T^2(k)\,D^2(a)
= \frac{8\pi^2}{25}\,\frac{A_s}{k_p^{\,n_s - 1}}\,\frac{c^4}{\Omega_m^2 H_0^4}\;k^{n_s}\,T^2(k)\,D^2(a)
\tag{25}
$$

모양만 보면 다음과 같다.

$$
P(k, a) \propto k^{n_s}\,T^2(k)\,D^2(a)
\tag{26}
$$

### Transfer function

$$T(k)$$가 1에서 벗어나는 이유는 radiation era에 있다. 요동은 파장이 horizon보다 짧아진 뒤에야 gravity로 자랄 수 있는데, radiation era에는 팽창이 너무 빨라서 dark matter의 요동이 거의 자라지 못한다. 그러므로 radiation era에 horizon 안으로 들어온 짧은 파장의 mode는 그만큼 손해를 본다. 경계는 matter와 radiation의 density가 같아지는 때의 horizon 크기이고, $$k_{\rm eq} \approx 0.01\,h\,\mathrm{Mpc}^{-1}$$쯤이다. 그 결과는 다음과 같다.

$$
T(k) \to 1 \quad (k \ll k_{\rm eq}),
\qquad
T(k) \propto \frac{\ln k}{k^2} \quad (k \gg k_{\rm eq})
\tag{27}
$$

식 (26)에 넣으면 $$P(k)$$는 큰 scale에서 $$k^{n_s}$$로 올라가다가 $$k_{\rm eq}$$ 근처에서 꺾여서 작은 scale에서는 대략 $$k^{n_s - 4}$$로 떨어진다.

정확한 $$T(k)$$는 photon, baryon, neutrino, dark matter의 Boltzmann equation을 함께 풀어야 나오고, CAMB나 CLASS가 그 일을 한다. 이 글에서는 그 결과를 식으로 맞춘 Eisenstein과 Hu의 fitting formula 가운데 baryon acoustic oscillation의 wiggle을 뺀 꼴을 쓴다. $$f_b = \Omega_b/\Omega_m$$, $$\Theta = T_{\rm CMB}/2.7\,\mathrm{K}$$라고 하자. 먼저 sound horizon $$s$$와 baryon이 shape을 바꾸는 정도 $$\alpha_\Gamma$$를 구한다.

$$
\begin{aligned}
s &= \frac{44.5\,\ln\!\left( 9.83 / \Omega_m h^2 \right)}{\sqrt{1 + 10\,(\Omega_b h^2)^{3/4}}}\ \mathrm{Mpc} \\[6pt]
\alpha_\Gamma &= 1 - 0.328\,\ln\!\left( 431\,\Omega_m h^2 \right) f_b + 0.38\,\ln\!\left( 22.3\,\Omega_m h^2 \right) f_b^2
\end{aligned}
\tag{28}
$$

그다음 scale에 따라 달라지는 shape parameter와 $$q$$를 만든다. $$\Gamma_{\rm eff}$$ 안의 $$k$$는 $$\mathrm{Mpc}^{-1}$$, $$q$$ 안의 $$k$$는 $$h\,\mathrm{Mpc}^{-1}$$로 잰 값이다.

$$
\Gamma_{\rm eff}(k) = \Omega_m h \left[ \alpha_\Gamma + \frac{1 - \alpha_\Gamma}{1 + (0.43\,k s)^4} \right],
\qquad
q = \frac{k\,\Theta^2}{\Gamma_{\rm eff}}
\tag{29}
$$

마지막으로 transfer function이다.

$$
T(k) = \frac{L_0}{L_0 + C_0\,q^2},
\qquad
L_0 = \ln\!\left( 2e + 1.8\,q \right),
\qquad
C_0 = 14.2 + \frac{731}{1 + 62.5\,q}
\tag{30}
$$

$$q \to 0$$이면 $$L_0 \to \ln 2e$$이고 $$C_0 q^2 \to 0$$이므로 $$T \to 1$$이다. $$q$$가 크면 $$T \approx \ln(1.8q)/(14.2\,q^2)$$이 되어 식 (27)의 꼴이 된다.

이 fitting formula는 모든 matter를 한 덩어리로 본 transfer function이다. dark matter와 baryon의 transfer function은 초기에 서로 다르고, 그 차이는 Boltzmann code에서만 나온다. baryon을 넣은 IC에서 이 점이 문제가 되는데, 그 이야기는 3편에서 한다.

### 진폭을 정하기: sigma_8

식 (25)처럼 $$A_s$$로 진폭을 정할 수도 있지만 simulation에서는 관례로 $$\sigma_8$$을 쓴다. 반지름 $$R$$인 구 안에서 평균을 낸 density contrast의 linear 이론 rms를 $$\sigma_R$$이라 하고, $$R = 8\,h^{-1}\,\mathrm{Mpc}$$일 때의 오늘 값을 $$\sigma_8$$이라 한다.

구 안에서 평균을 내는 것은 top-hat window와의 convolution이고, Fourier space에서는 window의 Fourier transform을 곱하는 것이다. 그 Fourier transform은 직접 적분할 수 있다. $$\mathbf{k}$$ 방향을 축으로 잡고 $$\mu = \cos\theta$$라고 하면 다음과 같다.

$$
W(kR) = \frac{3}{4\pi R^3} \int_{r < R} d^3r\;e^{i\mathbf{k}\cdot\mathbf{r}}
= \frac{3}{4\pi R^3} \int_0^R 2\pi r^2\,dr \int_{-1}^{1} d\mu\;e^{ikr\mu}
= \frac{3}{R^3} \int_0^R \frac{r \sin kr}{k}\,dr
\tag{31}
$$

마지막 적분을 부분 적분으로 풀고 $$x = kR$$이라고 쓰면 잘 알려진 꼴이 된다.

$$
W(x) = \frac{3\,(\sin x - x \cos x)}{x^3}
\tag{32}
$$

window를 곱한 field의 variance는 식 (9)에 $$W^2$$을 넣은 것이다.

$$
\sigma_R^2 = \int \frac{d^3k}{(2\pi)^3}\,P(k)\,W^2(kR) = \frac{1}{2\pi^2} \int_0^\infty dk\;k^2\,P(k)\,W^2(kR)
\tag{33}
$$

그러므로 오늘의 linear power spectrum을 $$P_0(k) = A\,k^{n_s}\,T^2(k)$$라고 쓰면, 상수 $$A$$는 $$\sigma_8$$으로 정해진다.

$$
A = \sigma_8^2 \left[ \frac{1}{2\pi^2} \int_0^\infty dk\;k^{2 + n_s}\,T^2(k)\,W^2(k \cdot 8\,h^{-1}\,\mathrm{Mpc}) \right]^{-1}
\tag{34}
$$

### 시작 시각으로 되돌리기

simulation은 오늘이 아니고 훨씬 앞선 시각 $$z_{\rm start}$$에서 시작한다. 요동이 아직 작아서 linear 이론을 믿을 수 있는 때여야 하기 때문이다. linear 이론에서는 모든 mode가 같은 비율로 자라므로 식 (26)에 따라 다음과 같다.

<div class="box" markdown="1">

$$
P(k, z_{\rm start}) = \left[ \frac{D(z_{\rm start})}{D(0)} \right]^2 P_0(k)
\tag{35}
$$

</div>

growth factor는 2편에서 유도한다. matter와 cosmological constant만 있는 우주에서는 적분 하나로 쓸 수 있고, $$E(a) = H(a)/H_0$$라고 하면 다음과 같다.

$$
D(a) = \frac{5\,\Omega_m}{2}\,E(a) \int_0^a \frac{da'}{\left[ a'\,E(a') \right]^3},
\qquad
E(a) = \sqrt{\Omega_m a^{-3} + \Omega_\Lambda}
\tag{36}
$$

식 (35)에는 짚어 둘 점이 있다. 실제 우주의 $$z = 49$$에서의 power spectrum을 Boltzmann code로 구해서 그대로 쓰는 것이 더 옳아 보인다. 그런데 보통의 N-body code는 Newtonian gravity로 matter만 계산하고 radiation을 넣지 않는다. 그런 code에 실제 초기 spectrum을 주면 code 안에서의 성장이 실제와 조금 달라서 오늘의 spectrum이 어긋난다. 그래서 거꾸로 한다. 오늘의 linear spectrum을 정확하게 구한 다음, simulation이 쓰는 것과 같은 growth factor로 시작 시각까지 되돌린다. 이것을 back-scaling이라고 하고, 큰 scale에서 simulation의 결과가 오늘의 linear 이론과 맞도록 해 준다.

{% include ic_spectrum.html %}

그림 1에서 box의 크기와 grid의 수를 바꿔 보면 box가 spectrum의 어느 구간을 담는지 보인다. 파란 구간이 $$k_f$$와 $$k_{\rm Ny}$$ 사이이고, 그 바깥의 요동은 IC에 들어 있지 않다. 왼쪽 바깥에 남은 variance가 크면 box가 너무 작은 것이다.

## 직접 만들어 보기

지금까지의 식을 그대로 옮긴다. 먼저 power spectrum이다. 식 (28)부터 식 (30)의 transfer function, 식 (36)의 growth factor, 식 (32)의 window, 식 (34)의 normalization이 차례로 나온다.

```python
import numpy as np
from scipy import integrate

h, Om, Ob, ns, sigma8 = 0.674, 0.315, 0.0493, 0.965, 0.811
OL = 1 - Om

def transfer(k):                       # 식 (28)-(30). k는 h/Mpc
    om, ob, fb = Om * h**2, Ob * h**2, Ob / Om
    theta = 2.7255 / 2.7
    s = 44.5 * np.log(9.83 / om) / np.sqrt(1 + 10 * ob**0.75)
    alpha = 1 - 0.328 * np.log(431 * om) * fb + 0.38 * np.log(22.3 * om) * fb**2
    gamma = Om * h * (alpha + (1 - alpha) / (1 + (0.43 * k * h * s)**4))
    q = k * theta**2 / gamma
    L0 = np.log(2 * np.e + 1.8 * q)
    C0 = 14.2 + 731 / (1 + 62.5 * q)
    return L0 / (L0 + C0 * q**2)

def E(a):
    return np.sqrt(Om / a**3 + OL)

def growth(a):                         # 식 (36). matter era에 D = a
    I = integrate.quad(lambda x: 1 / (x * E(x))**3, 0, a)[0]
    return 2.5 * Om * E(a) * I

def tophat(x):                         # 식 (32)
    return 3 * (np.sin(x) - x * np.cos(x)) / x**3

def sigma_R(P, R=8.0):                 # 식 (33). ln k에 대해 적분한다
    f = lambda lnk: np.exp(lnk)**3 * P(np.exp(lnk)) * tophat(np.exp(lnk) * R)**2
    return np.sqrt(integrate.quad(f, np.log(1e-5), np.log(1e2), limit=400)[0] / (2 * np.pi**2))

shape = lambda k: k**ns * transfer(k)**2
A = sigma8**2 / sigma_R(shape)**2      # 식 (34)
P0 = lambda k: A * shape(k)            # 오늘의 linear P(k), (Mpc/h)^3
```

값을 몇 개 찍어 본다. 마지막 줄은 식 (25)에 Planck의 $$A_s$$를 넣어서 $$\sigma_8$$을 거꾸로 구한 것이다.

```python
print("sigma_8 =", round(sigma_R(P0), 4))
for k in (1e-3, 1e-2, 1e-1, 1.0):
    print(f"k = {k:5.3f}   T = {transfer(k):.4f}   P0 = {P0(k):8.1f}")
print("D(z=0) =", round(growth(1.0), 4), "  D(z=49)/D(0) =", round(growth(0.02) / growth(1.0), 5))

As, kp, c_H0 = 2.1e-9, 0.05 / h, 2997.92458        # c/H0 in Mpc/h
P_As = lambda k: (8 * np.pi**2 / 25 * As * (k / kp)**(ns - 1) * k * c_H0**4
                  * transfer(k)**2 * growth(1.0)**2 / Om**2)
print("sigma_8 from A_s =", round(sigma_R(P_As), 4))
```

```text
sigma_8 = 0.811
k = 0.001   T = 0.9922   P0 =   3614.5
k = 0.010   T = 0.7887   P0 =  21070.3
k = 0.100   T = 0.1356   P0 =   5744.1
k = 1.000   T = 0.0048   P0 =     65.5
D(z=0) = 0.7878   D(z=49)/D(0) = 0.02539
sigma_8 from A_s = 0.8354
```

읽을 것이 셋 있다.

- $$P_0$$는 $$k = 0.01$$과 $$0.1$$ 사이에서 꺾인다. 꼭대기는 $$k \approx 0.017\,h\,\mathrm{Mpc}^{-1}$$에 있다.
- $$D(z{=}0) = 0.79$$이다. matter만 있었다면 1이었을 값이고, cosmological constant가 성장을 그만큼 눌렀다. 반면 $$z = 49$$까지 되돌릴 때의 비 0.02539는 $$a/D(0) = 0.02/0.7878 = 0.02539$$와 같다. 그때는 아직 matter era이기 때문이다.
- $$A_s$$에서 구한 $$\sigma_8$$은 0.835로 Planck의 0.811보다 3% 크다. 이 code는 fitting formula를 쓰고 massive neutrino를 넣지 않았으며 growth factor에서 radiation을 뺐다. 3% 안쪽의 정확도가 필요하면 Boltzmann code를 써야 한다는 뜻이다. $$\sigma_8$$으로 normalization을 하면 이 차이는 진폭에 흡수된다.

다음은 field다. $$L = 256\,h^{-1}\,\mathrm{Mpc}$$, $$N = 128$$인 box를 $$z_{\rm start} = 49$$에서 만든다.

```python
L, N = 256.0, 128                        # box의 한 변 (Mpc/h), 한 변의 cell 수
zstart = 49
rng = np.random.default_rng(42)
w = rng.standard_normal((N, N, N))       # white noise: cell마다 N(0, 1) 하나

kf = 2 * np.pi / L                       # 식 (11)
kx = np.fft.fftfreq(N, 1 / N) * kf
kz = np.fft.rfftfreq(N, 1 / N) * kf      # 실수 field이므로 마지막 축은 절반만 쓴다
k = np.sqrt(kx[:, None, None]**2 + kx[None, :, None]**2 + kz[None, None, :]**2)
k[0, 0, 0] = 1.0                         # 0으로 나누지 않게 둔 값. 이 mode는 아래에서 0으로 만든다

D = growth(1 / (1 + zstart)) / growth(1.0)         # 식 (35)
amp = D * np.sqrt(P0(k) * N**3 / L**3)             # 식 (21)
amp[0, 0, 0] = 0.0                                 # box의 평균 density는 우주의 평균
delta_k = np.fft.rfftn(w) * amp
delta = np.fft.irfftn(delta_k, s=(N, N, N))
```

`rfftn`은 식 (3) 때문에 겹치는 절반을 버리고 나머지만 돌려주는 FFT다. 그래서 $$k_z$$는 0부터 Nyquist frequency까지만 있다. 핵심은 `amp`를 만드는 한 줄이고, 나머지는 $$k$$의 크기를 만드는 준비다.

만든 field가 정말 원하는 통계를 가졌는지 확인한다. 식 (19)를 뒤집으면 mode 하나에서 추정한 power는 $$\lvert\hat\delta\rvert^2\,V/N^6$$이다. 이것을 $$k$$의 구간마다 평균 내서 넣은 값과 견준다.

```python
print("mean, std      =", f"{delta.mean():.1e}", round(delta.std(), 5))
weight = np.full(k.shape, 2.0); weight[..., 0] = 1.0; weight[..., -1] = 1.0   # 버린 절반의 몫
print("expected std   =", round(np.sqrt((weight * amp**2).sum() / N**3), 5))  # 식 (15)
x = delta / delta.std()
print("skew, kurtosis =", round((x**3).mean(), 4), round((x**4).mean() - 3, 4))

power = np.abs(delta_k)**2 * L**3 / N**6
edges = kf * np.array([1, 2, 4, 8, 16, 32, 64])
print("  k range (h/Mpc)    modes   measured/input")
for lo, hi in zip(edges[:-1], edges[1:]):
    m = (k >= lo) & (k < hi) & (amp > 0)
    ratio = (weight[m] * power[m]).sum() / (weight[m] * D**2 * P0(k[m])).sum()
    print(f"  {lo:.3f} - {hi:.3f}   {int(weight[m].sum()):8d}   {ratio:.4f}")
```

```text
mean, std      = -1.1e-19 0.06308
expected std   = 0.06306
skew, kurtosis = 0.0007 -0.006
  k range (h/Mpc)    modes   measured/input
  0.025 - 0.049         26   1.0479
  0.049 - 0.098        224   0.9864
  0.098 - 0.196       1852   1.0036
  0.196 - 0.393      14968   0.9986
  0.393 - 0.785     119988   1.0018
  0.785 - 1.571     960852   1.0013
```

- 평균은 0이고 rms는 0.063이다. $$z = 49$$에서 cell 크기 $$2\,h^{-1}\,\mathrm{Mpc}$$로 본 요동이 6%쯤이라는 뜻이고, 식 (15)로 구한 값과 같다.
- skewness와 kurtosis가 0이다. Gaussian이다.
- 측정한 power와 넣은 power의 비는 1 근처이고, mode가 많은 구간일수록 1에 가깝다. 가장 큰 scale의 구간에는 mode가 26개뿐이어서 5% 어긋났다.

마지막 항목은 오차가 아니고 **cosmic variance**다. mode의 크기는 식 (10)의 Rayleigh distribution에서 뽑히므로 mode 하나의 power는 평균만큼 흔들린다. 독립인 mode가 $$M$$개 있는 구간의 평균은 $$1/\sqrt{M}$$만큼 흔들리는데, 식 (3)이 mode를 둘씩 묶으므로 26개 가운데 독립인 것은 13개이고 $$1/\sqrt{13} \approx 0.28$$이다. 5%는 그 안에 넉넉히 들어온다. box가 유한하면 큰 scale에는 mode가 몇 개 없으므로 이 흔들림을 피할 수 없다.

이 흔들림을 줄이는 방법이 하나 있다. mode의 크기를 뽑지 않고 $$\sqrt{V P(k)}$$로 고정하고 phase만 뽑는 것이다. 이렇게 만든 IC를 fixed IC라고 하고, phase를 $$\pi$$만큼 돌린 짝과 함께 돌리는 것을 paired라고 한다. field가 엄밀하게는 Gaussian이 아니게 되지만 여러 통계량의 variance가 크게 준다.

## 정리

- IC는 power spectrum $$P(k)$$를 가진 Gaussian random field의 realization 하나다. Gaussian이므로 $$P(k)$$ 하나로 통계가 모두 정해진다.
- box에서는 mode 하나의 variance가 식 (14)의 $$V\,P(k)$$이다. FFT의 약속 식 (17)로 옮기면 식 (19)가 된다.
- white noise를 FFT해서 식 (21)의 실수를 곱하면 된다. real space에서 보면 식 (22)의 convolution이다.
- $$P(k)$$는 식 (26)의 세 재료로 만든다. 진폭은 식 (34)의 $$\sigma_8$$으로 정하고, 식 (35)로 시작 시각까지 되돌린다.
- box는 $$k_f$$와 $$k_{\rm Ny}$$ 사이의 요동만 담는다. 큰 scale에서는 mode가 적어서 cosmic variance가 크다.

여기까지 만든 것은 grid 위의 density contrast다. simulation이 원하는 것은 입자의 위치와 속도이므로 일이 절반 남았다. 그것은 [2편]({% post_url 2026-12-26-ic-lagrangian-perturbation %})에서 한다.

## 참고 문서

- S. Dodelson, F. Schmidt, *Modern Cosmology*, 2판
- D. J. Eisenstein, W. Hu, [Baryonic Features in the Matter Transfer Function](https://arxiv.org/abs/astro-ph/9709112), 1998
- O. Hahn, T. Abel, [Multi-scale initial conditions for cosmological simulations](https://arxiv.org/abs/1103.6031), 2011
- R. E. Angulo, A. Pontzen, [Cosmological N-body simulations with suppressed variance](https://arxiv.org/abs/1603.05253), 2016
- Planck Collaboration, [Planck 2018 results. VI. Cosmological parameters](https://arxiv.org/abs/1807.06209), 2020
