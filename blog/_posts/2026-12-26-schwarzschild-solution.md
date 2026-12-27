---
title: "Schwarzschild solution"
description: Vacuum field equation을 손으로 풀어서 얻는 metric
date: 2026-12-26 12:00:00 +0900
categories:
  - Astrophysics
math: true
---

Einstein field equation은 metric에 대한 nonlinear PDE 열 개라서 정확한 해가 드물다. 그 가운데 처음 나온 것이 Schwarzschild solution이다. 질량 하나가 가만히 놓여 있을 때 그 바깥의 spacetime을 적은 것으로, Karl Schwarzschild가 field equation이 발표된 지 몇 주 만에 전선에서 찾아냈다. 별과 행성의 바깥, 그리고 회전하지 않는 black hole이 이 해로 기술된다.

이 글에서는 가정 두 개에서 출발해 Christoffel symbol과 Ricci tensor를 모두 계산하고, field equation을 풀어서 metric을 얻는다. 중간 계산은 건너뛰지 않는다. 그다음 그 metric에서 time dilation과 orbit, horizon, 수성의 perihelion precession, light deflection을 차례로 끌어낸다.

## 전체 그림

유도를 시작하기 전에, 앞으로 나올 것들이 서로 어떤 관계인지부터 쭉 이야기해 두려고 한다. 이 글은 metric을 얻는 앞쪽 절반과 그 metric을 쓰는 뒤쪽 절반으로 나뉜다.

앞쪽 절반은 한 줄로 이어진다. 질량 바깥의 빈 공간에서는 field equation이 Ricci tensor가 0이라는 식이 된다. 여기에 static하고 spherically symmetric하다는 가정 두 개를 걸면 metric에는 모르는 함수가 $$\alpha(r)$$와 $$\beta(r)$$ 둘만 남는다. 그 metric에서 Christoffel symbol을, Christoffel symbol에서 Ricci tensor를 계산해서 0으로 놓으면 두 함수가 적분 상수 $$r_s$$ 하나만 남기고 정해지는데 이것이 Schwarzschild metric이고, 멀리서는 Newtonian gravity가 되어야 한다는 조건이 그 상수를 질량과 이어 준다.

| 단계 | 들어가는 것 | 나오는 것 |
|---|---|---|
| vacuum field equation | 질량 바깥에는 아무것도 없다 | 식 (3) |
| metric ansatz | static, spherically symmetric | 모르는 함수 둘, 식 (4) |
| Christoffel symbol과 Ricci tensor | metric의 미분 | 식 (8)~(17) |
| 방정식 풀기 | 식 (3) | Schwarzschild metric, 식 (22) |
| 상수의 뜻 | Newtonian limit | Schwarzschild radius, 식 (24) |

뒤쪽 절반은 반대로 식 (22) 하나에서 여러 갈래로 뻗어 나간다. 무엇의 움직임을 보는지에 따라 다른 결과가 나오는 것이다.

| 무엇을 보는가 | 결과 |
|---|---|
| 한 자리에 가만히 있는 시계 | time dilation, 식 (25) |
| 올라오는 빛의 진동수 | gravitational redshift, 식 (26) |
| 질량이 있는 입자의 orbit | effective potential과 ISCO, 식 (32), 식 (35) |
| 빛의 orbit | photon sphere, 식 (37) |
| 안으로 떨어지는 입자와 빛 | event horizon, 식 (39)~(42) |
| 거의 Newtonian인 타원 orbit | perihelion precession, 식 (49) |
| 스쳐 지나가는 빛 | light deflection, 식 (52) |

표기는 [Friedmann equation]({% post_url 2026-12-25-friedmann-equation %}), [Christoffel symbol]({% post_url 2026-12-26-christoffel-symbols %}) 글과 같다. metric signature는 $$(-,+,+,+)$$이고 coordinate는 $$x^\mu = (ct, r, \theta, \phi)$$이며, Greek index는 0부터 3까지 달리고 위와 아래에 같은 index가 나오면 더한다. 프라임은 $$r$$로 미분했다는 뜻이고, 문자 위의 점은 proper time $$\tau$$로 미분했다는 뜻이다.

## Vacuum field equation

cosmological constant를 뺀 field equation은 다음과 같다.

$$
R_{\mu\nu} - \frac{1}{2}\,R\,g_{\mu\nu} = \frac{8\pi G}{c^4}\,T_{\mu\nu}
\tag{1}
$$

양변에 $$g^{\mu\nu}$$를 곱해서 contract한다. 4차원에서 $$g^{\mu\nu} g_{\mu\nu} = 4$$이므로 왼쪽은 $$R - 2R = -R$$이다. 오른쪽의 trace를 $$T = g^{\mu\nu} T_{\mu\nu}$$라고 쓰면 $$R = -(8\pi G/c^4)\,T$$이고, 이것을 식 (1)에 다시 넣으면 같은 식이 다른 모양이 된다.

$$
R_{\mu\nu} = \frac{8\pi G}{c^4} \left( T_{\mu\nu} - \frac{1}{2}\,T\,g_{\mu\nu} \right)
\tag{2}
$$

별의 바깥에는 matter가 없으므로 $$T_{\mu\nu} = 0$$이다. 풀어야 할 식은 이것이다.

<div class="box" markdown="1">

$$
R_{\mu\nu} = 0
\tag{3}
$$

</div>

Ricci tensor가 0이라고 해서 spacetime이 flat한 것은 아니다. flat하다는 것은 Riemann tensor 전체가 0이라는 뜻이고, Ricci tensor는 그 일부만 contract한 것이다. 식 (3)은 matter가 없는 곳에서 curvature가 어떻게 퍼져 나가는지를 정한다.

## Metric ansatz

가정은 둘이다.

- **Static하다.** metric의 component가 $$t$$에 의존하지 않고, 시간을 뒤집어도 metric이 같다. 둘째 조건 때문에 $$dt\,dx^i$$ 꼴의 항이 없다.
- **Spherically symmetric하다.** 중심을 도는 회전에 대해 metric이 변하지 않는다. 그러면 각도 부분은 sphere의 metric에 $$r$$만의 함수를 곱한 꼴이어야 한다.

각도 부분에 곱해진 함수를 $$r^2$$이라고 부르기로 하면 그것이 coordinate $$r$$의 정의가 된다. 이렇게 잡은 $$r$$은 중심에서 잰 거리가 아니다. 그 coordinate 값을 가진 sphere의 넓이가 $$4\pi r^2$$이라는 뜻이다. 남은 자유는 time component와 radial component의 함수 둘이다.

$$
ds^2 = -e^{2\alpha(r)}\,c^2 dt^2 + e^{2\beta(r)}\,dr^2 + r^2 \left( d\theta^2 + \sin^2\theta\,d\phi^2 \right)
\tag{4}
$$

지수 함수로 쓴 것은 부호가 바뀌지 않게 하려는 것이고 계산도 편해진다. 미지 함수는 $$\alpha(r)$$와 $$\beta(r)$$ 둘이다. diagonal metric이고 component와 inverse metric은 다음과 같다.

$$
g_{00} = -e^{2\alpha}, \qquad g_{rr} = e^{2\beta}, \qquad g_{\theta\theta} = r^2, \qquad g_{\phi\phi} = r^2 \sin^2\theta
\tag{5}
$$

$$
g^{00} = -e^{-2\alpha}, \qquad g^{rr} = e^{-2\beta}, \qquad g^{\theta\theta} = \frac{1}{r^2}, \qquad g^{\phi\phi} = \frac{1}{r^2 \sin^2\theta}
$$

metric의 미분 가운데 0이 아닌 것은 다섯 개다.

$$
\begin{aligned}
\partial_r g_{00} &= -2\alpha' e^{2\alpha}, & \partial_r g_{rr} &= 2\beta' e^{2\beta}, & \partial_r g_{\theta\theta} &= 2r, \\[4pt]
\partial_r g_{\phi\phi} &= 2r \sin^2\theta, & \partial_\theta g_{\phi\phi} &= 2r^2 \sin\theta \cos\theta & &
\end{aligned}
\tag{6}
$$

## Christoffel symbol

diagonal metric에서는 Christoffel symbol이 세 줄로 정해진다. 유도는 Christoffel symbol 글에 있다. 아래 식 (7)에서는 같은 index가 되풀이되어도 더하지 않는다.

$$
\Gamma^\lambda_{\lambda\mu} = \frac{\partial_\mu g_{\lambda\lambda}}{2\,g_{\lambda\lambda}}, \qquad \Gamma^\lambda_{\mu\mu} = -\frac{\partial_\lambda g_{\mu\mu}}{2\,g_{\lambda\lambda}} \quad (\lambda \neq \mu), \qquad \Gamma^\lambda_{\mu\nu} = 0 \quad (\lambda \neq \mu \neq \nu \neq \lambda)
\tag{7}
$$

식 (6)의 미분 다섯 개를 차례로 넣는다. 먼저 $$\partial_r g_{00}$$에서 둘이 나온다.

$$
\Gamma^0_{0r} = \frac{\partial_r g_{00}}{2\,g_{00}} = \frac{-2\alpha' e^{2\alpha}}{-2 e^{2\alpha}} = \alpha', \qquad \Gamma^r_{00} = -\frac{\partial_r g_{00}}{2\,g_{rr}} = \frac{2\alpha' e^{2\alpha}}{2 e^{2\beta}} = \alpha' e^{2(\alpha - \beta)}
\tag{8}
$$

다음은 $$\partial_r g_{rr}$$에서 하나다.

$$
\Gamma^r_{rr} = \frac{\partial_r g_{rr}}{2\,g_{rr}} = \beta'
\tag{9}
$$

angular component를 $$r$$로 미분한 둘에서 넷이 나온다.

$$
\Gamma^r_{\theta\theta} = -\frac{\partial_r g_{\theta\theta}}{2\,g_{rr}} = -r e^{-2\beta}, \qquad \Gamma^r_{\phi\phi} = -\frac{\partial_r g_{\phi\phi}}{2\,g_{rr}} = -r e^{-2\beta} \sin^2\theta, \qquad \Gamma^\theta_{r\theta} = \Gamma^\phi_{r\phi} = \frac{1}{r}
\tag{10}
$$

마지막 미분에서 나오는 둘은 sphere의 것이다.

$$
\Gamma^\theta_{\phi\phi} = -\frac{\partial_\theta g_{\phi\phi}}{2\,g_{\theta\theta}} = -\sin\theta \cos\theta, \qquad \Gamma^\phi_{\theta\phi} = \frac{\partial_\theta g_{\phi\phi}}{2\,g_{\phi\phi}} = \cot\theta
\tag{11}
$$

0이 아닌 component는 아홉 개다. Ricci tensor를 계산할 때는 upper index와 lower index 하나를 contract한 것이 자주 나오므로 미리 구해 둔다.

$$
\Gamma^\lambda_{\lambda r} = \Gamma^0_{0r} + \Gamma^r_{rr} + \Gamma^\theta_{\theta r} + \Gamma^\phi_{\phi r} = \alpha' + \beta' + \frac{2}{r}, \qquad \Gamma^\lambda_{\lambda\theta} = \Gamma^\phi_{\phi\theta} = \cot\theta, \qquad \Gamma^\lambda_{\lambda 0} = \Gamma^\lambda_{\lambda\phi} = 0
\tag{12}
$$

## Ricci tensor

Ricci tensor는 Christoffel symbol의 미분 두 항과 곱 두 항으로 이루어진다.

$$
R_{\mu\nu} = \partial_\lambda \Gamma^\lambda_{\mu\nu} - \partial_\nu \Gamma^\lambda_{\mu\lambda} + \Gamma^\lambda_{\lambda\sigma} \Gamma^\sigma_{\mu\nu} - \Gamma^\lambda_{\nu\sigma} \Gamma^\sigma_{\mu\lambda}
\tag{13}
$$

component마다 네 항을 따로 계산해서 더한다. 무엇에도 $$t$$와 $$\phi$$ 의존성이 없으므로 $$\partial_0$$과 $$\partial_\phi$$가 붙은 항은 모두 0이다.

**Time component.** lower index가 둘 다 0인 Christoffel symbol은 $$\Gamma^r_{00}$$뿐이다.

$$
\begin{aligned}
\partial_\lambda \Gamma^\lambda_{00} &= \partial_r \left( \alpha' e^{2(\alpha - \beta)} \right) = \left[ \alpha'' + 2\alpha' \left( \alpha' - \beta' \right) \right] e^{2(\alpha - \beta)} \\[4pt]
\partial_0 \Gamma^\lambda_{0\lambda} &= 0 \\[4pt]
\Gamma^\lambda_{\lambda\sigma} \Gamma^\sigma_{00} &= \Gamma^\lambda_{\lambda r}\,\Gamma^r_{00} = \left( \alpha' + \beta' + \frac{2}{r} \right) \alpha' e^{2(\alpha - \beta)} \\[4pt]
\Gamma^\lambda_{0\sigma} \Gamma^\sigma_{0\lambda} &= \Gamma^0_{0r}\,\Gamma^r_{00} + \Gamma^r_{00}\,\Gamma^0_{0r} = 2\alpha'^2 e^{2(\alpha - \beta)}
\end{aligned}
$$

첫째와 셋째를 더하고 넷째를 빼면 $$\alpha'^2$$은 $$2 + 1 - 2 = 1$$개, $$\alpha'\beta'$$은 $$-2 + 1 = -1$$개가 남는다.

$$
R_{00} = e^{2(\alpha - \beta)} \left[ \alpha'' + \alpha'^2 - \alpha'\beta' + \frac{2\alpha'}{r} \right]
\tag{14}
$$

**Radial component.** 이번에는 미분 두 항이 모두 살아 있다. 둘째 항에는 식 (12)를 쓴다.

$$
\begin{aligned}
\partial_\lambda \Gamma^\lambda_{rr} &= \partial_r \Gamma^r_{rr} = \beta'' \\[4pt]
\partial_r \Gamma^\lambda_{r\lambda} &= \partial_r \left( \alpha' + \beta' + \frac{2}{r} \right) = \alpha'' + \beta'' - \frac{2}{r^2} \\[4pt]
\Gamma^\lambda_{\lambda\sigma} \Gamma^\sigma_{rr} &= \Gamma^\lambda_{\lambda r}\,\Gamma^r_{rr} = \left( \alpha' + \beta' + \frac{2}{r} \right) \beta' \\[4pt]
\Gamma^\lambda_{r\sigma} \Gamma^\sigma_{r\lambda} &= \left( \Gamma^0_{0r} \right)^2 + \left( \Gamma^r_{rr} \right)^2 + \left( \Gamma^\theta_{r\theta} \right)^2 + \left( \Gamma^\phi_{r\phi} \right)^2 = \alpha'^2 + \beta'^2 + \frac{2}{r^2}
\end{aligned}
$$

부호대로 모으면 $$\beta''$$과 $$\beta'^2$$과 $$2/r^2$$이 지워진다.

$$
R_{rr} = -\alpha'' - \alpha'^2 + \alpha'\beta' + \frac{2\beta'}{r}
\tag{15}
$$

**Angular component.** 넷째 항에서는 $$\lambda$$와 $$\sigma$$가 $$(r, \theta)$$, $$(\theta, r)$$, $$(\phi, \phi)$$인 세 경우가 남는다.

$$
\begin{aligned}
\partial_\lambda \Gamma^\lambda_{\theta\theta} &= \partial_r \left( -r e^{-2\beta} \right) = \left( 2r\beta' - 1 \right) e^{-2\beta} \\[4pt]
\partial_\theta \Gamma^\lambda_{\theta\lambda} &= \partial_\theta \cot\theta = -\frac{1}{\sin^2\theta} \\[4pt]
\Gamma^\lambda_{\lambda\sigma} \Gamma^\sigma_{\theta\theta} &= \Gamma^\lambda_{\lambda r}\,\Gamma^r_{\theta\theta} = -\left( r\alpha' + r\beta' + 2 \right) e^{-2\beta} \\[4pt]
\Gamma^\lambda_{\theta\sigma} \Gamma^\sigma_{\theta\lambda} &= 2\,\Gamma^r_{\theta\theta}\,\Gamma^\theta_{r\theta} + \left( \Gamma^\phi_{\theta\phi} \right)^2 = -2 e^{-2\beta} + \cot^2\theta
\end{aligned}
$$

각도가 들어간 두 항은 $$1/\sin^2\theta - \cot^2\theta = 1$$로 합쳐져서 $$\theta$$가 사라진다.

$$
R_{\theta\theta} = e^{-2\beta} \left[ r \left( \beta' - \alpha' \right) - 1 \right] + 1
\tag{16}
$$

같은 계산을 $$\phi\phi$$ component에 하면 전체에 $$\sin^2\theta$$가 곱해질 뿐이다. off-diagonal component는 모두 0이다.

$$
R_{\phi\phi} = \sin^2\theta\,R_{\theta\theta}, \qquad R_{\mu\nu} = 0 \quad (\mu \neq \nu)
\tag{17}
$$

열 개였던 식 (3)이 $$\alpha$$와 $$\beta$$에 대한 ODE 세 개로 줄었다.

## 방정식 풀기

식 (14)와 (15)는 대괄호 안이 거의 같고 부호만 반대다. 식 (14)에 $$e^{2(\beta - \alpha)}$$를 곱해서 식 (15)와 더하면 2계 미분이 모두 지워진다.

$$
e^{2(\beta - \alpha)} R_{00} + R_{rr} = \frac{2}{r} \left( \alpha' + \beta' \right) = 0
\tag{18}
$$

그러므로 $$\alpha + \beta$$는 상수다. 그 상수를 $$C$$라고 하면 식 (4)의 첫 항은 $$-e^{2C} e^{-2\beta} c^2 dt^2$$이 된다. time coordinate를 $$t \to e^{-C} t$$로 다시 잡으면 $$e^{2C}$$이 사라지므로, 상수는 0으로 두어도 된다.

$$
\beta = -\alpha
\tag{19}
$$

이것을 식 (16)에 넣는다. 대괄호 안은 $$-2r\alpha' - 1$$이 되고, 식 전체는 완전 미분 하나로 쓸 수 있다.

$$
R_{\theta\theta} = 1 - e^{2\alpha} \left( 2r\alpha' + 1 \right) = 1 - \frac{d}{dr} \left( r e^{2\alpha} \right) = 0
\tag{20}
$$

한 번 적분하면 $$r e^{2\alpha} = r - r_s$$이다. 적분 상수를 $$-r_s$$라고 썼다.

$$
e^{2\alpha} = 1 - \frac{r_s}{r}
\tag{21}
$$

식 (18)과 (20)만 썼으므로 식 (14)가 따로 성립하는지 확인해야 한다. 식 (19)를 넣으면 식 (14)의 대괄호는 $$\alpha'' + 2\alpha'^2 + 2\alpha'/r$$이고, 이것은 $$r e^{2\alpha}$$를 두 번 미분한 것에 비례한다.

$$
\frac{d^2}{dr^2} \left( r e^{2\alpha} \right) = 2r e^{2\alpha} \left[ \alpha'' + 2\alpha'^2 + \frac{2\alpha'}{r} \right]
$$

식 (20)에서 한 번 미분한 것이 1이므로 두 번 미분한 것은 0이다. 세 식이 모두 풀렸고, 이것이 **Schwarzschild metric**이다.

<div class="box" markdown="1">

$$
ds^2 = -\left( 1 - \frac{r_s}{r} \right) c^2 dt^2 + \left( 1 - \frac{r_s}{r} \right)^{-1} dr^2 + r^2 \left( d\theta^2 + \sin^2\theta\,d\phi^2 \right)
\tag{22}
$$

</div>

함수 둘이 상수 하나로 줄었다. 멀리 가면 괄호가 1이 되어 flat spacetime으로 돌아간다. static이라는 가정은 사실 필요 없다. spherically symmetric하기만 하면 vacuum solution은 식 (22)뿐이라는 것이 Birkhoff theorem이다. 별이 spherical symmetry를 지키면서 맥동하거나 붕괴해도 바깥의 metric은 변하지 않는다.

## 상수의 뜻

적분 상수 $$r_s$$는 field equation만으로는 정해지지 않는다. 멀리서 Newtonian gravity와 맞추어야 한다. 가만히 놓인 입자의 geodesic equation에서 radial component는 다음과 같다. 입자의 속도가 느리면 $$dx^0/d\tau \approx c$$이다.

$$
\frac{d^2 r}{d\tau^2} = -\Gamma^r_{00} \left( \frac{dx^0}{d\tau} \right)^2 \approx -c^2\,\Gamma^r_{00}
\tag{23}
$$

식 (21)을 미분하면 $$2\alpha' e^{2\alpha} = r_s/r^2$$이다. 식 (8)에 넣으면 $$\Gamma^r_{00}$$이 나온다.

$$
\Gamma^r_{00} = \alpha' e^{4\alpha} = \frac{r_s}{2r^2} \left( 1 - \frac{r_s}{r} \right) \approx \frac{r_s}{2r^2}
$$

먼 곳에서 식 (23)은 $$\ddot{r} = -c^2 r_s/(2r^2)$$이다. 질량 $$M$$이 만드는 Newtonian gravitational acceleration $$-GM/r^2$$과 같으려면 상수는 하나로 정해진다.

<div class="box" markdown="1">

$$
r_s = \frac{2GM}{c^2}
\tag{24}
$$

</div>

이 길이를 **Schwarzschild radius**라고 한다. 질량에 비례하고, 태양 질량에 약 3 km다.

| 천체 | 질량 | $$r_s$$ | 실제 반지름 $$R$$ | $$r_s/R$$ |
|---|---|---|---|---|
| 지구 | $$6.0 \times 10^{24}$$ kg | 8.9 mm | 6,378 km | $$1.4 \times 10^{-9}$$ |
| 태양 | $$1\,M_\odot$$ | 2.95 km | 695,700 km | $$4.2 \times 10^{-6}$$ |
| neutron star | $$1.4\,M_\odot$$ | 4.1 km | 약 12 km | 약 0.3 |
| Sgr A* | $$4.3 \times 10^6\,M_\odot$$ | 1,270만 km | 표면 없음 | |

식 (22)는 vacuum solution이므로 별의 바깥에서만 맞는다. 지구와 태양에서는 $$r_s$$가 표면보다 한참 안쪽에 있어서 식 (22)의 괄호가 0이 되는 곳에 닿을 수 없다. 표가 보여 주는 것은 general relativity의 보정이 $$r_s/r$$의 크기라는 점이다. 태양계에서는 백만분의 일 수준이고 neutron star에서는 Newtonian gravity를 쓸 수 없다.

## 시계와 자

coordinate $$t$$와 $$r$$이 재는 것과 관측자가 재는 것은 다르다. 식 (22)에서 바로 읽을 수 있다.

**시간.** 한 자리에 가만히 있는 관측자는 $$dr = d\theta = d\phi = 0$$이고, 그 시계가 재는 proper time은 $$ds^2 = -c^2 d\tau^2$$에서 나온다.

$$
d\tau = \sqrt{1 - \frac{r_s}{r}}\;dt
\tag{25}
$$

coordinate time $$t$$는 무한히 먼 곳의 시계가 재는 시간이다. 질량에 가까운 시계일수록 느리게 간다. 지구 표면의 시계는 먼 곳의 시계보다 $$7.0 \times 10^{-10}$$만큼 느려서 1년에 0.022초 뒤진다.

**빛의 진동수.** metric이 static하므로 빛의 마루가 $$r_e$$에서 먼 곳까지 가는 데 걸리는 coordinate time은 마루마다 같다. 그러니 마루 사이의 coordinate time 간격은 보낼 때와 받을 때가 같고, proper time 간격만 식 (25)에 따라 다르다. 먼 곳에서 받은 빛의 redshift는 다음과 같다.

$$
1 + z = \frac{\lambda_{\mathrm{obs}}}{\lambda_{\mathrm{emit}}} = \left( 1 - \frac{r_s}{r_e} \right)^{-1/2} \approx 1 + \frac{GM}{c^2 r_e}
\tag{26}
$$

태양 표면에서 나온 빛은 $$z \approx 2.1 \times 10^{-6}$$이다.

**거리.** 같은 시각에 지름 방향으로 잰 proper distance는 coordinate 차이보다 길다.

$$
d\ell = \frac{dr}{\sqrt{1 - r_s/r}}
\tag{27}
$$

이것은 닫힌 꼴로 적분된다. coordinate $$r_s$$에서 $$r$$까지의 proper distance는 다음과 같다.

$$
\ell(r) = \sqrt{r \left( r - r_s \right)} + r_s \ln \left( \sqrt{\frac{r}{r_s}} + \sqrt{\frac{r}{r_s} - 1} \right)
\tag{28}
$$

미분해서 식 (27)이 되는지 확인할 수 있다. 식 (27)의 분모는 $$r_s$$에서 0이 되지만 적분은 유한하다.

## Orbit

입자의 orbit은 geodesic이다. 방정식을 직접 푸는 대신 보존량을 찾는다. 4-velocity를 $$u^\mu = dx^\mu/d\tau$$라고 쓰고, index를 내린 $$u_\mu = g_{\mu\nu} u^\nu$$가 어떻게 변하는지 본다.

$$
\frac{du_\mu}{d\tau} = \partial_\rho g_{\mu\nu}\,u^\rho u^\nu + g_{\mu\nu}\,\frac{du^\nu}{d\tau}
$$

둘째 항에 geodesic equation $$du^\nu/d\tau = -\Gamma^\nu_{\rho\sigma} u^\rho u^\sigma$$를 넣고 Christoffel symbol을 metric의 미분으로 쓴다.

$$
g_{\mu\nu}\,\frac{du^\nu}{d\tau} = -\frac{1}{2} \left( \partial_\rho g_{\mu\sigma} + \partial_\sigma g_{\mu\rho} - \partial_\mu g_{\rho\sigma} \right) u^\rho u^\sigma = -\partial_\rho g_{\mu\sigma}\,u^\rho u^\sigma + \frac{1}{2}\,\partial_\mu g_{\rho\sigma}\,u^\rho u^\sigma
$$

첫 항은 앞의 식의 첫 항과 지워진다.

$$
\frac{du_\mu}{d\tau} = \frac{1}{2}\,\partial_\mu g_{\rho\sigma}\,u^\rho u^\sigma
\tag{29}
$$

metric이 어떤 coordinate에 의존하지 않으면 그 coordinate의 $$u_\mu$$가 보존된다. Schwarzschild metric은 $$t$$와 $$\phi$$에 의존하지 않으므로 보존량이 둘이다. spherically symmetric하므로 orbit은 한 평면 위에 있고, 그 평면을 $$\theta = \pi/2$$로 잡는다.

$$
\varepsilon \equiv -\frac{u_0}{c} = \left( 1 - \frac{r_s}{r} \right) \frac{dt}{d\tau}, \qquad L \equiv u_\phi = r^2\,\frac{d\phi}{d\tau}
\tag{30}
$$

여기서 $$\varepsilon$$은 입자의 energy를 rest energy $$mc^2$$으로 나눈 것이고, $$L$$은 단위 질량당 angular momentum이다. 세 번째 식은 4-velocity의 크기가 $$g_{\mu\nu} u^\mu u^\nu = -c^2$$이라는 조건이다.

$$
-\left( 1 - \frac{r_s}{r} \right) c^2\,\dot{t}^2 + \left( 1 - \frac{r_s}{r} \right)^{-1} \dot{r}^2 + r^2 \dot{\phi}^2 = -c^2
\tag{31}
$$

식 (30)으로 $$\dot{t}$$와 $$\dot{\phi}$$를 지우고 $$(1 - r_s/r)$$을 곱한다.

$$
-c^2 \varepsilon^2 + \dot{r}^2 + \left( 1 - \frac{r_s}{r} \right) \frac{L^2}{r^2} = -c^2 \left( 1 - \frac{r_s}{r} \right)
$$

정리하면 1차원 운동의 energy conservation과 같은 꼴이다.

<div class="box" markdown="1">

$$
\frac{\dot{r}^2}{c^2} = \varepsilon^2 - U(r), \qquad U(r) = \left( 1 - \frac{r_s}{r} \right) \left( 1 + \frac{L^2}{c^2 r^2} \right)
\tag{32}
$$

</div>

이 $$U$$가 **effective potential**이다. 입자는 $$\varepsilon^2 \geq U$$인 곳에서만 움직인다. 괄호를 풀면 Newtonian mechanics와 무엇이 다른지 보인다.

$$
U(r) = 1 - \frac{r_s}{r} + \frac{L^2}{c^2 r^2} - \frac{r_s L^2}{c^2 r^3}
\tag{33}
$$

첫 항은 rest energy, 둘째는 gravity, 셋째는 centrifugal barrier이다. 여기까지는 Newtonian mechanics의 effective potential $$-GM/r + L^2/2r^2$$에 $$2/c^2$$을 곱하고 1을 더한 것과 같다. 넷째 항이 general relativity에서 새로 생긴 것이다. $$r^{-3}$$에 비례하는 인력이라서 가까이 가면 centrifugal barrier를 이긴다.

circular orbit은 $$U$$가 극값인 곳, 곧 $$dU/dr = 0$$인 곳이다.

$$
\frac{dU}{dr} = \frac{r_s}{r^2} - \frac{2L^2}{c^2 r^3} + \frac{3 r_s L^2}{c^2 r^4} = 0
$$

양변에 $$r^4$$을 곱하면 $$r$$의 이차 방정식 $$r_s r^2 - (2L^2/c^2)\,r + 3 r_s L^2/c^2 = 0$$이다.

$$
r_\pm = \frac{L^2}{c^2 r_s} \left[ 1 \pm \sqrt{1 - \frac{3 c^2 r_s^2}{L^2}} \right]
\tag{34}
$$

바깥쪽 $$r_+$$가 극소라서 stable circular orbit이고, 안쪽 $$r_-$$는 극대라서 unstable하다. angular momentum이 크면 $$r_+ \approx 2L^2/(c^2 r_s) = L^2/GM$$이 되어 Newtonian mechanics의 circular orbit과 같다. Newtonian mechanics에는 없는 것이 둘 있다. 하나는 unstable circular orbit $$r_-$$이고, 다른 하나는 근호 안이 음수가 되면 circular orbit이 아예 없다는 것이다. 그 경계는 $$L = \sqrt{3}\,c\,r_s$$이고 이때 두 근이 만난다.

$$
r_{\mathrm{ISCO}} = 3 r_s = \frac{6GM}{c^2}
\tag{35}
$$

이것이 **innermost stable circular orbit**(ISCO)다. 이보다 안쪽에서는 circular orbit을 유지할 수 없고 나선을 그리며 떨어진다. 식 (32)에 넣으면 이 orbit에서 $$U = (2/3)(4/3) = 8/9$$이다.

$$
\varepsilon_{\mathrm{ISCO}} = \sqrt{\frac{8}{9}} \approx 0.943
\tag{36}
$$

먼 곳에서 정지해 있던 matter는 $$\varepsilon = 1$$이다. 원반을 이루어 천천히 안쪽으로 들어가서 이 orbit에 이르기까지 rest energy의 5.7%를 내놓는다. 수소 핵융합이 0.7%이니 그 여덟 배다. black hole 주변의 accretion disk가 밝은 까닭이다.

{% include schwarzschild_potential.html %}

그림 1에서 angular momentum을 줄여 가면 파란 곡선의 골과 마루가 가까워지다가 $$r = 3r_s$$에서 만나 사라진다. 회색 점선은 같은 angular momentum의 Newtonian mechanics이다. Newtonian mechanics에서는 barrier가 끝없이 높아서 angular momentum이 조금이라도 있으면 중심에 닿을 수 없다. general relativity에서는 barrier의 높이가 유한해서, energy가 마루보다 높은 입자는 그대로 넘어간다.

빛에 대해서는 식 (31)의 오른쪽이 0이다. 같은 계산을 하면 effective potential이 $$(1 - r_s/r)/r^2$$에 비례하고, 극값은 angular momentum과 상관없이 한 곳에 있다.

$$
\frac{d}{dr} \left[ \frac{1}{r^2} \left( 1 - \frac{r_s}{r} \right) \right] = -\frac{2}{r^3} + \frac{3 r_s}{r^4} = 0 \quad \Longrightarrow \quad r = \frac{3}{2}\,r_s
\tag{37}
$$

빛이 원을 그리며 돌 수 있는 이 반지름을 **photon sphere**라고 한다. 극대라서 unstable하다.

## Horizon과 singularity

식 (22)는 두 곳에서 이상해진다. $$r = r_s$$에서는 time component가 0이 되고 radial component가 발산한다. $$r = 0$$에서는 time component가 발산한다. coordinate가 나빠서 그런 것인지 spacetime이 정말 이상한 것인지는 coordinate에 의존하지 않는 양을 봐야 안다. Ricci scalar는 vacuum이라서 0이므로, Riemann tensor를 자기 자신과 contract한 Kretschmann scalar를 쓴다.

$$
K \equiv R_{\mu\nu\rho\sigma} R^{\mu\nu\rho\sigma} = \frac{12\,r_s^2}{r^6}
\tag{38}
$$

이 값은 $$r = r_s$$에서 $$12/r_s^4$$으로 유한하다. 질량이 클수록 오히려 작다. 그러므로 $$r_s$$에서 metric이 발산하는 것은 coordinate 탓이다. $$r = 0$$에서는 $$K$$가 발산하고, 이곳이 진짜 singularity이다.

떨어지는 입자를 따라가 보면 같은 결론이 나온다. 먼 곳에서 정지해 있다가 지름 방향으로 떨어지는 입자는 $$\varepsilon = 1$$, $$L = 0$$이다. 식 (32)는 간단해진다.

$$
\frac{dr}{d\tau} = -c \sqrt{\frac{r_s}{r}}
\tag{39}
$$

변수를 분리해서 적분하면 $$r_0$$에서 $$r$$까지 가는 데 걸리는 proper time이다.

$$
\tau = \frac{2}{3c\sqrt{r_s}} \left( r_0^{3/2} - r^{3/2} \right)
\tag{40}
$$

이 시간은 $$r = r_s$$에서도 $$r = 0$$에서도 유한하다. 떨어지는 입자의 시계로는 $$r_s$$를 아무 일 없이 지나고, 그 뒤 $$2r_s/3c$$ 만에 중심에 닿는다. 태양 질량에서는 6.6마이크로초, Sgr A*에서는 28초다. 반면 coordinate time으로는 식 (30)과 (39)에서 다음과 같다.

$$
\frac{dt}{dr} = \frac{dt/d\tau}{dr/d\tau} = -\frac{1}{c} \sqrt{\frac{r}{r_s}} \left( 1 - \frac{r_s}{r} \right)^{-1}
\tag{41}
$$

이 식은 $$r \to r_s$$에서 $$(r - r_s)^{-1}$$처럼 발산하므로 적분하면 로그로 발산한다. 먼 곳의 관측자가 보기에는 입자가 $$r_s$$에 한없이 가까워질 뿐 넘어가지 않는다. 그 사이 입자가 내는 빛은 식 (26)에 따라 끝없이 붉어진다.

빛의 경로는 $$ds^2 = 0$$이다. 지름 방향으로는 다음과 같다.

$$
\frac{dr}{dt} = \pm c \left( 1 - \frac{r_s}{r} \right)
\tag{42}
$$

바깥으로 향하는 빛도 $$r = r_s$$에서 coordinate 속도가 0이 된다. 그 안쪽에서는 식 (22)의 처음 두 항의 부호가 뒤바뀌어 $$r$$이 시간 구실을 한다. 미래로 간다는 것이 곧 $$r$$이 줄어든다는 뜻이 되어, 안에서는 무엇도 밖으로 나올 수 없다. $$r = r_s$$인 면이 **event horizon**이다.

## Perihelion precession

Newtonian mechanics에서 묶인 orbit은 닫힌 타원이다. 식 (33)의 넷째 항 때문에 general relativity에서는 닫히지 않는다. orbit의 모양을 보려면 시간 대신 각도를 변수로 쓰고, $$u \equiv 1/r$$이라고 둔다. 식 (30)의 $$L$$을 쓰면 다음과 같다.

$$
\dot{r} = \frac{dr}{d\phi}\,\dot{\phi} = \frac{dr}{d\phi}\,\frac{L}{r^2} = -L\,\frac{du}{d\phi}
$$

이것을 식 (32)에 넣는다.

$$
L^2 \left( \frac{du}{d\phi} \right)^2 = c^2 \varepsilon^2 - \left( 1 - r_s u \right) \left( c^2 + L^2 u^2 \right)
\tag{43}
$$

양변을 $$\phi$$로 미분하면 모든 항에 $$du/d\phi$$가 곱해져 있다. 그것으로 나누고 $$2L^2$$으로 나눈다.

$$
\frac{d^2 u}{d\phi^2} = \frac{r_s c^2}{2L^2} + \frac{r_s}{2}\,u^2 - u + r_s u^2
$$

식 (24)로 $$r_s$$를 바꿔 쓰면 orbit equation이다.

$$
\frac{d^2 u}{d\phi^2} + u = \frac{GM}{L^2} + \frac{3GM}{c^2}\,u^2
\tag{44}
$$

마지막 항이 없으면 Newtonian mechanics의 식이고 해는 eccentricity가 $$e$$인 타원이다.

$$
u_0 = \frac{GM}{L^2} \left( 1 + e \cos\phi \right)
\tag{45}
$$

마지막 항은 태양계에서 나머지 항의 $$r_s/r$$배 정도로 작으므로 perturbation으로 다룬다. 해를 $$u = u_0 + u_1$$이라고 쓰고 작은 항에는 $$u_0$$을 넣는다.

$$
\frac{d^2 u_1}{d\phi^2} + u_1 = \frac{3GM}{c^2}\,u_0^2 = \frac{3 (GM)^3}{c^2 L^4} \left( 1 + 2e \cos\phi + e^2 \cos^2\phi \right)
\tag{46}
$$

오른쪽의 세 항 가운데 첫째와 셋째는 $$u_1$$에 유한한 크기의 변화만 준다. 가운데 항은 다르다. 왼쪽의 고유 진동수와 같은 진동수로 밀기 때문에 resonance가 일어나고, 그 응답은 $$\phi$$에 비례해서 커진다. 방정식 $$y'' + y = \cos\phi$$의 특수해가 $$y = \tfrac{1}{2}\phi \sin\phi$$라는 것을 쓰면 된다.

$$
u_1 \simeq \frac{3 (GM)^3}{c^2 L^4}\,e\,\phi \sin\phi
\tag{47}
$$

이것을 식 (45)에 더한다. 작은 수 $$\delta \equiv 3(GM)^2/(c^2 L^2)$$에 대해 $$\cos\phi + \delta\,\phi \sin\phi \approx \cos\left[ (1 - \delta)\phi \right]$$이므로 한 식으로 묶인다.

$$
u \simeq \frac{GM}{L^2} \left\{ 1 + e \cos\left[ \left( 1 - \delta \right) \phi \right] \right\}, \qquad \delta = \frac{3 (GM)^2}{c^2 L^2}
\tag{48}
$$

perihelion은 코사인이 1인 곳이다. 한 perihelion에서 다음 perihelion까지 $$\phi$$는 $$2\pi$$가 아니라 $$2\pi/(1 - \delta)$$만큼 가야 한다. 한 바퀴마다 남는 각이 perihelion precession이다.

$$
\Delta\phi = \frac{2\pi}{1 - \delta} - 2\pi \approx 2\pi\delta = \frac{6\pi (GM)^2}{c^2 L^2}
$$

Newtonian mechanics의 타원에서 $$L^2 = GM a (1 - e^2)$$이고 $$a$$는 semi-major axis이다.

<div class="box" markdown="1">

$$
\Delta\phi = \frac{6\pi GM}{c^2 a \left( 1 - e^2 \right)}
\tag{49}
$$

</div>

수성은 $$a = 5.79 \times 10^{10}$$ m, $$e = 0.2056$$이다. 넣으면 한 바퀴에 0.1035″이고, 공전 주기가 88일이라 100년에 415바퀴를 돌므로 100년에 43.0″다. 다른 행성의 인력을 모두 계산하고도 Newtonian mechanics로 설명되지 않던 수성의 perihelion precession이 꼭 이만큼이다. 식 (44)를 perturbation 없이 수치로 적분해도 식 (49)와 0.1% 안에서 같다.

## Light deflection

빛에서는 식 (43)의 마지막 괄호에 $$c^2$$이 없고, 그래서 식 (44)에서 $$GM/L^2$$ 항이 빠진다.

$$
\frac{d^2 u}{d\phi^2} + u = \frac{3}{2}\,r_s u^2
\tag{50}
$$

오른쪽이 없으면 해는 직선이다. 중심에서 $$b$$만큼 떨어져 지나가는 직선은 $$u_0 = \sin\phi/b$$이다. 앞에서처럼 작은 항에 $$u_0$$을 넣는다.

$$
\frac{d^2 u_1}{d\phi^2} + u_1 = \frac{3 r_s}{2b^2} \sin^2\phi \quad \Longrightarrow \quad u_1 = \frac{r_s}{2b^2} \left( 1 + \cos^2\phi \right)
\tag{51}
$$

특수해는 넣어서 확인할 수 있다. 빛이 아주 멀리 간 곳은 $$u = 0$$인 곳이다. 직선이라면 $$\phi = 0$$과 $$\phi = \pi$$인데, 이제는 조금 어긋나서 $$\phi = -\eta$$와 $$\phi = \pi + \eta$$가 된다. 작은 각 $$\eta$$에 대해 $$\sin\phi \approx -\eta$$, $$\cos^2\phi \approx 1$$이다.

$$
u(-\eta) \approx -\frac{\eta}{b} + \frac{r_s}{b^2} = 0 \quad \Longrightarrow \quad \eta = \frac{r_s}{b}
$$

들어올 때와 나갈 때 한 번씩 꺾이므로 전체 휘어진 각은 그 두 배다.

<div class="box" markdown="1">

$$
\Delta = 2\eta = \frac{2 r_s}{b} = \frac{4GM}{c^2 b}
\tag{52}
$$

</div>

태양의 가장자리를 스치는 별빛은 $$b = R_\odot$$이고 1.75″ 휜다. 1919년의 일식 관측이 이 값을 확인했다. Newtonian mechanics에서 빛을 입자로 보고 계산하면 꼭 절반인 0.87″가 나온다. 나머지 절반은 식 (22)의 공간 부분이 휘어 있어서 생긴다.

## 컴퓨터로 검산하기

식 (14)부터 (17)까지와 식 (38)은 `sympy`로 확인할 수 있다. 이번에는 Kretschmann scalar 때문에 Riemann tensor까지 계산한다.

```python
import sympy as sp

t, r, th, ph, c = sp.symbols("t r theta phi c", positive=True)
A = sp.Function("alpha")(r)
B = sp.Function("beta")(r)
x = [t, r, th, ph]
N = range(4)


def curvature(g):
    """metric에서 Ricci tensor와 Riemann tensor를 구한다. x^0 = ct."""
    gi = g.inv()

    def d(f, m):
        return sp.diff(f, t) / c if m == 0 else sp.diff(f, x[m])

    Gam = [[[sum(gi[l, s] * (d(g[s, m], n) + d(g[s, n], m) - d(g[m, n], s)) for s in N) / 2
             for n in N] for m in N] for l in N]

    def riemann(l, s, m, n):  # R^l_{s m n}
        return (d(Gam[l][s][n], m) - d(Gam[l][s][m], n)
                + sum(Gam[l][m][k] * Gam[k][s][n] - Gam[l][n][k] * Gam[k][s][m] for k in N))

    Riem = [[[[sp.simplify(riemann(l, s, m, n)) for n in N] for m in N] for s in N] for l in N]
    Ric = sp.Matrix(4, 4, lambda s, n: sp.simplify(sum(Riem[l][s][l][n] for l in N)))
    return gi, Gam, Riem, Ric


# 식 (4): static하고 spherically symmetric한 metric
g = sp.diag(-sp.exp(2 * A), sp.exp(2 * B), r**2, r**2 * sp.sin(th)**2)
gi, Gam, Riem, Ric = curvature(g)

print("R_00 e^(2β-2α) =", sp.expand(sp.simplify(Ric[0, 0] * sp.exp(2 * B - 2 * A))))
print("R_rr           =", sp.expand(Ric[1, 1]))
print("R_θθ           =", sp.expand(Ric[2, 2]))
print("R_φφ / R_θθ    =", sp.simplify(Ric[3, 3] / Ric[2, 2]))
print("off-diagonal component = 0 :", all(Ric[m, n] == 0 for m in N for n in N if m != n))

# 식 (22): Schwarzschild solution을 넣으면 Ricci tensor가 사라진다
rs = sp.symbols("r_s", positive=True)
f = 1 - rs / r
g = sp.diag(-f, 1 / f, r**2, r**2 * sp.sin(th)**2)
gi, Gam, Riem, Ric = curvature(g)
print("R_μν = 0       :", Ric == sp.zeros(4, 4))

# Kretschmann scalar: Riemann tensor를 자기 자신과 contract한 것
low = [[[[sum(g[l, k] * Riem[k][s][m][n] for k in N) for n in N] for m in N] for s in N] for l in N]
K = sum(low[l][s][m][n] * gi[l, l] * gi[s, s] * gi[m, m] * gi[n, n] * low[l][s][m][n]
        for l in N for s in N for m in N for n in N)
print("K              =", sp.simplify(K))
```

```text
R_00 e^(2β-2α) = Derivative(alpha(r), r)**2 - Derivative(alpha(r), r)*Derivative(beta(r), r) + Derivative(alpha(r), (r, 2)) + 2*Derivative(alpha(r), r)/r
R_rr           = -Derivative(alpha(r), r)**2 + Derivative(alpha(r), r)*Derivative(beta(r), r) - Derivative(alpha(r), (r, 2)) + 2*Derivative(beta(r), r)/r
R_θθ           = -r*exp(-2*beta(r))*Derivative(alpha(r), r) + r*exp(-2*beta(r))*Derivative(beta(r), r) + 1 - exp(-2*beta(r))
R_φφ / R_θθ    = sin(theta)**2
off-diagonal component = 0 : True
R_μν = 0       : True
K              = 12*r_s**2/r**6
```

처음 세 줄이 식 (14), (15), (16)이고 마지막 줄이 식 (38)이다.

## 정리

- matter가 없는 곳의 field equation은 식 (3)이다. static하고 spherically symmetric하다는 가정이 metric을 함수 둘로 줄이고, 식 (18)과 (20)이 그것을 상수 하나로 줄인다.
- 그 상수는 Newtonian gravity와 맞추어 식 (24)로 정해진다. general relativity의 보정은 어디서나 $$r_s/r$$의 크기다.
- orbit은 effective potential 식 (33)으로 정해지고, Newtonian mechanics와 다른 것은 마지막 항 하나다. 여기서 innermost stable circular orbit 식 (35)와 perihelion precession 식 (49)가 나온다.
- $$r = r_s$$에서 metric이 발산하는 것은 coordinate 탓이고, curvature가 발산하는 곳은 $$r = 0$$뿐이다.

## 참고 문서

- K. Schwarzschild, Über das Gravitationsfeld eines Massenpunktes nach der Einsteinschen Theorie, Sitzungsberichte der Königlich Preussischen Akademie der Wissenschaften, 189 (1916). [영어 번역](https://arxiv.org/abs/physics/9905030)
- S. M. Carroll, [Lecture Notes on General Relativity](https://arxiv.org/abs/gr-qc/9712019), 7장
- B. Schutz, *A First Course in General Relativity*
