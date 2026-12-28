---
title: "Flow Matching의 모든 것"
description: all in 1 wls
date: 2026-12-26 17:00:00 +0900
categories:
  - Generative Model
math: true
---

Modern generative model에는 크게 3개의 축이 있다고 할 수 있다. Yang Song과 Jonathan Ho의 [diffusion](https://arxiv.org/abs/2006.11239) 혹은 [score-based model](https://arxiv.org/abs/1907.05600), Lipman의 [flow matching](https://arxiv.org/abs/2210.02747),[^same] 그리고 조금 오래되긴 했지만 Goodfellow의 [GAN](https://arxiv.org/abs/1406.2661)이다. 이 셋은 한쪽의 장점이 다른 쪽의 약점이 되는 관계에 있다. 하지만 이것은 차치하고 이 글에서는 flow matching의 기본을 이해해보자. 사실 flow matching은 매우 간단한 objective를 가진다. 너가 생성하고 싶은 data에서 하나, Gaussian에서 차원을 맞춰 아무 점이나 하나를 뽑은 다음에, 그 둘 사이의 한 점에서 noise에서 data로 가는 방향을 model한테 배우게 하면 된다. 하지만 사실 공부를 하다 보면 매우 헷갈리는 개념들이 많이 나온다. 저는 그런 게 매우 어려웠기에 이번에 좀 풀어 설명해보려고 해요.

유도는 Lipman et al.의 원논문 *Flow Matching for Generative Modeling*과 Meta에서 나온 *Flow Matching Guide and Code*를 따라가며, 뒤의 것은 앞으로 guide라고 부른다. 그림은 재사용이 허락된 논문과 저장소에서 잘라 왔고 출처는 그림마다 적어 두었다.

[^same]: 같은 시기에 Liu et al.의 rectified flow와 Albergo와 Vanden-Eijnden의 stochastic interpolant도 사실상 같은 방법을 따로 내놓았고, 셋 다 ICLR 2023에 실렸다. 둘 다 맨 아래 참고 문서에 있다.

## Generative Model Basic

다른 문서에서 더 디테일하게 다루겠지만, generative model들이 공유하는 근본 철학은 data distribution을 만드는 것이다.[^data] 이 distribution을 보통 $$p_{\mathrm{data}}$$ 혹은 $$q$$라고 적는다.[^pq] 하지만 우리가 가지고 있는 것은 이 distribution의 식이 아니라 거기서 sampling한 i.i.d. sample뿐이다. 그래서 [GAN](https://arxiv.org/abs/1406.2661)이든 [diffusion](https://arxiv.org/abs/2006.11239)이든 [score](https://arxiv.org/abs/2011.13456)든 [flow](https://arxiv.org/abs/2210.02747)든 [Schrödinger bridge](https://arxiv.org/abs/2106.01357)든 [normalizing flow](https://arxiv.org/abs/1505.05770)든, 모두 이 sample들로부터 distribution을 만드는 방법이라고 보면 된다.

[^pq]: 많은 논문과 자료에서 이 둘을 같은 뜻으로 섞어서 쓰고, 이 글에서도 둘을 같이 쓴다.

[^data]: 여기서 data라는 말이 generative model들이 발전함에 따라서 매우 복잡스러워졌지만, 결국에는 고양이 그림을 그리고 싶다고 이해하면 된다. 결국 generative model 방법론은 기계가 고양이 그림을 그리게 할 수 있는 방법론을 개발하는 것이라고 보면 된다. 아니면 손글씨라던가..

## Flow와 Push-forward

우리가 알고 싶은 data distribution을 $$p_{\mathrm{data}}(x)$$라고 해보자. 여기서 $$x$$는 data 공간의 한 점인데, 조금 모호할 수 있지만 보통 $$x \in \mathbb{R}^n$$이라고 두면 된다.[^mnist] 그러면 우리는 probability distribution을 만들고 싶은 것이니까 가장 중요한 것은 다 적분하면 1이 되어 있어야 한다는 것, 곧 normalize되어 있어야 한다는 것이다. 그래서 좋은 방법이 이미 알고 있는 probability distribution을 변형시키는 것이고, 대표적인 예가 Gaussian이다.

[^mnist]: 예를 들어 MNIST data는 28 × 28 pixel의 흑백 그림이므로 784차원을 가진다. 하지만 이런 것은 차치하고 적당히 잘 된다고 생각하자.

Gaussian을 따르는 random variable을 $$X \sim \mathcal{N}(0, I)$$라고 하자. 그러면 이때 flow가 등장한다. flow는 사실 한 점을 다른 점으로 보내는 mapping 함수라고 보면 된다.[^flow] 그리고 이런 mapping은 probability distribution을 변형시키는데 이를 push-forward라고 한다. 다음의 1차원 예를 보자. 함수를 $$Y = f(X) = X^2$$이라고 해보면 원래의 $$-1$$은 $$1$$이 되고 $$-3$$은 $$9$$가 되고 $$3$$도 $$9$$가 되면서, 처음에 가지고 있던 probability distribution이 달라진다.[^fold] 밑의 그림 1을 직접 움직여 보면 조금 편할 것이다.

{% include fm_pushforward.html %}

그림 1에서 위쪽의 점들을 $$f$$가 정해 주는 자리로 하나씩 옮겨 놓는 것이 바로 push-forward이다. 그리고 파란 부분을 따라가 보면 distribution이 달라지는 이유가 두 가지라는 것을 알 수 있다. $$2x + 1$$에서는 구간의 길이가 2배로 늘어나므로 density가 절반이 되고, $$x^2$$에서는 거기에 더해 $$x$$와 $$-x$$ 근처의 두 구간이 같은 곳에 도착해서 확률이 더해진다. 하지만 어느 쪽이든 파란 부분에 든 확률 자체는 그대로이고, 그래서 옮긴 뒤에도 다 적분하면 1이다.

[^flow]: 정확히는 아무 mapping이나 flow라고 부르지는 않는다. 시간 $$t$$마다 하나씩 있고 거꾸로 되돌릴 수 있는(invertible) mapping들을 flow라고 하며, 정의는 아래의 Flow와 velocity field에서 다시 적는다.

[^fold]: 양수 부분에서 2배가 된다고 볼 수도 있겠다. 음수 쪽을 접어서 양수 쪽에 붙인다고 생각하면 편할지도 모른다. 다만 접는 것으로 끝나지는 않고 늘어나는 정도가 위치마다 달라서, 정확히는 $$p_Y(y) = p_X(\sqrt{y}) / \sqrt{y}$$가 된다. 참고로 이 $$f$$는 $$-3$$과 $$3$$을 같은 곳으로 보내서 되돌릴 수 없으므로, push-forward의 예이기는 하지만 flow는 아니다.

그래서 우리가 하고 싶은 것으로 돌아와서, 결국 우리가 찾고 싶은 것은 다음 하나이다.[^drift]

어떤 flow가 Gaussian을 우리가 원하는 $$p_{\mathrm{data}}$$로 만들어 주는가?
{: .key}

[^drift]: 이 관점은 사실 normalizing flow, score 등 다양하게 적용된다. Deng et al.의 [Generative Modeling via Drifting](https://arxiv.org/abs/2602.04770)(NeurIPS 2026) introduction에 잘 설명되어 있다.

## 전체 그림

유도를 시작하기 전에, 앞으로 나올 것들이 서로 어떤 관계인지부터 쭉 이야기해 두려고 한다. 처음 읽을 때는 기호가 낯설 수 있는데, 지금은 흐름만 보고 넘어간 뒤에 길을 잃을 때마다 여기로 돌아오면 된다.

우리가 가진 것은 target distribution(data distribution과 같다) $$q$$에서 나온 sample들, 곧 data뿐이고 $$q$$의 식은 모른다. 반면 Gaussian 같은 source distribution $$p$$에서는 sample을 얼마든지 뽑을 수 있다. 그렇다면 $$p$$에서 뽑은 점 $$X_0$$를 조금씩 움직여서 $$q$$의 sample $$X_1$$으로 바꿔 주는 규칙을 찾으면 되지 않을까? flow matching은 이 규칙을 시간에 따라 변하는 velocity field로 두고 그것을 neural network로 학습한다. 시간 $$t$$는 0에서 1까지 흐르고 $$t = 0$$이 source(noise), $$t = 1$$이 target(data)인데, diffusion 논문들과는 방향이 반대이므로 주의해야 한다. guide는 이 과정을 아래의 네 단계로 정리하고 있고, 이 글의 순서도 사실상 이 그림을 그대로 따라간다.

<figure class="lab shot">
  <img src="{{ '/blog/assets/images/flow-matching/guide-blueprint.png' | relative_url }}" alt="Flow Matching의 네 단계. (a) source p와 target q의 sample. (b) 둘을 잇는 probability path의 설계. (c) velocity field의 regression. (d) 학습한 velocity field를 따라가는 sampling." width="1240" height="268">
  <figcaption>그림 2. Flow Matching blueprint. (a) source <i>p</i>와 target <i>q</i>를 정하고, (b) 둘을 잇는 probability path <i>p<sub>t</sub></i>를 설계하고, (c) 그 path를 만드는 velocity field를 regression으로 학습한 뒤, (d) ODE를 풀어서 sample을 얻는다. 출처: Lipman et al., <i>Flow Matching Guide and Code</i>의 Figure 2. <a href="https://github.com/facebookresearch/flow_matching">facebookresearch/flow_matching</a> 저장소의 <code>assets/teaser.png</code>를 화면에서 잘랐다. © Meta Platforms, Inc., CC BY-NC 4.0.</figcaption>
</figure>

조금 더 자세히 적어 보면 이렇다. velocity field $$u_t$$가 하나 주어지면 ODE를 풀어서 flow $$\psi_t$$가 정해지고, source에서 뽑은 점을 그 flow로 옮긴 $$X_t = \psi_t(X_0)$$의 분포가 probability path $$p_t$$이다. 이때 $$u_t$$가 $$p_t$$를 generate한다고 말하는데, 둘 사이의 관계식이 continuity equation이다. 우리가 원하는 것은 $$p_0 = p$$에서 시작해서 $$p_1 = q$$로 끝나는 path를 generate하는 $$u_t$$이고, neural network $$u_t^\theta$$가 이것을 따라가게 만드는 것이 flow matching loss이다. 문제는 그런 $$p_t$$도 $$u_t$$도 식으로는 알 수 없다는 것이다.

그래서 data 하나 $$x_1$$만 놓고 쉬운 문제를 먼저 푼다. source에서 출발해서 그 점 하나로 모여드는 conditional probability path와 그것을 generate하는 conditional velocity field는 손으로 바로 적을 수 있기 때문이다. 이 conditional한 것들과 우리가 원하는 marginal한 것들 사이의 관계가 이 글의 전부라고 봐도 무관한데, 표로 적으면 다음과 같다.

| | data 하나 $$x_1$$을 고정 (conditional) | 분포 전체 (marginal) | 둘 사이의 관계 |
|---|---|---|---|
| probability path | $$p_{t \mid 1}(x \mid x_1)$$, 식 (8) | $$p_t(x)$$, 식 (9) | data의 분포 $$q$$로 평균한다 |
| velocity field | $$u_t(x \mid x_1)$$, 식 (11) | $$u_t(x)$$, 식 (12) | posterior $$p_{1 \mid t}(x_1 \mid x)$$로 평균한다 |
| loss | $$\mathcal{L}_{\mathrm{CFM}}$$, 식 (17) | $$\mathcal{L}_{\mathrm{FM}}$$, 식 (6) | 상수만큼만 다르다, 식 (21) |
| 계산할 수 있는가 | 있다 | 없다 | |

같은 관계를 화살표로 그려 보면 그림 3과 같다.

{% include fm_relations.html %}

아래 줄에서는 왼쪽에서 오른쪽으로 전부 손으로 계산할 수 있고, 위 줄로 올라가는 화살표는 velocity field와 probability path에만 있다는 점을 봐 두면 된다. conditional flow를 평균한다고 해서 marginal flow가 되는 것은 아니므로 flow끼리는 직접 이어지지 않고, marginal flow는 결국 학습한 velocity field로 ODE를 풀어서 얻을 수밖에 없다.

이 표를 위에서 아래로 한 줄씩 읽으면 그것이 곧 이 글의 앞쪽 절반이다. conditional path를 평균해서 marginal path를 만들고, conditional velocity를 posterior로 평균하면 그 marginal path를 generate하는 velocity가 되며(marginalization trick), 그 velocity를 전혀 몰라도 conditional한 쪽의 loss로 똑같은 것을 학습할 수 있다는 것이다. 뒤쪽 절반에서는 이렇게 얻은 틀 안에서 우리가 무엇을 고를 수 있는지를 본다. conditional path의 모양을 고르는 것이 scheduler이고 여기서 diffusion과의 관계가 나오며, 학습한 velocity로 ODE를 푸는 것이 sampling이고, $$X_0$$과 $$X_1$$을 짝짓는 방법을 고르는 것이 coupling이다.

표기는 guide를 따랐다. 대문자는 random variable이고 소문자는 그 값이며, 문자 위의 점은 $$t$$로 미분했다는 뜻이다. 원논문은 model을 $$v_t$$, conditional path를 $$p_t(x \mid x_1)$$로 쓰지만 내용은 같다.

## Flow와 velocity field

velocity field $$u_t(x)$$는 시각 $$t$$에 위치 $$x$$에 있는 입자가 움직여야 할 속도를 알려 주는 함수이다. 처음에 $$x$$에 있던 입자가 이 속도를 따라 시각 $$t$$에 도착하는 위치를 $$\psi_t(x)$$라고 쓰고 **flow**라고 부르는데, 정의 그대로 다음의 ODE를 만족한다.

$$
\frac{d}{dt}\psi_t(x) = u_t\big(\psi_t(x)\big), \qquad \psi_0(x) = x \tag{1}
$$

이제 출발점을 source에서 뽑으면 시각마다 random variable이 하나씩 생긴다.

$$
X_t = \psi_t(X_0), \qquad X_0 \sim p \tag{2}
$$

이 $$X_t$$의 density를 $$p_t$$라고 쓰고 **probability path**라고 부른다. 그리고 식 (2)의 $$X_t$$가 모든 $$t$$에서 $$p_t$$를 따를 때 velocity field $$u_t$$가 probability path $$p_t$$를 **generate**한다고 말한다. 결국 우리가 원하는 것은 $$p_0 = p$$에서 시작해서 $$p_1 = q$$로 끝나는 path를 generate하는 velocity field이고, 그것만 있으면 $$X_0$$를 뽑아서 식 (1)을 $$t = 1$$까지 풀기만 하면 data가 나온다.

## Continuity equation

그렇다면 어떤 $$u_t$$가 어떤 $$p_t$$를 generate하는지는 어떻게 확인할 수 있을까? 매번 ODE를 풀어 볼 수는 없으므로 $$u_t$$와 $$p_t$$ 사이의 관계식이 필요한데, 이것이 continuity equation이다. 유도는 어렵지 않으므로 한번 해보자. 임의의 매끄러운 함수 $$f$$에 대해 $$f(X_t)$$의 평균이 시간에 따라 어떻게 변하는지를 두 가지 방법으로 적는다. 먼저 식 (1)과 chain rule을 쓰면 다음과 같다.

$$
\frac{d}{dt}\,\mathbb{E}\big[f(X_t)\big] = \mathbb{E}\big[\nabla f(X_t) \cdot u_t(X_t)\big] = \int \nabla f(x) \cdot u_t(x)\, p_t(x)\, dx \tag{3}
$$

우변을 부분적분하고, 좌변은 density로 직접 적으면 다음을 얻는다.

$$
\int f(x)\, \frac{\partial p_t(x)}{\partial t}\, dx = -\int f(x)\, \nabla \cdot \big(p_t(x)\, u_t(x)\big)\, dx \tag{4}
$$

이 식이 모든 $$f$$에 대해 성립해야 하므로 적분 안이 같아야 한다.

<div class="box" markdown="1">

$$
\frac{\partial p_t(x)}{\partial t} + \nabla \cdot \big(p_t(x)\, u_t(x)\big) = 0 \tag{5}
$$

</div>

이것이 **continuity equation**이다. 사실 물리에서 질량이나 전하의 보존을 적을 때 쓰는 식과 완전히 같은 식이고, 어떤 영역 안의 확률이 변하는 양은 그 경계를 지나 흘러 나간 $$p_t u_t$$만큼이라는 뜻이다. 방금은 generate하면 식 (5)가 성립한다는 방향만 보였는데, 반대 방향도 $$u_t$$가 적당히 매끄럽고 적분 가능하면 성립한다(guide의 Mass Conservation theorem). 이에 아래에서는 "$$u_t$$가 $$p_t$$를 generate한다"를 확인할 때 무조건 식 (5)를 쓴다.

## Flow matching loss

목표가 정해졌으니 loss를 적는 것은 쉽다. 원하는 path $$p_t$$와 그것을 generate하는 $$u_t$$가 있다고 하고, model $$u_t^\theta$$가 $$u_t$$를 따라가게 만들면 된다.

$$
\mathcal{L}_{\mathrm{FM}}(\theta) = \mathbb{E}_{t,\, X_t \sim p_t} \big\lVert u_t^\theta(X_t) - u_t(X_t) \big\rVert^2, \qquad t \sim \mathcal{U}[0, 1] \tag{6}
$$

이것이 **flow matching loss**이다. 문제는 이 식을 그대로는 쓸 수가 없다는 것인데, $$p$$와 $$q$$를 잇는 $$p_t$$가 무엇인지도 모르고 그것을 generate하는 $$u_t$$의 식은 더더욱 모르기 때문이다. flow matching의 내용은 결국 이 두 가지를 어떻게 우회하는지에 대한 것이라고 봐도 무관하다.

## Conditional probability path

분포 전체를 한 번에 다루는 것이 어렵다면 data 하나만 놓고 생각해 보자. target의 sample 하나 $$x_1$$을 고정하고, source에서 출발해서 그 점 하나로 모여드는 path를 설계하는 것이다. 이것을 **conditional probability path**라고 부르고 다음의 boundary condition을 요구한다.

$$
p_{0 \mid 1}(x \mid x_1) = p(x), \qquad p_{1 \mid 1}(x \mid x_1) = \delta(x - x_1) \tag{7}
$$

이런 path는 얼마든지 만들 수 있는데, source가 $$p = \mathcal{N}(0, I)$$일 때 가장 간단한 것은 평균과 표준편차를 시간에 대해 선형으로 바꾸는 것이다.

$$
p_{t \mid 1}(x \mid x_1) = \mathcal{N}\big(x \mid t x_1,\ (1 - t)^2 I\big) \tag{8}
$$

이제 이 conditional path들을 data 전체에 대해 평균하면 $$x_1$$에 의존하지 않는 path가 하나 만들어진다.

$$
p_t(x) = \int p_{t \mid 1}(x \mid x_1)\, q(x_1)\, dx_1 \tag{9}
$$

이것을 **marginal probability path**라고 한다. 식 (7)을 넣어 보면 $$p_0 = p$$이고 $$p_1 = q$$이므로, 우리가 찾던 $$p$$와 $$q$$를 잇는 path가 바로 이것이다. 물론 식 (9)의 적분을 실제로 계산할 수는 없지만, $$X_1$$을 뽑고 식 (8)에서 $$X_t$$를 뽑으면 $$p_t$$의 sample은 얼마든지 얻을 수 있다는 점이 중요하다.

conditional path를 generate하는 velocity도 쉽게 구할 수 있다. 식 (8)은 $$x_0 \sim \mathcal{N}(0, I)$$를 다음과 같이 옮긴 것의 분포이기 때문이다.

$$
\psi_t(x_0 \mid x_1) = t x_1 + (1 - t)\, x_0 \tag{10}
$$

이것을 $$t$$로 미분하면 $$x_1 - x_0$$이고, 식 (10)에서 $$x_0 = (x - t x_1)/(1 - t)$$이므로 위치 $$x$$의 함수로 쓰면 다음과 같다.

$$
u_t(x \mid x_1) = \frac{x_1 - x}{1 - t} \tag{11}
$$

이것이 **conditional velocity field**이다. 식을 보면 어디에 있든 지금 위치에서 $$x_1$$을 향해 곧장, 남은 시간 안에 딱 도착하는 속도로 가라는 뜻이라는 것을 알 수 있다.

## Marginalization trick

이제 가장 중요한 질문이 남았다. conditional path $$p_{t \mid 1}$$을 generate하는 velocity는 식 (11)로 알고 있는데, 그것들을 평균한 marginal path $$p_t$$를 generate하는 velocity는 무엇일까? 얼핏 생각하면 conditional velocity도 $$q$$로 평균하면 될 것 같지만 사실 그렇지 않고, 다음과 같이 **posterior**로 평균해야 한다.

<div class="box" markdown="1">

$$
u_t(x) = \int u_t(x \mid x_1)\, p_{1 \mid t}(x_1 \mid x)\, dx_1 \tag{12}
$$

</div>

여기서 posterior는 Bayes' rule로 정해진다.

$$
p_{1 \mid t}(x_1 \mid x) = \frac{p_{t \mid 1}(x \mid x_1)\, q(x_1)}{p_t(x)} \tag{13}
$$

식 (12)를 **marginal velocity field**라고 부른다. 뜻을 풀어 보면 이렇다. 시각 $$t$$에 위치 $$x$$에 있는 입자는 자신이 어느 $$x_1$$을 향해 가던 입자인지 알지 못한다. 그래서 "지금 $$x$$에 있다"는 사실로부터 각 $$x_1$$이 목적지일 확률을 따지고, 그 확률로 conditional velocity들을 평균한다는 것이다. conditional expectation으로 쓰면 한 줄이 된다.

$$
u_t(x) = \mathbb{E}\big[\, u_t(X_t \mid X_1) \,\big\vert\, X_t = x \,\big] \tag{14}
$$

그리고 이렇게 정의한 velocity가 정말로 marginal path를 generate한다는 것이 원논문의 Theorem 1이고, guide에서는 이것을 **marginalization trick**(Theorem 3)이라고 부른다.

<div class="box" markdown="1">

Theorem · marginalization trick
{: .box-name}

conditional velocity $$u_t(\cdot \mid x_1)$$이 conditional path $$p_{t \mid 1}(\cdot \mid x_1)$$을 generate하면, 식 (12)의 $$u_t$$는 식 (9)의 $$p_t$$를 generate한다.

</div>

증명은 식 (5)를 확인하는 것이 전부이고 놀랄 만큼 짧다.

$$
\begin{aligned}
\frac{\partial p_t(x)}{\partial t}
&= \int \frac{\partial p_{t \mid 1}(x \mid x_1)}{\partial t}\, q(x_1)\, dx_1 \\
&= -\int \nabla \cdot \big[ u_t(x \mid x_1)\, p_{t \mid 1}(x \mid x_1) \big]\, q(x_1)\, dx_1 \\
&= -\nabla \cdot \int u_t(x \mid x_1)\, p_{t \mid 1}(x \mid x_1)\, q(x_1)\, dx_1 \\
&= -\nabla \cdot \big[ u_t(x)\, p_t(x) \big]
\end{aligned} \tag{15}
$$

첫째 줄은 식 (9)를 미분한 것이고, 둘째 줄은 conditional velocity가 conditional path를 generate한다는 가정, 곧 $$x_1$$마다의 continuity equation이다. 셋째 줄에서는 미분과 적분의 순서를 바꿨고, 마지막 줄이 핵심인데 식 (12)에 식 (13)을 넣으면 $$u_t(x)\, p_t(x)$$가 정확히 셋째 줄의 적분이 된다. posterior의 분모에 있던 $$p_t(x)$$가 여기서 약분되는 것이고, 그래서 $$q$$가 아니라 posterior로 평균해야만 하는 것이다. 필요한 가정은 $$p_t(x) > 0$$이라는 것과 미분과 적분의 순서를 바꿀 수 있다는 것 정도이다.

한 가지 더 눈여겨볼 점은 증명 어디에서도 conditioning하는 변수가 $$x_1$$이라는 사실을 쓰지 않았다는 것이다. guide의 4.4절은 이것을 일반적인 random variable $$Z$$에 대한 정리로 적어 두었고, 이 사실은 뒤에서 coupling을 바꿀 때 그대로 쓰인다.

식 (8)의 path에서는 식 (11)을 식 (14)에 넣어서 marginal velocity를 더 구체적으로 적을 수 있다.

$$
u_t(x) = \frac{\mathbb{E}[X_1 \mid X_t = x] - x}{1 - t} \tag{16}
$$

곧 지금 위치에서 봤을 때의 data의 posterior mean을 향해 가라는 것이다. 특히 $$t = 0$$에서는 $$X_0$$과 $$X_1$$이 독립이므로 $$u_0(x) = \mathbb{E}[X_1] - x$$가 되어, 처음에는 모든 입자가 data 전체의 평균을 향해 출발한다. 시간이 지나 posterior가 좁아질수록 각자의 목적지가 뚜렷해지는 것이다.

말로만 하면 잘 와닿지 않으므로 그림 4에서 직접 확인해 보자. 1차원에서 target이 Gaussian 두 개의 mixture이면 식 (9), (13), (16)이 모두 닫힌 식으로 계산된다.

{% include fm_marginal.html %}

점선으로 그린 conditional path들은 서로 마구 엇갈린다. 같은 시각 같은 위치에서 어떤 것은 위로, 어떤 것은 아래로 가고 있으므로 이것들을 그대로 velocity field라고 부를 수는 없다. velocity field는 한 점에서 값이 하나여야 하기 때문이다. 식 (12)는 그 자리에서의 평균을 택한 것이고, 그 결과인 실선의 trajectory들은 한 번도 엇갈리지 않는다. 그런데도 왼쪽 mode에 도착하는 비율은 $$w$$와 맞아떨어진다. 다시 말해 입자 하나하나가 가는 길은 conditional path와 전혀 다르지만 시각마다의 분포 $$p_t$$는 정확히 같다는 것이고, 이것이 marginalization trick이 말하는 내용이다. guide도 식 (14)의 $$X_t$$와 최종 flow model의 $$X_t$$는 같은 marginal을 가진 서로 다른 random variable이라고 짚어 두고 있다.

숫자로도 확인해 보았다. $$w = 0.3$$일 때 식 (5)의 좌변을 격자에서 계산해 보면 posterior로 평균한 velocity는 $$\partial p_t / \partial t$$의 최댓값에 견주어 $$4 \times 10^{-5}$$만큼만 남는데, $$q$$로 평균한 velocity는 1.5배나 남아서 아예 다른 식이 된다.

## Conditional flow matching loss

marginal velocity의 식은 얻었지만 사정이 나아진 것은 아니다. 식 (12)의 posterior는 data 전체에 대한 적분이라서 여전히 계산할 수 없기 때문이다. 여기서 두 번째 핵심이 나온다. 식 (6)에서 $$u_t(X_t)$$가 있던 자리에 conditional velocity를 대신 넣어 버리는 것이다.

<div class="box" markdown="1">

$$
\mathcal{L}_{\mathrm{CFM}}(\theta) = \mathbb{E}_{t,\, X_1 \sim q,\, X_t \sim p_{t \mid 1}(\cdot \mid X_1)} \big\lVert u_t^\theta(X_t) - u_t(X_t \mid X_1) \big\rVert^2 \tag{17}
$$

</div>

이것이 **conditional flow matching loss**이다. 이 식에 들어 있는 것은 전부 계산할 수 있다. data에서 $$X_1$$을 뽑고, 식 (8)로 $$X_t$$를 뽑고, 식 (11)로 target을 계산하면 된다. 놀라운 점은 이렇게 바꿔도 학습되는 것이 달라지지 않는다는 것이고, 이것이 원논문의 Theorem 2이다.

<div class="box" markdown="1">

Theorem · 두 loss의 관계
{: .box-name}

두 loss $$\mathcal{L}_{\mathrm{FM}}$$과 $$\mathcal{L}_{\mathrm{CFM}}$$은 $$\theta$$와 무관한 상수만큼만 다르다. 따라서 두 loss의 gradient는 같다.

</div>

증명은 제곱을 풀어서 항끼리 견주어 보면 된다.

$$
\begin{aligned}
\big\lVert u_t^\theta(x) - u_t(x) \big\rVert^2 &= \big\lVert u_t^\theta(x) \big\rVert^2 - 2\,\big\langle u_t^\theta(x),\, u_t(x) \big\rangle + \big\lVert u_t(x) \big\rVert^2 \\
\big\lVert u_t^\theta(x) - u_t(x \mid x_1) \big\rVert^2 &= \big\lVert u_t^\theta(x) \big\rVert^2 - 2\,\big\langle u_t^\theta(x),\, u_t(x \mid x_1) \big\rangle + \big\lVert u_t(x \mid x_1) \big\rVert^2
\end{aligned} \tag{18}
$$

마지막 항들은 $$\theta$$와 무관하므로 볼 필요가 없다. 첫째 항은 $$x$$만의 함수이므로 식 (9)에 의해 평균이 같다.

$$
\mathbb{E}_{p_t(x)} \big\lVert u_t^\theta(x) \big\rVert^2 = \int \big\lVert u_t^\theta(x) \big\rVert^2\, p_{t \mid 1}(x \mid x_1)\, q(x_1)\, dx_1\, dx = \mathbb{E}_{q(x_1),\, p_{t \mid 1}(x \mid x_1)} \big\lVert u_t^\theta(x) \big\rVert^2 \tag{19}
$$

남은 것은 가운데 항인데, 여기서 식 (12)와 (13)이 다시 한번 쓰인다.

$$
\begin{aligned}
\mathbb{E}_{p_t(x)} \big\langle u_t^\theta(x),\, u_t(x) \big\rangle
&= \int \Big\langle u_t^\theta(x),\ \int u_t(x \mid x_1)\, p_{t \mid 1}(x \mid x_1)\, q(x_1)\, dx_1 \Big\rangle\, dx \\
&= \mathbb{E}_{q(x_1),\, p_{t \mid 1}(x \mid x_1)} \big\langle u_t^\theta(x),\, u_t(x \mid x_1) \big\rangle
\end{aligned} \tag{20}
$$

이번에도 $$p_t(x)$$가 약분되었다. 정리하면 다음과 같다.

$$
\mathcal{L}_{\mathrm{CFM}}(\theta) = \mathcal{L}_{\mathrm{FM}}(\theta) + C, \qquad \nabla_\theta\, \mathcal{L}_{\mathrm{CFM}}(\theta) = \nabla_\theta\, \mathcal{L}_{\mathrm{FM}}(\theta) \tag{21}
$$

사실 이 결과는 regression을 아는 사람에게는 당연한 이야기이기도 하다. 제곱 오차를 최소로 하는 함수는 conditional expectation이고, target이 $$u_t(X_t \mid X_1)$$일 때 그 conditional expectation이 바로 식 (14)의 marginal velocity이기 때문이다. 같은 이유로 상수 $$C$$가 무엇인지도 바로 알 수 있다.

$$
C = \mathbb{E} \big\lVert u_t(X_t \mid X_1) - u_t(X_t) \big\rVert^2 \tag{22}
$$

곧 같은 자리를 지나는 conditional velocity들이 얼마나 흩어져 있는지를 나타내는 variance이다. 이 값은 0이 아니므로 conditional flow matching loss는 아무리 학습을 잘해도 0으로 가지 않는다는 점은 알아 두는 것이 좋다. 실제로 그림 4의 예제($$w = 0.3$$)에서 sample 200만 개로 두 loss를 계산해 보면, model을 무엇으로 두든 차이가 2.19로 일정하다.

| model | $$\mathcal{L}_{\mathrm{FM}}$$ | $$\mathcal{L}_{\mathrm{CFM}}$$ | 차이 |
|---|---|---|---|
| $$u_t$$ | 0.000 | 2.195 | 2.195 |
| $$u_t + 0.3$$ | 0.090 | 2.284 | 2.194 |
| $$0.5\, u_t$$ | 0.445 | 2.641 | 2.196 |
| $$-x$$ | 5.084 | 7.283 | 2.199 |

## Affine conditional flow

지금까지는 식 (8)의 path 하나만 썼는데, 같은 유도가 더 넓은 family에 대해서도 그대로 성립한다. guide를 따라 다음과 같은 **affine conditional flow**를 생각하자.

$$
X_t = \alpha_t X_1 + \sigma_t X_0, \qquad \alpha_0 = 0 = \sigma_1, \quad \alpha_1 = 1 = \sigma_0 \tag{23}
$$

여기서 $$(\alpha_t, \sigma_t)$$의 쌍을 scheduler라고 부른다. source가 $$\mathcal{N}(0, I)$$이면 conditional path는 Gaussian이다.

$$
p_{t \mid 1}(x \mid x_1) = \mathcal{N}\big(x \mid \alpha_t x_1,\ \sigma_t^2 I\big) \tag{24}
$$

conditional velocity는 앞에서와 같은 방법으로 구한다. $$\psi_t(x_0 \mid x_1) = \alpha_t x_1 + \sigma_t x_0$$를 미분하면 $$\dot{\alpha}_t x_1 + \dot{\sigma}_t x_0$$이고, 여기에 $$x_0 = (x - \alpha_t x_1)/\sigma_t$$를 넣으면 된다.

$$
u_t(x \mid x_1) = \frac{\dot{\sigma}_t}{\sigma_t}\,\big(x - \alpha_t x_1\big) + \dot{\alpha}_t\, x_1 \tag{25}
$$

이 식은 원논문의 Theorem 3에서 평균을 $$\mu_t = \alpha_t x_1$$로 둔 것이고, 식 (24)와 함께 식 (5)에 넣으면 $$\alpha_t$$와 $$\sigma_t$$가 어떤 함수이든 0이 된다는 것을 sympy로 확인하였다. 식 (17)에 넣을 때는 굳이 식 (25)를 쓸 필요 없이 미분한 꼴을 그대로 쓰면 된다.

$$
\mathcal{L}_{\mathrm{CFM}}(\theta) = \mathbb{E}_{t,\, X_0,\, X_1} \big\lVert u_t^\theta(\alpha_t X_1 + \sigma_t X_0) - \big(\dot{\alpha}_t X_1 + \dot{\sigma}_t X_0\big) \big\rVert^2 \tag{26}
$$

가장 많이 쓰는 것은 $$\alpha_t = t$$, $$\sigma_t = 1 - t$$인 경우, 곧 식 (8)의 path이고 이때 loss는 다음과 같이 된다.

<div class="box" markdown="1">

$$
\mathcal{L}_{\mathrm{CFM}}(\theta) = \mathbb{E}_{t,\, X_0,\, X_1} \big\lVert u_t^\theta\big(t X_1 + (1 - t) X_0\big) - \big(X_1 - X_0\big) \big\rVert^2 \tag{27}
$$

</div>

flow matching의 학습은 사실상 이 한 줄이 전부이다. noise와 data를 하나씩 뽑아서 그 사이의 한 점을 model에 넣고, data에서 noise를 뺀 것을 맞히게 하면 된다. 참고로 원논문은 $$t = 1$$에서 conditional path가 완전히 한 점이 되지 않도록 $$\sigma_t = 1 - (1 - \sigma_{\min})\, t$$로 두었고, 그래서 target이 $$X_1 - (1 - \sigma_{\min}) X_0$$로 적혀 있다. guide는 $$\sigma_{\min} = 0$$으로 둔 식 (27)을 쓴다.

이 scheduler를 conditional optimal transport, 줄여서 **CondOT**라고 부른다. 식 (10)이 $$\mathcal{N}(0, I)$$와 $$x_1$$ 근처에 모인 Gaussian 사이의 optimal transport displacement map이고, 그래서 conditional path 위의 입자는 직선을 따라 일정한 속도로 움직이기 때문이다. 다만 여기서 optimal이라는 말은 conditional path 하나하나에 대한 것이지 $$p$$에서 $$q$$로 가는 marginal path가 optimal transport라는 뜻이 아니라는 점은 무조건 짚고 넘어가야 한다. guide의 표현으로는 linear conditional flow가 kinetic energy의 bound를 최소로 하는 것이고, 그림 4에서 본 것처럼 marginal trajectory는 휘어 있다.

affine flow에서의 marginal velocity도 적어 두자. 식 (14)에 넣고 $$X_0 = (X_t - \alpha_t X_1)/\sigma_t$$를 쓰면 다음과 같다.

$$
u_t(x) = \mathbb{E}\big[\dot{\alpha}_t X_1 + \dot{\sigma}_t X_0 \,\big\vert\, X_t = x\big] = \frac{\dot{\sigma}_t}{\sigma_t}\, x + \Big(\dot{\alpha}_t - \alpha_t \frac{\dot{\sigma}_t}{\sigma_t}\Big)\, \mathbb{E}[X_1 \mid X_t = x] \tag{28}
$$

velocity를 안다는 것은 결국 noise가 섞인 $$x$$로부터 원래의 data를 추정한 $$\mathbb{E}[X_1 \mid X_t = x]$$, 곧 denoiser를 안다는 것과 같다는 뜻이다.

## Diffusion과의 관계

식 (28)까지 오면 diffusion model과의 관계가 거의 다 보인다. diffusion에서 학습하는 것은 score $$\nabla \log p_t$$인데, Gaussian path에서는 conditional score가 바로 계산된다.

$$
\nabla \log p_{t \mid 1}(x \mid x_1) = -\frac{x - \alpha_t x_1}{\sigma_t^2} \tag{29}
$$

marginal score는 식 (9)의 양변을 미분하고 $$p_t$$로 나누면, velocity 때와 똑같이 posterior 평균으로 나온다.

$$
\nabla \log p_t(x) = \mathbb{E}\big[\nabla \log p_{t \mid 1}(x \mid X_1) \,\big\vert\, X_t = x\big] = -\frac{x - \alpha_t\, \mathbb{E}[X_1 \mid X_t = x]}{\sigma_t^2} \tag{30}
$$

이것을 posterior mean에 대해 풀면 다음과 같고, 흔히 Tweedie's formula라고 부르는 식이다.

$$
\mathbb{E}[X_1 \mid X_t = x] = \frac{x + \sigma_t^2\, \nabla \log p_t(x)}{\alpha_t} \tag{31}
$$

식 (28)에 넣으면 velocity와 score 사이의 관계식을 얻는다.

<div class="box" markdown="1">

$$
u_t(x) = \frac{\dot{\alpha}_t}{\alpha_t}\, x + \Big(\frac{\dot{\alpha}_t}{\alpha_t} - \frac{\dot{\sigma}_t}{\sigma_t}\Big)\, \sigma_t^2\, \nabla \log p_t(x) \tag{32}
$$

</div>

곧 Gaussian path에서는 velocity, score, denoiser가 서로 선형 변환일 뿐이고 하나를 알면 나머지도 안다. diffusion model의 probability flow ODE는 식 (32)에 variance preserving scheduler, 곧 $$\alpha_t^2 + \sigma_t^2 = 1$$인 것을 넣은 경우에 해당하고, 원논문의 4.1절이 바로 이 대응을 다룬다. 그렇다면 flow matching이 새로 준 것은 무엇일까? 정리해 보면 세 가지이다. scheduler를 SDE에서 끌어낼 필요 없이 식 (23)의 조건만 맞게 자유롭게 고를 수 있다는 것, 학습의 target이 식 (27)처럼 단순해진다는 것, 그리고 식 (15)와 (20)의 증명이 source가 Gaussian이라는 사실을 쓰지 않기 때문에 임의의 두 분포 사이로 넓힐 수 있다는 것이다.

같은 이유로 network가 무엇을 내놓게 할지도 고를 수 있다. velocity 대신 $$\hat{x}_1 = \mathbb{E}[X_1 \mid X_t = x]$$를 맞추게 하는 것이 $$x_1$$-prediction(denoiser), $$\hat{x}_0 = \mathbb{E}[X_0 \mid X_t = x]$$를 맞추게 하는 것이 $$x_0$$-prediction이고, diffusion 논문에서는 뒤의 것을 noise prediction 또는 $$\epsilon$$-prediction이라고 부른다. 어느 것을 학습했든 아래의 식으로 velocity로 바꿔서 같은 ODE를 풀면 된다.

| network가 내놓는 것 | velocity로 바꾸는 식 | 어디서 나오는가 |
|---|---|---|
| $$x_1$$-prediction $$\hat{x}_1$$ | $$u_t = \dfrac{\dot{\sigma}_t}{\sigma_t}\, x + \dfrac{\dot{\alpha}_t \sigma_t - \dot{\sigma}_t \alpha_t}{\sigma_t}\, \hat{x}_1$$ | 식 (28) |
| $$x_0$$-prediction $$\hat{x}_0$$ | $$u_t = \dfrac{\dot{\alpha}_t}{\alpha_t}\, x + \dfrac{\dot{\sigma}_t \alpha_t - \dot{\alpha}_t \sigma_t}{\alpha_t}\, \hat{x}_0$$ | $$x = \alpha_t \hat{x}_1 + \sigma_t \hat{x}_0$$ |
| score $$\nabla \log p_t$$ | $$u_t = \dfrac{\dot{\alpha}_t}{\alpha_t}\, x - \dfrac{\sigma_t\, (\dot{\sigma}_t \alpha_t - \dot{\alpha}_t \sigma_t)}{\alpha_t}\, \nabla \log p_t$$ | 식 (32), $$\hat{x}_0 = -\sigma_t \nabla \log p_t$$ |

앞의 두 줄은 affine path이기만 하면 성립하고, score가 들어간 마지막 줄은 source가 Gaussian일 때만 성립한다. 또한 분모에 $$\sigma_t$$나 $$\alpha_t$$가 있어서 $$t = 1$$이나 $$t = 0$$에서는 식이 터진다는 점도 주의해야 한다. guide의 Table 1에는 네 가지 사이의 변환이 모두 정리되어 있고, 위의 세 식은 Gaussian target에서 sympy로 직접 확인하였다.

scheduler에 따라 marginal path가 어떻게 달라지는지는 아래 그림에서 볼 수 있다. target이 checkerboard일 때 diffusion path는 마지막 순간이 되어서야 모양이 나타나는 반면 CondOT path에서는 조금 더 일찍 나타나고, 뒤에서 다룰 coupling까지 바꾼 BatchOT에서는 처음부터 서서히 나타난다.

<figure class="lab shot">
  <img src="{{ '/blog/assets/images/flow-matching/pooladian-paths.jpg' | relative_url }}" alt="t = 0에서 1까지의 marginal probability path 세 줄. Diffusion은 t = 0.9에서야 checkerboard가 보이고, CondOT는 t = 0.7부터, BatchOT는 t = 0.2부터 보인다." width="1190" height="388" loading="lazy">
  <figcaption>그림 5. Gaussian에서 checkerboard로 가는 marginal probability path. 위에서부터 diffusion path, CondOT path, 그리고 minibatch optimal transport coupling을 쓴 BatchOT이다. 출처: Pooladian et al., <i>Multisample Flow Matching: Straightening Flows with Minibatch Couplings</i> (<a href="https://arxiv.org/abs/2304.14772">arXiv:2304.14772</a>)의 Figure 2 왼쪽. 여섯 줄 가운데 세 줄을 골라 다시 배치했다. CC BY 4.0.</figcaption>
</figure>

## Sampling

학습이 끝나면 sample을 뽑는 것은 식 (1)을 푸는 일이다. 가장 간단한 방법은 시간을 $$N$$등분해서 Euler method로 푸는 것이다.

$$
X_{t + h} = X_t + h\, u_t^\theta(X_t), \qquad h = \frac{1}{N} \tag{33}
$$

step마다 network를 한 번씩 불러야 하므로 $$N$$이 곧 비용이고, 이 횟수를 number of function evaluations, 줄여서 NFE라고 부른다. 그림 6에서 scheduler와 $$N$$을 바꿔 가면서 입자들이 어떻게 움직이는지 직접 확인해 보자. 여기서는 target이 Gaussian mixture라서 식 (28)이 닫힌 식으로 계산되므로, network를 학습하지 않고 정확한 marginal velocity를 그대로 썼다.

{% include fm_sampler.html %}

먼저 $$N$$을 1로 내려 보면 재미있는 일이 일어난다. CondOT에서는 모든 입자가 한 점으로 모여 버리는데, 식 (16)에서 본 것처럼 $$u_0(x) = \mathbb{E}[X_1] - x$$이므로 step 하나로는 data의 평균에 도착하는 것이 전부이기 때문이다. $$N$$을 늘리면 입자들이 처음에는 가운데로 모였다가 나중에 각자의 mode로 갈라지는 모습이 보이는데, 이것이 marginal trajectory가 휘어 있다는 것이고 "trajectory의 길이 / 직선 거리"가 1보다 큰 이유이다.

여기서 한 가지 솔직하게 적어 둘 것이 있다. conditional path가 직선인 CondOT가 적은 step에서 당연히 유리할 것이라고 기대하기 쉬운데, 적어도 정확한 marginal velocity를 쓴 이 장난감 예제에서는 그렇지 않았다. 그림 4의 1차원 예제에서 Euler의 결과와 target 사이의 Wasserstein-1 distance를 재 보면 다음과 같다.

| Euler step $$N$$ | 1 | 2 | 4 | 8 | 16 | 32 | 64 |
|---|---|---|---|---|---|---|---|
| CondOT | 1.476 | 0.616 | 0.310 | 0.155 | 0.079 | 0.041 | 0.022 |
| cosine | 0.710 | 0.318 | 0.142 | 0.069 | 0.035 | 0.019 | 0.011 |

cosine은 $$\alpha_t = \sin(\pi t / 2)$$, $$\sigma_t = \cos(\pi t / 2)$$인 variance preserving scheduler이다. 모든 $$N$$에서 cosine 쪽의 오차가 절반쯤이고, 그림 6의 2차원 예제에서도 trajectory가 휜 정도가 CondOT는 1.49, cosine은 1.28로 CondOT 쪽이 더 크다. 곧 conditional path가 직선이라는 것과 marginal trajectory가 직선이라는 것은 전혀 다른 이야기이다. 원논문은 ImageNet에서 학습한 model에서 OT path가 diffusion path보다 적은 NFE로 좋은 sample을 낸다고 보고하는데, 이것은 학습한 network에 대한 실험 결과이고 위의 표처럼 정확한 velocity를 쓴 경우와는 조건이 다르다는 점을 함께 알아 두면 좋겠다. 아래 그림은 checkerboard에서 학습한 model들의 결과이다.

<figure class="lab shot is-narrow">
  <img src="{{ '/blog/assets/images/flow-matching/pooladian-nfe.jpg' | relative_url }}" alt="NFE가 1, 2, 4, 200일 때의 sample. Diffusion과 CondOT는 NFE가 4 이하이면 checkerboard가 되지 않지만 BatchOT는 NFE 1에서도 checkerboard 모양이 나온다." width="976" height="704" loading="lazy">
  <figcaption>그림 7. 학습한 model에서 Euler step의 수(NFE)를 바꿔 가며 뽑은 sample. 위에서부터 diffusion path, CondOT path, BatchOT이다. 출처: Pooladian et al. (<a href="https://arxiv.org/abs/2304.14772">arXiv:2304.14772</a>)의 Figure 2 오른쪽. 여섯 줄 가운데 세 줄을 골라 다시 배치했다. CC BY 4.0.</figcaption>
</figure>

## Coupling

그렇다면 marginal trajectory를 곧게 펴려면 무엇을 바꿔야 할까? 답은 scheduler가 아니라 $$X_0$$과 $$X_1$$을 짝짓는 방법에 있다. 지금까지는 둘을 따로 뽑았는데, 이것을 independent coupling이라고 한다. 그런데 marginalization trick은 conditioning하는 변수가 무엇이든 성립한다고 했으므로, $$x_1$$ 대신 $$x_0$$로, 또는 쌍 $$(x_0, x_1)$$ 전체로 conditioning할 수도 있다. conditioning하는 변수를 $$Z$$라고 쓰면 식 (9)와 식 (14)는 다음과 같이 되고, $$Z$$의 자리에는 $$X_1$$, $$X_0$$, $$(X_0, X_1)$$ 가운데 무엇이든 올 수 있다.

$$
p_t(x) = \int p_{t \mid Z}(x \mid z)\, p_Z(z)\, dz, \qquad u_t(x) = \mathbb{E}\big[u_t(X_t \mid Z) \,\big\vert\, X_t = x\big]
$$

$$X_t = t X_1 + (1 - t) X_0$$인 경우에 세 가지를 적어 보면 다음과 같다.

| conditioning하는 것 | $$x_1$$ | $$x_0$$ | $$(x_0, x_1)$$ |
|---|---|---|---|
| 평균하는 분포 $$p_Z$$ | $$q(x_1)$$ | $$p(x_0)$$ | $$\pi(x_0, x_1)$$ |
| conditional path | source 전체가 $$x_1$$으로 모인다 | $$x_0$$가 target 전체로 퍼진다 | 두 점을 잇는 직선 하나 |
| conditional velocity | $$\dfrac{x_1 - x}{1 - t}$$ | $$\dfrac{x - x_0}{t}$$ | $$x_1 - x_0$$ |

{% include fm_conditioning.html %}

그림 8이 이 세 가지를 그린 것이다. 그런데 셋 모두 $$X_t = t X_1 + (1 - t) X_0$$라는 같은 random variable을 무엇으로 묶어서 보느냐만 다른 것이므로 marginal path와 marginal velocity는 완전히 같다. 실제로 표의 마지막 줄에 $$x = t x_1 + (1 - t) x_0$$를 넣어 보면 세 칸이 모두 같은 값이 된다. 다만 guide에 따르면 이렇게 셋이 같아지는 것은 conditional flow가 diffeomorphism일 때의 이야기이고, 그렇지 않으면 조건이 더 필요하다.

쌍으로 conditioning하면 좋은 점은 짝을 짓는 방법까지 고를 수 있게 된다는 것이다. marginal이 각각 $$p$$와 $$q$$인 joint distribution $$\pi(x_0, x_1)$$을 아무것이나 하나 고르고, 그 쌍을 직선으로 잇는다.

$$
\mathcal{L}_{\mathrm{CFM}}(\theta) = \mathbb{E}_{t,\, (X_0, X_1) \sim \pi} \big\lVert u_t^\theta\big(t X_1 + (1 - t) X_0\big) - \big(X_1 - X_0\big) \big\rVert^2 \tag{34}
$$

식 (27)과 달라진 것은 쌍을 뽑는 방법뿐이다. 이때 학습되는 marginal velocity는 다음과 같고, $$\pi$$가 무엇이든 $$p$$에서 $$q$$로 가는 path를 generate한다.

$$
u_t(x) = \mathbb{E}_\pi\big[X_1 - X_0 \,\big\vert\, X_t = x\big] \tag{35}
$$

같은 자리를 지나는 쌍들의 방향이 비슷할수록 이 평균은 원래의 직선에 가까워지고 식 (22)의 variance도 줄어든다. 아래 그림이 이 차이를 잘 보여 준다. 왼쪽은 $$x_1$$로만 conditioning한 원래의 flow matching, 가운데는 independent coupling의 쌍으로 conditioning한 것, 오른쪽은 optimal transport로 짝지은 것이다.

<figure class="lab shot">
  <img src="{{ '/blog/assets/images/flow-matching/tong-conditional-flows.png' | relative_url }}" alt="세 가지 conditional flow. Flow Matching은 넓은 Gaussian이 각 data 점으로 좁아지고, Conditional Flow Matching은 좁은 Gaussian 셋이 서로 엇갈리며 이동하고, OT Conditional Flow Matching은 엇갈리지 않고 이동한다." width="1212" height="412" loading="lazy">
  <figcaption>그림 9. 세 가지 conditional flow. 위가 data, 아래가 source이다. 출처: Tong et al., <i>Improving and Generalizing Flow-Based Generative Models with Minibatch Optimal Transport</i>, TMLR 2024 (<a href="https://arxiv.org/abs/2302.00482">arXiv:2302.00482</a>)의 Figure 1 왼쪽. CC BY 4.0.</figcaption>
</figure>

물론 $$p$$와 $$q$$ 사이의 optimal transport를 정확히 푸는 것은 불가능하므로, Tong et al.과 Pooladian et al.은 minibatch 안에서만 푼다. batch로 뽑은 noise들과 data들 사이에서 거리의 제곱의 합이 가장 작아지도록 짝을 다시 지은 뒤 식 (34)를 그대로 쓰는 것이다. 그 결과가 아래 그림이고, 그림 5와 그림 7의 BatchOT도 같은 방법이다.

<figure class="lab shot">
  <img src="{{ '/blog/assets/images/flow-matching/tong-learned-flows.jpg' | relative_url }}" alt="moons에서 8gaussians로 가는 학습된 flow 두 개. independent coupling으로 학습한 왼쪽은 trajectory가 휘고 서로 얽혀 있고, optimal transport coupling으로 학습한 오른쪽은 가까운 mode로 거의 곧게 간다." width="1240" height="590" loading="lazy">
  <figcaption>그림 10. moons(파란 점)에서 8gaussians(검은 점)로 가는 학습된 flow. 왼쪽은 independent coupling(I-CFM), 오른쪽은 minibatch optimal transport coupling(OT-CFM)이다. 출처: Tong et al., TMLR 2024 (<a href="https://arxiv.org/abs/2302.00482">arXiv:2302.00482</a>)의 Figure 1 오른쪽. CC BY 4.0.</figcaption>
</figure>

coupling을 고르는 또 하나의 방법은 Liu et al.의 rectified flow에서 나온 **reflow**이다. 먼저 independent coupling으로 model을 하나 학습하고, 그 model로 ODE를 풀어서 얻은 쌍 $$(X_0, \psi_1^\theta(X_0))$$를 새로운 coupling으로 삼아 다시 학습한다. ODE의 trajectory는 서로 엇갈리지 않으므로 이렇게 얻은 쌍은 처음의 쌍보다 훨씬 덜 얽혀 있고, 다시 학습한 trajectory는 거의 직선이 된다.

<figure class="lab shot is-narrow">
  <img src="{{ '/blog/assets/images/flow-matching/guide-reflow.png' | relative_url }}" alt="같은 출발점에서 시작한 trajectory 두 벌. Flow Matching으로 학습한 왼쪽은 휘어 있고 chord deviation이 0.198이며, reflow를 거친 오른쪽은 직선이고 chord deviation이 0.0000199이다." width="746" height="346" loading="lazy">
  <figcaption>그림 11. 같은 출발점(×)에서의 trajectory. 왼쪽은 flow matching으로 한 번 학습한 것이고 오른쪽은 reflow를 거친 것이다. 제목의 chord deviation은 trajectory가 직선에서 벗어난 정도다. 출처: <a href="https://github.com/facebookresearch/flow_matching">facebookresearch/flow_matching</a> 저장소의 <code>docs/source/_images/rectified_flows.png</code>를 화면에서 잘랐다. © Meta Platforms, Inc., CC BY-NC 4.0.</figcaption>
</figure>

## 구현

식 (27)과 식 (33)을 PyTorch로 옮기면 다음과 같다. `model(x, t)`는 위치와 시간을 받아서 같은 모양의 velocity를 내는 network이고, `x1`은 `(batch, dim)` 모양의 data라고 하자. 이 code는 여기서 돌려 보지는 않았다.

```python
import torch

def cfm_loss(model, x1):
    x0 = torch.randn_like(x1)                         # X_0 ~ p
    t = torch.rand(x1.shape[0], 1, device=x1.device)  # t ~ U[0, 1]
    xt = t * x1 + (1 - t) * x0                        # X_t
    return ((model(xt, t) - (x1 - x0)) ** 2).mean()   # the CondOT loss

@torch.no_grad()
def sample(model, n, dim, steps=100):
    x = torch.randn(n, dim)
    for i in range(steps):
        t = torch.full((n, 1), i / steps)
        x = x + model(x, t) / steps                   # one Euler step
    return x
```

diffusion model을 구현해 본 사람이라면 noise schedule도, loss의 weighting도, sampler의 계수도 없다는 것이 조금 허전하게 느껴질 수도 있다. scheduler를 바꾸고 싶으면 `xt`와 target을 식 (26)대로 바꾸면 되고, coupling을 바꾸고 싶으면 `x0`과 `x1`의 짝을 batch 안에서 다시 지으면 된다. Meta의 `flow_matching` library에는 이런 path와 scheduler, solver가 이미 들어 있으므로 실제로 쓸 때는 그것을 보는 것이 좋다.

## 컴퓨터로 검산하기

위에 나온 숫자들은 모두 아래의 code에서 나왔다. target을 Gaussian mixture로 두면 component마다 $$X_t$$가 다시 Gaussian이 되므로, $$x_1$$ 대신 component의 번호로 conditioning해서 marginal velocity를 닫힌 식으로 계산할 수 있다. marginalization trick이 conditioning 변수를 가리지 않는다는 사실을 여기서도 쓴 것이다.

```python
import numpy as np
from scipy.stats import norm
from scipy.integrate import solve_ivp

# source p = N(0, 1), target q = 0.3 N(-2, 0.3^2) + 0.7 N(1.5, 0.5^2)
w, m, s = np.array([0.3, 0.7]), np.array([-2.0, 1.5]), np.array([0.3, 0.5])
schedulers = {  # alpha, sigma and their time derivatives
    "CondOT": lambda t: (t, 1 - t, 1 + 0*t, -1 + 0*t),
    "cosine": lambda t: (np.sin(np.pi*t/2), np.cos(np.pi*t/2),
                         np.pi/2*np.cos(np.pi*t/2), -np.pi/2*np.sin(np.pi*t/2)),
}

def path(x, t, name="CondOT", weights="posterior"):
    """p_t(x) and the velocity averaged over the two components of q."""
    x, t = np.asarray(x, float)[..., None], np.asarray(t, float)[..., None]
    a, sg, da, ds = schedulers[name](t)
    var = a**2*s**2 + sg**2                    # given the component, X_t is Gaussian
    each = w*norm.pdf(x, a*m, np.sqrt(var))
    p = each.sum(-1)
    u_each = (a*da*s**2 + sg*ds)/var*(x - a*m) + da*m   # velocity of each Gaussian path
    r = each/p[..., None] if weights == "posterior" else w
    return p, (r*u_each).sum(-1)

# 1. continuity equation: posterior average against prior average
x = np.linspace(-6, 6, 4001); dx = x[1] - x[0]; e = 1e-5
print("1. residual of the continuity equation / max|dp/dt|")
for name in schedulers:
    worst = dict(posterior=0.0, prior=0.0)
    for t in (0.2, 0.5, 0.8):
        dpdt = (path(x, t + e, name)[0] - path(x, t - e, name)[0])/(2*e)
        for key in worst:
            p, u = path(x, t, name, key)
            worst[key] = max(worst[key], np.abs(dpdt + np.gradient(p*u, dx)).max()/np.abs(dpdt).max())
    print("   %s: posterior %.1e, prior %.2f" % (name, worst["posterior"], worst["prior"]))

# 2. L_CFM - L_FM is the same number for every model
rng = np.random.default_rng(0); n = 2_000_000
t = rng.uniform(0, 1, n); x0 = rng.standard_normal(n)
k = rng.choice(2, n, p=w); x1 = m[k] + s[k]*rng.standard_normal(n)
xt = t*x1 + (1 - t)*x0
u = path(xt, t)[1]
print("2. model        L_FM     L_CFM    L_CFM - L_FM")
for label, model in (("u_t", u), ("u_t + 0.3", u + 0.3), ("0.5 u_t", 0.5*u), ("-x", -xt)):
    fm, cfm = np.mean((model - u)**2), np.mean((model - (x1 - x0))**2)
    print("   %-10s %7.4f  %7.4f  %7.4f" % (label, fm, cfm, cfm - fm))

# 3. the ODE of the marginal velocity carries p to q
def w1(a, b): return np.mean(np.abs(np.sort(a) - np.sort(b)))
z = rng.standard_normal(200_000)
k = rng.choice(2, z.size, p=w); data = m[k] + s[k]*rng.standard_normal(z.size)
print("3. accurate solver: mean, std, mass at x < 0   (q: %.3f, %.3f, %.3f)" % (data.mean(), data.std(), (data < 0).mean()))
for name in schedulers:
    y = solve_ivp(lambda t, y: path(y, t, name)[1], (0, 1), z[:20000], rtol=1e-8, atol=1e-10).y[:, -1]
    print("   %s: %.3f, %.3f, %.3f" % (name, y.mean(), y.std(), (y < 0).mean()))
steps = (1, 2, 4, 8, 16, 32, 64)
print("   Euler steps " + "".join("%7d" % n for n in steps))
for name in schedulers:
    row = []
    for n in steps:
        y = z.copy()
        for i in range(n): y = y + path(y, i/n, name)[1]/n
        row.append(w1(y, data))
    print("   W1, %s " % name + "".join("%7.3f" % v for v in row))

# 4. velocity and score
print("4. max |u_t - (a'/a x + (a'/a - s'/s) s^2 score)| on |x| < 4")
for name in schedulers:
    a, sg, da, ds = schedulers[name](0.6)
    p, u = path(x, 0.6, name)
    score = np.gradient(np.log(p), dx)
    print("   %s: %.0e" % (name, np.abs(u - (da/a*x + (da/a - ds/sg)*sg**2*score))[np.abs(x) < 4].max()))
```

출력은 다음과 같다.

```
1. residual of the continuity equation / max|dp/dt|
   CondOT: posterior 3.6e-05, prior 1.54
   cosine: posterior 2.4e-05, prior 1.98
2. model        L_FM     L_CFM    L_CFM - L_FM
   u_t         0.0000   2.1946   2.1946
   u_t + 0.3   0.0900   2.2841   2.1941
   0.5 u_t     0.4449   2.6411   2.1961
   -x          5.0839   7.2830   2.1991
3. accurate solver: mean, std, mass at x < 0   (q: 0.444, 1.667, 0.303)
   CondOT: 0.451, 1.662, 0.300
   cosine: 0.451, 1.662, 0.300
   Euler steps       1      2      4      8     16     32     64
   W1, CondOT   1.476  0.616  0.310  0.155  0.079  0.041  0.022
   W1, cosine   0.710  0.318  0.142  0.069  0.035  0.019  0.011
4. max |u_t - (a'/a x + (a'/a - s'/s) s^2 score)| on |x| < 4
   CondOT: 8e-05
   cosine: 4e-05
```

1번은 식 (15), 2번은 식 (21)과 (22), 4번은 식 (32)의 확인이다. 3번에서는 정확한 solver로 풀었을 때 두 scheduler 모두 평균, 표준편차, 왼쪽 mode의 비율이 target과 맞는다는 것을 볼 수 있다. scheduler가 달라서 중간의 path는 다르지만 도착하는 분포는 같다는 것이다.

## 정리

- velocity field $$u_t$$가 probability path $$p_t$$를 generate하는지는 continuity equation (5)로 확인한다.
- data 하나에 대한 conditional path (8)을 평균하면 marginal path (9)가 되고, conditional velocity를 posterior로 평균한 식 (12)가 그것을 generate한다. 이것이 marginalization trick이다.
- marginal velocity를 몰라도 conditional flow matching loss (17)로 같은 것을 학습할 수 있다. 실제로 쓰는 것은 식 (27)이다.
- Gaussian path에서는 velocity와 score가 식 (32)로 이어지므로 diffusion model은 scheduler가 다른 같은 family이다.
- conditional path가 직선이어도 marginal trajectory는 휘어 있다. 이것을 펴는 것은 scheduler가 아니라 coupling이고, 식 (34)가 그 출발점이다.

## 참고 문서

- Y. Lipman, R. T. Q. Chen, H. Ben-Hamu, M. Nickel, M. Le, [Flow Matching for Generative Modeling](https://arxiv.org/abs/2210.02747), ICLR 2023
- Y. Lipman et al., [Flow Matching Guide and Code](https://arxiv.org/abs/2412.06264), 2024, 그리고 [flow_matching library](https://github.com/facebookresearch/flow_matching)
- A. Tong et al., [Improving and Generalizing Flow-Based Generative Models with Minibatch Optimal Transport](https://arxiv.org/abs/2302.00482), TMLR 2024
- A.-A. Pooladian et al., [Multisample Flow Matching: Straightening Flows with Minibatch Couplings](https://arxiv.org/abs/2304.14772), ICML 2023
- X. Liu, C. Gong, Q. Liu, [Flow Straight and Fast: Learning to Generate and Transfer Data with Rectified Flow](https://arxiv.org/abs/2209.03003), ICLR 2023
- M. S. Albergo, E. Vanden-Eijnden, [Building Normalizing Flows with Stochastic Interpolants](https://arxiv.org/abs/2209.15571), ICLR 2023
- P. Esser et al., [Scaling Rectified Flow Transformers for High-Resolution Image Synthesis](https://arxiv.org/abs/2403.03206), 2024
- M. Deng, H. Li, T. Li, Y. Du, K. He, [Generative Modeling via Drifting](https://arxiv.org/abs/2602.04770), NeurIPS 2026
- I. Goodfellow et al., [Generative Adversarial Nets](https://arxiv.org/abs/1406.2661), NeurIPS 2014
- J. Sohl-Dickstein et al., [Deep Unsupervised Learning using Nonequilibrium Thermodynamics](https://arxiv.org/abs/1503.03585), ICML 2015
- J. Ho, A. Jain, P. Abbeel, [Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239), NeurIPS 2020
- Y. Song, S. Ermon, [Generative Modeling by Estimating Gradients of the Data Distribution](https://arxiv.org/abs/1907.05600), NeurIPS 2019
- Y. Song et al., [Score-Based Generative Modeling through Stochastic Differential Equations](https://arxiv.org/abs/2011.13456), ICLR 2021
- D. J. Rezende, S. Mohamed, [Variational Inference with Normalizing Flows](https://arxiv.org/abs/1505.05770), ICML 2015
- L. Dinh, J. Sohl-Dickstein, S. Bengio, [Density estimation using Real NVP](https://arxiv.org/abs/1605.08803), ICLR 2017
- R. T. Q. Chen et al., [Neural Ordinary Differential Equations](https://arxiv.org/abs/1806.07366), NeurIPS 2018
- V. De Bortoli et al., [Diffusion Schrödinger Bridge with Applications to Score-Based Generative Modeling](https://arxiv.org/abs/2106.01357), NeurIPS 2021
