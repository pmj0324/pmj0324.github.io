---
title: "IC 2: Zel'dovich approximation과 2LPT"
description: Density field를 입자의 위치와 속도로 바꾸기
date: 2026-12-26 13:10:00 +0900
categories:
  - Cosmology
math: true
---

[1편]({% post_url 2026-12-26-ic-gaussian-random-field %})에서 만든 것은 grid 위의 density contrast다. N-body code가 받는 것은 입자의 위치와 속도이므로 이 둘 사이를 이어야 한다. 방법은 균일하게 놓은 입자를 조금씩 옮기는 것이고, 얼마나 옮길지를 정하는 이론이 Lagrangian perturbation theory다. 이 글에서는 그 1차인 Zel'dovich approximation과 2차인 2LPT를 운동 방정식에서 끌어낸다. 3편은 [MUSIC]({% post_url 2026-12-26-ic-music-dmo-baryon %})이다.

## 전체 그림

유도를 시작하기 전에, 앞으로 나올 것들이 서로 어떤 관계인지부터 쭉 이야기해 두려고 한다.
이 글에는 줄기가 둘 있다. 하나는 요동이 시간에 따라 얼마나 자라는지이고, fluid equation을 linearize해서 얻는 growth factor $$D$$와 growth rate $$f$$가 그 답이다. 다른 하나는 그 요동을 입자의 움직임으로 어떻게 옮기는지이다. 입자의 처음 자리를 $$\mathbf{q}$$, 옮긴 양을 displacement field $$\boldsymbol{\Psi}$$라고 하면 density는 displacement의 Jacobian으로 정해지는데, 이것을 운동 방정식에 넣고 $$\boldsymbol{\Psi}$$에 대해 차수별로 푸는 것이 Lagrangian perturbation theory이다. 1차가 Zel'dovich approximation이고 2차까지 넣은 것이 2LPT인데, 둘의 관계를 표로 적으면 다음과 같다.

| | 1차 (Zel'dovich approximation) | 2차 (2LPT에서 더해지는 항) |
|---|---|---|
| potential의 source | 1편에서 만든 density field, 식 (23) | 1차 potential의 2차 미분들의 곱, 식 (35) |
| 시간에 따른 성장 | growth factor $$D$$, 식 (12) | $$D_2 \approx -\tfrac{3}{7} D^2$$, 식 (37) |
| 위치 | 식 (25) | 식 (39) |
| 속도 | 식 (26) | 식 (40) |

어느 차수에서든 구조는 같다. Poisson equation을 풀어서 potential을 얻고, 그 gradient에 시간에만 의존하는 factor를 곱하면 displacement가 되고, 거기에 growth rate를 곱하면 속도가 된다. 그 뒤로는 이 식들을 실제로 쓸 때 정해야 하는 것들, 곧 시작 redshift와 입자를 놓는 자리와 입자의 질량을 본다.

표기는 1편과 같고 몇 가지를 더한다. $$t$$는 cosmic time이고 문자 위의 점은 $$t$$로 미분했다는 뜻이며 $$H = \dot a / a$$이다. $$\mathbf{x}$$는 comoving coordinate이고 peculiar velocity는 $$\mathbf{v} = a\,\dot{\mathbf{x}}$$이다. $$\Omega_m$$은 오늘의 값이고 시각 $$a$$에서의 값은 $$\Omega_m(a) = \Omega_m a^{-3} / E^2(a)$$라고 쓰는데, 여기서 $$E(a) = H(a)/H_0$$이다. 같은 index가 두 번 나오면 그 index에 대해 더하고, 쉼표 뒤의 index는 그 방향의 미분이어서 예를 들어 $$\Psi_{i,j} = \partial \Psi_i / \partial q_j$$이다. matter는 pressure가 없는 하나의 fluid로 보고, baryon의 pressure는 3편에서 다룬다.

## 왜 입자를 옮기는가

density contrast $$\delta$$가 주어졌을 때 입자를 놓는 가장 단순한 방법은 cell마다 $$1 + \delta$$에 비례하는 개수를 무작위로 뿌리는 것이다. 이 방법은 쓰지 않는다. 무작위로 뿌리면 Poisson noise가 생기는데, $$z = 49$$에서 $$\delta$$는 몇 퍼센트뿐이어서 noise가 신호를 덮는다. 속도를 어떻게 줄지도 정해지지 않는다.

그래서 거꾸로 한다. 먼저 입자를 noise가 없도록 균일하게 놓고, 각 입자를 조금 옮겨서 원하는 $$\delta$$를 만든다. 입자가 모여든 자리는 빽빽해지고 빠져나간 자리는 성기게 된다. 옮긴 양을 displacement라고 하고, 이 그림에서는 속도도 displacement의 시간 미분으로 저절로 정해진다.

## Linear growth

먼저 요동이 시간에 따라 어떻게 자라는지 알아야 한다. pressure가 없는 fluid의 방정식을 comoving coordinate로 쓰면 셋이다. 차례로 continuity equation, Euler equation, Poisson equation이다.

$$
\frac{\partial \delta}{\partial t} + \frac{1}{a}\,\nabla \cdot \left[ (1 + \delta)\,\mathbf{v} \right] = 0
\tag{1}
$$

$$
\frac{\partial \mathbf{v}}{\partial t} + H\,\mathbf{v} + \frac{1}{a}\,(\mathbf{v} \cdot \nabla)\,\mathbf{v} = -\frac{1}{a}\,\nabla \Phi
\tag{2}
$$

$$
\nabla^2 \Phi = 4\pi G\,\bar\rho\,a^2\,\delta
\tag{3}
$$

식 (2)의 $$H\mathbf{v}$$는 팽창이 peculiar velocity를 줄이는 항이다. 식 (3)의 우변에는 평균 density가 아니고 평균에서 벗어난 양만 들어간다. 평균이 만드는 gravity는 이미 팽창 자체에 쓰였기 때문이다. 우변의 계수는 [Friedmann equation]({% post_url 2026-12-25-friedmann-equation %})으로 바꿔 쓸 수 있다. $$\bar\rho = \Omega_m \rho_{\rm crit}\,a^{-3}$$이고 $$\rho_{\rm crit} = 3H_0^2 / 8\pi G$$이므로 다음과 같다.

$$
4\pi G\,\bar\rho = \frac{3}{2}\,\Omega_m H_0^2\,a^{-3} = \frac{3}{2}\,\Omega_m(a)\,H^2
\tag{4}
$$

$$\delta$$와 $$\mathbf{v}$$가 작다고 하고 둘의 곱을 버리면 식 (1)과 식 (2)는 linear해진다.

$$
\dot\delta = -\frac{1}{a}\,\nabla \cdot \mathbf{v},
\qquad
\dot{\mathbf{v}} + H\,\mathbf{v} = -\frac{1}{a}\,\nabla \Phi
\tag{5}
$$

둘째 식에 divergence를 취하고 첫째 식의 $$\nabla \cdot \mathbf{v} = -a\,\dot\delta$$를 넣는다. 좌변은 다음과 같이 된다.

$$
\frac{d}{dt}\left( -a\,\dot\delta \right) + H \left( -a\,\dot\delta \right) = -a\,\ddot\delta - 2\dot a\,\dot\delta
\tag{6}
$$

우변은 식 (3)에 따라 $$-4\pi G \bar\rho\,a\,\delta$$이다. $$-a$$로 나누고 식 (4)를 쓰면 linear growth의 방정식이 나온다.

<div class="box" markdown="1">

$$
\ddot\delta + 2H\,\dot\delta - \frac{3}{2}\,\Omega_m(a)\,H^2\,\delta = 0
\tag{7}
$$

</div>

둘째 항은 팽창이 성장을 늦추는 마찰이고, 셋째 항은 gravity가 요동을 키우는 항이다. 이 식에는 공간 미분이 없다. 그러므로 해는 시간의 함수와 공간의 함수의 곱이고, 모든 scale이 같은 비율로 자란다. 1편에서 power spectrum을 $$D^2$$으로 되돌릴 수 있었던 근거가 이것이다.

$$
\delta(\mathbf{x}, t) = D(t)\,\delta_0(\mathbf{x})
\tag{8}
$$

식 (7)은 2차 미분 방정식이므로 해가 둘이다. matter만 있는 flat universe에서는 $$a \propto t^{2/3}$$이고 $$H = 2/(3t)$$, $$\Omega_m(a) = 1$$이다. $$D \propto t^n$$을 넣으면 $$n(n-1) + \tfrac{4}{3}n - \tfrac{2}{3} = 0$$이 되어 $$n = 2/3$$ 또는 $$n = -1$$이다.

$$
D_+ \propto t^{2/3} \propto a,
\qquad
D_- \propto t^{-1} \propto a^{-3/2}
\tag{9}
$$

자라는 해 $$D_+$$를 growing mode, 줄어드는 해 $$D_-$$를 decaying mode라고 한다. 시간이 지나면 growing mode만 남으므로 IC에는 growing mode만 넣는다. 이 조건이 뒤에서 속도를 정한다.

cosmological constant가 있을 때의 해도 구할 수 있다. 먼저 $$H(t)$$ 자체가 식 (7)의 해라는 것을 확인한다. $$H^2 = H_0^2\,(\Omega_m a^{-3} + \Omega_k a^{-2} + \Omega_\Lambda)$$를 $$t$$로 미분하면 다음과 같다.

$$
\dot H = -\frac{3}{2}\,\Omega_m H_0^2\,a^{-3} - \Omega_k H_0^2\,a^{-2},
\qquad
\ddot H = \left( \frac{9}{2}\,\Omega_m H_0^2\,a^{-3} + 2\,\Omega_k H_0^2\,a^{-2} \right) H
\tag{10}
$$

두 식에서 $$\ddot H + 2H\dot H = \tfrac{3}{2}\,\Omega_m H_0^2\,a^{-3}\,H$$이고 이것은 식 (4)에 따라 식 (7)을 만족한다는 뜻이다. $$H$$는 시간에 따라 줄어들므로 이것이 decaying mode다. 다른 해는 Wronskian으로 구한다. $$W = D_-\dot D_+ - \dot D_- D_+$$라고 하면 식 (7)에서 $$\dot W = -2HW$$이므로 $$W \propto a^{-2}$$이고, $$D_- = H$$를 넣으면 다음과 같다.

$$
\frac{d}{dt}\left( \frac{D_+}{H} \right) = \frac{W}{H^2} \propto \frac{1}{a^2 H^2}
\quad\Longrightarrow\quad
D_+ \propto H \int \frac{dt}{a^2 H^2} = H \int_0^a \frac{da'}{(a' H')^3}
\tag{11}
$$

마지막 등호에서는 $$dt = da/(aH)$$를 썼다. matter era에 $$D = a$$가 되도록 상수를 정한 것이 1편의 식 (36)이다.

$$
D(a) = \frac{5\,\Omega_m}{2}\,E(a) \int_0^a \frac{da'}{\left[ a'\,E(a') \right]^3}
\tag{12}
$$

growth factor가 변하는 빠르기는 **growth rate** $$f$$로 적는다. flat ΛCDM에서는 $$\Omega_m(a)$$의 거듭제곱으로 잘 맞는다.

$$
f(a) = \frac{d \ln D}{d \ln a} \approx \Omega_m(a)^{0.55}
\tag{13}
$$

matter era에는 $$f = 1$$이고 오늘은 0.53쯤이다. 식 (8)을 식 (5)의 첫째 식에 넣으면 $$\dot\delta = H f\,\delta$$이므로 growing mode의 속도가 density에서 정해진다. 속도가 potential의 gradient라고 놓고 Fourier space에서 쓰면 다음과 같다.

$$
\mathbf{v}(\mathbf{k}) = i\,a H f\;\frac{\mathbf{k}}{k^2}\;\delta(\mathbf{k})
\tag{14}
$$

속도를 따로 뽑지 않는 이유가 이것이다. growing mode만 있으면 속도는 density의 phase를 그대로 따라간다.

## Lagrangian으로 보기

지금까지는 자리마다의 density와 속도를 봤고, 이것을 Eulerian picture라고 한다. 입자를 다루려면 입자 하나하나를 따라가는 Lagrangian picture가 맞다. 처음에 $$\mathbf{q}$$에 있던 입자가 시각 $$t$$에 있는 자리를 다음과 같이 쓴다.

$$
\mathbf{x}(\mathbf{q}, t) = \mathbf{q} + \boldsymbol{\Psi}(\mathbf{q}, t)
\tag{15}
$$

$$\mathbf{q}$$를 Lagrangian coordinate, $$\boldsymbol{\Psi}$$를 **displacement field**라고 한다. 입자는 생기거나 없어지지 않으므로 처음의 부피 $$d^3q$$ 안에 있던 질량은 나중의 부피 $$d^3x$$ 안에 그대로 있다. 처음에는 density가 균일했으므로 $$\bar\rho\,d^3q = \rho\,d^3x$$이고, 두 부피의 비가 Jacobian이다.

<div class="box" markdown="1">

$$
1 + \delta = \frac{1}{J},
\qquad
J = \det\left( \delta^{\rm K}_{ij} + \Psi_{i,j} \right)
\tag{16}
$$

</div>

displacement가 작으면 $$J \approx 1 + \Psi_{k,k}$$이므로 다음과 같다.

$$
\delta \approx -\nabla_q \cdot \boldsymbol{\Psi}
\tag{17}
$$

입자가 모여드는 자리, 곧 displacement의 divergence가 음수인 자리가 빽빽하다.

다음은 운동 방정식이다. 식 (2)의 좌변은 입자를 따라가면서 본 $$\mathbf{v}$$의 변화에 $$H\mathbf{v}$$를 더한 것이다. $$\mathbf{v} = a\dot{\mathbf{x}}$$를 넣으면 $$a\ddot{\mathbf{x}} + \dot a\dot{\mathbf{x}} + H a \dot{\mathbf{x}}$$이므로 입자 하나의 운동 방정식은 다음과 같다.

$$
\ddot{\mathbf{x}} + 2H\,\dot{\mathbf{x}} = -\frac{1}{a^2}\,\nabla_x \Phi
\tag{18}
$$

양변에 $$\nabla_x \cdot$$을 취하고 식 (3)과 식 (4)를 쓴다.

$$
\nabla_x \cdot \left( \ddot{\mathbf{x}} + 2H\,\dot{\mathbf{x}} \right) = -\frac{3}{2}\,\Omega_m(a)\,H^2\,\delta
\tag{19}
$$

여기에 식 (15)와 식 (16)을 넣는다. $$\mathbf{q}$$는 시간에 따라 변하지 않으므로 좌변의 시간 미분은 $$\boldsymbol{\Psi}$$에만 걸리고, 우변의 $$\delta$$는 $$1/J - 1$$이다. 양변에 $$J$$를 곱하면 Lagrangian perturbation theory의 출발점이 나온다. 뒤에서 자주 쓰므로 연산자와 계수에 이름을 붙인다.

$$
J\,\nabla_x \cdot \left( \mathcal{T}\,\boldsymbol{\Psi} \right) = w\,(J - 1),
\qquad
\mathcal{T} \equiv \frac{d^2}{dt^2} + 2H\,\frac{d}{dt},
\qquad
w \equiv \frac{3}{2}\,\Omega_m(a)\,H^2
\tag{20}
$$

이 식은 근사가 아니다. 입자의 궤적이 서로 엇갈리기 전까지, 곧 $$J > 0$$인 동안 정확하다. 궤적이 엇갈리는 것을 shell crossing이라고 하고 그때 $$J = 0$$이 되어 식 (16)의 density가 발산한다.

## Zel'dovich approximation

식 (20)을 $$\boldsymbol{\Psi}$$의 1차까지만 푼다. $$J \approx 1 + \Psi_{k,k}$$이고, $$\nabla_x$$와 $$\nabla_q$$의 차이는 $$\boldsymbol{\Psi}$$를 한 번 더 곱한 2차이므로 버린다. 그러면 좌변은 $$\nabla_q \cdot \mathcal{T}\boldsymbol{\Psi}$$, 우변은 $$w\,\nabla_q \cdot \boldsymbol{\Psi}$$이다.

$$
\left( \mathcal{T} - w \right) \nabla_q \cdot \boldsymbol{\Psi}^{(1)} = 0
\tag{21}
$$

식 (7)과 같은 방정식이다. 그러므로 $$\nabla_q \cdot \boldsymbol{\Psi}^{(1)}$$의 시간 의존은 $$D(t)$$이고, 공간 의존은 식 (17)이 정한다.

$$
\nabla_q \cdot \boldsymbol{\Psi}^{(1)}(\mathbf{q}, t) = -D(t)\,\delta_0(\mathbf{q})
\tag{22}
$$

divergence만으로는 vector field가 정해지지 않는다. curl이 남기 때문이다. 그런데 gravity는 curl을 만들지 못하고, 처음에 있던 curl은 팽창과 함께 줄어든다. 그래서 displacement를 potential의 gradient로 놓는다.

$$
\boldsymbol{\Psi}^{(1)} = -D(t)\,\nabla_q \phi^{(1)},
\qquad
\nabla_q^2\,\phi^{(1)} = \delta_0
\tag{23}
$$

Fourier space에서는 Poisson equation이 나눗셈이 된다. $$\phi^{(1)}(\mathbf{k}) = -\delta_0(\mathbf{k})/k^2$$이므로 다음과 같다.

$$
\boldsymbol{\Psi}^{(1)}(\mathbf{k}, t) = i\,D(t)\;\frac{\mathbf{k}}{k^2}\;\delta_0(\mathbf{k})
\tag{24}
$$

이것을 식 (15)에 넣은 것이 **Zel'dovich approximation**, 줄여서 ZA다.

<div class="box" markdown="1">

$$
\mathbf{x}(\mathbf{q}, t) = \mathbf{q} - D(t)\,\nabla_q \phi^{(1)}(\mathbf{q})
\tag{25}
$$

</div>

입자마다 방향이 처음에 정해지고, 모든 입자가 그 방향으로 $$D(t)$$에 비례해서 움직인다. 궤적은 직선이다. 속도는 식 (25)를 미분하면 나온다. $$\dot D = H f D$$이므로 다음과 같고, 식 (14)와 같은 결과다.

<div class="box" markdown="1">

$$
\mathbf{v} = a\,\dot{\mathbf{x}} = a H f\;\boldsymbol{\Psi}^{(1)}
\tag{26}
$$

</div>

ZA로 IC를 만드는 일은 그러므로 세 줄이다. 1편의 $$\delta(\mathbf{k})$$에 식 (24)를 써서 displacement를 얻고, 균일하게 놓은 입자를 그만큼 옮기고, 식 (26)으로 속도를 준다.

ZA는 linear 이론과 같은 차수의 근사인데도 훨씬 멀리까지 쓸 만하다. density가 아니고 displacement를 근사했기 때문이다. 식 (25)를 식 (16)에 넣으면 density는 근사 없이 계산된다. $$\phi^{(1)}_{,ij}$$의 eigenvalue를 $$\lambda_1 \ge \lambda_2 \ge \lambda_3$$이라고 하면 다음과 같다.

$$
1 + \delta = \frac{1}{(1 - D\lambda_1)(1 - D\lambda_2)(1 - D\lambda_3)}
\tag{27}
$$

$$D\lambda_1$$이 1에 가까워지면 density가 한 방향으로 먼저 발산한다. 그 방향으로 눌린 납작한 구조가 생긴다는 뜻이고, 이것이 cosmic web의 sheet다. 이어서 둘째 방향이 눌리면 filament, 셋째 방향까지 눌리면 halo가 된다. linear 이론의 $$\delta = D\,\delta_0$$에서는 이런 구조가 나오지 않는다.

요동이 한 방향으로만 변하는 경우에는 ZA가 정확하다. 1차원에서는 $$J = 1 + \Psi_{,q}$$이고 $$\nabla_x = J^{-1}\,\partial_q$$이므로 식 (20)의 좌변에서 $$J$$가 지워진다.

$$
\frac{\partial}{\partial q} \left( \mathcal{T}\,\Psi \right) = w\,\frac{\partial \Psi}{\partial q}
\tag{28}
$$

근사 없이 linear한 식이 되었고 그 해가 식 (25)다. 다만 shell crossing 뒤에는 성립하지 않는다. ZA의 입자는 서로를 그냥 지나쳐서 계속 직선으로 가지만 실제 입자는 gravity에 붙잡혀 되돌아온다.

{% include ic_zeldovich.html %}

그림 1에서 $$D$$를 키우면 처음에는 거의 균일하던 입자가 sheet와 filament로 모이는 것이 보인다. 2차원이어서 sheet는 선으로, halo는 점으로 보인다. 파란 입자는 이미 shell crossing을 지난 것이고, 파란 입자가 많아질수록 구조가 다시 번져서 흐려진다. ZA를 믿을 수 있는 것은 파란 입자가 생기기 전까지다.

## 2LPT

ZA는 1차까지만 맞다. 2차 항을 넣은 것이 second-order Lagrangian perturbation theory, 줄여서 **2LPT**다. $$\boldsymbol{\Psi} = \boldsymbol{\Psi}^{(1)} + \boldsymbol{\Psi}^{(2)}$$라고 쓰고 식 (20)에서 2차 항을 모은다. 재료가 둘 필요하다.

첫째는 $$J$$의 2차 전개다. $$3 \times 3$$ 행렬 $$M$$에 대해 $$\det(1 + M) = 1 + \mathrm{tr}\,M + \tfrac{1}{2}\left[ (\mathrm{tr}\,M)^2 - \mathrm{tr}\,M^2 \right] + \det M$$이므로 다음과 같다.

$$
J = 1 + \Psi_{k,k} + \frac{1}{2} \left[ (\Psi_{k,k})^2 - \Psi_{i,j}\,\Psi_{j,i} \right] + O(\Psi^3)
\tag{29}
$$

둘째는 $$\nabla_x$$를 $$\nabla_q$$로 바꾸는 것이다. chain rule에서 $$\partial/\partial q_j = (\delta^{\rm K}_{ij} + \Psi_{i,j})\,\partial/\partial x_i$$이고 이것을 뒤집어서 $$J$$를 곱하면 1차까지 다음과 같다.

$$
J\,\frac{\partial}{\partial x_i} = \left[ (1 + \Psi_{k,k})\,\delta^{\rm K}_{ij} - \Psi_{j,i} \right] \frac{\partial}{\partial q_j} + O(\Psi^2)
\tag{30}
$$

식 (30)을 식 (20)의 좌변에 넣고 2차 항만 적는다. 1차 해는 식 (21)에 따라 $$\mathcal{T}\boldsymbol{\Psi}^{(1)} = w\,\boldsymbol{\Psi}^{(1)}$$을 만족한다는 것을 쓴다.

$$
\left[ J\,\nabla_x \cdot \mathcal{T}\boldsymbol{\Psi} \right]^{(2)}
= \mathcal{T}\,\Psi^{(2)}_{i,i} + \Psi^{(1)}_{k,k}\,\mathcal{T}\,\Psi^{(1)}_{i,i} - \Psi^{(1)}_{j,i}\,\mathcal{T}\,\Psi^{(1)}_{i,j}
= \mathcal{T}\,\Psi^{(2)}_{i,i} + w \left[ (\Psi^{(1)}_{k,k})^2 - \Psi^{(1)}_{i,j}\,\Psi^{(1)}_{j,i} \right]
\tag{31}
$$

우변의 2차 항은 식 (29)에서 바로 나온다.

$$
\left[ w\,(J - 1) \right]^{(2)} = w\,\Psi^{(2)}_{i,i} + \frac{w}{2} \left[ (\Psi^{(1)}_{k,k})^2 - \Psi^{(1)}_{i,j}\,\Psi^{(1)}_{j,i} \right]
\tag{32}
$$

두 식을 같다고 놓으면 대괄호가 절반만 남는다.

$$
\left( \mathcal{T} - w \right) \Psi^{(2)}_{i,i} = -\frac{w}{2} \left[ (\Psi^{(1)}_{k,k})^2 - \Psi^{(1)}_{i,j}\,\Psi^{(1)}_{j,i} \right]
\tag{33}
$$

1차 해 식 (23)을 넣으면 대괄호는 $$D^2$$에 $$\phi^{(1)}$$의 2차 미분으로 만든 양을 곱한 것이다. 대각 항끼리의 곱이 지워져서 깔끔한 꼴이 된다.

$$
\frac{1}{2} \left[ \left( \nabla^2 \phi^{(1)} \right)^2 - \phi^{(1)}_{,ij}\,\phi^{(1)}_{,ij} \right]
= \sum_{i > j} \left[ \phi^{(1)}_{,ii}\,\phi^{(1)}_{,jj} - \left( \phi^{(1)}_{,ij} \right)^2 \right]
\tag{34}
$$

식 (33)의 우변은 시간의 함수와 공간의 함수의 곱이므로 해도 그렇게 놓는다. 2차 displacement도 potential의 gradient로 쓴다.

$$
\boldsymbol{\Psi}^{(2)} = D_2(t)\,\nabla_q \phi^{(2)},
\qquad
\nabla_q^2\,\phi^{(2)} = \sum_{i > j} \left[ \phi^{(1)}_{,ii}\,\phi^{(1)}_{,jj} - \left( \phi^{(1)}_{,ij} \right)^2 \right]
\tag{35}
$$

그러면 식 (33)에서 공간 부분이 떨어져 나가고 $$D_2$$의 방정식이 남는다. 식 (7)에 source가 붙은 꼴이다.

$$
\ddot D_2 + 2H\,\dot D_2 - \frac{3}{2}\,\Omega_m(a)\,H^2\,D_2 = -\frac{3}{2}\,\Omega_m(a)\,H^2\,D^2
\tag{36}
$$

matter만 있는 flat universe에서 풀어 본다. $$D = a = t^{2/3}$$이고 $$D_2 = c\,a^2 = c\,t^{4/3}$$이라고 놓으면 $$\ddot D_2 = \tfrac{4}{9}\,c\,t^{-2/3}$$, $$2H\dot D_2 = \tfrac{16}{9}\,c\,t^{-2/3}$$이고 $$w = \tfrac{2}{3}\,t^{-2}$$이다. 식 (36)에 넣으면 $$c\,(\tfrac{20}{9} - \tfrac{6}{9}) = -\tfrac{6}{9}$$이다.

$$
D_2 = -\frac{3}{7}\,D^2
\tag{37}
$$

cosmological constant가 있으면 이 비가 아주 조금 달라지고, flat ΛCDM에서는 다음 fitting formula가 쓰인다.

$$
D_2 \approx -\frac{3}{7}\,D^2\,\Omega_m(a)^{-1/143},
\qquad
f_2 = \frac{d \ln D_2}{d \ln a} \approx 2\,\Omega_m(a)^{6/11}
\tag{38}
$$

모아서 쓰면 2LPT의 위치와 속도는 다음과 같다. $$f_1$$은 식 (13)의 $$f$$다.

<div class="box" markdown="1">

$$
\mathbf{x} = \mathbf{q} - D\,\nabla_q \phi^{(1)} + D_2\,\nabla_q \phi^{(2)}
\tag{39}
$$

$$
\mathbf{v} = -a H f_1\,D\,\nabla_q \phi^{(1)} + a H f_2\,D_2\,\nabla_q \phi^{(2)}
\tag{40}
$$

</div>

계산 순서는 이렇다. $$\phi^{(1)}$$을 구하고, 그 2차 미분 여섯 개로 식 (35)의 source를 real space에서 만들고, Poisson equation을 한 번 더 풀어서 $$\phi^{(2)}$$를 얻는다. FFT가 몇 번 더 드는 것이 전부다.

식 (38)의 보정이 얼마나 작은지는 식 (36)을 직접 적분해 보면 안다. Planck cosmology에서 $$D_2/D^2$$은 $$a = 0.02$$에서 $$-0.42857$$로 $$-3/7$$과 다섯 자리까지 같고, 오늘도 $$-0.4321$$로 1%가 안 되게 다르다. IC를 만드는 때는 matter era이므로 code에 따라서는 $$-3/7$$과 $$f_2 = 2f_1$$을 그대로 쓴다. MUSIC이 그렇다.

부호 약속은 글마다 다르다. 여기서는 Scoccimarro의 약속을 따랐다. potential의 부호를 반대로 잡고 $$D_2 \simeq +\tfrac{3}{7}D^2$$이라고 쓰는 문헌도 있는데, MUSIC의 논문이 그렇다. displacement 자체는 같다.

### 왜 2차가 필요한가

IC는 요동이 작을 때 만드는데 2차 항이 왜 필요한지 물을 수 있다. 이유는 식 (9)의 decaying mode에 있다.

시작 시각에 입자에게 준 위치와 속도가 정확한 해의 것과 조금 다르면, 그 차이는 growing mode와 decaying mode가 섞인 것으로 볼 수 있다. decaying mode는 줄어들지만 바로 없어지지는 않는다. 이렇게 IC의 오차가 남긴 흔적을 **transient**라고 한다. ZA로 시작하면 2차부터 틀리므로 transient가 2차에서 생기고, 팽창과 함께 천천히 줄어든다. 시작이 늦을수록 오늘까지 줄어들 시간이 모자란다.

Crocce, Pueblas, Scoccimarro는 $$z = 49$$에서 ZA로 시작하면 nonlinear power spectrum이 $$z = 0, 1, 3$$에서 각각 2, 4, 8%쯤 낮게 나온다고 보고했다. 2LPT로 시작하면 transient가 3차로 밀려나서 훨씬 작아진다. 영향을 크게 받는 것은 비대칭을 재는 통계량과 드문 천체다. skewness, bispectrum, 그리고 무거운 halo의 수가 그렇다.

## 시작 redshift

$$z_{\rm start}$$는 두 가지 사이에서 정한다.

- **너무 늦으면** perturbation theory가 틀린다. displacement가 입자 사이 간격에 견줄 만큼 커지고 shell crossing이 생기기 시작하면 식 (39)를 믿을 수 없다. 위에서 본 transient도 커진다.
- **너무 이르면** 요동이 너무 작아서 수치 오차에 묻힌다. 입자가 grid에 놓여 있다는 것에서 오는 discreteness error가 오래 쌓이고, simulation이 넣지 않은 radiation의 영향도 이를수록 크다.

그래서 차수가 높은 LPT를 쓸수록 늦게 시작할 수 있고, 그것이 오히려 더 정확하다. 예전에는 ZA로 $$z \sim 100$$ 근처에서 시작했고, 2LPT로는 $$z \sim 50$$ 안팎이 흔하다. Michaux 등은 3LPT를 쓰면 훨씬 늦게, 그들의 resolution에서는 $$z = 12$$에서 시작하는 것이 가장 정확하다고 보고했다.

실제로 정할 때는 만든 IC에서 두 숫자를 본다. displacement의 rms를 cell 크기로 나눈 값과 $$\lvert \Psi_{i,j} \rvert$$의 최댓값이다. 뒤의 것이 1에 가까우면 식 (27)에 따라 이미 shell crossing 직전인 입자가 있다는 뜻이다. resolution을 높이면 작은 scale의 요동이 더 들어오므로 같은 box라도 더 일찍 시작해야 한다.

## 입자를 놓는 자리와 질량

displacement를 더할 균일한 배치는 두 가지가 쓰인다.

- **Grid**: 입자를 cell마다 하나씩 놓는다. 가장 단순하고 displacement field를 그대로 쓸 수 있다. 다만 grid에는 특별한 방향이 있어서 그 흔적이 구조에 남을 수 있다.
- **Glass**: 무작위로 뿌린 입자를 gravity의 부호를 뒤집어서 서로 밀어내게 두고 힘이 사라질 때까지 진화시킨 배치다. 균일하지만 특별한 방향이 없다. displacement는 grid에서 입자 자리로 interpolation해서 쓴다.

입자의 질량은 box 안의 matter를 입자 수로 나눈 것이다.

$$
m = \Omega_m\,\rho_{\rm crit}\,\frac{L^3}{N^3},
\qquad
\rho_{\rm crit} = 2.775 \times 10^{11}\ h^2\,M_\odot\,\mathrm{Mpc}^{-3}
\tag{41}
$$

$$L = 100\,h^{-1}\,\mathrm{Mpc}$$에 입자 $$256^3$$개면 $$m = 5.2 \times 10^9\,h^{-1}M_\odot$$이고, $$512^3$$개면 여덟 배 가벼운 $$6.5 \times 10^8\,h^{-1}M_\odot$$이다. 이것이 simulation이 풀어낼 수 있는 가장 작은 halo의 크기를 정한다.

속도를 파일에 쓸 때는 code의 약속을 확인해야 한다. GADGET 계열의 snapshot은 peculiar velocity를 그대로 쓰지 않고 $$\sqrt{a}$$로 나눈 값을 쓴다.

$$
\mathbf{u}_{\rm file} = \frac{\mathbf{v}}{\sqrt{a}}
\tag{42}
$$

## 직접 만들어 보기

1편의 code 가운데 값을 찍는 두 개를 뺀 나머지, 곧 power spectrum을 만드는 것과 field를 만드는 것을 `ic1.py`에 저장했다고 하자. 거기서 이어 쓴다. 먼저 식 (24)의 1차 displacement다.

```python
from ic1 import *

a = 1 / (1 + zstart)
KX, KY, KZ = np.broadcast_arrays(kx[:, None, None], kx[None, :, None], kz[None, None, :])
kvec = [KX, KY, KZ]
inv = lambda f: np.fft.irfftn(f, s=(N, N, N))

phi_k = -delta_k / k**2                  # 식 (23). delta_k에 D가 이미 들어 있다
phi_k[0, 0, 0] = 0
psi1 = np.array([inv(-1j * ki * phi_k) for ki in kvec])        # -grad(phi)
```

다음은 2차다. 식 (35)의 source를 real space에서 만들고 Poisson equation을 한 번 더 푼다. `delta_k`에 $$D$$가 들어 있으므로 $$\phi^{(2)}$$에는 $$D^2$$이 들어 있고, 식 (37)의 $$-3/7$$만 곱하면 된다.

```python
d2 = lambda i, j: inv(-kvec[i] * kvec[j] * phi_k)              # phi의 2차 미분
src = (d2(0, 0) * d2(1, 1) - d2(0, 1)**2 + d2(0, 0) * d2(2, 2) - d2(0, 2)**2
       + d2(1, 1) * d2(2, 2) - d2(1, 2)**2)
phi2_k = -np.fft.rfftn(src) / k**2
phi2_k[0, 0, 0] = 0
psi2 = -3 / 7 * np.array([inv(1j * ki * phi2_k) for ki in kvec])   # D2 grad(phi2)
```

위치와 속도는 식 (39)와 식 (40)이다. $$H$$를 $$100\,E(a)$$로 쓰면 길이가 $$h^{-1}\,\mathrm{Mpc}$$일 때 속도가 km/s로 나온다.

```python
Oma = Om / a**3 / E(a)**2
f1, f2 = Oma**0.55, 2 * Oma**(6 / 11)
H = 100 * E(a)                           # km/s per Mpc/h
cell = L / N
q = np.stack(np.meshgrid(*[np.arange(N) * cell] * 3, indexing="ij"))   # 입자를 grid에 놓는다

pos_za = (q + psi1) % L
vel_za = a * H * f1 * psi1
pos_2lpt = (q + psi1 + psi2) % L
vel_2lpt = a * H * (f1 * psi1 + f2 * psi2)
```

이제 확인한다. 앞의 네 줄은 시작 redshift를 판단할 때 보는 숫자들이다. 그 아래는 옮긴 입자로 density를 다시 재서 처음에 넣은 $$\delta$$와 견준 것이다. 입자를 grid에 나눠 담는 데는 cloud-in-cell(CIC)을 쓰고, CIC가 field를 번지게 한 만큼은 window로 나눠서 되돌린다.

```python
def cic(pos):                            # 입자를 가까운 cell 여덟 개에 나눠 담는다
    g = np.zeros((N, N, N))
    s = pos.reshape(3, -1) / cell
    i0 = np.floor(s).astype(int)
    d = s - i0
    for ox in (0, 1):
        for oy in (0, 1):
            for oz in (0, 1):
                wgt = (np.where(ox, d[0], 1 - d[0]) * np.where(oy, d[1], 1 - d[1])
                       * np.where(oz, d[2], 1 - d[2]))
                np.add.at(g, ((i0[0] + ox) % N, (i0[1] + oy) % N, (i0[2] + oz) % N), wgt)
    return g - 1

rms = lambda v: np.sqrt((v**2).sum(0).mean())
print("a, Omega_m(a), f1, f2   =", round(a, 4), round(Oma, 5), round(f1, 5), round(f2, 5))
print("rms |psi1| / cell       =", round(rms(psi1) / cell, 4))
print("rms |psi2| / rms |psi1| =", round(rms(psi2) / rms(psi1), 4))
print("rms velocity (km/s)     =", round(rms(vel_za), 2))
print("max |d psi_x / d q_x|   =", round(np.abs(d2(0, 0)).max(), 3))

window = np.prod([np.sinc(ki * cell / 2 / np.pi)**2 for ki in kvec], axis=0)
for name, pos in (("ZA", pos_za), ("2LPT", pos_2lpt)):
    dk = np.fft.rfftn(cic(pos)) / window
    print(name, "density / linear density")
    for lo, hi in ((1, 4), (4, 8), (8, 16), (16, 32)):
        m = (k >= lo * kf) & (k < hi * kf)
        r = (dk[m] * np.conj(delta_k[m])).real.sum() / (np.abs(delta_k[m])**2).sum()
        print(f"   {lo * kf:.3f} - {hi * kf:.3f} h/Mpc   {r:.4f}")
```

```text
a, Omega_m(a), f1, f2   = 0.02 0.99998 0.99999 1.99998
rms |psi1| / cell       = 0.1204
rms |psi2| / rms |psi1| = 0.0044
rms velocity (km/s)     = 95.56
max |d psi_x / d q_x|   = 0.151
ZA density / linear density
   0.025 - 0.098 h/Mpc   1.0009
   0.098 - 0.196 h/Mpc   0.9932
   0.196 - 0.393 h/Mpc   0.9906
   0.393 - 0.785 h/Mpc   0.9585
2LPT density / linear density
   0.025 - 0.098 h/Mpc   1.0009
   0.098 - 0.196 h/Mpc   0.9929
   0.196 - 0.393 h/Mpc   0.9905
   0.393 - 0.785 h/Mpc   0.9582
```

- $$z = 49$$에서는 $$\Omega_m(a)$$가 사실상 1이고 $$f_1 = 1$$, $$f_2 = 2$$다. 식 (38)의 보정이 이 시각에는 필요 없다는 뜻이다.
- displacement의 rms는 cell 크기의 12%다. 입자가 제자리에서 조금 움직였을 뿐이다.
- 2차 displacement는 1차의 0.4%다. 작지만 위에서 말했듯이 이것을 빼면 transient가 남는다.
- $$\Psi_{x,x}$$의 최댓값은 0.15다. 1에서 멀리 있으므로 shell crossing이 가까운 입자는 없다.
- 옮긴 입자로 잰 density는 큰 scale에서 넣은 $$\delta$$와 0.1% 안에서 같다. 작은 scale로 갈수록 몇 퍼센트 어긋나는데, 이것은 linear한 식 (17)과 정확한 식 (16)의 차이, 그리고 입자 수가 유한해서 생기는 aliasing이다.

마지막 표에서 ZA와 2LPT의 차이는 넷째 자리에서나 보인다. 시작 시각의 density만 보면 둘은 거의 같고, 차이는 그 뒤의 진화에서 드러난다.

## 정리

- IC의 입자는 균일한 배치에서 displacement만큼 옮긴 것이다. density는 식 (16)의 Jacobian으로 정해진다.
- 요동은 식 (7)에 따라 자란다. growing mode만 남기면 속도가 density에서 정해진다.
- 1차가 Zel'dovich approximation이다. displacement는 식 (24), 속도는 식 (26)이다.
- 2차가 2LPT다. 식 (35)의 potential을 하나 더 풀고 식 (37)의 $$-3/7$$을 곱해서 식 (39)와 식 (40)에 넣는다.
- 2차 항은 작지만 빼면 transient가 남는다. 차수가 높을수록 늦게 시작할 수 있다.
- 입자의 질량은 식 (41)이고, 속도를 쓸 때는 식 (42) 같은 code의 약속을 확인한다.

여기까지가 dark matter만 있는 경우의 전부다. 실제 code가 이 과정을 어떻게 구현하는지, 그리고 baryon을 넣으면 무엇이 달라지는지는 [3편]({% post_url 2026-12-26-ic-music-dmo-baryon %})에서 본다.

## 참고 문서

- Ya. B. Zel'dovich, Gravitational instability: An approximate theory for large density perturbations, *Astronomy & Astrophysics* 5, 84, 1970
- F. R. Bouchet, S. Colombi, E. Hivon, R. Juszkiewicz, [Perturbative Lagrangian approach to gravitational instability](https://arxiv.org/abs/astro-ph/9406013), 1995
- R. Scoccimarro, [Transients from initial conditions: a perturbative analysis](https://arxiv.org/abs/astro-ph/9711187), 1998, 부록 D
- M. Crocce, S. Pueblas, R. Scoccimarro, [Transients from initial conditions in cosmological simulations](https://arxiv.org/abs/astro-ph/0606505), 2006
- A. Jenkins, [Second-order Lagrangian perturbation theory initial conditions for resimulations](https://arxiv.org/abs/0910.0258), 2010
- M. Michaux, O. Hahn, C. Rampf, R. E. Angulo, [Accurate initial conditions for cosmological N-body simulations: minimizing truncation and discreteness errors](https://arxiv.org/abs/2008.09588), 2021
- A. J. S. Hamilton, [Formulae for growing and decaying modes of linear density perturbations](https://arxiv.org/abs/astro-ph/0006089), 2001
- S. D. M. White, [Formation and evolution of galaxies: Les Houches lectures](https://arxiv.org/abs/astro-ph/9410043), 1994
