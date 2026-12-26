---
title: "슈바르츠실트 해"
description: 진공의 장방정식을 손으로 풀어서 얻는 계량
date: 2026-12-26 12:00:00 +0900
categories:
  - Astrophysics
math: true
---

아인슈타인 장방정식은 계량에 대한 비선형 편미분 방정식 열 개라서 정확한 해가 드물다. 그 가운데 처음 나온 것이 슈바르츠실트 해다. 질량 하나가 가만히 놓여 있을 때 그 바깥의 시공간을 적은 것으로, 카를 슈바르츠실트가 장방정식이 발표된 지 몇 주 만에 전선에서 찾아냈다. 별과 행성의 바깥, 그리고 회전하지 않는 블랙홀이 이 해로 기술된다.

이 글에서는 가정 두 개에서 출발해 크리스토펠 기호와 리치 텐서를 모두 계산하고, 장방정식을 풀어서 계량을 얻는다. 중간 계산은 건너뛰지 않는다. 그다음 그 계량에서 시간 지연과 궤도, 지평선, 수성의 근일점 이동, 빛의 휘어짐을 차례로 끌어낸다.

약속은 [프리드만 방정식]({% post_url 2026-12-25-friedmann-equation %}), [크리스토펠 기호]({% post_url 2026-12-26-christoffel-symbols %}) 글과 같다.

- 계량의 부호는 $$(-,+,+,+)$$이고 좌표는 $$x^\mu = (ct, r, \theta, \phi)$$이다.
- 그리스 문자 첨자는 0부터 3까지 달리고, 위와 아래에 같은 첨자가 나오면 더한다.
- 프라임은 $$r$$로 미분했다는 뜻이다. 곧 $$\alpha' = d\alpha/dr$$이다.
- 문자 위의 점은 고유 시간 $$\tau$$로 미분했다는 뜻이다.

## 진공의 장방정식

우주 상수를 뺀 장방정식은 다음과 같다.

$$
R_{\mu\nu} - \frac{1}{2}\,R\,g_{\mu\nu} = \frac{8\pi G}{c^4}\,T_{\mu\nu}
\tag{1}
$$

양변에 $$g^{\mu\nu}$$를 곱해서 축약한다. 4차원에서 $$g^{\mu\nu} g_{\mu\nu} = 4$$이므로 왼쪽은 $$R - 2R = -R$$이다. 오른쪽의 축약을 $$T = g^{\mu\nu} T_{\mu\nu}$$라고 쓰면 $$R = -(8\pi G/c^4)\,T$$이고, 이것을 식 (1)에 다시 넣으면 같은 식이 다른 모양이 된다.

$$
R_{\mu\nu} = \frac{8\pi G}{c^4} \left( T_{\mu\nu} - \frac{1}{2}\,T\,g_{\mu\nu} \right)
\tag{2}
$$

별의 바깥에는 물질이 없으므로 $$T_{\mu\nu} = 0$$이다. 풀어야 할 식은 이것이다.

$$
R_{\mu\nu} = 0
\tag{3}
$$

리치 텐서가 0이라고 해서 시공간이 평탄한 것은 아니다. 평탄하다는 것은 리만 텐서 전체가 0이라는 뜻이고, 리치 텐서는 그 일부만 축약한 것이다. 식 (3)은 물질이 없는 곳에서 곡률이 어떻게 퍼져 나가는지를 정한다.

## 정적이고 구대칭인 계량

가정은 둘이다.

- **정적이다.** 계량의 성분이 $$t$$에 의존하지 않고, 시간을 뒤집어도 계량이 같다. 둘째 조건 때문에 $$dt\,dx^i$$ 꼴의 항이 없다.
- **구대칭이다.** 중심을 도는 회전에 대해 계량이 변하지 않는다. 그러면 각도 부분은 구면의 계량에 $$r$$만의 함수를 곱한 꼴이어야 한다.

각도 부분에 곱해진 함수를 $$r^2$$이라고 부르기로 하면 그것이 좌표 $$r$$의 정의가 된다. 이렇게 잡은 $$r$$은 중심에서 잰 거리가 아니다. 그 좌표값을 가진 구면의 넓이가 $$4\pi r^2$$이라는 뜻이다. 남은 자유는 시간 성분과 지름 성분의 함수 둘이다.

$$
ds^2 = -e^{2\alpha(r)}\,c^2 dt^2 + e^{2\beta(r)}\,dr^2 + r^2 \left( d\theta^2 + \sin^2\theta\,d\phi^2 \right)
\tag{4}
$$

지수 함수로 쓴 것은 부호가 바뀌지 않게 하려는 것이고 계산도 편해진다. 미지 함수는 $$\alpha(r)$$와 $$\beta(r)$$ 둘이다. 대각 계량이고 성분과 역계량은 다음과 같다.

$$
g_{00} = -e^{2\alpha}, \qquad g_{rr} = e^{2\beta}, \qquad g_{\theta\theta} = r^2, \qquad g_{\phi\phi} = r^2 \sin^2\theta
\tag{5}
$$

$$
g^{00} = -e^{-2\alpha}, \qquad g^{rr} = e^{-2\beta}, \qquad g^{\theta\theta} = \frac{1}{r^2}, \qquad g^{\phi\phi} = \frac{1}{r^2 \sin^2\theta}
$$

계량의 미분 가운데 0이 아닌 것은 다섯 개다.

$$
\begin{aligned}
\partial_r g_{00} &= -2\alpha' e^{2\alpha}, & \partial_r g_{rr} &= 2\beta' e^{2\beta}, & \partial_r g_{\theta\theta} &= 2r, \\[4pt]
\partial_r g_{\phi\phi} &= 2r \sin^2\theta, & \partial_\theta g_{\phi\phi} &= 2r^2 \sin\theta \cos\theta & &
\end{aligned}
\tag{6}
$$

## 크리스토펠 기호

대각 계량에서는 크리스토펠 기호가 세 줄로 정해진다. 유도는 크리스토펠 기호 글에 있다. 아래 식 (7)에서는 같은 첨자가 되풀이되어도 더하지 않는다.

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

각도 성분을 $$r$$로 미분한 둘에서 넷이 나온다.

$$
\Gamma^r_{\theta\theta} = -\frac{\partial_r g_{\theta\theta}}{2\,g_{rr}} = -r e^{-2\beta}, \qquad \Gamma^r_{\phi\phi} = -\frac{\partial_r g_{\phi\phi}}{2\,g_{rr}} = -r e^{-2\beta} \sin^2\theta, \qquad \Gamma^\theta_{r\theta} = \Gamma^\phi_{r\phi} = \frac{1}{r}
\tag{10}
$$

마지막 미분에서 나오는 둘은 구면의 것이다.

$$
\Gamma^\theta_{\phi\phi} = -\frac{\partial_\theta g_{\phi\phi}}{2\,g_{\theta\theta}} = -\sin\theta \cos\theta, \qquad \Gamma^\phi_{\theta\phi} = \frac{\partial_\theta g_{\phi\phi}}{2\,g_{\phi\phi}} = \cot\theta
\tag{11}
$$

0이 아닌 성분은 아홉 개다. 리치 텐서를 계산할 때는 위 첨자와 아래 첨자 하나를 축약한 것이 자주 나오므로 미리 구해 둔다.

$$
\Gamma^\lambda_{\lambda r} = \Gamma^0_{0r} + \Gamma^r_{rr} + \Gamma^\theta_{\theta r} + \Gamma^\phi_{\phi r} = \alpha' + \beta' + \frac{2}{r}, \qquad \Gamma^\lambda_{\lambda\theta} = \Gamma^\phi_{\phi\theta} = \cot\theta, \qquad \Gamma^\lambda_{\lambda 0} = \Gamma^\lambda_{\lambda\phi} = 0
\tag{12}
$$

## 리치 텐서

리치 텐서는 크리스토펠 기호의 미분 두 항과 곱 두 항으로 이루어진다.

$$
R_{\mu\nu} = \partial_\lambda \Gamma^\lambda_{\mu\nu} - \partial_\nu \Gamma^\lambda_{\mu\lambda} + \Gamma^\lambda_{\lambda\sigma} \Gamma^\sigma_{\mu\nu} - \Gamma^\lambda_{\nu\sigma} \Gamma^\sigma_{\mu\lambda}
\tag{13}
$$

성분마다 네 항을 따로 계산해서 더한다. 무엇에도 $$t$$와 $$\phi$$ 의존성이 없으므로 $$\partial_0$$과 $$\partial_\phi$$가 붙은 항은 모두 0이다.

**시간 성분.** 아래 첨자가 둘 다 0인 크리스토펠 기호는 $$\Gamma^r_{00}$$뿐이다.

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

**지름 성분.** 이번에는 미분 두 항이 모두 살아 있다. 둘째 항에는 식 (12)를 쓴다.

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

**각도 성분.** 넷째 항에서는 $$\lambda$$와 $$\sigma$$가 $$(r, \theta)$$, $$(\theta, r)$$, $$(\phi, \phi)$$인 세 경우가 남는다.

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

같은 계산을 $$\phi\phi$$ 성분에 하면 전체에 $$\sin^2\theta$$가 곱해질 뿐이다. 비대각 성분은 모두 0이다.

$$
R_{\phi\phi} = \sin^2\theta\,R_{\theta\theta}, \qquad R_{\mu\nu} = 0 \quad (\mu \neq \nu)
\tag{17}
$$

열 개였던 식 (3)이 $$\alpha$$와 $$\beta$$에 대한 상미분 방정식 세 개로 줄었다.

## 방정식 풀기

식 (14)와 (15)는 대괄호 안이 거의 같고 부호만 반대다. 식 (14)에 $$e^{2(\beta - \alpha)}$$를 곱해서 식 (15)와 더하면 2계 미분이 모두 지워진다.

$$
e^{2(\beta - \alpha)} R_{00} + R_{rr} = \frac{2}{r} \left( \alpha' + \beta' \right) = 0
\tag{18}
$$

그러므로 $$\alpha + \beta$$는 상수다. 그 상수를 $$C$$라고 하면 식 (4)의 첫 항은 $$-e^{2C} e^{-2\beta} c^2 dt^2$$이 된다. 시간 좌표를 $$t \to e^{-C} t$$로 다시 잡으면 $$e^{2C}$$이 사라지므로, 상수는 0으로 두어도 된다.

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

식 (20)에서 한 번 미분한 것이 1이므로 두 번 미분한 것은 0이다. 세 식이 모두 풀렸고, 이것이 **슈바르츠실트 계량**이다.

$$
ds^2 = -\left( 1 - \frac{r_s}{r} \right) c^2 dt^2 + \left( 1 - \frac{r_s}{r} \right)^{-1} dr^2 + r^2 \left( d\theta^2 + \sin^2\theta\,d\phi^2 \right)
\tag{22}
$$

함수 둘이 상수 하나로 줄었다. 멀리 가면 괄호가 1이 되어 평탄한 시공간으로 돌아간다. 정적이라는 가정은 사실 필요 없다. 구대칭이기만 하면 진공의 해는 식 (22)뿐이라는 것이 버코프 정리다. 별이 구대칭을 지키면서 맥동하거나 붕괴해도 바깥의 계량은 변하지 않는다.

## 상수의 뜻

적분 상수 $$r_s$$는 장방정식만으로는 정해지지 않는다. 멀리서 뉴턴 중력과 맞추어야 한다. 가만히 놓인 입자의 측지선 방정식에서 지름 성분은 다음과 같다. 입자의 속도가 느리면 $$dx^0/d\tau \approx c$$이다.

$$
\frac{d^2 r}{d\tau^2} = -\Gamma^r_{00} \left( \frac{dx^0}{d\tau} \right)^2 \approx -c^2\,\Gamma^r_{00}
\tag{23}
$$

식 (21)을 미분하면 $$2\alpha' e^{2\alpha} = r_s/r^2$$이다. 식 (8)에 넣으면 $$\Gamma^r_{00}$$이 나온다.

$$
\Gamma^r_{00} = \alpha' e^{4\alpha} = \frac{r_s}{2r^2} \left( 1 - \frac{r_s}{r} \right) \approx \frac{r_s}{2r^2}
$$

먼 곳에서 식 (23)은 $$\ddot{r} = -c^2 r_s/(2r^2)$$이다. 질량 $$M$$이 만드는 뉴턴 중력 가속도 $$-GM/r^2$$과 같으려면 상수는 하나로 정해진다.

$$
r_s = \frac{2GM}{c^2}
\tag{24}
$$

이 길이를 **슈바르츠실트 반지름**이라고 한다. 질량에 비례하고, 태양 질량에 약 3 km다.

| 천체 | 질량 | $$r_s$$ | 실제 반지름 $$R$$ | $$r_s/R$$ |
|---|---|---|---|---|
| 지구 | $$6.0 \times 10^{24}$$ kg | 8.9 mm | 6,378 km | $$1.4 \times 10^{-9}$$ |
| 태양 | $$1\,M_\odot$$ | 2.95 km | 695,700 km | $$4.2 \times 10^{-6}$$ |
| 중성자별 | $$1.4\,M_\odot$$ | 4.1 km | 약 12 km | 약 0.3 |
| 궁수자리 A* | $$4.3 \times 10^6\,M_\odot$$ | 1,270만 km | 표면 없음 | |

식 (22)는 진공의 해이므로 별의 바깥에서만 맞는다. 지구와 태양에서는 $$r_s$$가 표면보다 한참 안쪽에 있어서 식 (22)의 괄호가 0이 되는 곳에 닿을 수 없다. 표가 보여 주는 것은 일반 상대론의 보정이 $$r_s/r$$의 크기라는 점이다. 태양계에서는 백만분의 일 수준이고 중성자별에서는 뉴턴 중력을 쓸 수 없다.

## 시계와 자

좌표 $$t$$와 $$r$$이 재는 것과 관측자가 재는 것은 다르다. 식 (22)에서 바로 읽을 수 있다.

**시간.** 한 자리에 가만히 있는 관측자는 $$dr = d\theta = d\phi = 0$$이고, 그 시계가 재는 고유 시간은 $$ds^2 = -c^2 d\tau^2$$에서 나온다.

$$
d\tau = \sqrt{1 - \frac{r_s}{r}}\;dt
\tag{25}
$$

좌표 시간 $$t$$는 무한히 먼 곳의 시계가 재는 시간이다. 질량에 가까운 시계일수록 느리게 간다. 지구 표면의 시계는 먼 곳의 시계보다 $$7.0 \times 10^{-10}$$만큼 느려서 1년에 0.022초 뒤진다.

**빛의 진동수.** 계량이 정적이므로 빛의 마루가 $$r_e$$에서 먼 곳까지 가는 데 걸리는 좌표 시간은 마루마다 같다. 그러니 마루 사이의 좌표 시간 간격은 보낼 때와 받을 때가 같고, 고유 시간 간격만 식 (25)에 따라 다르다. 먼 곳에서 받은 빛의 적색편이는 다음과 같다.

$$
1 + z = \frac{\lambda_{\mathrm{obs}}}{\lambda_{\mathrm{emit}}} = \left( 1 - \frac{r_s}{r_e} \right)^{-1/2} \approx 1 + \frac{GM}{c^2 r_e}
\tag{26}
$$

태양 표면에서 나온 빛은 $$z \approx 2.1 \times 10^{-6}$$이다.

**거리.** 같은 시각에 지름 방향으로 잰 고유 거리는 좌표 차이보다 길다.

$$
d\ell = \frac{dr}{\sqrt{1 - r_s/r}}
\tag{27}
$$

이것은 닫힌 꼴로 적분된다. 좌표 $$r_s$$에서 $$r$$까지의 고유 거리는 다음과 같다.

$$
\ell(r) = \sqrt{r \left( r - r_s \right)} + r_s \ln \left( \sqrt{\frac{r}{r_s}} + \sqrt{\frac{r}{r_s} - 1} \right)
\tag{28}
$$

미분해서 식 (27)이 되는지 확인할 수 있다. 식 (27)의 분모는 $$r_s$$에서 0이 되지만 적분은 유한하다.

## 궤도

입자의 궤도는 측지선이다. 방정식을 직접 푸는 대신 보존량을 찾는다. 4차원 속도를 $$u^\mu = dx^\mu/d\tau$$라고 쓰고, 첨자를 내린 $$u_\mu = g_{\mu\nu} u^\nu$$가 어떻게 변하는지 본다.

$$
\frac{du_\mu}{d\tau} = \partial_\rho g_{\mu\nu}\,u^\rho u^\nu + g_{\mu\nu}\,\frac{du^\nu}{d\tau}
$$

둘째 항에 측지선 방정식 $$du^\nu/d\tau = -\Gamma^\nu_{\rho\sigma} u^\rho u^\sigma$$를 넣고 크리스토펠 기호를 계량의 미분으로 쓴다.

$$
g_{\mu\nu}\,\frac{du^\nu}{d\tau} = -\frac{1}{2} \left( \partial_\rho g_{\mu\sigma} + \partial_\sigma g_{\mu\rho} - \partial_\mu g_{\rho\sigma} \right) u^\rho u^\sigma = -\partial_\rho g_{\mu\sigma}\,u^\rho u^\sigma + \frac{1}{2}\,\partial_\mu g_{\rho\sigma}\,u^\rho u^\sigma
$$

첫 항은 앞의 식의 첫 항과 지워진다.

$$
\frac{du_\mu}{d\tau} = \frac{1}{2}\,\partial_\mu g_{\rho\sigma}\,u^\rho u^\sigma
\tag{29}
$$

계량이 어떤 좌표에 의존하지 않으면 그 좌표의 $$u_\mu$$가 보존된다. 슈바르츠실트 계량은 $$t$$와 $$\phi$$에 의존하지 않으므로 보존량이 둘이다. 구대칭이므로 궤도는 한 평면 위에 있고, 그 평면을 $$\theta = \pi/2$$로 잡는다.

$$
\varepsilon \equiv -\frac{u_0}{c} = \left( 1 - \frac{r_s}{r} \right) \frac{dt}{d\tau}, \qquad L \equiv u_\phi = r^2\,\frac{d\phi}{d\tau}
\tag{30}
$$

여기서 $$\varepsilon$$은 입자의 에너지를 정지 에너지 $$mc^2$$으로 나눈 것이고, $$L$$은 단위 질량당 각운동량이다. 세 번째 식은 4차원 속도의 크기가 $$g_{\mu\nu} u^\mu u^\nu = -c^2$$이라는 조건이다.

$$
-\left( 1 - \frac{r_s}{r} \right) c^2\,\dot{t}^2 + \left( 1 - \frac{r_s}{r} \right)^{-1} \dot{r}^2 + r^2 \dot{\phi}^2 = -c^2
\tag{31}
$$

식 (30)으로 $$\dot{t}$$와 $$\dot{\phi}$$를 지우고 $$(1 - r_s/r)$$을 곱한다.

$$
-c^2 \varepsilon^2 + \dot{r}^2 + \left( 1 - \frac{r_s}{r} \right) \frac{L^2}{r^2} = -c^2 \left( 1 - \frac{r_s}{r} \right)
$$

정리하면 1차원 운동의 에너지 보존과 같은 꼴이다.

$$
\frac{\dot{r}^2}{c^2} = \varepsilon^2 - U(r), \qquad U(r) = \left( 1 - \frac{r_s}{r} \right) \left( 1 + \frac{L^2}{c^2 r^2} \right)
\tag{32}
$$

이 $$U$$가 **유효 퍼텐셜**이다. 입자는 $$\varepsilon^2 \geq U$$인 곳에서만 움직인다. 괄호를 풀면 뉴턴 역학과 무엇이 다른지 보인다.

$$
U(r) = 1 - \frac{r_s}{r} + \frac{L^2}{c^2 r^2} - \frac{r_s L^2}{c^2 r^3}
\tag{33}
$$

첫 항은 정지 에너지, 둘째는 중력, 셋째는 원심력 장벽이다. 여기까지는 뉴턴 역학의 유효 퍼텐셜 $$-GM/r + L^2/2r^2$$에 $$2/c^2$$을 곱하고 1을 더한 것과 같다. 넷째 항이 일반 상대론에서 새로 생긴 것이다. $$r^{-3}$$에 비례하는 인력이라서 가까이 가면 원심력 장벽을 이긴다.

원 궤도는 $$U$$가 극값인 곳, 곧 $$dU/dr = 0$$인 곳이다.

$$
\frac{dU}{dr} = \frac{r_s}{r^2} - \frac{2L^2}{c^2 r^3} + \frac{3 r_s L^2}{c^2 r^4} = 0
$$

양변에 $$r^4$$을 곱하면 $$r$$의 이차 방정식 $$r_s r^2 - (2L^2/c^2)\,r + 3 r_s L^2/c^2 = 0$$이다.

$$
r_\pm = \frac{L^2}{c^2 r_s} \left[ 1 \pm \sqrt{1 - \frac{3 c^2 r_s^2}{L^2}} \right]
\tag{34}
$$

바깥쪽 $$r_+$$가 극소라서 안정한 원 궤도이고, 안쪽 $$r_-$$는 극대라서 불안정하다. 각운동량이 크면 $$r_+ \approx 2L^2/(c^2 r_s) = L^2/GM$$이 되어 뉴턴 역학의 원 궤도와 같다. 뉴턴 역학에는 없는 것이 둘 있다. 하나는 불안정한 원 궤도 $$r_-$$이고, 다른 하나는 근호 안이 음수가 되면 원 궤도가 아예 없다는 것이다. 그 경계는 $$L = \sqrt{3}\,c\,r_s$$이고 이때 두 근이 만난다.

$$
r_{\mathrm{ISCO}} = 3 r_s = \frac{6GM}{c^2}
\tag{35}
$$

이것이 **가장 안쪽의 안정한 원 궤도**(ISCO)다. 이보다 안쪽에서는 원 궤도를 유지할 수 없고 나선을 그리며 떨어진다. 식 (32)에 넣으면 이 궤도에서 $$U = (2/3)(4/3) = 8/9$$이다.

$$
\varepsilon_{\mathrm{ISCO}} = \sqrt{\frac{8}{9}} \approx 0.943
\tag{36}
$$

먼 곳에서 정지해 있던 물질은 $$\varepsilon = 1$$이다. 원반을 이루어 천천히 안쪽으로 들어가서 이 궤도에 이르기까지 정지 에너지의 5.7%를 내놓는다. 수소 핵융합이 0.7%이니 그 여덟 배다. 블랙홀 주변의 강착 원반이 밝은 까닭이다.

{% include schwarzschild_potential.html %}

그림 1에서 각운동량을 줄여 가면 파란 곡선의 골과 마루가 가까워지다가 $$r = 3r_s$$에서 만나 사라진다. 회색 점선은 같은 각운동량의 뉴턴 역학이다. 뉴턴 역학에서는 장벽이 끝없이 높아서 각운동량이 조금이라도 있으면 중심에 닿을 수 없다. 일반 상대론에서는 장벽의 높이가 유한해서, 에너지가 마루보다 높은 입자는 그대로 넘어간다.

빛에 대해서는 식 (31)의 오른쪽이 0이다. 같은 계산을 하면 유효 퍼텐셜이 $$(1 - r_s/r)/r^2$$에 비례하고, 극값은 각운동량과 상관없이 한 곳에 있다.

$$
\frac{d}{dr} \left[ \frac{1}{r^2} \left( 1 - \frac{r_s}{r} \right) \right] = -\frac{2}{r^3} + \frac{3 r_s}{r^4} = 0 \quad \Longrightarrow \quad r = \frac{3}{2}\,r_s
\tag{37}
$$

빛이 원을 그리며 돌 수 있는 이 반지름을 **광자 구**라고 한다. 극대라서 불안정하다.

## 지평선과 특이점

식 (22)는 두 곳에서 이상해진다. $$r = r_s$$에서는 시간 성분이 0이 되고 지름 성분이 발산한다. $$r = 0$$에서는 시간 성분이 발산한다. 좌표가 나빠서 그런 것인지 시공간이 정말 이상한 것인지는 좌표에 의존하지 않는 양을 봐야 안다. 리치 스칼라는 진공이라서 0이므로, 리만 텐서를 자기 자신과 축약한 크레치만 스칼라를 쓴다.

$$
K \equiv R_{\mu\nu\rho\sigma} R^{\mu\nu\rho\sigma} = \frac{12\,r_s^2}{r^6}
\tag{38}
$$

이 값은 $$r = r_s$$에서 $$12/r_s^4$$으로 유한하다. 질량이 클수록 오히려 작다. 그러므로 $$r_s$$에서 계량이 발산하는 것은 좌표 탓이다. $$r = 0$$에서는 $$K$$가 발산하고, 이곳이 진짜 특이점이다.

떨어지는 입자를 따라가 보면 같은 결론이 나온다. 먼 곳에서 정지해 있다가 지름 방향으로 떨어지는 입자는 $$\varepsilon = 1$$, $$L = 0$$이다. 식 (32)는 간단해진다.

$$
\frac{dr}{d\tau} = -c \sqrt{\frac{r_s}{r}}
\tag{39}
$$

변수를 분리해서 적분하면 $$r_0$$에서 $$r$$까지 가는 데 걸리는 고유 시간이다.

$$
\tau = \frac{2}{3c\sqrt{r_s}} \left( r_0^{3/2} - r^{3/2} \right)
\tag{40}
$$

이 시간은 $$r = r_s$$에서도 $$r = 0$$에서도 유한하다. 떨어지는 입자의 시계로는 $$r_s$$를 아무 일 없이 지나고, 그 뒤 $$2r_s/3c$$ 만에 중심에 닿는다. 태양 질량에서는 6.6마이크로초, 궁수자리 A*에서는 28초다. 반면 좌표 시간으로는 식 (30)과 (39)에서 다음과 같다.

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

바깥으로 향하는 빛도 $$r = r_s$$에서 좌표 속도가 0이 된다. 그 안쪽에서는 식 (22)의 처음 두 항의 부호가 뒤바뀌어 $$r$$이 시간 구실을 한다. 미래로 간다는 것이 곧 $$r$$이 줄어든다는 뜻이 되어, 안에서는 무엇도 밖으로 나올 수 없다. $$r = r_s$$인 면이 **사건의 지평선**이다.

## 근일점 이동

뉴턴 역학에서 묶인 궤도는 닫힌 타원이다. 식 (33)의 넷째 항 때문에 일반 상대론에서는 닫히지 않는다. 궤도의 모양을 보려면 시간 대신 각도를 변수로 쓰고, $$u \equiv 1/r$$이라고 둔다. 식 (30)의 $$L$$을 쓰면 다음과 같다.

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

식 (24)로 $$r_s$$를 바꿔 쓰면 궤도 방정식이다.

$$
\frac{d^2 u}{d\phi^2} + u = \frac{GM}{L^2} + \frac{3GM}{c^2}\,u^2
\tag{44}
$$

마지막 항이 없으면 뉴턴 역학의 식이고 해는 이심률이 $$e$$인 타원이다.

$$
u_0 = \frac{GM}{L^2} \left( 1 + e \cos\phi \right)
\tag{45}
$$

마지막 항은 태양계에서 나머지 항의 $$r_s/r$$배 정도로 작으므로 섭동으로 다룬다. 해를 $$u = u_0 + u_1$$이라고 쓰고 작은 항에는 $$u_0$$을 넣는다.

$$
\frac{d^2 u_1}{d\phi^2} + u_1 = \frac{3GM}{c^2}\,u_0^2 = \frac{3 (GM)^3}{c^2 L^4} \left( 1 + 2e \cos\phi + e^2 \cos^2\phi \right)
\tag{46}
$$

오른쪽의 세 항 가운데 첫째와 셋째는 $$u_1$$에 유한한 크기의 변화만 준다. 가운데 항은 다르다. 왼쪽의 고유 진동수와 같은 진동수로 밀기 때문에 공명이 일어나고, 그 응답은 $$\phi$$에 비례해서 커진다. 방정식 $$y'' + y = \cos\phi$$의 특수해가 $$y = \tfrac{1}{2}\phi \sin\phi$$라는 것을 쓰면 된다.

$$
u_1 \simeq \frac{3 (GM)^3}{c^2 L^4}\,e\,\phi \sin\phi
\tag{47}
$$

이것을 식 (45)에 더한다. 작은 수 $$\delta \equiv 3(GM)^2/(c^2 L^2)$$에 대해 $$\cos\phi + \delta\,\phi \sin\phi \approx \cos\left[ (1 - \delta)\phi \right]$$이므로 한 식으로 묶인다.

$$
u \simeq \frac{GM}{L^2} \left\{ 1 + e \cos\left[ \left( 1 - \delta \right) \phi \right] \right\}, \qquad \delta = \frac{3 (GM)^2}{c^2 L^2}
\tag{48}
$$

근일점은 코사인이 1인 곳이다. 한 근일점에서 다음 근일점까지 $$\phi$$는 $$2\pi$$가 아니라 $$2\pi/(1 - \delta)$$만큼 가야 한다. 한 바퀴마다 남는 각이 근일점 이동이다.

$$
\Delta\phi = \frac{2\pi}{1 - \delta} - 2\pi \approx 2\pi\delta = \frac{6\pi (GM)^2}{c^2 L^2}
$$

뉴턴 역학의 타원에서 $$L^2 = GM a (1 - e^2)$$이고 $$a$$는 긴반지름이다.

$$
\Delta\phi = \frac{6\pi GM}{c^2 a \left( 1 - e^2 \right)}
\tag{49}
$$

수성은 $$a = 5.79 \times 10^{10}$$ m, $$e = 0.2056$$이다. 넣으면 한 바퀴에 0.1035″이고, 공전 주기가 88일이라 100년에 415바퀴를 돌므로 100년에 43.0″다. 다른 행성의 인력을 모두 계산하고도 뉴턴 역학으로 설명되지 않던 수성의 근일점 이동이 꼭 이만큼이다. 식 (44)를 섭동 없이 수치로 적분해도 식 (49)와 0.1% 안에서 같다.

## 빛의 휘어짐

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

$$
\Delta = 2\eta = \frac{2 r_s}{b} = \frac{4GM}{c^2 b}
\tag{52}
$$

태양의 가장자리를 스치는 별빛은 $$b = R_\odot$$이고 1.75″ 휜다. 1919년의 일식 관측이 이 값을 확인했다. 뉴턴 역학에서 빛을 입자로 보고 계산하면 꼭 절반인 0.87″가 나온다. 나머지 절반은 식 (22)의 공간 부분이 휘어 있어서 생긴다.

## 컴퓨터로 검산하기

식 (14)부터 (17)까지와 식 (38)은 `sympy`로 확인할 수 있다. 이번에는 크레치만 스칼라 때문에 리만 텐서까지 계산한다.

```python
import sympy as sp

t, r, th, ph, c = sp.symbols("t r theta phi c", positive=True)
A = sp.Function("alpha")(r)
B = sp.Function("beta")(r)
x = [t, r, th, ph]
N = range(4)


def curvature(g):
    """계량에서 리치 텐서와 리만 텐서를 구한다. x^0 = ct."""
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


# 식 (4): 정적이고 구대칭인 계량
g = sp.diag(-sp.exp(2 * A), sp.exp(2 * B), r**2, r**2 * sp.sin(th)**2)
gi, Gam, Riem, Ric = curvature(g)

print("R_00 e^(2β-2α) =", sp.expand(sp.simplify(Ric[0, 0] * sp.exp(2 * B - 2 * A))))
print("R_rr           =", sp.expand(Ric[1, 1]))
print("R_θθ           =", sp.expand(Ric[2, 2]))
print("R_φφ / R_θθ    =", sp.simplify(Ric[3, 3] / Ric[2, 2]))
print("비대각 성분 = 0 :", all(Ric[m, n] == 0 for m in N for n in N if m != n))

# 식 (22): 슈바르츠실트 해를 넣으면 리치 텐서가 사라진다
rs = sp.symbols("r_s", positive=True)
f = 1 - rs / r
g = sp.diag(-f, 1 / f, r**2, r**2 * sp.sin(th)**2)
gi, Gam, Riem, Ric = curvature(g)
print("R_μν = 0       :", Ric == sp.zeros(4, 4))

# 크레치만 스칼라: 리만 텐서를 자기 자신과 축약한 것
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
비대각 성분 = 0 : True
R_μν = 0       : True
K              = 12*r_s**2/r**6
```

처음 세 줄이 식 (14), (15), (16)이고 마지막 줄이 식 (38)이다.

## 정리

- 물질이 없는 곳의 장방정식은 식 (3)이다. 정적이고 구대칭이라는 가정이 계량을 함수 둘로 줄이고, 식 (18)과 (20)이 그것을 상수 하나로 줄인다.
- 그 상수는 뉴턴 중력과 맞추어 식 (24)로 정해진다. 일반 상대론의 보정은 어디서나 $$r_s/r$$의 크기다.
- 궤도는 유효 퍼텐셜 식 (33)으로 정해지고, 뉴턴 역학과 다른 것은 마지막 항 하나다. 여기서 가장 안쪽의 안정한 원 궤도 식 (35)와 근일점 이동 식 (49)가 나온다.
- $$r = r_s$$에서 계량이 발산하는 것은 좌표 탓이고, 곡률이 발산하는 곳은 $$r = 0$$뿐이다.

## 참고 문서

- K. Schwarzschild, Über das Gravitationsfeld eines Massenpunktes nach der Einsteinschen Theorie, Sitzungsberichte der Königlich Preussischen Akademie der Wissenschaften, 189 (1916). [영어 번역](https://arxiv.org/abs/physics/9905030)
- S. M. Carroll, [Lecture Notes on General Relativity](https://arxiv.org/abs/gr-qc/9712019), 7장
- B. Schutz, *A First Course in General Relativity*
