---
title: "Christoffel symbol"
description: FLRW metric에서 열세 개를 하나씩 계산하기
categories:
  - Cosmology
math: true
---

[Friedmann equation]({% post_url 2026-12-25-friedmann-equation %})을 끌어낼 때 Christoffel symbol은 결과만 적고 넘어갔다. 여기서는 그 계산을 처음부터 한다. Christoffel symbol이 무엇이고 metric에서 어떻게 나오는지 본 다음, sphere에서 한 번 연습하고, 팽창하는 우주의 metric에서 0이 아닌 component 열세 개를 모두 구한다. 마지막에는 그 결과만으로 빛의 파장이 우주와 함께 늘어난다는 것을 보인다.

## 전체 그림

계산을 시작하기 전에, 앞으로 나올 것들이 서로 어떤 관계인지부터 쭉 이야기해 두려고 한다.

휘어진 공간이나 휘어진 coordinate에서는 자리마다 basis vector가 달라서, vector를 미분하려면 component가 변한 것뿐 아니라 basis vector가 변한 것도 같이 세어야 한다. 이 basis vector의 변화를 적은 계수가 Christoffel symbol이고, 그것을 넣어서 고친 미분이 covariant derivative이다. 그런데 Christoffel symbol은 따로 주어지는 것이 아니라 metric에서 나온다. symmetric하다는 것과 metric을 보존한다는 두 조건을 걸면 metric의 1차 미분만으로 하나로 정해지기 때문이다. 결국 metric만 알면 나머지는 전부 계산이라고 봐도 무관하고, 이 글이 하는 일도 그 계산을 FLRW metric에 대해 끝까지 해보는 것이다.

| 무엇 | 어디서 나오는가 | 식 |
|---|---|---|
| Christoffel symbol의 정의 | basis vector가 자리에 따라 변한 양 | (2) |
| covariant derivative | component의 변화에 basis의 변화를 더한 것 | (3) |
| metric으로 쓴 공식 | symmetric하고 metric을 보존한다는 조건 | (6) |
| FLRW metric에서의 component 열세 개 | 식 (6)에 metric을 넣은 것 | (11)~(17) |
| momentum과 redshift | geodesic equation에 그 component를 넣은 것 | (18)~(21) |

표의 마지막 줄이 이 계산을 하는 이유이다. Christoffel symbol은 geodesic equation을 통해서 입자와 빛이 어떻게 움직이는지를 정하고, FLRW metric에서는 그 결과가 momentum이 scale factor에 반비례해서 줄어든다는 것, 곧 redshift이다.

표기는 Friedmann equation 글과 같다. metric signature는 $$(-,+,+,+)$$이고 coordinate는 $$x^\mu = (ct, r, \theta, \phi)$$이며, Greek index는 0부터 3까지, Latin index는 공간인 1부터 3까지 달린다. 위와 아래에 같은 index가 나오면 그 index에 대해 더하는데, 더하지 않는 곳은 따로 말한다. 문자 위의 점은 $$t$$로 미분했다는 뜻이고 $$\partial_0 = c^{-1}\,\partial/\partial t$$이다.

## Vector를 미분한다는 것

flat space의 Cartesian coordinate에서는 vector를 미분할 때 component만 미분하면 된다. basis vector가 어디서나 같기 때문이다. polar coordinate만 써도 사정이 달라진다. 자리를 옮기면 basis vector의 방향과 길이가 바뀐다. vector를 component와 basis로 $$V = V^\nu e_\nu$$라고 쓰고 미분하면 항이 둘 나온다.

$$
\partial_\mu V = \left( \partial_\mu V^\nu \right) e_\nu + V^\nu\,\partial_\mu e_\nu
\tag{1}
$$

둘째 항의 $$\partial_\mu e_\nu$$는 basis vector가 변한 양이고, 이것도 vector이므로 다시 basis로 펼 수 있다. 그 계수가 **Christoffel symbol**이다.

$$
\partial_\mu e_\nu = \Gamma^\lambda_{\mu\nu}\,e_\lambda
\tag{2}
$$

index 셋의 뜻은 이렇다. 아래의 $$\mu$$ 방향으로 움직일 때, 아래의 $$\nu$$번째 basis vector가 변한 양의, 위의 $$\lambda$$번째 component이다. 식 (2)를 식 (1)에 넣고 index 이름을 정리하면 component만으로 쓴 미분이 된다. 이것을 **covariant derivative**라고 한다.

<div class="box" markdown="1">

$$
\nabla_\mu V^\nu = \partial_\mu V^\nu + \Gamma^\nu_{\mu\lambda}\,V^\lambda
\tag{3}
$$

</div>

lower index를 가진 component에서는 부호가 반대다. scalar $$V^\nu \omega_\nu$$의 미분에는 Christoffel symbol이 없어야 하기 때문이다.

$$
\nabla_\mu \omega_\nu = \partial_\mu \omega_\nu - \Gamma^\lambda_{\mu\nu}\,\omega_\lambda
\tag{4}
$$

index가 여럿인 tensor에서는 index마다 항이 하나씩 붙는다. upper index에는 식 (3)처럼 더하고 lower index에는 식 (4)처럼 뺀다.

Christoffel symbol은 index가 셋이지만 tensor가 아니다. flat space에서도 Cartesian coordinate에서는 전부 0이고 polar coordinate에서는 0이 아니다. tensor라면 한 coordinate system에서 0일 때 모든 coordinate system에서 0이어야 한다. Christoffel symbol은 공간이 휘었는지가 아니라 coordinate의 basis가 어떻게 변하는지를 담는다. 공간이 휘었는지는 이것을 한 번 더 미분해서 만드는 Riemann tensor가 알려 준다.

## Metric에서 구하기

휜 spacetime에서는 식 (2)를 그대로 계산할 수 없어서, 조건 두 개로 Christoffel symbol을 정한다.

- **Symmetric하다.** lower index 둘을 바꿔도 같다. 곧 $$\Gamma^\lambda_{\mu\nu} = \Gamma^\lambda_{\nu\mu}$$이다.
- **Metric을 보존한다.** vector를 parallel transport해도 길이와 각도가 변하지 않는다. 식으로는 metric의 covariant derivative가 0이다.

둘째 조건을 식 (4)의 규칙대로 쓰면 다음과 같다.

$$
\nabla_\lambda g_{\mu\nu} = \partial_\lambda g_{\mu\nu} - \Gamma^\sigma_{\lambda\mu}\,g_{\sigma\nu} - \Gamma^\sigma_{\lambda\nu}\,g_{\mu\sigma} = 0
\tag{5}
$$

이 식을 index 셋을 돌려 가며 세 번 쓴다.

$$
\begin{aligned}
\partial_\lambda g_{\mu\nu} &= \Gamma^\sigma_{\lambda\mu}\,g_{\sigma\nu} + \Gamma^\sigma_{\lambda\nu}\,g_{\mu\sigma} \\[4pt]
\partial_\mu g_{\nu\lambda} &= \Gamma^\sigma_{\mu\nu}\,g_{\sigma\lambda} + \Gamma^\sigma_{\mu\lambda}\,g_{\nu\sigma} \\[4pt]
\partial_\nu g_{\lambda\mu} &= \Gamma^\sigma_{\nu\lambda}\,g_{\sigma\mu} + \Gamma^\sigma_{\nu\mu}\,g_{\lambda\sigma}
\end{aligned}
$$

둘째 줄과 셋째 줄을 더하고 첫째 줄을 뺀다. 첫째 조건인 symmetry 때문에 오른쪽 항 여섯 개 가운데 넷이 둘씩 지워지고 같은 항 둘이 남는다.

$$
\partial_\mu g_{\nu\lambda} + \partial_\nu g_{\lambda\mu} - \partial_\lambda g_{\mu\nu} = 2\,\Gamma^\sigma_{\mu\nu}\,g_{\sigma\lambda}
$$

양변에 inverse metric $$g^{\rho\lambda}$$를 곱해서 왼쪽의 metric을 없애면 Christoffel symbol이 metric의 미분으로 정해진다.

<div class="box" markdown="1">

$$
\Gamma^\rho_{\mu\nu} = \frac{1}{2}\,g^{\rho\lambda} \left( \partial_\mu g_{\lambda\nu} + \partial_\nu g_{\lambda\mu} - \partial_\lambda g_{\mu\nu} \right)
\tag{6}
$$

</div>

4차원에서 upper index는 네 가지이고, symmetric한 lower index 쌍은 열 가지다. 독립인 component는 모두 40개다.

metric이 diagonal이면 식 (6)이 훨씬 간단해진다. inverse metric도 diagonal이라 $$g^{\lambda\lambda} = 1/g_{\lambda\lambda}$$이고, 괄호 안에서 살아남는 항이 많아야 하나다. 경우는 셋뿐이다. 아래 식 (7)에서는 같은 index가 되풀이되어도 더하지 않는다.

$$
\Gamma^\lambda_{\lambda\mu} = \frac{\partial_\mu g_{\lambda\lambda}}{2\,g_{\lambda\lambda}}, \qquad \Gamma^\lambda_{\mu\mu} = -\frac{\partial_\lambda g_{\mu\mu}}{2\,g_{\lambda\lambda}} \quad (\lambda \neq \mu), \qquad \Gamma^\lambda_{\mu\nu} = 0 \quad (\lambda \neq \mu \neq \nu \neq \lambda)
\tag{7}
$$

첫째 식은 $$\mu = \lambda$$일 때도 성립한다. 아래에서 하는 계산은 전부 이 세 줄을 쓴다.

## 연습: 2-sphere

반지름이 $$R$$인 sphere의 metric은 $$ds^2 = R^2 \left( d\theta^2 + \sin^2\theta\,d\phi^2 \right)$$이다. component는 $$g_{\theta\theta} = R^2$$과 $$g_{\phi\phi} = R^2 \sin^2\theta$$이고, 0이 아닌 미분은 $$\partial_\theta g_{\phi\phi} = 2R^2 \sin\theta \cos\theta$$ 하나다. 그러니 식 (7)에서 이 미분이 들어가는 두 개만 살아남는다.

$$
\Gamma^\theta_{\phi\phi} = -\frac{\partial_\theta g_{\phi\phi}}{2\,g_{\theta\theta}} = -\sin\theta \cos\theta, \qquad \Gamma^\phi_{\theta\phi} = \frac{\partial_\theta g_{\phi\phi}}{2\,g_{\phi\phi}} = \cot\theta
\tag{8}
$$

2차원에서 독립인 component는 여섯 개이고 나머지 넷은 0이다. 반지름 $$R$$이 결과에서 사라졌다는 점을 봐 두자. 식 (6)에는 metric과 inverse metric이 한 번씩 곱해져 있어서, metric 전체에 곱해진 상수는 지워진다.

## 팽창하는 우주의 metric

homogeneous하고 isotropic한 우주의 metric은 Friedmann–Lemaître–Robertson–Walker(FLRW) metric이다.

$$
ds^2 = -c^2 dt^2 + a(t)^2 \left[ \frac{dr^2}{1 - k r^2} + r^2 d\theta^2 + r^2 \sin^2\theta\,d\phi^2 \right]
\tag{9}
$$

diagonal metric이고 component는 넷이다.

$$
g_{00} = -1, \qquad g_{rr} = \frac{a^2}{1 - k r^2}, \qquad g_{\theta\theta} = a^2 r^2, \qquad g_{\phi\phi} = a^2 r^2 \sin^2\theta
\tag{10}
$$

식 (7)에 넣을 재료는 metric의 미분이다. $$g_{00}$$은 상수이고, 어떤 component도 $$\phi$$에 의존하지 않는다. 남는 것을 모두 적으면 다음 표와 같다.

| component | $$\partial_0$$ | $$\partial_r$$ | $$\partial_\theta$$ |
|---|---|---|---|
| $$g_{rr}$$ | $$\dfrac{2a\dot{a}}{c\,(1 - kr^2)}$$ | $$\dfrac{2a^2 k r}{(1 - kr^2)^2}$$ | $$0$$ |
| $$g_{\theta\theta}$$ | $$\dfrac{2a\dot{a}\,r^2}{c}$$ | $$2a^2 r$$ | $$0$$ |
| $$g_{\phi\phi}$$ | $$\dfrac{2a\dot{a}\,r^2 \sin^2\theta}{c}$$ | $$2a^2 r \sin^2\theta$$ | $$2a^2 r^2 \sin\theta \cos\theta$$ |

0이 아닌 미분은 일곱 개다. 첫째 열은 모두 $$\partial_0 g_{ii} = (2\dot{a}/ca)\,g_{ii}$$로 쓸 수 있다. 시간에 따라 변하는 것이 $$a^2$$뿐이기 때문이다.

## Time index가 낀 component

먼저 $$g_{00}$$이 상수라는 데서 세 종류가 사라진다. 식 (7)의 첫째와 둘째 식에서 분자가 $$g_{00}$$의 미분이 되기 때문이다.

$$
\Gamma^0_{00} = 0, \qquad \Gamma^0_{0i} = 0, \qquad \Gamma^i_{00} = 0
\tag{11}
$$

upper index가 0이고 lower index가 같은 spatial index인 경우는 식 (7)의 둘째 식이다. $$g_{00} = -1$$이므로 표의 첫째 열을 2로 나누면 된다.

$$
\Gamma^0_{rr} = \frac{a\dot{a}}{c\,(1 - kr^2)}, \qquad \Gamma^0_{\theta\theta} = \frac{a\dot{a}\,r^2}{c}, \qquad \Gamma^0_{\phi\phi} = \frac{a\dot{a}\,r^2 \sin^2\theta}{c}
\tag{12}
$$

식 (9)의 대괄호 안을 공간의 metric $$\gamma_{ij}\,dx^i dx^j$$라고 쓰면 이 셋은 $$\Gamma^0_{ij} = (a\dot{a}/c)\,\gamma_{ij}$$ 한 줄이다. lower index 하나가 0인 경우는 식 (7)의 첫째 식이다. 표의 첫째 열을 $$2g_{ii}$$로 나누면 셋이 모두 같은 값이 된다.

$$
\Gamma^r_{0r} = \Gamma^\theta_{0\theta} = \Gamma^\phi_{0\phi} = \frac{\dot{a}}{c\,a}
\tag{13}
$$

곧 $$\Gamma^i_{0j} = (H/c)\,\delta^i_j$$이고, $$H = \dot{a}/a$$는 expansion rate이다. 식 (12)와 (13)의 여섯 개가 팽창을 담고 있다. 우주가 팽창하지 않으면, 곧 $$\dot{a} = 0$$이면 여섯 개 모두 0이다.

## Spatial component

index가 모두 공간이면 분자와 분모의 $$a^2$$이 지워져서 시간이 사라진다. 표의 둘째 열에서 다섯 개가 나온다. 먼저 upper index가 $$r$$인 것 셋이다.

$$
\Gamma^r_{rr} = \frac{\partial_r g_{rr}}{2\,g_{rr}} = \frac{1 - kr^2}{2a^2} \cdot \frac{2a^2 k r}{(1 - kr^2)^2} = \frac{k r}{1 - k r^2}
\tag{14}
$$

$$
\Gamma^r_{\theta\theta} = -\frac{\partial_r g_{\theta\theta}}{2\,g_{rr}} = -r \left( 1 - k r^2 \right), \qquad \Gamma^r_{\phi\phi} = -\frac{\partial_r g_{\phi\phi}}{2\,g_{rr}} = -r \left( 1 - k r^2 \right) \sin^2\theta
\tag{15}
$$

다음은 lower index에 $$r$$이 하나 있는 것 둘이다.

$$
\Gamma^\theta_{r\theta} = \frac{\partial_r g_{\theta\theta}}{2\,g_{\theta\theta}} = \frac{1}{r}, \qquad \Gamma^\phi_{r\phi} = \frac{\partial_r g_{\phi\phi}}{2\,g_{\phi\phi}} = \frac{1}{r}
\tag{16}
$$

표의 셋째 열에서 나오는 둘은 sphere에서 구한 식 (8)과 같다.

$$
\Gamma^\theta_{\phi\phi} = -\frac{\partial_\theta g_{\phi\phi}}{2\,g_{\theta\theta}} = -\sin\theta \cos\theta, \qquad \Gamma^\phi_{\theta\phi} = \frac{\partial_\theta g_{\phi\phi}}{2\,g_{\phi\phi}} = \cot\theta
\tag{17}
$$

공간의 curvature $$k$$는 upper index가 $$r$$인 식 (14)와 (15)에만 들어 있다. flat space에서는 $$\Gamma^r_{rr} = 0$$이 되고 나머지는 spherical coordinate로 쓴 Euclidean space의 Christoffel symbol이다. 공간이 flat해도 coordinate가 곡선이면 0이 아니라는 앞의 말 그대로다.

## 한눈에 보기

독립인 component 40개 가운데 0이 아닌 것은 열세 개다. 식 (12)에서 셋, 식 (13)에서 셋, 식 (14)부터 (17)까지에서 일곱이다.

$$
\begin{aligned}
\Gamma^0_{rr} &= \frac{a\dot{a}}{c\,(1 - kr^2)}, & \Gamma^0_{\theta\theta} &= \frac{a\dot{a}\,r^2}{c}, & \Gamma^0_{\phi\phi} &= \frac{a\dot{a}\,r^2 \sin^2\theta}{c}, \\[6pt]
\Gamma^r_{0r} &= \frac{\dot{a}}{c\,a}, & \Gamma^\theta_{0\theta} &= \frac{\dot{a}}{c\,a}, & \Gamma^\phi_{0\phi} &= \frac{\dot{a}}{c\,a}, \\[6pt]
\Gamma^r_{rr} &= \frac{k r}{1 - k r^2}, & \Gamma^r_{\theta\theta} &= -r \left( 1 - k r^2 \right), & \Gamma^r_{\phi\phi} &= -r \left( 1 - k r^2 \right) \sin^2\theta, \\[6pt]
\Gamma^\theta_{r\theta} &= \frac{1}{r}, & \Gamma^\phi_{r\phi} &= \frac{1}{r}, & & \\[6pt]
\Gamma^\theta_{\phi\phi} &= -\sin\theta \cos\theta, & \Gamma^\phi_{\theta\phi} &= \cot\theta & &
\end{aligned}
$$

Friedmann equation 글의 식 (9), (10), (11)은 이 열세 개를 세 묶음으로 줄여 쓴 것이다.

## Geodesic

Christoffel symbol이 바로 쓰이는 곳이 geodesic이다. 힘을 받지 않는 입자는 자기 속도 vector를 parallel transport하면서 움직이고, 그 경로 $$x^\mu(\lambda)$$는 다음 식을 따른다.

<div class="box" markdown="1">

$$
\frac{d^2 x^\mu}{d\lambda^2} + \Gamma^\mu_{\nu\rho}\,\frac{dx^\nu}{d\lambda}\,\frac{dx^\rho}{d\lambda} = 0
\tag{18}
$$

</div>

이 식에 위에서 구한 component를 넣으면 두 가지를 바로 알 수 있다.

**가만히 있는 관측자는 free fall 중이다.** spatial coordinate가 변하지 않는 관측자는 $$dx^\mu/d\lambda$$의 0번 component만 0이 아니다. 그러면 식 (18)의 둘째 항에는 $$\Gamma^\mu_{00}$$만 남는데, 식 (11)에서 이것은 모두 0이다. 팽창을 따라 움직이는 관측자는 아무 힘도 받지 않고, coordinate time $$t$$가 곧 그 관측자의 시계가 재는 시간이다. Friedmann equation 글에서 fluid의 4-velocity를 $$u^\mu = (c, 0, 0, 0)$$으로 둔 근거가 이것이다.

**Momentum은 scale factor에 반비례해서 줄어든다.** 움직이는 입자에 대해 $$P^\mu = dx^\mu/d\lambda$$라고 쓰자. 질량이 $$m$$인 입자에서는 proper time을 $$m$$으로 나눈 것을 $$\lambda$$로 잡으면 $$P^\mu$$가 4-momentum이 된다. 식 (18)의 0번 component에는 식 (12)만 들어간다.

$$
\frac{dP^0}{d\lambda} = -\Gamma^0_{ij}\,P^i P^j = -\frac{a\dot{a}}{c}\,\gamma_{ij}\,P^i P^j = -\frac{\dot{a}}{c\,a}\,p^2
\tag{19}
$$

여기서 $$p^2 \equiv g_{ij}\,P^i P^j = a^2 \gamma_{ij}\,P^i P^j$$는 관측자가 재는 momentum의 크기의 제곱이다. 이제 두 가지를 쓴다. 하나는 $$P^0 = c\,dt/d\lambda$$이므로 $$d/d\lambda = (P^0/c)\,d/dt$$라는 것이다. 다른 하나는 4-momentum의 크기가 일정하다는 조건 $$-(P^0)^2 + p^2 = -m^2 c^2$$이다. 이것을 미분하면 $$P^0\,dP^0 = p\,dp$$이다. 둘을 식 (19)의 왼쪽에 넣는다.

$$
\frac{P^0}{c}\,\frac{dP^0}{dt} = \frac{p}{c}\,\frac{dp}{dt} = -\frac{\dot{a}}{c\,a}\,p^2
$$

정리하면 질량과 상관없는 식이 남는다.

$$
\frac{\dot{p}}{p} = -\frac{\dot{a}}{a}, \qquad p \propto \frac{1}{a}
\tag{20}
$$

빛의 momentum은 파장에 반비례하므로, 빛의 파장은 $$a$$에 비례해서 늘어난다. scale factor가 $$a$$일 때 나온 빛을 오늘 받으면 파장은 $$1/a$$배가 되어 있다. 이것이 cosmological redshift다. 받은 파장을 $$\lambda_{\mathrm{obs}}$$, 나올 때의 파장을 $$\lambda_{\mathrm{emit}}$$이라고 쓰면 redshift $$z$$는 다음과 같다.

<div class="box" markdown="1">

$$
1 + z \equiv \frac{\lambda_{\mathrm{obs}}}{\lambda_{\mathrm{emit}}} = \frac{1}{a}
\tag{21}
$$

</div>

radiation의 density가 $$a^{-4}$$으로 줄어드는 것도 여기서 읽을 수 있다. 광자의 number density가 $$a^{-3}$$으로 줄고, 광자 하나의 energy가 식 (20)에 따라 $$a^{-1}$$으로 줄기 때문이다.

## 컴퓨터로 확인하기

component가 40개라 하나쯤 빠뜨리기 쉽다. `sympy`로 식 (6)을 그대로 옮겨서 0이 아닌 component를 모두 찍어 본다.

```python
import sympy as sp

t, r, th, ph, c, k = sp.symbols("t r theta phi c k")
a = sp.Function("a")(t)
x = [t, r, th, ph]
names = ["0", "r", "θ", "φ"]
N = range(4)

# 식 (9): FLRW metric
g = sp.diag(-1, a**2 / (1 - k * r**2), a**2 * r**2, a**2 * r**2 * sp.sin(th)**2)
gi = g.inv()


def d(f, m):
    """x^0 = ct 이므로 0번 coordinate로 미분하면 1/c 이 붙는다."""
    return sp.diff(f, t) / c if m == 0 else sp.diff(f, x[m])


# 식 (6)을 그대로 옮긴다. lower index는 symmetric하므로 m <= n 만 본다.
count = 0
for l in N:
    for m in N:
        for n in range(m, 4):
            G = sp.simplify(sum(gi[l, s] * (d(g[s, m], n) + d(g[s, n], m) - d(g[m, n], s)) for s in N) / 2)
            if G != 0:
                count += 1
                print(f"Γ^{names[l]}_{names[m]}{names[n]} = {G}")
print("0이 아닌 component:", count, "/ 40")
```

```text
Γ^0_rr = -a(t)*Derivative(a(t), t)/(c*(k*r**2 - 1))
Γ^0_θθ = r**2*a(t)*Derivative(a(t), t)/c
Γ^0_φφ = r**2*a(t)*sin(theta)**2*Derivative(a(t), t)/c
Γ^r_0r = Derivative(a(t), t)/(c*a(t))
Γ^r_rr = -k*r/(k*r**2 - 1)
Γ^r_θθ = k*r**3 - r
Γ^r_φφ = r*(k*r**2 - 1)*sin(theta)**2
Γ^θ_0θ = Derivative(a(t), t)/(c*a(t))
Γ^θ_rθ = 1/r
Γ^θ_φφ = -sin(2*theta)/2
Γ^φ_0φ = Derivative(a(t), t)/(c*a(t))
Γ^φ_rφ = 1/r
Γ^φ_θφ = 1/tan(theta)
0이 아닌 component: 13 / 40
```

열세 개이고 위에서 손으로 구한 것과 같다. 모양이 다른 것은 `sympy`가 정리한 방식 때문이다. 예를 들어 `-sin(2*theta)/2`는 $$-\sin\theta\cos\theta$$이고 `k*r**3 - r`은 $$-r(1 - kr^2)$$이다.

## 정리

- Christoffel symbol은 자리를 옮길 때 basis vector가 얼마나 변하는지를 적은 계수이고, 식 (6)으로 metric에서 구한다.
- diagonal metric에서는 식 (7)의 세 줄이면 된다. 재료는 metric의 미분 가운데 0이 아닌 것뿐이다.
- FLRW metric에서는 40개 가운데 열세 개가 0이 아니다. 여섯 개는 팽창에서, 일곱 개는 spatial coordinate에서 온다.
- geodesic equation (18)에 넣으면 momentum이 $$1/a$$로 줄어든다는 식 (20)과 redshift 식 (21)이 나온다.

이 결과로 Ricci tensor를 계산해서 field equation에 넣는 일은 [Friedmann equation]({% post_url 2026-12-25-friedmann-equation %}) 글에서 이어진다.

## 참고 문서

- S. M. Carroll, [Lecture Notes on General Relativity](https://arxiv.org/abs/gr-qc/9712019), 3장
- D. Baumann, *Cosmology*
- B. Schutz, *A First Course in General Relativity*
