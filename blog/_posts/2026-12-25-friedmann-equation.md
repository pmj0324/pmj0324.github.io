---
title: "Friedmann equation: derivation"
description: Einstein field equation에서 Friedmann equation까지
categories:
  - Cosmology
math: true
---

본인의 인생을 바꾼 그림이 하나가 있다. 다음은 교학사 교과서 페이지의 우주 팽창 속도에 대한 식이다. 이 그래프에 대한 궁금증이 필자를 여기까지 이끌어왔다. 바로 **Friedmann equation**이다. 우주가 얼마나 빨리 팽창하는지를 그 안에 들어 있는 matter와 energy로
정해 주는 식이고, 정말 유명한 우주의 나이도 아주 오래 전의 은하까지의 거리도 결국 이 식 하나를 풀어서
얻는다. 문제는 처음 보면 기호가 너무 많다는 것이다. 무엇이 변하는 값이고 무엇이
상수인지부터 헷갈린다.

이 글에서는 그 식을 그냥 받아들이지 않고 처음부터 끌어내 본다. 출발점은 Einstein field equation이다. 여기에 homogeneous하고 isotropic한 우주의 metric을 넣고 Christoffel symbol과 Ricci tensor를 하나씩 계산하면 Friedmann equation 두 개가 남는다. 그 식을 풀어서 처음의 그 그래프를 직접 그리고 우주의 나이와 거리를 구하는 일은 [application 편]({% post_url 2026-12-26-friedmann-application %})에서 한다.

## 전체 그림

유도를 시작하기 전에, 앞으로 나올 것들이 서로 어떤 관계인지부터 쭉 이야기해 두려고 한다. 계산이 길어서 중간에 길을 잃기 쉬운데, 그럴 때마다 여기로 돌아오면 된다.

Einstein field equation은 왼쪽에 spacetime의 curvature를, 오른쪽에 그 안에 들어 있는 matter와 energy를 놓고 둘이 같다고 말하는 식이다. 그래서 할 일은 양쪽을 각각 우주에 맞게 적은 다음 같다고 놓는 것이 전부라고 봐도 무관하다. 왼쪽은 metric 하나에서 모두 나온다. cosmological principle이 metric의 모양을 scale factor $$a(t)$$와 curvature $$k$$만 남기고 정해 주는데 이것이 FLRW metric이고, 그 metric을 미분하면 Christoffel symbol이, Christoffel symbol을 다시 미분하면 Ricci tensor가, 그것을 metric과 묶으면 Einstein tensor가 나온다. 오른쪽은 같은 대칭 때문에 density $$\rho$$와 pressure $$p$$만으로 정해지는 perfect fluid가 된다. 순서대로 적으면 다음과 같다.

| 단계 | 들어가는 것 | 나오는 것 |
|---|---|---|
| FLRW metric | cosmological principle | metric $$g_{\mu\nu}$$, 식 (5)~(7) |
| Christoffel symbol | metric의 1차 미분 | 식 (9)~(11) |
| Ricci tensor | Christoffel symbol의 미분과 곱 | 식 (12)~(14) |
| Einstein tensor | Ricci tensor와 metric | field equation의 왼쪽, 식 (15)~(16) |
| perfect fluid | 같은 대칭 | field equation의 오른쪽, 식 (17)~(18) |
| Friedmann equation | field equation의 component | 식 (19), 식 (21) |
| fluid equation | energy-momentum conservation | 식 (23) |

이렇게 양쪽을 다 적고 나면 field equation의 time component가 첫 번째 Friedmann equation을, spatial component가 acceleration equation을 준다. 여기에 energy-momentum conservation에서 나오는 fluid equation까지 더하면 식이 셋이 되는데, 사실 셋이 모두 독립인 것은 아니고 둘에서 나머지 하나가 나온다.

계산에는 metric signature $$(-,+,+,+)$$와 coordinate $$x^\mu = (ct, r, \theta, \phi)$$를 쓴다. Greek index는 0부터 3까지, Latin index는 공간인 1부터 3까지 달리고, 위와 아래에 같은 index가 나오면 그 index에 대해 더한다. 문자 위의 점은 $$t$$로 미분했다는 뜻인데, $$x^0 = ct$$이므로 $$\partial_0 = c^{-1}\,\partial/\partial t$$라는 점만 주의하면 된다.

## Einstein field equation

general relativity에서 spacetime의 모양과 그 안에 든 matter는 다음 식으로 묶여 있다.

<div class="box" markdown="1">

$$
G_{\mu\nu} + \Lambda g_{\mu\nu} = \frac{8\pi G}{c^4}\,T_{\mu\nu}
\tag{1}
$$

</div>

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

<div class="box" markdown="1">

$$
H^2 \equiv \left( \frac{\dot{a}}{a} \right)^2 = \frac{8\pi G}{3}\,\rho - \frac{k c^2}{a^2} + \frac{\Lambda c^2}{3}
\tag{19}
$$

</div>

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

<div class="box" markdown="1">

$$
\frac{\ddot{a}}{a} = -\frac{4\pi G}{3} \left( \rho + \frac{3p}{c^2} \right) + \frac{\Lambda c^2}{3}
\tag{21}
$$

</div>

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

<div class="box" markdown="1">

$$
\dot{\rho} + 3H \left( \rho + \frac{p}{c^2} \right) = 0
\tag{23}
$$

</div>

양변에 $$c^2 a^3$$을 곱하면 $$d(\rho c^2 a^3) = -p\,d(a^3)$$이 된다. 부피 $$a^3$$ 안의 energy가 팽창하면서 한 일만큼 줄어든다는 뜻이고, thermodynamics 제1법칙과 같은 모양이다.

식 (19), (21), (23)이 모두 독립인 것은 아니다. 식 (19)에 $$a^2$$을 곱해서 시간으로 미분하고 식 (23)으로 $$\dot{\rho}$$를 없애면 식 (21)이 나온다. 그래서 실제로 푸는 것은 식 (19)와 식 (23)이다.

## 여기서부터

남은 일은 식 (19)와 식 (23)을 푸는 것이다. pressure와 density의 관계를 정하면 식 (23)에서 density가 scale factor의 함수로 나오고, 그것을 식 (19)에 넣으면 $$a(t)$$에 대한 미분 방정식 하나가 된다. 그 식에서 expansion rate, 우주의 나이, 은하까지의 거리를 구하는 것이 [application 편]({% post_url 2026-12-26-friedmann-application %})이다.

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

## 책마다 다른 convention

같은 식이 책마다 조금씩 다르게 생겼다. 옮겨 적기 전에 다음을 확인하는 것이 좋다.

- **Metric signature.** 여기서는 $$(-,+,+,+)$$를 썼다. $$(+,-,-,-)$$를 쓰는 책에서는 식 (1)의 cosmological constant 항의 부호가 반대로 보인다. Ricci tensor의 정의에 붙는 부호도 책마다 다르다. 결과인 식 (19)와 (21)은 어느 쪽에서나 같다.
- **Density.** 여기서 $$\rho$$는 mass density다. energy density $$\varepsilon = \rho c^2$$을 쓰는 책에서는 식 (19)의 첫 항이 $$8\pi G \varepsilon/(3c^2)$$이 된다. 광속을 1로 두는 책에서는 둘을 구분하지 않는다.
- **Curvature.** 여기서는 $$a$$가 단위 없는 수이고 $$k$$가 길이의 제곱분의 1 단위를 가진 실수다. 반대로 $$k$$를 +1, 0, −1 가운데 하나로 고정하고 $$a$$에 길이 단위를 주는 책도 많다.
- **Flat하다는 말.** 우주가 flat하다는 것은 $$k = 0$$, 곧 공간이 flat하다는 뜻이다. scale factor가 변하는 한 spacetime은 휘어 있다.

## 정리

- Einstein field equation (1)에 cosmological principle을 넣으면 metric은 식 (5)가 되고, 미지수는 $$a(t)$$와 $$k$$만 남는다.
- time component에서 식 (19)가, spatial component에서 식 (21)이 나온다. 열 개였던 식이 두 개가 된다.
- energy conservation인 식 (23)은 field equation에 이미 들어 있다. 셋 가운데 독립인 것은 둘이고, 실제로 푸는 것은 식 (19)와 식 (23)이다.
- 이 식들을 푸는 일은 [application 편]({% post_url 2026-12-26-friedmann-application %})에서 이어진다.

## 참고 문서

- A. Friedmann, [Über die Krümmung des Raumes](https://doi.org/10.1007/BF01332580), Zeitschrift für Physik 10, 377 (1922)
- S. M. Carroll, [Lecture Notes on General Relativity](https://arxiv.org/abs/gr-qc/9712019), 8장
- D. Baumann, *Cosmology*
- B. Ryden, *Introduction to Cosmology*, 2판
