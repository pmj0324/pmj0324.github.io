---
title: "프리드만 방정식"
description: 우주의 구성 요소에 따른 팽창 변화
categories:
  - Cosmology
math: true
---

본인의 인생을 바꾼 그림이 하나가 있다. 다음은 교학사 교과서 페이지의 우주 팽창 속도에 대한 식이다. 이 그래프에 대한 궁증이 피자를 여기까지 이끌어왔다. 바로  **프리드만
방정식**이다. 우주가 얼마나 빨리 팽창하는지를 그 안에 들어 있는 물질과 에너지로
정해 주는 식이고, 정말 유명한 우주의 나이도 아주 오래 전의 은하까지의 거리도 결국 이 식 하나를 풀어서
얻는다. 문제는 처음 보면 기호가 너무 많다는 것이다. 무엇이 변하는 값이고 무엇이
상수인지부터 헷갈린다.

이 글에서는 그 식을 그냥 받아들이지 않고 처음부터 끌어내 본다. 출발점은 아인슈타인 장방정식이다. 여기에 균질하고 등방인 우주의 계량을 넣고 크리스토펠 기호와 리치 텐서를 하나씩 계산하면 프리드만 방정식 두 개가 남는다. 그다음 그 식을 풀어서 처음의 그 그래프를 직접 그려 본다.

계산에 쓰는 약속은 다음과 같다.

- 계량의 부호는 $$(-,+,+,+)$$로 둔다.
- 좌표는 $$x^\mu = (ct, r, \theta, \phi)$$이다. 그리스 문자 첨자는 0부터 3까지, 라틴 문자 첨자는 공간인 1부터 3까지 달린다.
- 위와 아래에 같은 첨자가 나오면 그 첨자에 대해 더한다.
- 문자 위의 점은 $$t$$로 미분했다는 뜻이다. $$x^0 = ct$$이므로 $$\partial_0 = c^{-1}\,\partial/\partial t$$이다.

## 아인슈타인 장방정식

일반 상대성 이론에서 시공간의 모양과 그 안에 든 물질은 다음 식으로 묶여 있다.

$$
G_{\mu\nu} + \Lambda g_{\mu\nu} = \frac{8\pi G}{c^4}\,T_{\mu\nu}
\tag{1}
$$

왼쪽은 기하다. 계량 $$g_{\mu\nu}$$와 우주 상수 $$\Lambda$$, 그리고 계량을 두 번 미분해서 만드는 아인슈타인 텐서 $$G_{\mu\nu}$$가 있다. 오른쪽의 $$T_{\mu\nu}$$는 에너지-운동량 텐서로, 물질과 에너지가 어디에 얼마나 있는지를 담는다. 계량에서 아인슈타인 텐서까지는 세 단계를 거친다.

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

차례로 크리스토펠 기호, 리치 텐서, 리치 스칼라와 아인슈타인 텐서다.

식 (1)은 대칭인 4×4 텐서의 식이라 성분으로 쓰면 열 개이고, 계량에 대한 비선형 2계 편미분 방정식이다. 일반적으로는 풀 수 없다. 풀 수 있는 것은 대칭성이 높아서 계량의 모양이 거의 정해져 있을 때뿐이고, 우주론이 바로 그런 경우다.

## 균질하고 등방인 우주의 계량

가정은 하나다. 충분히 큰 규모에서 우주는 어디나 같고(균질), 어느 방향으로 보나 같다(등방). 이것을 **우주 원리**라고 부른다. 이 가정은 계량에 세 가지 제약을 건다.

- 공간에 특별한 방향이 없어야 하므로 시간과 공간이 섞인 성분 $$g_{0i}$$는 0이다.
- 팽창을 따라 움직이는 관측자의 시계가 재는 시간을 $$t$$로 잡으면 $$g_{00} = -1$$이다.
- 같은 시각의 공간은 모든 점과 모든 방향이 동등하다. 이런 3차원 공간은 곡률이 어디서나 같은 값 $$k$$이고, 시간에 따라 변할 수 있는 것은 전체 크기뿐이다.

이것을 식으로 쓴 것이 프리드만-르메트르-로버트슨-워커(FLRW) 계량이다.

$$
ds^2 = -c^2 dt^2 + a(t)^2\,\gamma_{ij}\,dx^i dx^j
\tag{5}
$$

$$
\gamma_{ij}\,dx^i dx^j = \frac{dr^2}{1 - k r^2} + r^2 \left( d\theta^2 + \sin^2\theta\,d\phi^2 \right)
\tag{6}
$$

여기서 $$\gamma_{ij}$$는 시간과 무관한 공간의 계량이고, **척도 인자** $$a(t)$$가 그 공간 전체를 늘이고 줄인다. 오늘의 값을 1로 둔다. 곡률이 $$k > 0$$이면 3차원 구면처럼 닫힌 공간, $$k = 0$$이면 평탄한 공간, $$k < 0$$이면 열린 공간이다. 성분으로 쓰면 다음과 같다.

$$
g_{00} = -1, \quad g_{ij} = a^2 \gamma_{ij}, \qquad g^{00} = -1, \quad g^{ij} = \frac{\gamma^{ij}}{a^2}
\tag{7}
$$

미지 함수 열 개가 함수 하나 $$a(t)$$와 상수 하나 $$k$$로 줄었다. 남은 일은 이것을 식 (2)부터 (4)까지 차례로 넣는 것이다.

곡률이 일정한 3차원 공간에 대해서는 결과 하나를 먼저 적어 둔다. 공간의 계량 $$\gamma_{ij}$$만으로 식 (2)와 (3)을 계산해서 얻는 리치 텐서는 계량에 비례한다. 식 (6)을 넣어 직접 확인할 수 있다.

$$
{}^{(3)}\!R_{ij} = 2k\,\gamma_{ij}
\tag{8}
$$

## 크리스토펠 기호

식 (7)을 식 (2)에 넣는다. 독립인 성분 40개 가운데 0이 아닌 것은 열세 개이고, 세 묶음으로 정리된다. 하나씩 계산하는 과정은 [크리스토펠 기호]({% post_url 2026-12-26-christoffel-symbols %}) 글에 따로 적어 두었고 여기서는 결과만 쓴다.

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

식 (7)에서 시간에 따라 변하는 것은 $$g_{ij}$$ 안의 $$a^2$$뿐이다. 그래서 시간 첨자가 낀 것 가운데 살아남는 것은 식 (9)와 (10) 두 종류이고, 둘 다 $$\dot{a}$$에 비례한다. 첨자가 모두 공간인 식 (11)에서는 $$a^2$$이 지워져서 공간의 계량 $$\gamma_{ij}$$만으로 계산한 크리스토펠 기호와 같다. 나머지 $$\Gamma^0_{00}$$, $$\Gamma^0_{0i}$$, $$\Gamma^i_{00}$$은 모두 0이다. 크리스토펠 기호는 아래 첨자 둘을 서로 바꿔도 같다.

## 리치 텐서

이제 식 (3)에 넣는다. 시간 성분부터 보자. 아래 첨자가 둘 다 0인 크리스토펠 기호는 없으므로, 식 (3)에서 첫째 항과 셋째 항이 사라진다.

$$
R_{00} = -\partial_0 \Gamma^i_{0i} - \Gamma^i_{0j}\,\Gamma^j_{0i}
$$

식 (10)에서 $$\Gamma^i_{0i} = 3\dot{a}/(ca)$$이고 $$\Gamma^i_{0j}\,\Gamma^j_{0i} = 3\dot{a}^2/(c^2 a^2)$$이다.

$$
R_{00} = -\frac{3}{c^2} \left( \frac{\ddot{a}}{a} - \frac{\dot{a}^2}{a^2} \right) - \frac{3}{c^2}\,\frac{\dot{a}^2}{a^2} = -\frac{3}{c^2}\,\frac{\ddot{a}}{a}
\tag{12}
$$

공간 성분은 항이 더 많다. 식 (3)의 네 항을 하나씩, 시간 첨자가 낀 부분과 공간 첨자만 있는 부분으로 나누어 쓴다.

$$
\begin{aligned}
\partial_\lambda \Gamma^\lambda_{ij} &= \partial_0 \Gamma^0_{ij} + \partial_k \Gamma^k_{ij} = \frac{a \ddot{a} + \dot{a}^2}{c^2}\,\gamma_{ij} + \partial_k \Gamma^k_{ij} \\[4pt]
\partial_j \Gamma^\lambda_{i\lambda} &= \partial_j \Gamma^k_{ik} \\[4pt]
\Gamma^\lambda_{\lambda\sigma}\,\Gamma^\sigma_{ij} &= \Gamma^k_{k0}\,\Gamma^0_{ij} + \Gamma^l_{lk}\,\Gamma^k_{ij} = \frac{3 \dot{a}^2}{c^2}\,\gamma_{ij} + \Gamma^l_{lk}\,\Gamma^k_{ij} \\[4pt]
\Gamma^\lambda_{j\sigma}\,\Gamma^\sigma_{i\lambda} &= \Gamma^0_{jk}\,\Gamma^k_{i0} + \Gamma^k_{j0}\,\Gamma^0_{ik} + \Gamma^l_{jk}\,\Gamma^k_{il} = \frac{2 \dot{a}^2}{c^2}\,\gamma_{ij} + \Gamma^l_{jk}\,\Gamma^k_{il}
\end{aligned}
$$

각 줄의 오른쪽 끝에 남은 공간 첨자만의 항 네 개를 식 (3)의 부호대로 모으면 정확히 공간의 리치 텐서, 곧 식 (8)이 된다. 나머지를 더하면 다음과 같다.

$$
R_{ij} = \frac{1}{c^2} \left( a \ddot{a} + 2 \dot{a}^2 + 2 k c^2 \right) \gamma_{ij}
\tag{13}
$$

시간과 공간이 섞인 성분 $$R_{0i}$$는 0이다. 0이 아니라면 공간에 특별한 방향이 생기기 때문이다. 리치 스칼라는 식 (7)의 역계량으로 축약해서 얻는다. 이때 $$\gamma^{ij}\gamma_{ij} = 3$$을 쓴다.

$$
R = g^{00} R_{00} + g^{ij} R_{ij} = \frac{6}{c^2} \left( \frac{\ddot{a}}{a} + \frac{\dot{a}^2}{a^2} + \frac{k c^2}{a^2} \right)
\tag{14}
$$

## 아인슈타인 텐서

식 (4)에 식 (12), (13), (14)를 넣는다.

$$
G_{00} = R_{00} + \frac{1}{2}\,R = \frac{3}{c^2} \left( \frac{\dot{a}^2}{a^2} + \frac{k c^2}{a^2} \right)
\tag{15}
$$

$$
G_{ij} = R_{ij} - \frac{1}{2}\,a^2 R\,\gamma_{ij} = -\frac{1}{c^2} \left( 2 a \ddot{a} + \dot{a}^2 + k c^2 \right) \gamma_{ij}
\tag{16}
$$

눈여겨볼 것은 식 (15)에서 $$\ddot{a}$$가 지워졌다는 점이다. 시간 성분의 식에는 가속도가 없고 속도 $$\dot{a}$$만 들어 있다.

## 완전 유체

이제 식 (1)의 오른쪽이다. 균질하고 등방인 우주를 채울 수 있는 물질은 **완전 유체**뿐이다. 열이 흐르면 $$T_{0i}$$가 생기고, 층밀림 응력이 있으면 $$T_{ij}$$에 비대각 성분이 생겨서 특별한 방향이 만들어지기 때문이다. 완전 유체는 밀도 $$\rho$$와 압력 $$p$$ 두 개로 정해진다.

$$
T_{\mu\nu} = \left( \rho + \frac{p}{c^2} \right) u_\mu u_\nu + p\,g_{\mu\nu}
\tag{17}
$$

여기서 $$\rho$$는 질량 밀도이고 $$u^\mu$$는 유체의 4차원 속도다. 유체가 팽창을 따라 움직이면, 곧 공간 좌표가 변하지 않으면 $$u^\mu = (c, 0, 0, 0)$$이고, 첨자를 내리면 $$u_\mu = (-c, 0, 0, 0)$$이다.

$$
T_{00} = \rho c^2, \qquad T_{0i} = 0, \qquad T_{ij} = p\,a^2 \gamma_{ij}
\tag{18}
$$

## 프리드만 방정식

이제 식 (1)의 양변을 성분별로 맞춘다. 시간 성분에는 식 (15)와 (18)이 들어간다.

$$
\frac{3}{c^2} \left( \frac{\dot{a}^2}{a^2} + \frac{k c^2}{a^2} \right) - \Lambda = \frac{8\pi G}{c^4}\,\rho c^2
$$

정리하면 **첫 번째 프리드만 방정식**이다.

$$
H^2 \equiv \left( \frac{\dot{a}}{a} \right)^2 = \frac{8\pi G}{3}\,\rho - \frac{k c^2}{a^2} + \frac{\Lambda c^2}{3}
\tag{19}
$$

팽창률 $$H$$를 허블 매개변수라고 부르고, 오늘의 값이 허블 상수 $$H_0$$다. 공간 성분에는 식 (16)과 (18)이 들어간다. 양변에 공통인 $$\gamma_{ij}$$를 떼면 식 하나가 된다.

$$
-\frac{1}{c^2} \left( 2 a \ddot{a} + \dot{a}^2 + k c^2 \right) + \Lambda a^2 = \frac{8\pi G}{c^4}\,p\,a^2
$$

양변에 $$-c^2/a^2$$을 곱한다.

$$
\frac{2\ddot{a}}{a} + \frac{\dot{a}^2}{a^2} + \frac{k c^2}{a^2} = \Lambda c^2 - \frac{8\pi G}{c^2}\,p
\tag{20}
$$

여기서 식 (19)를 빼서 $$\dot{a}^2$$과 $$k$$를 없애면 **두 번째 프리드만 방정식**, 곧 가속 방정식이 된다.

$$
\frac{\ddot{a}}{a} = -\frac{4\pi G}{3} \left( \rho + \frac{3p}{c^2} \right) + \frac{\Lambda c^2}{3}
\tag{21}
$$

열 개였던 식이 두 개가 되었다. 시간과 공간이 섞인 성분은 양변이 모두 0이고, 공간 성분 여섯 개는 전부 식 (20) 하나와 같기 때문이다.

식 (21)에서 눈에 띄는 것은 압력이다. 압력은 밀도와 같은 부호로 들어가서 팽창을 늦춘다. 일반 상대성 이론에서는 압력도 중력을 만든다. 반대로 우주 상수는 팽창을 빠르게 한다.

## 에너지 보존

식 (19)에는 $$\rho$$가 들어 있어서 그것만으로는 풀 수 없다. 밀도가 시간에 따라 어떻게 변하는지는 장방정식 안에 이미 들어 있다. 아인슈타인 텐서는 비앙키 항등식 때문에 발산이 항상 0이고 계량도 그렇다. 그러니 식 (1)의 오른쪽도 발산이 0이어야 한다.

$$
\nabla_\mu T^{\mu\nu} = \partial_\mu T^{\mu\nu} + \Gamma^\mu_{\mu\sigma}\,T^{\sigma\nu} + \Gamma^\nu_{\mu\sigma}\,T^{\mu\sigma} = 0
\tag{22}
$$

첨자를 올린 성분은 $$T^{00} = \rho c^2$$과 $$T^{ij} = p\,\gamma^{ij}/a^2$$이다. 식 (22)에서 $$\nu = 0$$인 성분을 식 (9), (10)으로 계산한다.

$$
\nabla_\mu T^{\mu 0} = \frac{1}{c}\,\frac{\partial (\rho c^2)}{\partial t} + \frac{3\dot{a}}{c\,a}\,\rho c^2 + \frac{a \dot{a}}{c}\,\gamma_{ij}\,\frac{p\,\gamma^{ij}}{a^2} = c \left[ \dot{\rho} + \frac{3\dot{a}}{a} \left( \rho + \frac{p}{c^2} \right) \right]
$$

이것이 0이어야 하므로 **유체 방정식**을 얻는다. 연속 방정식이라고도 한다.

$$
\dot{\rho} + 3H \left( \rho + \frac{p}{c^2} \right) = 0
\tag{23}
$$

양변에 $$c^2 a^3$$을 곱하면 $$d(\rho c^2 a^3) = -p\,d(a^3)$$이 된다. 부피 $$a^3$$ 안의 에너지가 팽창하면서 한 일만큼 줄어든다는 뜻이고, 열역학 제1법칙과 같은 모양이다.

식 (19), (21), (23)이 모두 독립인 것은 아니다. 식 (19)에 $$a^2$$을 곱해서 시간으로 미분하고 식 (23)으로 $$\dot{\rho}$$를 없애면 식 (21)이 나온다. 그래서 실제로 푸는 것은 식 (19)와 식 (23)이다.

## 상태 방정식

식 (23)을 풀려면 압력과 밀도의 관계가 필요하다. 우주론에서 다루는 성분은 대부분 $$p = w \rho c^2$$으로 쓸 수 있다. 이 관계를 상태 방정식이라고 한다. 상수 $$w$$에 대해 식 (23)은 $$d\rho/\rho = -3(1+w)\,da/a$$가 되어 바로 적분된다.

$$
\rho \propto a^{-3(1+w)}
\tag{24}
$$

- **물질**은 $$w = 0$$이고 $$\rho \propto a^{-3}$$이다. 빛보다 훨씬 느려서 압력을 무시할 수 있는 보통 물질과 암흑 물질이다. 부피가 늘어난 만큼 묽어진다.
- **복사**는 $$w = 1/3$$이고 $$\rho \propto a^{-4}$$이다. 묽어지는 데다 파장까지 $$a$$에 비례해서 늘어난다.
- **우주 상수**는 $$w = -1$$이고 밀도가 변하지 않는다.

마지막 줄은 식 (1)의 $$\Lambda g_{\mu\nu}$$를 오른쪽으로 넘겨 보면 알 수 있다. 식 (17)과 비교하면 우주 상수는 다음 밀도와 압력을 가진 완전 유체와 같다.

$$
\rho_\Lambda = \frac{\Lambda c^2}{8\pi G}, \qquad p_\Lambda = -\rho_\Lambda c^2
\tag{25}
$$

이렇게 쓰면 식 (19)와 (21)의 마지막 항이 $$\rho$$ 안으로 들어간다.

## 임계 밀도와 Ω

식 (19)에서 우주 상수를 밀도에 넣고 $$k = 0$$으로 두면, 팽창률이 정해질 때 밀도도 하나로 정해진다. 이것이 **임계 밀도**다.

$$
\rho_c \equiv \frac{3H^2}{8\pi G}
\tag{26}
$$

각 성분의 밀도를 임계 밀도로 나눈 것을 **밀도 매개변수**라고 한다. 곡률 항도 같은 방식으로 정의한다.

$$
\Omega_i \equiv \frac{\rho_i}{\rho_c}, \qquad \Omega_\Lambda \equiv \frac{\Lambda c^2}{3H^2}, \qquad \Omega_k \equiv -\frac{k c^2}{a^2 H^2}
\tag{27}
$$

식 (19)의 양변을 $$H^2$$으로 나누면 전부 더해서 1이라는 식이 된다. 아래 첨자 $$r$$과 $$m$$은 복사와 물질이다.

$$
\Omega_r + \Omega_m + \Omega_\Lambda + \Omega_k = 1
\tag{28}
$$

밀도가 임계 밀도보다 크면 $$\Omega_k < 0$$, 곧 $$k > 0$$인 닫힌 공간이다. 이제 식 (24)로 각 성분을 오늘의 값으로 쓴다. 여기서부터 $$\Omega$$는 오늘의 값을 뜻한다.

$$
H^2 = H_0^2\,E(a)^2, \qquad E(a)^2 = \Omega_r\,a^{-4} + \Omega_m\,a^{-3} + \Omega_k\,a^{-2} + \Omega_\Lambda
\tag{29}
$$

논문과 코드에서 실제로 만나는 프리드만 방정식은 이 모양이다. 관측에서는 $$a$$ 대신 적색편이 $$z$$를 쓰고, 둘은 $$1 + z = 1/a$$로 이어진다. 이 관계는 측지선 방정식에서 나오고, 유도는 [크리스토펠 기호]({% post_url 2026-12-26-christoffel-symbols %}) 글에 있다. 식 (21)도 같은 방법으로 쓸 수 있다. 오늘의 값만 적으면 **감속 매개변수**가 된다.

$$
q_0 \equiv -\left. \frac{a\,\ddot{a}}{\dot{a}^2} \right\rvert_{t_0} = \Omega_r + \frac{1}{2}\,\Omega_m - \Omega_\Lambda
\tag{30}
$$

플랑크 위성의 2018년 결과는 $$H_0 = 67.4\ \mathrm{km\,s^{-1}\,Mpc^{-1}}$$, $$\Omega_m = 0.315$$이고 곡률은 오차 안에서 0이다. 복사는 $$\Omega_r \approx 9 \times 10^{-5}$$이므로 $$\Omega_\Lambda \approx 0.685$$다. 이 값을 식 (30)에 넣으면 $$q_0 \approx -0.53$$이다. 지금 우주는 가속 팽창하고 있다. 오늘의 임계 밀도는 $$8.5 \times 10^{-27}\ \mathrm{kg\,m^{-3}}$$으로, 1&nbsp;m³에 수소 원자 다섯 개꼴이다.

## 풀어 보기

식 (29)는 $$a(t)$$에 대한 1계 상미분 방정식이다. 한 성분만 있는 평탄한 우주에서는 손으로 풀린다. 식 (24)에서 $$E^2 = a^{-3(1+w)}$$이므로 변수가 분리된다.

$$
a^{(1+3w)/2}\,da = H_0\,dt
$$

상태 방정식이 $$w > -1$$이면 $$a = 0$$인 시각을 $$t = 0$$으로 잡고 적분해서 거듭제곱 꼴을 얻는다.

$$
a(t) = \left( \frac{t}{t_0} \right)^{\frac{2}{3(1+w)}}, \qquad t_0 = \frac{2}{3(1+w)}\,\frac{1}{H_0}
\tag{31}
$$

우주 상수만 있으면 $$\dot{a} = H_0 a$$가 되어 지수 함수다. 성분별로 정리하면 다음과 같다.

| 성분 | $$w$$ | $$\rho(a)$$ | $$a(t)$$ | $$H(t)$$ | 나이 $$t_0$$ |
|---|---|---|---|---|---|
| 복사 | $$1/3$$ | $$a^{-4}$$ | $$t^{1/2}$$ | $$1/(2t)$$ | $$1/(2H_0)$$ |
| 물질 | $$0$$ | $$a^{-3}$$ | $$t^{2/3}$$ | $$2/(3t)$$ | $$2/(3H_0)$$ |
| 곡률 | $$-1/3$$ | $$a^{-2}$$ | $$t$$ | $$1/t$$ | $$1/H_0$$ |
| 우주 상수 | $$-1$$ | 일정 | $$e^{H_0 t}$$ | $$H_0$$ | 없음 |

셋째 줄은 물질도 복사도 없이 곡률 항만 남은 빈 우주다. 식 (29)에서 곡률 항은 $$w = -1/3$$인 성분처럼 행동하고, 척도 인자는 시간에 비례한다. 마지막 줄의 우주는 아무리 거슬러 올라가도 $$a$$가 0이 되지 않아서 나이를 말할 수 없다.

밀도가 줄어드는 속도가 다르므로 주인공은 차례로 바뀐다. 식 (29)에서 두 항이 같아지는 때를 찾으면 된다. 복사에서 물질로 넘어간 것은 $$a = \Omega_r/\Omega_m \approx 2.9 \times 10^{-4}$$일 때이고, 물질에서 우주 상수로 넘어간 것은 $$a = (\Omega_m/\Omega_\Lambda)^{1/3} \approx 0.77$$일 때다. 그림 1에서 두 직선이 만나는 곳이다.

{% include friedmann_density.html %}

우주의 역사 대부분에서 한 성분이 나머지를 압도하므로, 위의 표는 각 시대의 좋은 근사가 된다. 그렇지 않은 때는 직선이 만나는 곳 근처이고, 지금이 바로 그런 때다.

성분이 섞이면 대개 초등 함수로 풀리지 않는다. 예외가 둘 있다. 하나는 물질과 우주 상수만 있는 평탄한 우주이고, 지금의 우주가 거의 이 경우다.

$$
a(t) = \left( \frac{\Omega_m}{\Omega_\Lambda} \right)^{1/3} \sinh^{2/3} \left( \frac{3}{2} \sqrt{\Omega_\Lambda}\,H_0 t \right)
\tag{32}
$$

시간이 짧을 때는 $$a \propto t^{2/3}$$이고 길 때는 지수 함수가 되어, 물질 시대와 우주 상수 시대를 매끄럽게 잇는다. 여기에 $$a = 1$$을 넣으면 우주의 나이가 나온다.

$$
t_0 = \frac{2}{3 \sqrt{\Omega_\Lambda}}\,\frac{1}{H_0}\,\sinh^{-1} \sqrt{\frac{\Omega_\Lambda}{\Omega_m}} \approx \frac{0.951}{H_0}
\tag{33}
$$

허블 시간 $$1/H_0$$이 145억 년이므로 약 138억 년이다.

다른 하나는 물질만 있는 닫힌 우주, 곧 $$\Omega_m > 1$$인 경우다. 매개변수 $$\eta$$로 쓰면 사이클로이드가 된다.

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

그림 2는 이 식을 브라우저에서 바로 풀어서 그린 것이다. 밀도 매개변수를 바꾸면 곡선이 다시 그려지고, 곡률은 식 (28)에서 남는 몫으로 정해진다.

{% include friedmann_lab.html %}

모든 곡선이 오늘 같은 점을 같은 기울기로 지나는 것은 식 (36)의 초기 조건 때문이다. 회색 선은 비교용으로 그려 둔 네 가지 해다. 지금의 우주는 식 (32), 빈 우주와 물질만 있는 평탄한 우주는 식 (31), 닫힌 우주는 식 (34)다. 곡선의 왼쪽 끝이 $$a = 0$$에 닿는 곳이 대폭발이고, 거기서 오늘까지가 그 우주의 나이다.

## 컴퓨터로 검산하기

손으로 한 텐서 계산은 부호 하나만 틀려도 결과가 달라진다. 식 (12), (15), (16)은 `sympy`로 확인할 수 있다. 식 (2)부터 (4)까지를 정의 그대로 옮기면 된다.

```python
import sympy as sp

t, r, th, ph, c, k = sp.symbols("t r theta phi c k")
a = sp.Function("a")(t)
x = [t, r, th, ph]
N = range(4)

# 식 (5), (6): FLRW 계량
g = sp.diag(-1, a**2 / (1 - k * r**2), a**2 * r**2, a**2 * r**2 * sp.sin(th)**2)
gi = g.inv()


def d(f, m):
    """x^0 = ct 이므로 0번 좌표로 미분하면 1/c 이 붙는다."""
    return sp.diff(f, t) / c if m == 0 else sp.diff(f, x[m])


# 식 (2): 크리스토펠 기호 Gam[l][m][n]
Gam = [[[sum(gi[l, s] * (d(g[s, m], n) + d(g[s, n], m) - d(g[m, n], s)) for s in N) / 2
         for n in N] for m in N] for l in N]


# 식 (3): 리치 텐서
def ricci(m, n):
    return (sum(d(Gam[l][m][n], l) - d(Gam[l][m][l], n) for l in N)
            + sum(Gam[l][l][s] * Gam[s][m][n] - Gam[l][n][s] * Gam[s][m][l] for l in N for s in N))


Ric = sp.Matrix(4, 4, ricci)

# 식 (4): 리치 스칼라와 아인슈타인 텐서
R = sum(gi[m, n] * Ric[m, n] for m in N for n in N)
G = Ric - R * g / 2

print("R_00      =", sp.simplify(Ric[0, 0]))
print("G_00      =", sp.simplify(G[0, 0]))
for i, name in [(1, "rr"), (2, "θθ"), (3, "φφ")]:
    print(f"G_{name}/g_{name} =", sp.simplify(G[i, i] / g[i, i]))
print("비대각 성분이 모두 0:", all(sp.simplify(G[m, n]) == 0 for m in N for n in N if m != n))
```

```text
R_00      = -3*Derivative(a(t), (t, 2))/(c**2*a(t))
G_00      = 3*(c**2*k + Derivative(a(t), t)**2)/(c**2*a(t)**2)
G_rr/g_rr = (-c**2*k - 2*a(t)*Derivative(a(t), (t, 2)) - Derivative(a(t), t)**2)/(c**2*a(t)**2)
G_θθ/g_θθ = (-c**2*k - 2*a(t)*Derivative(a(t), (t, 2)) - Derivative(a(t), t)**2)/(c**2*a(t)**2)
G_φφ/g_φφ = (-c**2*k - 2*a(t)*Derivative(a(t), (t, 2)) - Derivative(a(t), t)**2)/(c**2*a(t)**2)
비대각 성분이 모두 0: True
```

식 (12), (15), (16)과 같다. 공간 성분 셋을 각자의 계량 성분으로 나눈 값이 모두 같다는 것이, 공간 성분의 식이 하나뿐이라는 말이다.

우주의 나이도 확인해 보자. 식 (35)를 복사까지 넣어서 수치로 적분한다.

```python
import numpy as np
from scipy.integrate import quad

H0 = 67.4                # km/s/Mpc
Om, Or = 0.315, 9.2e-5   # 물질, 복사
OL = 1 - Om - Or         # 평탄한 우주: 식 (28)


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

식 (33)의 138억 년과 같고, 플랑크 팀이 발표한 값과도 같다. `977.8`은 단위를 바꾸는 숫자로, 1 Mpc을 km로, 10억 년을 초로 바꿔서 나누면 나온다.

## 책마다 다른 약속

같은 식이 책마다 조금씩 다르게 생겼다. 옮겨 적기 전에 다음을 확인하는 것이 좋다.

- **계량의 부호.** 여기서는 $$(-,+,+,+)$$를 썼다. $$(+,-,-,-)$$를 쓰는 책에서는 식 (1)의 우주 상수 항의 부호가 반대로 보인다. 리치 텐서의 정의에 붙는 부호도 책마다 다르다. 결과인 식 (19)와 (21)은 어느 쪽에서나 같다.
- **밀도.** 여기서 $$\rho$$는 질량 밀도다. 에너지 밀도 $$\varepsilon = \rho c^2$$을 쓰는 책에서는 식 (19)의 첫 항이 $$8\pi G \varepsilon/(3c^2)$$이 된다. 광속을 1로 두는 책에서는 둘을 구분하지 않는다.
- **곡률.** 여기서는 $$a$$가 단위 없는 수이고 $$k$$가 길이의 제곱분의 1 단위를 가진 실수다. 반대로 $$k$$를 +1, 0, −1 가운데 하나로 고정하고 $$a$$에 길이 단위를 주는 책도 많다.
- **곡률 매개변수의 부호.** 식 (27)의 정의에 음수 부호가 있어서 $$\Omega_k$$는 $$k$$와 부호가 반대다. 닫힌 공간은 $$\Omega_k < 0$$이다.
- **평탄하다는 말.** 우주가 평탄하다는 것은 $$k = 0$$, 곧 공간이 평탄하다는 뜻이다. 척도 인자가 변하는 한 시공간은 휘어 있다.

## 정리

- 아인슈타인 장방정식 (1)에 우주 원리를 넣으면 계량은 식 (5)가 되고, 미지수는 $$a(t)$$와 $$k$$만 남는다.
- 시간 성분에서 식 (19)가, 공간 성분에서 식 (21)이 나온다. 에너지 보존인 식 (23)은 이 둘에 이미 들어 있다.
- 성분마다 식 (24)로 밀도를 쓰면 풀어야 할 식은 식 (29) 하나다.
- 풀이는 성분이 하나일 때 식 (31), 물질과 우주 상수가 함께 있을 때 식 (32)이고, 나머지는 식 (35)나 식 (36)을 수치로 푼다.

## 참고 문서

- A. Friedmann, [Über die Krümmung des Raumes](https://doi.org/10.1007/BF01332580), Zeitschrift für Physik 10, 377 (1922)
- S. M. Carroll, [Lecture Notes on General Relativity](https://arxiv.org/abs/gr-qc/9712019), 8장
- D. Baumann, *Cosmology*
- B. Ryden, *Introduction to Cosmology*, 2판
- Planck Collaboration, [Planck 2018 results. VI. Cosmological parameters](https://arxiv.org/abs/1807.06209)
