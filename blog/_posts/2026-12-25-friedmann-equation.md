---
title: "Friedmann equation"
description: 우주의 구성 요소에 따른 팽창 변화
categories:
  - Cosmology
math: true
---

본인의 인생을 바꾼 그림이 하나가 있다. 다음은 교학사 교과서 페이지의 우주 팽창 속도에 대한 식이다. 이 그래프에 대한 궁금증이 필자를 여기까지 이끌어왔다. 바로 **Friedmann equation**이다. 우주가 얼마나 빨리 팽창하는지를 그 안에 들어 있는 matter와 energy로
정해 주는 식이고, 정말 유명한 우주의 나이도 아주 오래 전의 은하까지의 거리도 결국 이 식 하나를 풀어서
얻는다. 문제는 처음 보면 기호가 너무 많다는 것이다. 무엇이 변하는 값이고 무엇이
상수인지부터 헷갈린다.

이 글에서는 그 식을 그냥 받아들이지 않고 처음부터 끌어내 본다. 출발점은 Einstein field equation이다. 여기에 homogeneous하고 isotropic한 우주의 metric을 넣고 Christoffel symbol과 Ricci tensor를 하나씩 계산하면 Friedmann equation 두 개가 남는다. 그다음 그 식을 풀어서 처음의 그 그래프를 직접 그려 본다.

계산에 쓰는 약속은 다음과 같다.

- metric signature는 $$(-,+,+,+)$$로 둔다.
- coordinate는 $$x^\mu = (ct, r, \theta, \phi)$$이다. Greek index는 0부터 3까지, Latin index는 공간인 1부터 3까지 달린다.
- 위와 아래에 같은 index가 나오면 그 index에 대해 더한다.
- 문자 위의 점은 $$t$$로 미분했다는 뜻이다. $$x^0 = ct$$이므로 $$\partial_0 = c^{-1}\,\partial/\partial t$$이다.

## Einstein field equation

general relativity에서 spacetime의 모양과 그 안에 든 matter는 다음 식으로 묶여 있다.

$$
G_{\mu\nu} + \Lambda g_{\mu\nu} = \frac{8\pi G}{c^4}\,T_{\mu\nu}
\tag{1}
$$

왼쪽은 기하다. metric $$g_{\mu\nu}$$와 cosmological constant $$\Lambda$$, 그리고 metric을 두 번 미분해서 만드는 Einstein tensor $$G_{\mu\nu}$$가 있다. 오른쪽의 $$T_{\mu\nu}$$는 energy-momentum tensor로, matter와 energy가 어디에 얼마나 있는지를 담는다. metric에서 Einstein tensor까지는 세 단계를 거친다.

$$
\Gamma^\lambda_{\mu\nu} = \frac{1}{2}\,g^{\lambda\sigma} \left( \partial_\mu g_{\sigma\nu} + \partial_\nu g_{\sigma\mu} - \partial_\sigma g_{\mu\nu} \right)
\tag{2}
$$

$$
R_{\mu\nu} = \partial_\lambda \Gamma^\lambda_{\mu\nu} - \partial_\nu \Gamma^\lambda_{\mu\lambda} + \Gamma^\lambda_{\lambda\sigma} \Gamma^\sigma_{\mu\nu} - \Gamma^\lambda_{\nu\sigma} \Gamma^\sigma_{\mu\lambda}
\tag{3}
$$

$$
R = g^{\mu\nu} R_{\mu\nu}, \qquad G_{\mu\nu} = R_{\mu\nu} - \frac{1}{2}\,R\,g_{\mu\nu}
\tag{4}
$$

차례로 Christoffel symbol, Ricci tensor, Ricci scalar와 Einstein tensor다.

식 (1)은 symmetric한 4×4 tensor의 식이라 component로 쓰면 열 개이고, metric에 대한 nonlinear 2nd-order PDE이다. 일반적으로는 풀 수 없다. 풀 수 있는 것은 symmetry가 높아서 metric의 모양이 거의 정해져 있을 때뿐이고, cosmology가 바로 그런 경우다.

## FLRW metric

가정은 하나다. 충분히 큰 규모에서 우주는 어디나 같고(homogeneous), 어느 방향으로 보나 같다(isotropic). 이것을 **cosmological principle**이라고 부른다. 이 가정은 metric에 세 가지 제약을 건다.

- 공간에 특별한 방향이 없어야 하므로 시간과 공간이 섞인 component $$g_{0i}$$는 0이다.
- 팽창을 따라 움직이는 관측자의 시계가 재는 시간을 $$t$$로 잡으면 $$g_{00} = -1$$이다.
- 같은 시각의 공간은 모든 점과 모든 방향이 동등하다. 이런 3차원 공간은 curvature가 어디서나 같은 값 $$k$$이고, 시간에 따라 변할 수 있는 것은 전체 크기뿐이다.

이것을 식으로 쓴 것이 Friedmann–Lemaître–Robertson–Walker(FLRW) metric이다.

$$
ds^2 = -c^2 dt^2 + a(t)^2\,\gamma_{ij}\,dx^i dx^j
\tag{5}
$$

$$
\gamma_{ij}\,dx^i dx^j = \frac{dr^2}{1 - k r^2} + r^2 \left( d\theta^2 + \sin^2\theta\,d\phi^2 \right)
\tag{6}
$$

여기서 $$\gamma_{ij}$$는 시간과 무관한 공간의 metric이고, **scale factor** $$a(t)$$가 그 공간 전체를 늘이고 줄인다. 오늘의 값을 1로 둔다. curvature가 $$k > 0$$이면 3-sphere처럼 closed space, $$k = 0$$이면 flat space, $$k < 0$$이면 open space이다. component로 쓰면 다음과 같다.

$$
g_{00} = -1, \quad g_{ij} = a^2 \gamma_{ij}, \qquad g^{00} = -1, \quad g^{ij} = \frac{\gamma^{ij}}{a^2}
\tag{7}
$$

미지 함수 열 개가 함수 하나 $$a(t)$$와 상수 하나 $$k$$로 줄었다. 남은 일은 이것을 식 (2)부터 (4)까지 차례로 넣는 것이다.

curvature가 일정한 3차원 공간에 대해서는 결과 하나를 먼저 적어 둔다. 공간의 metric $$\gamma_{ij}$$만으로 식 (2)와 (3)을 계산해서 얻는 Ricci tensor는 metric에 비례한다. 식 (6)을 넣어 직접 확인할 수 있다.

$$
{}^{(3)}\!R_{ij} = 2k\,\gamma_{ij}
\tag{8}
$$

## Christoffel symbol

식 (7)을 식 (2)에 넣는다. 독립인 component 40개 가운데 0이 아닌 것은 열세 개이고, 세 묶음으로 정리된다. 하나씩 계산하는 과정은 [Christoffel symbol]({% post_url 2026-12-26-christoffel-symbols %}) 글에 따로 적어 두었고 여기서는 결과만 쓴다.

$$
\Gamma^0_{ij} = \frac{a \dot{a}}{c}\,\gamma_{ij}
\tag{9}
$$

$$
\Gamma^i_{0j} = \frac{\dot{a}}{c\,a}\,\delta^i_j
\tag{10}
$$

$$
\Gamma^i_{jk} = \frac{1}{2}\,\gamma^{il} \left( \partial_j \gamma_{lk} + \partial_k \gamma_{lj} - \partial_l \gamma_{jk} \right)
\tag{11}
$$

식 (7)에서 시간에 따라 변하는 것은 $$g_{ij}$$ 안의 $$a^2$$뿐이다. 그래서 time index가 낀 것 가운데 살아남는 것은 식 (9)와 (10) 두 종류이고, 둘 다 $$\dot{a}$$에 비례한다. index가 모두 공간인 식 (11)에서는 $$a^2$$이 지워져서 공간의 metric $$\gamma_{ij}$$만으로 계산한 Christoffel symbol과 같다. 나머지 $$\Gamma^0_{00}$$, $$\Gamma^0_{0i}$$, $$\Gamma^i_{00}$$은 모두 0이다. Christoffel symbol은 lower index 둘을 서로 바꿔도 같다.

## Ricci tensor

이제 식 (3)에 넣는다. time component부터 보자. lower index가 둘 다 0인 Christoffel symbol은 없으므로, 식 (3)에서 첫째 항과 셋째 항이 사라진다.

$$
R_{00} = -\partial_0 \Gamma^i_{0i} - \Gamma^i_{0j}\,\Gamma^j_{0i}
$$

식 (10)에서 $$\Gamma^i_{0i} = 3\dot{a}/(ca)$$이고 $$\Gamma^i_{0j}\,\Gamma^j_{0i} = 3\dot{a}^2/(c^2 a^2)$$이다.

$$
R_{00} = -\frac{3}{c^2} \left( \frac{\ddot{a}}{a} - \frac{\dot{a}^2}{a^2} \right) - \frac{3}{c^2}\,\frac{\dot{a}^2}{a^2} = -\frac{3}{c^2}\,\frac{\ddot{a}}{a}
\tag{12}
$$

spatial component는 항이 더 많다. 식 (3)의 네 항을 하나씩, time index가 낀 부분과 spatial index만 있는 부분으로 나누어 쓴다.

$$
\begin{aligned}
\partial_\lambda \Gamma^\lambda_{ij} &= \partial_0 \Gamma^0_{ij} + \partial_k \Gamma^k_{ij} = \frac{a \ddot{a} + \dot{a}^2}{c^2}\,\gamma_{ij} + \partial_k \Gamma^k_{ij} \\[4pt]
\partial_j \Gamma^\lambda_{i\lambda} &= \partial_j \Gamma^k_{ik} \\[4pt]
\Gamma^\lambda_{\lambda\sigma}\,\Gamma^\sigma_{ij} &= \Gamma^k_{k0}\,\Gamma^0_{ij} + \Gamma^l_{lk}\,\Gamma^k_{ij} = \frac{3 \dot{a}^2}{c^2}\,\gamma_{ij} + \Gamma^l_{lk}\,\Gamma^k_{ij} \\[4pt]
\Gamma^\lambda_{j\sigma}\,\Gamma^\sigma_{i\lambda} &= \Gamma^0_{jk}\,\Gamma^k_{i0} + \Gamma^k_{j0}\,\Gamma^0_{ik} + \Gamma^l_{jk}\,\Gamma^k_{il} = \frac{2 \dot{a}^2}{c^2}\,\gamma_{ij} + \Gamma^l_{jk}\,\Gamma^k_{il}
\end{aligned}
$$

각 줄의 오른쪽 끝에 남은 spatial index만의 항 네 개를 식 (3)의 부호대로 모으면 정확히 공간의 Ricci tensor, 곧 식 (8)이 된다. 나머지를 더하면 다음과 같다.

$$
R_{ij} = \frac{1}{c^2} \left( a \ddot{a} + 2 \dot{a}^2 + 2 k c^2 \right) \gamma_{ij}
\tag{13}
$$

시간과 공간이 섞인 component $$R_{0i}$$는 0이다. 0이 아니라면 공간에 특별한 방향이 생기기 때문이다. Ricci scalar는 식 (7)의 inverse metric으로 contract해서 얻는다. 이때 $$\gamma^{ij}\gamma_{ij} = 3$$을 쓴다.

$$
R = g^{00} R_{00} + g^{ij} R_{ij} = \frac{6}{c^2} \left( \frac{\ddot{a}}{a} + \frac{\dot{a}^2}{a^2} + \frac{k c^2}{a^2} \right)
\tag{14}
$$

## Einstein tensor

식 (4)에 식 (12), (13), (14)를 넣는다.

$$
G_{00} = R_{00} + \frac{1}{2}\,R = \frac{3}{c^2} \left( \frac{\dot{a}^2}{a^2} + \frac{k c^2}{a^2} \right)
\tag{15}
$$

$$
G_{ij} = R_{ij} - \frac{1}{2}\,a^2 R\,\gamma_{ij} = -\frac{1}{c^2} \left( 2 a \ddot{a} + \dot{a}^2 + k c^2 \right) \gamma_{ij}
\tag{16}
$$

눈여겨볼 것은 식 (15)에서 $$\ddot{a}$$가 지워졌다는 점이다. time component의 식에는 가속도가 없고 속도 $$\dot{a}$$만 들어 있다.

## Perfect fluid

이제 식 (1)의 오른쪽이다. homogeneous하고 isotropic한 우주를 채울 수 있는 matter는 **perfect fluid**뿐이다. 열이 흐르면 $$T_{0i}$$가 생기고, shear stress가 있으면 $$T_{ij}$$에 off-diagonal component가 생겨서 특별한 방향이 만들어지기 때문이다. perfect fluid는 density $$\rho$$와 pressure $$p$$ 두 개로 정해진다.

$$
T_{\mu\nu} = \left( \rho + \frac{p}{c^2} \right) u_\mu u_\nu + p\,g_{\mu\nu}
\tag{17}
$$

여기서 $$\rho$$는 mass density이고 $$u^\mu$$는 fluid의 4-velocity다. fluid가 팽창을 따라 움직이면, 곧 spatial coordinate가 변하지 않으면 $$u^\mu = (c, 0, 0, 0)$$이고, index를 내리면 $$u_\mu = (-c, 0, 0, 0)$$이다.

$$
T_{00} = \rho c^2, \qquad T_{0i} = 0, \qquad T_{ij} = p\,a^2 \gamma_{ij}
\tag{18}
$$

## Friedmann equation

이제 식 (1)의 양변을 component별로 맞춘다. time component에는 식 (15)와 (18)이 들어간다.

$$
\frac{3}{c^2} \left( \frac{\dot{a}^2}{a^2} + \frac{k c^2}{a^2} \right) - \Lambda = \frac{8\pi G}{c^4}\,\rho c^2
$$

정리하면 **첫 번째 Friedmann equation**이다.

$$
H^2 \equiv \left( \frac{\dot{a}}{a} \right)^2 = \frac{8\pi G}{3}\,\rho - \frac{k c^2}{a^2} + \frac{\Lambda c^2}{3}
\tag{19}
$$

expansion rate $$H$$를 Hubble parameter라고 부르고, 오늘의 값이 Hubble constant $$H_0$$다. spatial component에는 식 (16)과 (18)이 들어간다. 양변에 공통인 $$\gamma_{ij}$$를 떼면 식 하나가 된다.

$$
-\frac{1}{c^2} \left( 2 a \ddot{a} + \dot{a}^2 + k c^2 \right) + \Lambda a^2 = \frac{8\pi G}{c^4}\,p\,a^2
$$

양변에 $$-c^2/a^2$$을 곱한다.

$$
\frac{2\ddot{a}}{a} + \frac{\dot{a}^2}{a^2} + \frac{k c^2}{a^2} = \Lambda c^2 - \frac{8\pi G}{c^2}\,p
\tag{20}
$$

여기서 식 (19)를 빼서 $$\dot{a}^2$$과 $$k$$를 없애면 **두 번째 Friedmann equation**, 곧 acceleration equation이 된다.

$$
\frac{\ddot{a}}{a} = -\frac{4\pi G}{3} \left( \rho + \frac{3p}{c^2} \right) + \frac{\Lambda c^2}{3}
\tag{21}
$$

열 개였던 식이 두 개가 되었다. 시간과 공간이 섞인 component는 양변이 모두 0이고, spatial component 여섯 개는 전부 식 (20) 하나와 같기 때문이다.

식 (21)에서 눈에 띄는 것은 pressure이다. pressure는 density와 같은 부호로 들어가서 팽창을 늦춘다. general relativity에서는 pressure도 gravity를 만든다. 반대로 cosmological constant는 팽창을 빠르게 한다.

## Energy conservation

식 (19)에는 $$\rho$$가 들어 있어서 그것만으로는 풀 수 없다. density가 시간에 따라 어떻게 변하는지는 field equation 안에 이미 들어 있다. Einstein tensor는 Bianchi identity 때문에 divergence가 항상 0이고 metric도 그렇다. 그러니 식 (1)의 오른쪽도 divergence가 0이어야 한다.

$$
\nabla_\mu T^{\mu\nu} = \partial_\mu T^{\mu\nu} + \Gamma^\mu_{\mu\sigma}\,T^{\sigma\nu} + \Gamma^\nu_{\mu\sigma}\,T^{\mu\sigma} = 0
\tag{22}
$$

index를 올린 component는 $$T^{00} = \rho c^2$$과 $$T^{ij} = p\,\gamma^{ij}/a^2$$이다. 식 (22)에서 $$\nu = 0$$인 component를 식 (9), (10)으로 계산한다.

$$
\nabla_\mu T^{\mu 0} = \frac{1}{c}\,\frac{\partial (\rho c^2)}{\partial t} + \frac{3\dot{a}}{c\,a}\,\rho c^2 + \frac{a \dot{a}}{c}\,\gamma_{ij}\,\frac{p\,\gamma^{ij}}{a^2} = c \left[ \dot{\rho} + \frac{3\dot{a}}{a} \left( \rho + \frac{p}{c^2} \right) \right]
$$

이것이 0이어야 하므로 **fluid equation**을 얻는다. continuity equation이라고도 한다.

$$
\dot{\rho} + 3H \left( \rho + \frac{p}{c^2} \right) = 0
\tag{23}
$$

양변에 $$c^2 a^3$$을 곱하면 $$d(\rho c^2 a^3) = -p\,d(a^3)$$이 된다. 부피 $$a^3$$ 안의 energy가 팽창하면서 한 일만큼 줄어든다는 뜻이고, thermodynamics 제1법칙과 같은 모양이다.

식 (19), (21), (23)이 모두 독립인 것은 아니다. 식 (19)에 $$a^2$$을 곱해서 시간으로 미분하고 식 (23)으로 $$\dot{\rho}$$를 없애면 식 (21)이 나온다. 그래서 실제로 푸는 것은 식 (19)와 식 (23)이다.

## Equation of state

식 (23)을 풀려면 pressure와 density의 관계가 필요하다. cosmology에서 다루는 component는 대부분 $$p = w \rho c^2$$으로 쓸 수 있다. 이 관계를 equation of state라고 한다. 상수 $$w$$에 대해 식 (23)은 $$d\rho/\rho = -3(1+w)\,da/a$$가 되어 바로 적분된다.

$$
\rho \propto a^{-3(1+w)}
\tag{24}
$$

- **Matter**는 $$w = 0$$이고 $$\rho \propto a^{-3}$$이다. 빛보다 훨씬 느려서 pressure를 무시할 수 있는 ordinary matter와 dark matter이다. 부피가 늘어난 만큼 묽어진다.
- **Radiation**은 $$w = 1/3$$이고 $$\rho \propto a^{-4}$$이다. 묽어지는 데다 파장까지 $$a$$에 비례해서 늘어난다.
- **Cosmological constant**는 $$w = -1$$이고 density가 변하지 않는다.

마지막 줄은 식 (1)의 $$\Lambda g_{\mu\nu}$$를 오른쪽으로 넘겨 보면 알 수 있다. 식 (17)과 비교하면 cosmological constant는 다음 density와 pressure를 가진 perfect fluid와 같다.

$$
\rho_\Lambda = \frac{\Lambda c^2}{8\pi G}, \qquad p_\Lambda = -\rho_\Lambda c^2
\tag{25}
$$

이렇게 쓰면 식 (19)와 (21)의 마지막 항이 $$\rho$$ 안으로 들어간다.

## Critical density와 Ω

식 (19)에서 cosmological constant를 density에 넣고 $$k = 0$$으로 두면, expansion rate가 정해질 때 density도 하나로 정해진다. 이것이 **critical density**다.

$$
\rho_c \equiv \frac{3H^2}{8\pi G}
\tag{26}
$$

각 component의 density를 critical density로 나눈 것을 **density parameter**라고 한다. curvature 항도 같은 방식으로 정의한다.

$$
\Omega_i \equiv \frac{\rho_i}{\rho_c}, \qquad \Omega_\Lambda \equiv \frac{\Lambda c^2}{3H^2}, \qquad \Omega_k \equiv -\frac{k c^2}{a^2 H^2}
\tag{27}
$$

식 (19)의 양변을 $$H^2$$으로 나누면 전부 더해서 1이라는 식이 된다. lower index $$r$$과 $$m$$은 radiation과 matter이다.

$$
\Omega_r + \Omega_m + \Omega_\Lambda + \Omega_k = 1
\tag{28}
$$

density가 critical density보다 크면 $$\Omega_k < 0$$, 곧 $$k > 0$$인 closed space이다. 이제 식 (24)로 각 component를 오늘의 값으로 쓴다. 여기서부터 $$\Omega$$는 오늘의 값을 뜻한다.

$$
H^2 = H_0^2\,E(a)^2, \qquad E(a)^2 = \Omega_r\,a^{-4} + \Omega_m\,a^{-3} + \Omega_k\,a^{-2} + \Omega_\Lambda
\tag{29}
$$

논문과 코드에서 실제로 만나는 Friedmann equation은 이 모양이다. 관측에서는 $$a$$ 대신 redshift $$z$$를 쓰고, 둘은 $$1 + z = 1/a$$로 이어진다. 이 관계는 geodesic equation에서 나오고, 유도는 [Christoffel symbol]({% post_url 2026-12-26-christoffel-symbols %}) 글에 있다. 식 (21)도 같은 방법으로 쓸 수 있다. 오늘의 값만 적으면 **deceleration parameter**가 된다.

$$
q_0 \equiv -\left. \frac{a\,\ddot{a}}{\dot{a}^2} \right\rvert_{t_0} = \Omega_r + \frac{1}{2}\,\Omega_m - \Omega_\Lambda
\tag{30}
$$

Planck 위성의 2018년 결과는 $$H_0 = 67.4\ \mathrm{km\,s^{-1}\,Mpc^{-1}}$$, $$\Omega_m = 0.315$$이고 curvature는 오차 안에서 0이다. radiation은 $$\Omega_r \approx 9 \times 10^{-5}$$이므로 $$\Omega_\Lambda \approx 0.685$$다. 이 값을 식 (30)에 넣으면 $$q_0 \approx -0.53$$이다. 지금 우주는 가속 팽창하고 있다. 오늘의 critical density는 $$8.5 \times 10^{-27}\ \mathrm{kg\,m^{-3}}$$으로, 1&nbsp;m³에 수소 원자 다섯 개꼴이다.

## 풀어 보기

식 (29)는 $$a(t)$$에 대한 1st-order ODE이다. 한 component만 있는 flat universe에서는 손으로 풀린다. 식 (24)에서 $$E^2 = a^{-3(1+w)}$$이므로 변수가 분리된다.

$$
a^{(1+3w)/2}\,da = H_0\,dt
$$

equation of state가 $$w > -1$$이면 $$a = 0$$인 시각을 $$t = 0$$으로 잡고 적분해서 거듭제곱 꼴을 얻는다.

$$
a(t) = \left( \frac{t}{t_0} \right)^{\frac{2}{3(1+w)}}, \qquad t_0 = \frac{2}{3(1+w)}\,\frac{1}{H_0}
\tag{31}
$$

cosmological constant만 있으면 $$\dot{a} = H_0 a$$가 되어 지수 함수다. component별로 정리하면 다음과 같다.

| component | $$w$$ | $$\rho(a)$$ | $$a(t)$$ | $$H(t)$$ | 나이 $$t_0$$ |
|---|---|---|---|---|---|
| radiation | $$1/3$$ | $$a^{-4}$$ | $$t^{1/2}$$ | $$1/(2t)$$ | $$1/(2H_0)$$ |
| matter | $$0$$ | $$a^{-3}$$ | $$t^{2/3}$$ | $$2/(3t)$$ | $$2/(3H_0)$$ |
| curvature | $$-1/3$$ | $$a^{-2}$$ | $$t$$ | $$1/t$$ | $$1/H_0$$ |
| cosmological constant | $$-1$$ | 일정 | $$e^{H_0 t}$$ | $$H_0$$ | 없음 |

셋째 줄은 matter도 radiation도 없이 curvature 항만 남은 empty universe다. 식 (29)에서 curvature 항은 $$w = -1/3$$인 component처럼 행동하고, scale factor는 시간에 비례한다. 마지막 줄의 우주는 아무리 거슬러 올라가도 $$a$$가 0이 되지 않아서 나이를 말할 수 없다.

density가 줄어드는 속도가 다르므로 주인공은 차례로 바뀐다. 식 (29)에서 두 항이 같아지는 때를 찾으면 된다. radiation에서 matter로 넘어간 것은 $$a = \Omega_r/\Omega_m \approx 2.9 \times 10^{-4}$$일 때이고, matter에서 cosmological constant로 넘어간 것은 $$a = (\Omega_m/\Omega_\Lambda)^{1/3} \approx 0.77$$일 때다. 그림 1에서 두 직선이 만나는 곳이다.

{% include friedmann_density.html %}

우주의 역사 대부분에서 한 component가 나머지를 압도하므로, 위의 표는 각 시대의 좋은 근사가 된다. 그렇지 않은 때는 직선이 만나는 곳 근처이고, 지금이 바로 그런 때다.

component가 섞이면 대개 초등 함수로 풀리지 않는다. 예외가 둘 있다. 하나는 matter와 cosmological constant만 있는 flat universe이고, 지금의 우주가 거의 이 경우다.

$$
a(t) = \left( \frac{\Omega_m}{\Omega_\Lambda} \right)^{1/3} \sinh^{2/3} \left( \frac{3}{2} \sqrt{\Omega_\Lambda}\,H_0 t \right)
\tag{32}
$$

시간이 짧을 때는 $$a \propto t^{2/3}$$이고 길 때는 지수 함수가 되어, matter era와 Λ era를 매끄럽게 잇는다. 여기에 $$a = 1$$을 넣으면 우주의 나이가 나온다.

$$
t_0 = \frac{2}{3 \sqrt{\Omega_\Lambda}}\,\frac{1}{H_0}\,\sinh^{-1} \sqrt{\frac{\Omega_\Lambda}{\Omega_m}} \approx \frac{0.951}{H_0}
\tag{33}
$$

Hubble time $$1/H_0$$이 145억 년이므로 약 138억 년이다.

다른 하나는 matter만 있는 closed universe, 곧 $$\Omega_m > 1$$인 경우다. parameter $$\eta$$로 쓰면 cycloid가 된다.

$$
a = \frac{\Omega_m}{2(\Omega_m - 1)} \left( 1 - \cos\eta \right), \qquad H_0 t = \frac{\Omega_m}{2(\Omega_m - 1)^{3/2}} \left( \eta - \sin\eta \right)
\tag{34}
$$

팽창은 $$\eta = \pi$$에서 $$a_{\max} = \Omega_m/(\Omega_m - 1)$$에 이르러 멈추고, $$\eta = 2\pi$$에서 다시 한 점으로 줄어든다.

일반적인 경우에는 수치로 적분한다. 식 (29)에서 $$dt = da/(aH)$$이므로 시각은 다음 적분으로 주어진다. 위끝을 $$a = 1$$로 두면 우주의 나이다.

$$
t(a) = \frac{1}{H_0} \int_0^a \frac{da'}{a'\,E(a')}
\tag{35}
$$

## 직접 바꿔 보기

식 (29)는 $$\dot{a}$$의 제곱에 대한 식이라서, 팽창이 멈췄다가 수축으로 돌아서는 우주에서는 부호를 따로 챙겨야 한다. 그래서 수치로 풀 때는 식 (21)이 편하다. 시간을 $$\tau = H_0 (t - t_0)$$로 재고 식 (24)와 (27)을 넣으면 식 (21)은 다음과 같이 된다.

$$
\frac{d^2 a}{d\tau^2} = -\frac{\Omega_r}{a^3} - \frac{\Omega_m}{2a^2} + \Omega_\Lambda\,a, \qquad a(0) = 1, \quad \left. \frac{da}{d\tau} \right\rvert_{0} = 1
\tag{36}
$$

그림 2는 이 식을 브라우저에서 바로 풀어서 그린 것이다. density parameter를 바꾸면 곡선이 다시 그려지고, curvature는 식 (28)에서 남는 몫으로 정해진다.

{% include friedmann_lab.html %}

모든 곡선이 오늘 같은 점을 같은 기울기로 지나는 것은 식 (36)의 initial condition 때문이다. 회색 선은 비교용으로 그려 둔 네 가지 해다. 지금의 우주는 식 (32), empty universe와 matter만 있는 flat universe는 식 (31), closed universe는 식 (34)다. 곡선의 왼쪽 끝이 $$a = 0$$에 닿는 곳이 Big Bang이고, 거기서 오늘까지가 그 우주의 나이다.

## 컴퓨터로 검산하기

손으로 한 tensor 계산은 부호 하나만 틀려도 결과가 달라진다. 식 (12), (15), (16)은 `sympy`로 확인할 수 있다. 식 (2)부터 (4)까지를 정의 그대로 옮기면 된다.

```python
import sympy as sp

t, r, th, ph, c, k = sp.symbols("t r theta phi c k")
a = sp.Function("a")(t)
x = [t, r, th, ph]
N = range(4)

# 식 (5), (6): FLRW metric
g = sp.diag(-1, a**2 / (1 - k * r**2), a**2 * r**2, a**2 * r**2 * sp.sin(th)**2)
gi = g.inv()


def d(f, m):
    """x^0 = ct 이므로 0번 coordinate로 미분하면 1/c 이 붙는다."""
    return sp.diff(f, t) / c if m == 0 else sp.diff(f, x[m])


# 식 (2): Christoffel symbol Gam[l][m][n]
Gam = [[[sum(gi[l, s] * (d(g[s, m], n) + d(g[s, n], m) - d(g[m, n], s)) for s in N) / 2
         for n in N] for m in N] for l in N]


# 식 (3): Ricci tensor
def ricci(m, n):
    return (sum(d(Gam[l][m][n], l) - d(Gam[l][m][l], n) for l in N)
            + sum(Gam[l][l][s] * Gam[s][m][n] - Gam[l][n][s] * Gam[s][m][l] for l in N for s in N))


Ric = sp.Matrix(4, 4, ricci)

# 식 (4): Ricci scalar와 Einstein tensor
R = sum(gi[m, n] * Ric[m, n] for m in N for n in N)
G = Ric - R * g / 2

print("R_00      =", sp.simplify(Ric[0, 0]))
print("G_00      =", sp.simplify(G[0, 0]))
for i, name in [(1, "rr"), (2, "θθ"), (3, "φφ")]:
    print(f"G_{name}/g_{name} =", sp.simplify(G[i, i] / g[i, i]))
print("off-diagonal component가 모두 0:", all(sp.simplify(G[m, n]) == 0 for m in N for n in N if m != n))
```

```text
R_00      = -3*Derivative(a(t), (t, 2))/(c**2*a(t))
G_00      = 3*(c**2*k + Derivative(a(t), t)**2)/(c**2*a(t)**2)
G_rr/g_rr = (-c**2*k - 2*a(t)*Derivative(a(t), (t, 2)) - Derivative(a(t), t)**2)/(c**2*a(t)**2)
G_θθ/g_θθ = (-c**2*k - 2*a(t)*Derivative(a(t), (t, 2)) - Derivative(a(t), t)**2)/(c**2*a(t)**2)
G_φφ/g_φφ = (-c**2*k - 2*a(t)*Derivative(a(t), (t, 2)) - Derivative(a(t), t)**2)/(c**2*a(t)**2)
off-diagonal component가 모두 0: True
```

식 (12), (15), (16)과 같다. spatial component 셋을 각자의 metric component로 나눈 값이 모두 같다는 것이, spatial component의 식이 하나뿐이라는 말이다.

우주의 나이도 확인해 보자. 식 (35)를 radiation까지 넣어서 수치로 적분한다.

```python
import numpy as np
from scipy.integrate import quad

H0 = 67.4                # km/s/Mpc
Om, Or = 0.315, 9.2e-5   # matter, radiation
OL = 1 - Om - Or         # flat universe: 식 (28)


def E(a):
    """식 (29)"""
    return np.sqrt(Or / a**4 + Om / a**3 + OL)


hubble_time = 977.8 / H0  # 1/H0를 Gyr(10억 년) 단위로

integral, _ = quad(lambda a: 1 / (a * E(a)), 0, 1)

print(f"1/H0 = {hubble_time:.2f} Gyr")
print(f"t0   = {integral * hubble_time:.2f} Gyr")
```

```text
1/H0 = 14.51 Gyr
t0   = 13.79 Gyr
```

식 (33)의 138억 년과 같고, Planck 팀이 발표한 값과도 같다. `977.8`은 단위를 바꾸는 숫자로, 1 Mpc을 km로, 10억 년을 초로 바꿔서 나누면 나온다.

## 책마다 다른 convention

같은 식이 책마다 조금씩 다르게 생겼다. 옮겨 적기 전에 다음을 확인하는 것이 좋다.

- **Metric signature.** 여기서는 $$(-,+,+,+)$$를 썼다. $$(+,-,-,-)$$를 쓰는 책에서는 식 (1)의 cosmological constant 항의 부호가 반대로 보인다. Ricci tensor의 정의에 붙는 부호도 책마다 다르다. 결과인 식 (19)와 (21)은 어느 쪽에서나 같다.
- **Density.** 여기서 $$\rho$$는 mass density다. energy density $$\varepsilon = \rho c^2$$을 쓰는 책에서는 식 (19)의 첫 항이 $$8\pi G \varepsilon/(3c^2)$$이 된다. 광속을 1로 두는 책에서는 둘을 구분하지 않는다.
- **Curvature.** 여기서는 $$a$$가 단위 없는 수이고 $$k$$가 길이의 제곱분의 1 단위를 가진 실수다. 반대로 $$k$$를 +1, 0, −1 가운데 하나로 고정하고 $$a$$에 길이 단위를 주는 책도 많다.
- **Curvature parameter의 부호.** 식 (27)의 정의에 음수 부호가 있어서 $$\Omega_k$$는 $$k$$와 부호가 반대다. closed space는 $$\Omega_k < 0$$이다.
- **Flat하다는 말.** 우주가 flat하다는 것은 $$k = 0$$, 곧 공간이 flat하다는 뜻이다. scale factor가 변하는 한 spacetime은 휘어 있다.

## 정리

- Einstein field equation (1)에 cosmological principle을 넣으면 metric은 식 (5)가 되고, 미지수는 $$a(t)$$와 $$k$$만 남는다.
- time component에서 식 (19)가, spatial component에서 식 (21)이 나온다. energy conservation인 식 (23)은 이 둘에 이미 들어 있다.
- component마다 식 (24)로 density를 쓰면 풀어야 할 식은 식 (29) 하나다.
- 풀이는 component가 하나일 때 식 (31), matter와 cosmological constant가 함께 있을 때 식 (32)이고, 나머지는 식 (35)나 식 (36)을 수치로 푼다.

## 참고 문서

- A. Friedmann, [Über die Krümmung des Raumes](https://doi.org/10.1007/BF01332580), Zeitschrift für Physik 10, 377 (1922)
- S. M. Carroll, [Lecture Notes on General Relativity](https://arxiv.org/abs/gr-qc/9712019), 8장
- D. Baumann, *Cosmology*
- B. Ryden, *Introduction to Cosmology*, 2판
- Planck Collaboration, [Planck 2018 results. VI. Cosmological parameters](https://arxiv.org/abs/1807.06209)
