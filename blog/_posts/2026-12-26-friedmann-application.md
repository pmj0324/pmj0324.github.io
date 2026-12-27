---
title: "Friedmann equation: application"
description: 우주의 구성 요소에 따른 팽창 변화
date: 2026-12-26 14:40:00 +0900
categories:
  - Cosmology
math: true
---

[derivation 편]({% post_url 2026-12-25-friedmann-equation %})에서는 Einstein field equation에서부터 시작하여 Friedmann equation을 유도해보았다. 이 과정은 한번은 무조건 해보아야 하는 과정이고 많은 것을 얻을 수 있지만, 많은 물리 공식들이 그렇듯 결과를 정확히 이해하고 이를 이용해서 유도할 수 있는 다른 공식이나 물리적 사실 관계를 이용하는 것이 중요하다. 이에 이 글에서는 Friedmann equation을 이용하여 유도할 수 있는 여러 가지 equation들을 살펴보고 그 물리적 의미를 파악해보려고 한다. 대표적으로 expansion rate를 redshift로 쓴 식, 우주의 나이, 어느 시대에 무엇이 우주를 지배했는지, 멀리 있는 은하까지의 거리를 계산해본다. general relativity를 몰라도 읽을 수 있게 작성해 보았다.

## 전체 그림

식을 적기 전에, 앞으로 나올 것들이 서로 어떤 관계인지부터 쭉 이야기해 두려고 한다. 출발점은 Friedmann equation, acceleration equation, fluid equation 세 식이고 이 글에서는 이것을 그대로 받아들인다. fluid equation을 풀면 component마다 density가 scale factor에 따라 어떻게 줄어드는지가 나오고, 그것을 critical density로 나눈 density parameter로 적어서 Friedmann equation에 다시 넣으면 expansion rate를 redshift의 함수로 쓴 식 (10) 하나가 된다. 그 뒤에 나오는 것은 전부 이 식 하나에서 갈라져 나온다고 봐도 무관하다.

| 구하는 것 | 식 (10)으로 하는 일 | 식 |
|---|---|---|
| 어느 시대에 무엇이 지배했는가 | 두 항을 같다고 놓는다 | (13), (14) |
| 가속과 감속 | acceleration equation을 같은 꼴로 쓴다 | (15)~(17) |
| scale factor가 시간에 따라 변하는 모양 | 미분 방정식으로 보고 푼다 | (18)~(21) |
| 나이와 lookback time | 시간에 대해 적분한다 | (22), (23) |
| 거리 | 빛이 온 길에 대해 적분한다 | (24)~(29) |
| horizon | 적분의 끝을 무한대로 보낸다 | (30), (31) |

## Friedmann equation (Axiom)

다음이 **Friedmann equation**이다. 여기에 항상 같이 다니는 식이 둘 더 있는데, 차례로 **acceleration equation**과 **fluid equation**이다.

<div class="box" markdown="1">

$$
H^2 \equiv \left( \frac{\dot{a}}{a} \right)^2 = \frac{8\pi G}{3}\,\rho - \frac{k c^2}{a^2} + \frac{\Lambda c^2}{3}
\tag{1}
$$

$$
\frac{\ddot{a}}{a} = -\frac{4\pi G}{3} \left( \rho + \frac{3p}{c^2} \right) + \frac{\Lambda c^2}{3}
\tag{2}
$$

$$
\dot{\rho} + 3H \left( \rho + \frac{p}{c^2} \right) = 0
\tag{3}
$$

</div>

식 (1)의 $$H$$는 expansion rate이고 Hubble parameter라고 부르며, 오늘의 값이 Hubble constant $$H_0$$이다. 지난 글에서도 다뤘지만 사실 Hubble constant는 시간에 따라 변하는 값이다. 그런데도 상수라고 부르는 이유는 크게 두 가지가 있다고 생각하는데, 하나는 Hubble이 처음 발견했을 때의 역사적 맥락이고, 다른 하나는 우리가 살아가는 시간이 우주의 진화에서 차지하는 몫이 매우매우매우 작아서 우리 삶에서는 상수라고 봐도 무관하기 때문이다.

우변의 세 항은 차례로 우주에 들어 있는 것의 density, 공간의 curvature, cosmological constant를 나타내는데, 여기서 $$k$$가 양수이면 closed space, 0이면 flat space, 음수이면 open space라고 보면 된다. 식 (2)를 보면 density와 pressure는 팽창을 늦추는 쪽으로, cosmological constant는 빠르게 하는 쪽으로 들어가 있다는 것을 알 수 있고, 식 (3)은 density가 시간에 따라 어떻게 변하는지를 정해 준다.

사실 이 셋이 모두 독립인 것은 아니고, 식 (1)을 미분한 뒤 식 (3)을 쓰면 식 (2)가 그대로 나온다. 이에 아래에서는 주로 식 (1)과 식 (3)만 가지고 이야기를 풀어가려고 한다. 이 글에서 식 (1)~(3)은 수학적 논리의 axiom이다. 즉 참이라고 가정하고 시작하는 것이므로, 유도한 식에서 이상한 것이 나온다면 그것은 식 (1)~(3)이 틀린 것이다.

## Density는 어떻게 줄어드는가

식 (3)을 풀기 위해서는 pressure와 density 사이의 관계가 하나 더 필요한데, 다행히 우주에 들어 있는 것은 대부분 $$p = w \rho c^2$$이라는 단순한 꼴로 쓸 수 있고 이 관계를 equation of state라고 부른다. 여기서 $$w$$가 상수이면 식 (3)은 $$d\rho/\rho = -3(1+w)\,da/a$$가 되어 바로 적분할 수 있다.

<div class="box" markdown="1">

$$
\rho \propto a^{-3(1+w)}
\tag{4}
$$

</div>

cosmological constant도 이 꼴 안에 들어간다. 식 (1)의 마지막 항을 density 항과 같은 꼴로 써 보면 cosmological constant는 결국 아래의 density를 가진 무언가와 같고, 이것을 식 (2)에 넣어 보면 pressure는 $$p_\Lambda = -\rho_\Lambda c^2$$, 곧 $$w = -1$$이어야 한다는 것을 알 수 있다.

$$
\rho_\Lambda = \frac{\Lambda c^2}{8\pi G}
\tag{5}
$$

이제 식 (4)가 component마다 무엇을 뜻하는지를 보면 다음과 같다.

- **Matter**는 $$w = 0$$이고 $$\rho \propto a^{-3}$$이다. 빛보다 훨씬 느리게 움직여서 pressure를 무시해도 되는 ordinary matter와 dark matter가 여기에 해당하고, 단순히 부피가 늘어난 만큼 묽어진다고 보면 된다.
- **Radiation**은 $$w = 1/3$$이고 $$\rho \propto a^{-4}$$이다. matter처럼 묽어지는 데다가 파장까지 $$a$$에 비례해서 늘어나기 때문에 $$a$$가 하나 더 붙는다.
- **Cosmological constant**는 $$w = -1$$이고, 우주가 아무리 팽창해도 density가 변하지 않는다.

## Critical density와 Ω

식 (1)에서 cosmological constant를 density 안에 넣어 버리고 $$k = 0$$으로 두면, expansion rate가 정해지는 순간 density도 하나로 정해져 버린다. 이 density를 **critical density**라고 부른다.

$$
\rho_c \equiv \frac{3H^2}{8\pi G}
\tag{6}
$$

이제 각 component의 density를 critical density로 나눈 것을 **density parameter**라고 부르고, curvature 항도 같은 방식으로 정의해 준다.

$$
\Omega_i \equiv \frac{\rho_i}{\rho_c}, \qquad \Omega_\Lambda \equiv \frac{\Lambda c^2}{3H^2}, \qquad \Omega_k \equiv -\frac{k c^2}{a^2 H^2}
\tag{7}
$$

이렇게 정의해 두고 식 (1)의 양변을 $$H^2$$으로 나누면 전부 더해서 1이 된다는 아주 깔끔한 식을 얻을 수 있다. 아래첨자 $$r$$과 $$m$$은 각각 radiation과 matter를 뜻한다.

<div class="box" markdown="1">

$$
\Omega_r + \Omega_m + \Omega_\Lambda + \Omega_k = 1
\tag{8}
$$

</div>

critical density의 오늘의 값은 $$8.5 \times 10^{-27}\ \mathrm{kg\,m^{-3}}$$인데, 1&nbsp;m³에 수소 원자가 다섯 개쯤 들어 있는 정도이니 우주는 정말 텅 비어 있다고 봐도 무관하다. 천문학에서 쓰는 단위로는 $$1.26 \times 10^{11}\,M_\odot\,\mathrm{Mpc^{-3}}$$이고, 논문에서는 $$h = H_0 / (100\ \mathrm{km\,s^{-1}\,Mpc^{-1}})$$를 써서 $$2.775 \times 10^{11}\,h^2\,M_\odot\,\mathrm{Mpc^{-3}}$$이라고 적는 일이 많으므로 이 숫자는 알아 두면 좋다.

식 (8)에서 density가 critical density보다 크면 $$\Omega_k < 0$$, 곧 $$k > 0$$인 closed space가 된다. 한 가지 주의할 점은 정의에 음수 부호가 들어 있어서 $$\Omega_k$$와 $$k$$의 부호가 반대라는 것인데, 이 부분은 생각보다 자주 헷갈린다.

## H를 한 줄로 쓰기

이제 식 (4)를 이용해서 각 component를 오늘의 값으로 써 보자. 예를 들어 matter는 $$\rho_m = \rho_{m,0}\,a^{-3}$$이고, 이것을 오늘의 critical density로 나누면 $$\Omega_m a^{-3}$$이 된다. 식 (1)의 항을 모두 이런 식으로 바꿔 주면 되는데, 여기서부터 $$\Omega$$는 오늘의 값을 뜻한다는 점만 기억하면 된다.

$$
H(a) = H_0\,E(a), \qquad E(a) = \sqrt{\Omega_r\,a^{-4} + \Omega_m\,a^{-3} + \Omega_k\,a^{-2} + \Omega_\Lambda}
\tag{9}
$$

다만 관측에서는 $$a$$를 직접 잴 수 없기 때문에 $$a$$ 대신 redshift $$z$$를 쓰는데, 멀리서 온 빛의 파장이 우주가 팽창한 만큼 늘어난다는 점을 이용하면 $$1 + z = 1/a$$라는 관계를 얻을 수 있다. 이 관계의 유도는 [Christoffel symbol]({% post_url 2026-12-26-christoffel-symbols %}) 글에서 다뤘으니 여기서는 식 (9)에 그대로 넣어 보자.

<div class="box" markdown="1">

$$
H(z) = H_0 \sqrt{\Omega_r\,(1+z)^4 + \Omega_m\,(1+z)^3 + \Omega_k\,(1+z)^2 + \Omega_\Lambda}
\tag{10}
$$

</div>

식 (10)의 제곱근 안에서 각 항이 차지하는 몫이 바로 그 시각의 density parameter가 된다. 대표적으로 matter는 다음과 같다.

$$
\Omega_m(z) = \frac{\Omega_m\,(1+z)^3}{E(z)^2}
\tag{11}
$$

cosmological constant 대신 $$w$$가 $$-1$$이 아닌 dark energy를 넣어 보고 싶다면 식 (4)를 그대로 쓰면 되고, 이때는 식 (10)의 마지막 항만 다음과 같이 바뀐다.

$$
\Omega_\Lambda \quad\longrightarrow\quad \Omega_{\rm de}\,(1+z)^{3(1+w)}
\tag{12}
$$

사실 논문이나 code를 보다 보면 식 (1)보다는 식 (9)나 식 (10)의 모양을 한 Friedmann equation을 훨씬 자주 만나게 되므로, 이 꼴에는 무조건 익숙해져야 한다. 결국 이 글의 나머지는 전부 식 (10)을 이리저리 적분하고 뒤집어 보는 일이라고 봐도 된다. 숫자를 넣어 보면 $$z = 1$$에서 $$H = 121$$, $$z = 3$$에서 $$308\ \mathrm{km\,s^{-1}\,Mpc^{-1}}$$이 나오는데, 과거의 우주가 지금보다 훨씬 빠르게 팽창했다는 것을 바로 확인할 수 있다.

matter의 몫인 식 (11)에 숫자를 넣어 보면 오늘은 0.315이지만 $$z = 1$$에서는 0.79, $$z = 3$$에서는 0.97이 되므로, 조금만 과거로 가도 우주는 사실상 matter뿐이었다고 봐도 무관하다.

## 누가 우주를 지배했는가

component마다 density가 줄어드는 속도가 다르기 때문에 우주의 주인공은 시간에 따라 차례로 바뀌게 되는데, 그 경계는 식 (10)에서 두 항이 같아지는 때를 찾으면 된다. 먼저 radiation과 matter가 같아지는 때를 matter-radiation equality라고 부른다.

$$
1 + z_{\rm eq} = \frac{\Omega_m}{\Omega_r} \approx 3400
\tag{13}
$$

마찬가지로 matter와 cosmological constant가 같아지는 때는 다음과 같다.

$$
1 + z_\Lambda = \left( \frac{\Omega_\Lambda}{\Omega_m} \right)^{1/3} \approx 1.30
\tag{14}
$$

이 두 시각이 그림 1에서 직선들이 만나는 곳이다.

{% include friedmann_density.html %}

이에 우주의 역사는 크게 세 시대로 나눌 수 있다. $$z > 3400$$인 radiation era, 그 뒤 $$z \approx 0.3$$까지 이어지는 matter era, 그리고 이제 막 시작된 Λ era이다. 대부분의 시간 동안은 한 component가 나머지를 압도하고 그렇지 않은 때는 직선이 만나는 곳 근처뿐인데, 재미있게도 우리가 살고 있는 지금이 바로 그런 때다.

## 가속과 감속

그렇다면 팽창은 빨라지고 있을까 느려지고 있을까? 이것은 식 (2)가 정해 주는데, 식 (9)를 만들 때와 같은 방법으로 써 보면 다음과 같다. 이 양을 **deceleration parameter**라고 부르고, 양수이면 감속, 음수이면 가속을 뜻한다.

$$
q(z) \equiv -\frac{a\,\ddot{a}}{\dot{a}^2} = \frac{\Omega_r\,(1+z)^4 + \tfrac{1}{2}\,\Omega_m\,(1+z)^3 - \Omega_\Lambda}{E(z)^2}
\tag{15}
$$

오늘의 값을 구해 보면 다음과 같다.

$$
q_0 = \Omega_r + \frac{1}{2}\,\Omega_m - \Omega_\Lambda \approx -0.53
\tag{16}
$$

가속이 시작된 때는 식 (15)의 분자가 0이 되는 때이고, radiation을 무시하면 바로 풀 수 있다.

$$
1 + z_{\rm acc} = \left( \frac{2\,\Omega_\Lambda}{\Omega_m} \right)^{1/3} \approx 1.63
\tag{17}
$$

식 (16)의 값이 음수이므로 지금 우주는 가속 팽창을 하고 있다. 그렇다면 가속은 언제 시작되었을까? 그 답이 식 (17)인데, 식 (14)와 견주어 보면 2가 하나 더 붙어 있다는 것을 알 수 있다. 즉 가속은 cosmological constant가 matter보다 많아진 뒤가 아니라, density가 matter의 절반이 되었을 때 이미 시작된다. 식 (2)에서 matter는 $$\rho$$로 들어가지만 cosmological constant는 $$\rho + 3p/c^2 = -2\rho_\Lambda$$로 두 배가 되어 들어가기 때문인데, pressure도 gravity에 기여한다는 것을 보여 주는 정말 좋은 예이다.

## 한 가지만 있는 우주

식 (9)는 사실 $$a(t)$$에 대한 미분 방정식이고, 한 component만 있는 flat universe라면 손으로도 풀 수 있다. 식 (4)에서 $$E^2 = a^{-3(1+w)}$$이므로 변수가 깔끔하게 분리되기 때문이다.

$$
a^{(1+3w)/2}\,da = H_0\,dt
$$

equation of state가 $$w > -1$$이면 $$a = 0$$인 시각을 $$t = 0$$으로 잡고 적분해서 다음과 같은 거듭제곱 꼴을 얻을 수 있다.

<div class="box" markdown="1">

$$
a(t) = \left( \frac{t}{t_0} \right)^{\frac{2}{3(1+w)}}, \qquad t_0 = \frac{2}{3(1+w)}\,\frac{1}{H_0}
\tag{18}
$$

</div>

반면 cosmological constant만 있는 경우에는 $$\dot{a} = H_0 a$$가 되어 지수 함수가 나온다. 이것들을 component별로 정리해 보면 다음과 같다.

| component | $$w$$ | $$\rho(a)$$ | $$a(t)$$ | $$H(t)$$ | 나이 $$t_0$$ |
|---|---|---|---|---|---|
| radiation | $$1/3$$ | $$a^{-4}$$ | $$t^{1/2}$$ | $$1/(2t)$$ | $$1/(2H_0)$$ |
| matter | $$0$$ | $$a^{-3}$$ | $$t^{2/3}$$ | $$2/(3t)$$ | $$2/(3H_0)$$ |
| curvature | $$-1/3$$ | $$a^{-2}$$ | $$t$$ | $$1/t$$ | $$1/H_0$$ |
| cosmological constant | $$-1$$ | 일정 | $$e^{H_0 t}$$ | $$H_0$$ | 없음 |

셋째 줄은 matter도 radiation도 없이 curvature 항만 남은 empty universe인데, 식 (9)에서 curvature 항이 $$w = -1/3$$인 component처럼 행동하기 때문에 scale factor가 시간에 그대로 비례하게 된다. 마지막 줄의 우주는 아무리 과거로 거슬러 올라가도 $$a$$가 0이 되지 않으므로 나이라는 것을 말할 수 없다.

앞 절에서 본 것처럼 우주는 시대마다 한 component가 지배하고 있으므로, 이 표는 단순한 연습 문제가 아니라 각 시대에 대한 꽤 좋은 근사이기도 하다. radiation era에는 $$a \propto t^{1/2}$$, matter era에는 $$a \propto t^{2/3}$$이라는 것은 무조건 기억해 두는 것이 좋다.

## 섞여 있는 우주

component가 섞이기 시작하면 대부분은 초등 함수로 풀리지 않지만 예외가 둘 있다. 하나는 matter와 cosmological constant만 있는 flat universe인데, 다행히 지금의 우주가 거의 이 경우에 해당한다.

$$
a(t) = \left( \frac{\Omega_m}{\Omega_\Lambda} \right)^{1/3} \sinh^{2/3} \left( \frac{3}{2} \sqrt{\Omega_\Lambda}\,H_0 t \right)
\tag{19}
$$

여기에 $$a = 1$$을 넣으면 그 유명한 우주의 나이가 나온다.

<div class="box" markdown="1">

$$
t_0 = \frac{2}{3 \sqrt{\Omega_\Lambda}}\,\frac{1}{H_0}\,\sinh^{-1} \sqrt{\frac{\Omega_\Lambda}{\Omega_m}} \approx \frac{0.951}{H_0}
\tag{20}
$$

</div>

다른 하나는 matter만 있는 closed universe, 곧 $$\Omega_m > 1$$인 경우이고, parameter $$\eta$$를 써서 풀면 cycloid가 된다.

$$
a = \frac{\Omega_m}{2(\Omega_m - 1)} \left( 1 - \cos\eta \right), \qquad H_0 t = \frac{\Omega_m}{2(\Omega_m - 1)^{3/2}} \left( \eta - \sin\eta \right)
\tag{21}
$$

식 (19)는 시간이 짧을 때는 $$a \propto t^{2/3}$$이고 길 때는 지수 함수가 되어서, matter era와 Λ era를 하나의 식으로 매끄럽게 이어 준다. 식 (20)에 나온 $$1/H_0$$을 Hubble time이라고 부르는데 그 값이 145억 년이므로, 우주의 나이는 약 138억 년이 된다.

식 (21)의 우주에서는 팽창이 $$\eta = \pi$$에서 $$a_{\max} = \Omega_m/(\Omega_m - 1)$$에 이르러 멈추고, $$\eta = 2\pi$$에서는 다시 한 점으로 줄어든다.

## 나이와 lookback time

일반적인 경우에는 손으로 풀 수 없으므로 수치로 적분을 해야 한다. $$H = \dot{a}/a$$이므로 $$dt = da/(aH)$$이고, $$a = 1/(1+z)$$에서 $$da/a = -dz/(1+z)$$라는 것을 이용하면 된다. redshift $$z$$일 때의 우주의 나이는 Big Bang, 곧 $$z = \infty$$부터 그때까지를 모두 더한 것이다.

<div class="box" markdown="1">

$$
t(z) = \frac{1}{H_0} \int_z^\infty \frac{dz'}{(1+z')\,E(z')}
\tag{22}
$$

</div>

아래끝을 0으로 두면 오늘의 나이 $$t_0$$이 된다. 반대로 그 빛이 떠난 뒤로 지금까지 흐른 시간을 **lookback time**이라고 부른다.

$$
t_{\rm lb}(z) = t_0 - t(z) = \frac{1}{H_0} \int_0^z \frac{dz'}{(1+z')\,E(z')}
\tag{23}
$$

숫자를 넣어 보면 redshift가 $$z = 1$$인 은하의 빛은 79억 년 전에 떠났고, 그때 우주의 나이는 58억 년이었다. 사실 redshift 1이라고 하면 그리 멀게 느껴지지 않는데 벌써 우주 역사의 절반을 넘는다는 것이다. 앞에서 구한 때들도 같은 방법으로 시간으로 바꿀 수 있는데, matter-radiation equality는 Big Bang 뒤 5만 년, CMB가 만들어진 $$z \approx 1100$$은 37만 년, 가속이 시작된 $$z = 0.63$$은 61억 년 전이다.

## 거리

팽창하는 우주에서는 거리를 어떻게 재느냐에 따라 값이 달라지기 때문에 처음에는 정말 헷갈리지만, 사실 모두 한 가지 양에서 나온다.

빛은 $$ds^2 = 0$$인 길을 따라가고, 우리를 향해 곧장 오는 빛에 대해서는 이것이 $$c\,dt = -a\,d\chi$$라는 뜻이 된다. 여기서 $$\chi$$는 comoving coordinate로 잰 거리인데, 팽창을 따라 같이 늘어나는 자로 잰 값이라고 보면 된다. 오늘은 $$a = 1$$이므로 오늘의 실제 거리와 같다.

$$
\chi = c \int_{t}^{t_0} \frac{dt'}{a(t')} = c \int_0^z \frac{dz'}{H(z')}
\tag{24}
$$

둘째 등호에서는 $$dt = -dz/[(1+z)H]$$와 $$1/a = 1+z$$를 썼고, 여기에 식 (10)을 넣어 주면 **comoving distance**가 된다.

<div class="box" markdown="1">

$$
D_C(z) = \frac{c}{H_0} \int_0^z \frac{dz'}{E(z')}
\tag{25}
$$

</div>

공간이 휘어 있으면 시선에 수직인 방향의 거리는 이것과 달라지는데, $$D_H = c/H_0$$이라고 쓰면 transverse comoving distance는 다음과 같다. 물론 flat하면 $$D_M = D_C$$이다.

$$
D_M =
\begin{cases}
\dfrac{D_H}{\sqrt{\Omega_k}}\,\sinh\!\left( \sqrt{\Omega_k}\,\dfrac{D_C}{D_H} \right) & (\Omega_k > 0) \\[10pt]
D_C & (\Omega_k = 0) \\[4pt]
\dfrac{D_H}{\sqrt{-\Omega_k}}\,\sin\!\left( \sqrt{-\Omega_k}\,\dfrac{D_C}{D_H} \right) & (\Omega_k < 0)
\end{cases}
\tag{26}
$$

실제 관측에서 쓰는 거리는 대표적으로 둘이 있다. 크기를 아는 물체가 하늘에서 차지하는 각으로 재는 것이 **angular diameter distance**이고, 밝기를 아는 물체의 겉보기 밝기로 재는 것이 **luminosity distance**다.

<div class="box" markdown="1">

$$
D_A = \frac{D_M}{1+z}, \qquad D_L = (1+z)\,D_M
\tag{27}
$$

</div>

supernova 관측에서는 luminosity distance를 distance modulus로 쓰는데, $$m$$이 겉보기 등급이고 $$M$$이 절대 등급이다.

$$
m - M = 5 \log_{10} \left( \frac{D_L}{10\ \mathrm{pc}} \right)
\tag{28}
$$

가까운 곳에서는 식 (25)의 적분을 $$z$$로 전개해 볼 수 있는데, 첫 항이 바로 Hubble's law이고 둘째 항에 식 (16)의 $$q_0$$이 나타난다.

$$
D_L \approx \frac{c\,z}{H_0} \left[ 1 + \frac{1 - q_0}{2}\,z \right]
\tag{29}
$$

식 (25)의 앞에 붙은 $$c/H_0$$을 Hubble distance라고 부르고 그 값은 4448 Mpc이다.

식 (27)에서 $$D_A$$에 $$1+z$$가 나누어지는 것은 빛이 떠날 당시에는 물체가 그만큼 가까이 있었기 때문이고, $$D_L$$에 $$1+z$$가 곱해지는 것은 photon 하나하나의 energy가 $$1+z$$배 줄어드는 데다 도착하는 간격까지 $$1+z$$배 늘어나기 때문이다. 밝기는 $$D_L^2$$에 반비례하므로 두 효과를 합치면 $$1+z$$가 한 번 곱해지는 것이다.

예를 들어 식 (29)는 $$z = 0.1$$에서 479 Mpc을 주고 정확한 값은 478 Mpc이므로 꽤 잘 맞는다고 볼 수 있다. 멀리 있는 supernova가 감속하는 우주에서보다 어둡게 보인다는 것, 곧 $$q_0 < 0$$이라는 것이 바로 가속 팽창의 발견이었다.

이 가운데 $$D_A$$는 정말 이상하게 행동한다. $$z \approx 1.6$$에서 1794 Mpc으로 가장 커졌다가 그 뒤로는 오히려 줄어드는데, 더 먼 물체가 하늘에서 더 크게 보인다는 뜻이다. 빛이 떠날 때는 우주가 작아서 그 물체가 지금보다 훨씬 가까이 있었기 때문이라고 이해하면 된다. 그래서 어느 redshift에서든 1″는 9 kpc을 넘지 않는다.

## Horizon

빛의 속도도 유한하고 우주의 나이도 유한하므로 우리가 볼 수 있는 범위에는 결국 끝이 있을 수밖에 없다. 식 (25)의 위끝을 무한대로 보낸 것을 **particle horizon**이라고 부르는데, Big Bang부터 지금까지 빛이 올 수 있었던 가장 먼 곳까지의 오늘의 거리다.

$$
\chi_{\rm p} = \frac{c}{H_0} \int_0^\infty \frac{dz'}{E(z')} \approx 14100\ \mathrm{Mpc}
\tag{30}
$$

반대로 지금 떠난 빛이 언젠가 우리에게 닿을 수 있는 가장 먼 곳을 **event horizon**이라고 부르고, 이번에는 식 (24)를 오늘부터 미래로 적분해 주면 된다.

$$
\chi_{\rm e} = c \int_{t_0}^\infty \frac{dt'}{a(t')} = \frac{c}{H_0} \int_1^\infty \frac{da}{a^2\,E(a)} \approx 5100\ \mathrm{Mpc}
\tag{31}
$$

particle horizon을 광년으로 바꾸면 460억 광년이다. 우주의 나이가 138억 년인데 이보다 훨씬 크다는 것이 처음에는 이상하게 느껴지지만, 빛이 오는 동안에도 우주가 계속 팽창했기 때문이다.

event horizon은 167억 광년이다. matter만 있는 우주에서는 이 적분이 발산해서 event horizon이 없지만, cosmological constant가 있으면 $$E$$가 상수로 가기 때문에 적분이 수렴한다. 즉 이보다 먼 곳에서 지금 일어나는 일은 아무리 기다려도 영원히 볼 수 없다는 것이다.

## 직접 바꿔 보기

식 (9)는 $$\dot{a}$$의 제곱에 대한 식이기 때문에, 팽창이 멈췄다가 수축으로 돌아서는 우주에서는 부호를 따로 챙겨 줘야 하는 번거로움이 있다. 이에 수치로 풀 때는 식 (2)를 쓰는 편이 훨씬 편하다. 시간을 $$\tau = H_0 (t - t_0)$$로 재고 식 (4)와 (7)을 넣어 주면 식 (2)는 다음과 같이 된다.

$$
\frac{d^2 a}{d\tau^2} = -\frac{\Omega_r}{a^3} - \frac{\Omega_m}{2a^2} + \Omega_\Lambda\,a, \qquad a(0) = 1, \quad \left. \frac{da}{d\tau} \right\rvert_{0} = 1
\tag{32}
$$

그림 2는 이 식을 브라우저에서 바로 풀어서 그린 것이므로 직접 값을 바꿔 가면서 확인해 보자. density parameter를 바꾸면 곡선이 다시 그려지고, curvature는 식 (8)에서 남는 몫으로 정해진다.

{% include friedmann_lab.html %}

모든 곡선이 오늘 같은 점을 같은 기울기로 지나는 것은 식 (32)의 initial condition 때문이다. 회색 선은 비교를 위해 그려 둔 네 가지 해인데, 지금의 우주는 식 (19), empty universe와 matter만 있는 flat universe는 식 (18), closed universe는 식 (21)에 해당한다. 곡선의 왼쪽 끝이 $$a = 0$$에 닿는 곳이 Big Bang이고, 거기서부터 오늘까지가 그 우주의 나이라고 보면 된다.

## 컴퓨터로 계산하기

사실 위에 나온 숫자들은 모두 식 (10)을 적분해서 얻은 것이고, `scipy`를 쓰면 몇 줄이면 충분하다.

```python
import numpy as np
from scipy.integrate import quad

H0 = 67.4                 # km/s/Mpc
Om, Or = 0.315, 9.2e-5    # matter, radiation
OL = 1 - Om - Or          # flat universe: 식 (8)
c = 299792.458            # km/s

hubble_time = 977.8 / H0  # 1/H0, Gyr
hubble_dist = c / H0      # c/H0, Mpc


def E(z):
    """식 (10)"""
    return np.sqrt(Or * (1 + z)**4 + Om * (1 + z)**3 + OL)


def age(z):
    """식 (22): 그 redshift에서의 우주의 나이, Gyr"""
    return hubble_time * quad(lambda x: 1 / ((1 + x) * E(x)), z, np.inf)[0]


def comoving(z):
    """식 (25): comoving distance, Mpc"""
    return hubble_dist * quad(lambda x: 1 / E(x), 0, z)[0]


t0 = age(0)
print(f"1/H0 = {hubble_time:.2f} Gyr,  c/H0 = {hubble_dist:.0f} Mpc,  t0 = {t0:.2f} Gyr")
print()
print("     z       H(z)    age  lookback     D_C     D_A       D_L")
for z in [0.1, 0.5, 1, 2, 3, 6, 10, 1100]:
    d = comoving(z)
    print(f"{z:6g} {H0 * E(z):10.1f} {age(z):6.2f} {t0 - age(z):9.2f} {d:7.0f} {d / (1 + z):7.0f} {d * (1 + z):9.0f}")
print()
print(f"particle horizon = {comoving(np.inf):.0f} Mpc")
print(f"event horizon    = {hubble_dist * quad(lambda a: 1 / (a * a * np.sqrt(Or / a**4 + Om / a**3 + OL)), 1, np.inf)[0]:.0f} Mpc")
```

```text
1/H0 = 14.51 Gyr,  c/H0 = 4448 Mpc,  t0 = 13.79 Gyr

     z       H(z)    age  lookback     D_C     D_A       D_L
   0.1       70.8  12.44      1.35     434     395       478
   0.5       89.1   8.58      5.21    1951    1301      2927
     1      120.7   5.84      7.95    3401    1700      6802
     2      204.4   3.27     10.52    5311    1770     15934
     3      307.9   2.14     11.65    6505    1626     26018
     6      703.5   0.93     12.86    8421    1203     58948
    10     1383.4   0.47     13.32    9629     875    105922
  1100  1588692.7   0.00     13.79   13866      13  15266752

particle horizon = 14145 Mpc
event horizon    = 5114 Mpc
```

출력에서 $$H$$의 단위는 $$\mathrm{km\,s^{-1}\,Mpc^{-1}}$$, 시간은 Gyr, 거리는 Mpc이다. code에 나오는 `977.8`은 단위를 바꿔 주는 숫자인데, 1 Mpc을 km로, 10억 년을 초로 바꿔서 나누면 나온다. 같은 계산을 `astropy.cosmology`로 해 보아도 같은 값이 나온다.

표에서 읽어 낼 수 있는 것을 몇 가지 정리해 보면 다음과 같다.

- 나이 13.79 Gyr는 식 (20)에서 구한 138억 년과 같고, Planck 팀이 발표한 값과도 일치한다.
- angular diameter distance $$D_A$$는 $$z = 2$$에서 1770 Mpc이었다가 $$z = 3$$에서 1626 Mpc으로 줄어드는데, 위에서 이야기한 그대로다.
- CMB가 온 $$z = 1100$$까지의 comoving distance 13866 Mpc은 particle horizon 14145 Mpc의 98%이므로, CMB는 사실상 우리가 볼 수 있는 우주의 거의 끝에서 온다고 봐도 무관하다.

## 정리

- Friedmann equation (1)에 density가 줄어드는 법칙 (4)를 넣으면 식 (10)이 된다. 실제로 쓰는 것은 이 식이다.
- 두 항이 같아지는 때가 시대의 경계다. 식 (13)과 식 (14)다. 가속은 식 (17)에서 시작된다.
- component가 하나이면 식 (18), matter와 cosmological constant가 함께 있으면 식 (19)로 풀린다.
- 나이와 lookback time은 식 (22)와 식 (23), 거리는 식 (25)에서 시작해서 식 (27)로 간다.
- 볼 수 있는 범위의 끝은 식 (30)과 식 (31)이다.

## 참고 문서

- D. W. Hogg, [Distance measures in cosmology](https://arxiv.org/abs/astro-ph/9905116), 1999
- B. Ryden, *Introduction to Cosmology*, 2판
- D. Baumann, *Cosmology*
- Planck Collaboration, [Planck 2018 results. VI. Cosmological parameters](https://arxiv.org/abs/1807.06209)
