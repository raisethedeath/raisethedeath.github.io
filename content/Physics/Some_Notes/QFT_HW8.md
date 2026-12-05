这里是第八次作业中四道题目的详细解答与严谨推导（包括选做题）。

---

### 符号与约定说明
度规约定为 $g_{\mu\nu} = g^{\mu\nu} = \text{diag}(1, -1, -1, -1)$。
对于光子的波矢 $k^\mu = (E_k, \boldsymbol{k})$（满足在壳条件 $k^2 = 0 \implies E_k = |\boldsymbol{k}|$），通常在沿着 $z$ 轴方向（或一般四维坐标系）选取 4 个正交归一极化基矢 $\varepsilon_\mu^{(\lambda)}(k) \ (\lambda = 0, 1, 2, 3)$（如式 6.2.6）：
设三维单位矢量 $\hat{\boldsymbol{k}} = \boldsymbol{k}/|\boldsymbol{k}|$，构建正交右手系 $(\boldsymbol{e}_1, \boldsymbol{e}_2, \hat{\boldsymbol{k}})$，四个极化矢量的逆变形式通常取为（实极化基或一般的复极化基，这里兼顾实基与复圆偏振基写出）：
* **类时极化 ($\lambda = 0$)**：$\varepsilon^{(0)\mu} = n^\mu = (1, 0, 0, 0)$ （或一般参照系单位类时矢量）
* **横向极化 ($\lambda = 1, 2$)**：$\varepsilon^{(1)\mu} = (0, \boldsymbol{\varepsilon}_1), \ \varepsilon^{(2)\mu} = (0, \boldsymbol{\varepsilon}_2)$，满足 $\boldsymbol{\varepsilon}_1, \boldsymbol{\varepsilon}_2 \perp \boldsymbol{k}$ 且 $\boldsymbol{\varepsilon}_i^* \cdot \boldsymbol{\varepsilon}_j = \delta_{ij}$
* **纵向极化 ($\lambda = 3$)**：$\varepsilon^{(3)\mu} = (0, \hat{\boldsymbol{k}})$

（注：即使采取一般方向或复圆偏振基 $\varepsilon^{(\pm)} = \frac{1}{\sqrt{2}}(0, \boldsymbol{e}_1 \pm i\boldsymbol{e}_2)$，下方推导均严格成立）。

---

# 1. 极化矢量基矢的正交性与完备性证明

### (1) 证明正交归一关系：$\varepsilon^{(\lambda)\mu} \cdot \varepsilon_\mu^{(\lambda')*} = g^{\lambda\lambda'}$

将逆变极化矢量与协变极化矢量代入缩并（注意在度规 $\text{diag}(1,-1,-1,-1)$ 下，协变矢量空间分量反号，即 $\varepsilon_\mu = (\varepsilon^0, -\boldsymbol{\varepsilon})$）：
* **$\lambda = 0, \lambda' = 0$**：
  $$\varepsilon^{(0)\mu} \varepsilon_\mu^{(0)*} = 1 \cdot 1 - 0 = +1 = g^{00}$$
* **$\lambda = 0, \lambda' \in \{1, 2, 3\}$**（或反之）：
  $$\varepsilon^{(0)\mu} \varepsilon_\mu^{(\lambda')*} = 1 \cdot 0 - \mathbf{0} \cdot \boldsymbol{\varepsilon}^{(\lambda')*} = 0 = g^{0\lambda'}$$
* **$\lambda, \lambda' \in \{1, 2, 3\}$**：
  $$\varepsilon^{(\lambda)\mu} \varepsilon_\mu^{(\lambda')*} = 0 \cdot 0 - \boldsymbol{\varepsilon}^{(\lambda)} \cdot \boldsymbol{\varepsilon}^{(\lambda')*} = -\delta^{\lambda\lambda'} = g^{\lambda\lambda'}$$

综上所述，对于任意 $\lambda, \lambda' \in \{0, 1, 2, 3\}$：
$$\varepsilon^{(\lambda)\mu} \varepsilon_\mu^{(\lambda')*} = g^{\lambda\lambda'}$$

---

### (2) 证明完备性关系：$\sum_{\lambda, \lambda'} g_{\lambda\lambda'} \varepsilon_\mu^{(\lambda)} \varepsilon_\nu^{(\lambda')*} = g_{\mu\nu}$

由于 $g_{\lambda\lambda'}$ 是对角阵 $\text{diag}(1, -1, -1, -1)$，求和式简化为：
$$S_{\mu\nu} \equiv \sum_{\lambda=0}^3 g_{\lambda\lambda} \varepsilon_\mu^{(\lambda)} \varepsilon_\nu^{(\lambda)*} = \varepsilon_\mu^{(0)}\varepsilon_\nu^{(0)*} - \sum_{\lambda=1}^3 \varepsilon_\mu^{(\lambda)}\varepsilon_\nu^{(\lambda)*}$$

分别检验 $4\times 4$ 矩阵的各个分量：
* **$\mu=0, \nu=0$**：
  因为 $\varepsilon_0^{(0)} = 1$ 且 $\varepsilon_0^{(1,2,3)} = 0$：
  $$S_{00} = 1\cdot 1 - 0 = 1 = g_{00}$$
* **$\mu=0, \nu=i \ (i=1,2,3)$**（及对称项 $S_{i0}$）：
  因为 $\varepsilon_i^{(0)} = 0$ 且 $\varepsilon_0^{(1,2,3)} = 0$：
  $$S_{0i} = 1\cdot 0 - 0 = 0 = g_{0i}$$
* **$\mu=i, \nu=j \ (i,j=1,2,3)$**：
  $$\varepsilon_i^{(\lambda)} = -(\boldsymbol{\varepsilon}^{(\lambda)})_i \implies S_{ij} = 0 - \sum_{\lambda=1}^3 \left[-(\boldsymbol{\varepsilon}^{(\lambda)})_i\right] \left[-(\boldsymbol{\varepsilon}^{(\lambda)*})_j\right] = -\sum_{\lambda=1}^3 (\boldsymbol{\varepsilon}^{(\lambda)})_i (\boldsymbol{\varepsilon}^{(\lambda)*})_j$$
  因为三维空间中的 $(\boldsymbol{\varepsilon}^{(1)}, \boldsymbol{\varepsilon}^{(2)}, \boldsymbol{\varepsilon}^{(3)})$ 构成三维欧氏空间的标准正交完备基，满足三维完备性 $\sum_{\lambda=1}^3 (\boldsymbol{\varepsilon}^{(\lambda)})_i (\boldsymbol{\varepsilon}^{(\lambda)*})_j = \delta_{ij}$。
  因此：
  $$S_{ij} = -\delta_{ij} = g_{ij}$$

综上所述，对所有时空指标均满足：
$$\sum_{\lambda,\lambda'} g_{\lambda\lambda'} \varepsilon_\mu^{(\lambda)} \varepsilon_\nu^{(\lambda')*} = g_{\mu\nu}$$
**证毕。**

*(注：若在协变形式下从零分量开始直接利用矩阵逆证明，定义矩阵 $E^\lambda_{\ \mu} \equiv \varepsilon_\mu^{(\lambda)}$，第一式即 $E g^{-1} E^\dagger = g^{-1}$，两面同乘 $g$ 转置即可直接推得第二式 $E^\dagger g E = g$。这解释了为何 6.2.8 与 6.2.12 在一般复极化基下必须带复共轭 `*` 号)。*

---

# 2. 验证反解 $a_\lambda(k)$ 并证明电磁场算符对易关系

### (1) 电磁场展开与 $a_\lambda(k)$ 的反解公式验证
在 Feynman 规范（$\alpha = 1$）下，四维电磁势场算符 $A_\mu(x)$ 满足 $\Box A_\mu = 0$，其平面波展开为：
$$A_\mu(x) = \int \frac{\mathrm{d}^3k}{(2\pi)^3 2E_k} \sum_{\lambda=0}^3 \left[ a_\lambda(k) \varepsilon_\mu^{(\lambda)}(k) e^{-ik\cdot x} + a_\lambda^\dagger(k) \varepsilon_\mu^{(\lambda)*}(k) e^{ik\cdot x} \right]$$
其中 $k^0 = E_k = |\boldsymbol{k}|$。
对时间求导 $\dot{A}_\mu(x) = \partial_0 A_\mu(x)$：
$$\dot{A}_\mu(x) = \int \frac{\mathrm{d}^3k}{(2\pi)^3 2E_k} \sum_{\lambda=0}^3 (-iE_k) \left[ a_\lambda(k) \varepsilon_\mu^{(\lambda)}(k) e^{-ik\cdot x} - a_\lambda^\dagger(k) \varepsilon_\mu^{(\lambda)*}(k) e^{ik\cdot x} \right]$$

定义带时空双向导数的积分内积算符 $i \stackrel{\leftrightarrow}{\partial_0}$：$f \stackrel{\leftrightarrow}{\partial_0} g \equiv f \partial_0 g - (\partial_0 f) g$。
考虑积分：
$$I_\mu(k) \equiv i \int \mathrm{d}^3x \, e^{ik\cdot x} \stackrel{\leftrightarrow}{\partial_0} A_\mu(x) = i \int \mathrm{d}^3x \, \left[ e^{ik\cdot x} \dot{A}_\mu(x) - (iE_k e^{ik\cdot x}) A_\mu(x) \right]$$
代入展开式，利用 $\int \mathrm{d}^3x \, e^{i(\boldsymbol{k}' - \boldsymbol{k})\cdot \boldsymbol{x}} = (2\pi)^3 \delta^{(3)}(\boldsymbol{k}' - \boldsymbol{k})$：
* 含 $a^\dagger(k')$ 的项中，$k'$ 替换成 $-\boldsymbol{k}$ 但频率相同（$E_{-k} = E_k$），在 $e^{iE_k t}$ 与 $\dot{A}$ 相消：$i(-iE_k) - i(iE_k)$？不对，看系数：
  对正频项 $e^{-ik'\cdot x}$：
  $i \cdot (-iE_{k'}) - i(iE_k) = E_{k'} + E_k = 2E_k$。
  对负频项 $e^{ik'\cdot x}$：
  $i \cdot (+iE_{k'}) - i(iE_k) = -E_{k'} + E_k = 0$（$\delta^3(\boldsymbol{k}+\boldsymbol{k}')$ 强制 $E_{k'} = E_k$）。
因此：
$$i \int \mathrm{d}^3x \, e^{ik\cdot x} \stackrel{\leftrightarrow}{\partial_0} A_\mu(x) = \sum_{\lambda'=0}^3 a_{\lambda'}(k) \varepsilon_\mu^{(\lambda')}(k)$$
*(注：若在某时刻 $t$ 写成协变形式并左乘 $\varepsilon^{(\lambda)\mu*}$ 缩并：)*
利用第 1 题的正交关系 $\varepsilon^{(\lambda)\mu*}(k) \varepsilon_\mu^{(\lambda')}(k) = g^{\lambda\lambda'}$ 并两边乘以 $g_{\sigma\lambda}$：
$$\sum_{\lambda} g_{\sigma\lambda} \varepsilon^{(\lambda)\mu*}(k) \left[ i \int \mathrm{d}^3x \, e^{ik\cdot x} \stackrel{\leftrightarrow}{\partial_0} A_\mu(x) \right] = \sum_{\lambda'} \left(\sum_\lambda g_{\sigma\lambda} g^{\lambda\lambda'}\right) a_{\lambda'}(k) = a_\sigma(k)$$
所以正确的产生湮灭算符反解式为（注意星号 `*` 不可漏）：
$$a_\lambda(k) = i \int \mathrm{d}^3x \, e^{ik\cdot x} \stackrel{\leftrightarrow}{\partial_0} \left( \sum_{\lambda'} g_{\lambda\lambda'} \varepsilon^{(\lambda')\mu*}(k) A_\mu(x) \right) = i \int \mathrm{d}^3x \, e^{ik\cdot x} \stackrel{\leftrightarrow}{\partial_0} \left( \varepsilon_\lambda^\mu{}^*(k) A_\mu(x) \right)$$
（注：按指标升降定义 $\varepsilon_\lambda^{\ \mu*} \equiv \sum_{\lambda'} g_{\lambda\lambda'} \varepsilon^{(\lambda')\mu*}$，且对第 0 分量 $\varepsilon_0^\mu = +\varepsilon^{(0)\mu}$，对空间分量 $\varepsilon_i^\mu = -\varepsilon^{(i)\mu}$）。
取其厄米共轭即为：
$$a_{\lambda'}^\dagger(k') = -i \int \mathrm{d}^3y \, e^{-ik'\cdot y} \stackrel{\leftrightarrow}{\partial_0} \left( \varepsilon_{\lambda'}^\nu(k') A_\nu(y) \right)$$

---

### (2) 证明对易关系：$\left[a_\lambda(k), a_{\lambda'}^\dagger(k')\right] = -g^{\lambda\lambda'} 2E_k (2\pi)^3 \delta^3(\boldsymbol{k} - \boldsymbol{k}')$

在 Feynman 规范 $\mathcal{L} = -\frac{1}{4}F_{\mu\nu}F^{\mu\nu} - \frac{1}{2}(\partial\cdot A)^2 = -\frac{1}{2}(\partial_\mu A_\nu)(\partial^\mu A^\nu) + \text{全散度}$ 下，场的正则共轭动量为：
$$\pi^\mu(x) = \frac{\partial \mathcal{L}}{\partial (\partial_0 A_\mu)} = -\partial^0 A^\mu(x) = -\dot{A}^\mu(x) \implies \pi_\mu(x) = -\dot{A}_\mu(x)$$
等时正则对易关系为：
$$[A_\mu(\boldsymbol{x}, t), \pi_\nu(\boldsymbol{y}, t)] = i g_{\mu\nu} \delta^3(\boldsymbol{x} - \boldsymbol{y}) \implies [A_\mu(\boldsymbol{x}, t), \dot{A}_\nu(\boldsymbol{y}, t)] = -i g_{\mu\nu} \delta^3(\boldsymbol{x} - \boldsymbol{y})$$
$$[A_\mu(\boldsymbol{x}, t), A_\nu(\boldsymbol{y}, t)] = 0, \quad [\dot{A}_\mu(\boldsymbol{x}, t), \dot{A}_\nu(\boldsymbol{y}, t)] = 0$$

利用反解表达式在等时 $x^0 = y^0 = t$ 下直接计算对易子（写出显式双项导数形式）：
$$a_\lambda(k) = i \int \mathrm{d}^3x \, e^{ik\cdot x} \varepsilon_\lambda^{\ \mu*}(k) \left[ \dot{A}_\mu(x) - i E_k A_\mu(x) \right]$$
$$a_{\lambda'}^\dagger(k') = -i \int \mathrm{d}^3y \, e^{-ik'\cdot y} \varepsilon_{\lambda'}^{\ \nu}(k') \left[ \dot{A}_\nu(y) + i E_{k'} A_\nu(y) \right]$$

计算对易子 $[a_\lambda(k), a_{\lambda'}^\dagger(k')]$：
$$\left[a_\lambda(k), a_{\lambda'}^\dagger(k')\right] = \int \mathrm{d}^3x \, \mathrm{d}^3y \, e^{ik\cdot x - ik'\cdot y} \varepsilon_\lambda^{\ \mu*}(k) \varepsilon_{\lambda'}^{\ \nu}(k') \left[ \dot{A}_\mu(x) - iE_k A_\mu(x), \, \dot{A}_\nu(y) + iE_{k'} A_\nu(y) \right]$$
展开里面的算符对易子（$[\dot{A}, \dot{A}] = [A, A] = 0$）：
$$\left[ \dot{A}_\mu(x) - iE_k A_\mu(x), \, \dot{A}_\nu(y) + iE_{k'} A_\nu(y) \right] = iE_{k'} [\dot{A}_\mu(x), A_\nu(y)] - iE_k [A_\mu(x), \dot{A}_\nu(y)]$$
代入等时对易关系 $[A_\mu(x), \dot{A}_\nu(y)] = -i g_{\mu\nu} \delta^3(\boldsymbol{x}-\boldsymbol{y})$ 与 $[\dot{A}_\mu(x), A_\nu(y)] = +i g_{\mu\nu} \delta^3(\boldsymbol{x}-\boldsymbol{y})$：
$$= iE_{k'} (i g_{\mu\nu} \delta^3(\boldsymbol{x}-\boldsymbol{y})) - iE_k (-i g_{\mu\nu} \delta^3(\boldsymbol{x}-\boldsymbol{y})) = -(E_{k'} + E_k) g_{\mu\nu} \delta^3(\boldsymbol{x}-\boldsymbol{y})$$

将结果代回积分：
$$\left[a_\lambda(k), a_{\lambda'}^\dagger(k')\right] = -\int \mathrm{d}^3x \, \mathrm{d}^3y \, e^{i(E_k - E_{k'})t - i(\boldsymbol{k}\cdot\boldsymbol{x} - \boldsymbol{k}'\cdot\boldsymbol{y})} \varepsilon_\lambda^{\ \mu*}(k) \varepsilon_{\lambda'}^{\ \nu}(k') g_{\mu\nu} (E_k + E_{k'}) \delta^3(\boldsymbol{x}-\boldsymbol{y})$$
对 $y$ 积分，利用 $\delta^3(\boldsymbol{x}-\boldsymbol{y})$：
$$\int \mathrm{d}^3x \, e^{-i(\boldsymbol{k} - \boldsymbol{k}')\cdot \boldsymbol{x}} = (2\pi)^3 \delta^3(\boldsymbol{k} - \boldsymbol{k}')$$
这强制 $k' = k \implies E_{k'} = E_k$，从而 $e^{i(E_k - E_{k'})t} = 1$，$E_k + E_{k'} = 2E_k$。
并且缩并极化矢量：
$$\varepsilon_\lambda^{\ \mu*}(k) \varepsilon_{\lambda'}^{\ \nu}(k) g_{\mu\nu} = g_{\lambda\sigma} g_{\lambda'\rho} \left( \varepsilon^{(\sigma)\mu*}(k) \varepsilon_\mu^{(\rho)}(k) \right) = g_{\lambda\sigma} g_{\lambda'\rho} g^{\sigma\rho} = g_{\lambda\lambda'} = g^{\lambda\lambda'}$$
代入最终得到：
$$\left[a_\lambda(k), a_{\lambda'}^\dagger(k')\right] = -g^{\lambda\lambda'} 2E_k (2\pi)^3 \delta^3(\boldsymbol{k} - \boldsymbol{k}')$$
**证毕。**

> **物理注记**：对横向物理光子（$\lambda = 1, 2$），$g^{\lambda\lambda} = -1$，故对易子前面 $-g^{11} = +1 > 0$，产生正几率光子态；对类时非物理光子（$\lambda = 0$），$g^{00} = +1$，对易子为负值（负范数鬼态，需由 Gupta-Bleuler 条件消除）。

---

# 3. 一般 $R_\xi$ 规范下电磁场运动方程的推导

拉氏量密度为：
$$\mathcal{L} = -\frac{1}{4} F_{\mu\nu} F^{\mu\nu} - \frac{1}{2\alpha} (\partial_\mu A^\mu)^2$$
其中 $F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$。

### (1) 推导 Euler-Lagrange 方程
Euler-Lagrange 方程为：
$$\partial_\rho \left( \frac{\partial \mathcal{L}}{\partial (\partial_\rho A_\mu)} \right) - \frac{\partial \mathcal{L}}{\partial A_\mu} = 0$$
由于 $\mathcal{L}$ 不显含 $A_\mu$，$\frac{\partial \mathcal{L}}{\partial A_\mu} = 0$。

分别计算两项对 $\partial_\rho A_\mu$ 的导数：
1. 第一项：
   $$\frac{\partial}{\partial (\partial_\rho A_\mu)} \left( -\frac{1}{4} F_{\alpha\beta} F^{\alpha\beta} \right) = -F^{\rho\mu}$$
2. 第二项（注意 $\partial_\alpha A^\alpha = g^{\alpha\beta} \partial_\alpha A_\beta$）：
   $$\frac{\partial}{\partial (\partial_\rho A_\mu)} \left( -\frac{1}{2\alpha} (\partial_\alpha A^\alpha)^2 \right) = -\frac{1}{\alpha} (\partial_\nu A^\nu) \frac{\partial (g^{\alpha\beta}\partial_\alpha A_\beta)}{\partial (\partial_\rho A_\mu)} = -\frac{1}{\alpha} (\partial_\nu A^\nu) g^{\rho\mu}$$

代入 Euler-Lagrange 方程并取负号：
$$\partial_\rho F^{\rho\mu} + \frac{1}{\alpha} \partial^\mu (\partial_\nu A^\nu) = 0$$
将 $F^{\rho\mu} = \partial^\rho A^\mu - \partial^\mu A^\rho$ 展开（并记 $\Box \equiv \partial_\rho \partial^\rho$）：
$$\Box A^\mu - \partial_\rho \partial^\mu A^\rho + \frac{1}{\alpha} \partial^\mu (\partial_\nu A^\nu) = 0$$
利用偏导数的对易性 $\partial_\rho \partial^\mu A^\rho = \partial^\mu (\partial_\nu A^\nu)$ 并整理：
$$\Box A^\mu - \left( 1 - \frac{1}{\alpha} \right) \partial^\mu (\partial_\nu A^\nu) = 0$$

### (2) 写成提示算符 $K_{\mu\nu} A^\nu = 0$ 的形式
将上式降指标 $\mu$（同乘 $g_{\lambda\mu}$ 再把自由指标改名回 $\mu$）：
$$\Box A_\mu - \left( 1 - \frac{1}{\alpha} \right) \partial_\mu (\partial_\nu A^\nu) = 0$$
利用 $A_\mu = g_{\mu\nu} A^\nu$，把上式左端写成算符 $K_{\mu\nu}$ 作用在 $A^\nu$ 上：
$$\left[ g_{\mu\nu} \Box - \left( 1 - \frac{1}{\alpha} \right) \partial_\mu \partial_\nu \right] A^\nu = 0$$
对照提示 $K_{\mu\nu} = g_{\mu\nu} \Box - \left( 1 - \frac{1}{\alpha} \right) \partial_\mu \partial_\nu$，这正是 $K_{\mu\nu} A^\nu = 0$。**推导完毕。**

---

# 4. 传播子作为运动方程微分算符的“逆”

### 1.) 验证标量场编时乘积满足约束方程
已知 Feynman 传播子为：
$$i\Delta_F(x) = \int \frac{\mathrm{d}^4p}{(2\pi)^4} \frac{i}{p^2 - m^2 + i\epsilon} e^{-ip\cdot x}$$
（注：题干中积分变量字母写作 $\mathrm{d}^4k$ 而指数为 $e^{-ipx}$，此处统一按四维动量变量 $p$ 计算；如统一用 $k$ 亦完全等价）。

将微分算符 $(\partial_\mu \partial^\mu + m^2)$ 直接作用在 $i\Delta_F(x)$ 上（在积分号下对 $x$ 求导）：
$$\partial_\mu \partial^\mu e^{-ip\cdot x} = (-ip_\mu)(-ip^\mu) e^{-ip\cdot x} = -p^2 e^{-ip\cdot x}$$
因此：
$$(\partial_\mu \partial^\mu + m^2) i\Delta_F(x) = \int \frac{\mathrm{d}^4p}{(2\pi)^4} \frac{i (-p^2 + m^2)}{p^2 - m^2 + i\epsilon} e^{-ip\cdot x}$$
取 $\epsilon \to 0^+$ 极限，分子与分母中的因子 $(p^2 - m^2)$ 精确抵消：
$$\lim_{\epsilon\to 0^+} \frac{-(p^2 - m^2)}{p^2 - m^2 + i\epsilon} = -1$$
（在广义函数意义下，因被积函数无奇点发散，可直接消去，余下非奇异常数 $-1$）。
代回积分：
$$(\partial_\mu \partial^\mu + m^2) i\Delta_F(x) = -i \int \frac{\mathrm{d}^4p}{(2\pi)^4} e^{-ip\cdot x} = -i \delta^4(x)$$
与约束方程 $(\partial_\mu\partial^\mu + m^2)\langle 0|T[\phi(x)\phi(0)]|0\rangle = -i\delta^4(x)$ **完全一致**。
这直观地表明：在动量空间中，微分算符 $(\partial^2 + m^2) \leftrightarrow -(p^2 - m^2)$，而传播子 $\frac{1}{p^2 - m^2 + i\epsilon}$ 正是该算符的逆（即 Green 函数）。

---

### 2.) (选做) 推导一般 $R_\xi$ 规范下的电磁场传播子 $\langle 0|T[A_\mu(x) A_\nu(y)]|0\rangle$

#### 第一步：确定电磁场传播子的约束方程（Green 函数方程）
记电磁场编时乘积传播子为：
$$i D_{F,\mu\nu}(x-y) \equiv \langle 0|T[A_\mu(x) A_\nu(y)]|0\rangle$$
由第 3 题可知自由规范场的经典运动方程算符为：
$$K^{\rho\mu} = g^{\rho\mu} \Box_x - \left( 1 - \frac{1}{\alpha} \right) \partial^\rho \partial^\mu$$
将此算符作用在传播子 $\langle 0|T[A_\mu(x) A_\nu(y)]|0\rangle$ 上：
* 在 $x^0 \neq y^0$ 处，由算符运动方程 $K^{\rho\mu} A_\mu(x) = 0$ 必有右侧为 $0$；
* 在 $x^0 = y^0$ 处，时间微商穿过时间编序 $\theta(x^0 - y^0)$ 产生与等时对易子有关的 Dirac $\delta^4(x-y)$ 源项，对应于单位算符（带因子 $-i$）。

具体地，在约束方程中，为了成为微分算符 $K^{\rho\mu}$ 的格林函数（逆），传播子必然满足约束方程：
$$K^{\rho\mu} \langle 0|T[A_\mu(x) A_\nu(y)]|0\rangle = i \delta^\rho_{\ \nu} \delta^4(x - y)$$
*(注意符号校验：在标量场中 $(\Box+m^2)i\Delta_F = -i\delta^4$，而由于度规约定下光子的拉氏量动能项带有负号 $\mathcal{L} \sim -\frac{1}{2}\partial_\alpha A_\mu \partial^\alpha A^\mu$，当 $g_{00}=+1, g_{ii}=-1$ 时，对空间分量 $\langle T[A_i A_j] \rangle \sim \frac{-i g_{ij}}{k^2+i\epsilon}$，故方程右边是 $+i g_{\mu\nu} \delta^4$ 或 $i\delta^\rho_{\ \nu}\delta^4$。我们来精确校验正负号)*：

#### 精确符号校验（Feynman 规范 $\alpha=1$）：
在 $\alpha = 1$ 时，$K_{\mu\rho} = g_{\mu\rho}\Box$。
而共轭动量 $[\pi_\mu(x), A_\nu(y)]_{x^0=y^0} = -i g_{\mu\nu} \delta^3(\boldsymbol{x}-\boldsymbol{y})$，由 $\pi_\mu = -\dot{A}_\mu$ 得 $[\dot{A}_\mu(x), A_\nu(y)] = +i g_{\mu\nu} \delta^3(\boldsymbol{x}-\boldsymbol{y})$。
计算 $\Box_x \langle 0|T[A_\mu(x) A_\nu(y)]|0\rangle$：
$$\partial_0 \langle T[A_\mu(x) A_\nu(y)] \rangle = \delta(x^0 - y^0)\langle [A_\mu(x), A_\nu(y)] \rangle + \langle T[\dot{A}_\mu(x) A_\nu(y)] \rangle = \langle T[\dot{A}_\mu(x) A_\nu(y)] \rangle$$
再求一次时间导数：
$$\partial_0^2 \langle T[A_\mu(x) A_\nu(y)] \rangle = \delta(x^0 - y^0) \langle [\dot{A}_\mu(x), A_\nu(y)] \rangle + \langle T[\ddot{A}_\mu(x) A_\nu(y)] \rangle$$
$$= i g_{\mu\nu} \delta^4(x-y) + \langle T[\ddot{A}_\mu(x) A_\nu(y)] \rangle$$
因此：
$$\Box_x \langle T[A_\mu(x) A_\nu(y)] \rangle = i g_{\mu\nu} \delta^4(x-y) + \langle T[\Box A_\mu(x) A_\nu(y)] \rangle = i g_{\mu\nu} \delta^4(x-y)$$
即对 $\alpha=1$：
$$g^{\rho\mu} \Box_x \langle T[A_\mu(x) A_\nu(y)] \rangle = i \delta^\rho_{\ \nu} \delta^4(x-y)$$
这严谨确认了一般规范下传播子的约束方程为：
$$\left[ g^{\rho\mu}\Box_x - \left(1 - \frac{1}{\alpha}\right) \partial^\rho \partial^\mu \right] \langle 0|T[A_\mu(x) A_\nu(y)]|0\rangle = i \delta^\rho_{\ \nu} \delta^4(x-y)$$

---

#### 第二步：利用傅里叶变换对 $K^{\rho\mu}$ 求逆
设传播子的傅里叶展开为：
$$\langle 0|T[A_\mu(x) A_\nu(y)]|0\rangle = \int \frac{\mathrm{d}^4k}{(2\pi)^4} \, \tilde{D}_{\mu\nu}(k) e^{-ik\cdot(x-y)}$$
同时 $\delta^4(x-y) = \int \frac{\mathrm{d}^4k}{(2\pi)^4} e^{-ik\cdot(x-y)}$。

将微分算符 $\partial^\mu \to -ik^\mu$，$\Box \to -k^2$ 代入约束方程，消去共同的积分号与相位因子 $e^{-ik\cdot(x-y)}$，转化为动量空间的矩阵方程：
$$\left[ -g^{\rho\mu} k^2 + \left(1 - \frac{1}{\alpha}\right) k^\rho k^\mu \right] \tilde{D}_{\mu\nu}(k) = i \delta^\rho_{\ \nu}$$
即：
$$\tilde{K}^{\rho\mu}(k) \tilde{D}_{\mu\nu}(k) = -i \delta^\rho_{\ \nu}, \quad \text{其中 } \tilde{K}^{\rho\mu}(k) \equiv g^{\rho\mu} k^2 - \left(1 - \frac{1}{\alpha}\right) k^\rho k^\mu$$

根据张量对称性，设 $\tilde{D}_{\mu\nu}(k)$ 的最一般构造形式为：
$$\tilde{D}_{\mu\nu}(k) = A(k^2) g_{\mu\nu} + B(k^2) k_\mu k_\nu$$
代入求逆矩阵方程：
$$\left[ g^{\rho\mu} k^2 - \left(1 - \frac{1}{\alpha}\right) k^\rho k^\mu \right] \left[ A g_{\mu\nu} + B k_\mu k_\nu \right] = -i \delta^\rho_{\ \nu}$$
展开左端：
$$= A k^2 \delta^\rho_{\ \nu} + B k^2 k^\rho k_\nu - A \left(1 - \frac{1}{\alpha}\right) k^\rho k_\nu - B k^2 \left(1 - \frac{1}{\alpha}\right) k^\rho k_\nu$$
合并同类项 $\delta^\rho_{\ \nu}$ 与 $k^\rho k_\nu$：
$$= (A k^2) \delta^\rho_{\ \nu} + \left[ B k^2 \frac{1}{\alpha} - A \left(1 - \frac{1}{\alpha}\right) \right] k^\rho k_\nu = -i \delta^\rho_{\ \nu}$$

令两项的系数分别匹配右端：
1. 匹配 $\delta^\rho_{\ \nu}$ 系数：
   $$A k^2 = -i \implies A = \frac{-i}{k^2}$$
2. 匹配 $k^\rho k_\nu$ 系数：
   $$\frac{B k^2}{\alpha} - A \left(1 - \frac{1}{\alpha}\right) = 0 \implies \frac{B k^2}{\alpha} = A \left(\frac{\alpha - 1}{\alpha}\right) \implies B = \frac{\alpha - 1}{k^2} A = \frac{-i (\alpha - 1)}{(k^2)^2} = \frac{i (1 - \alpha)}{(k^2)^2}$$

将 $A$ 与 $B$ 代回 $\tilde{D}_{\mu\nu}(k)$，并加上保证因果边界条件的 $+i\epsilon$ 规定：
$$\tilde{D}_{\mu\nu}(k) = \frac{-i}{k^2 + i\epsilon} \left[ g_{\mu\nu} - (1 - \alpha) \frac{k_\mu k_\nu}{k^2 + i\epsilon} \right]$$

#### 第三步：最终电磁场传播子结果
将 $\tilde{D}_{\mu\nu}(k)$ 代回傅里叶积分，即得一般 $R_\xi$ 规范（参数为 $\alpha$，某些教材写作 $\xi = \alpha$）下电磁场的 Feynman 传播子：
$$\langle 0|T[A_\mu(x) A_\nu(y)]|0\rangle = \int \frac{\mathrm{d}^4k}{(2\pi)^4} \frac{-i}{k^2 + i\epsilon} \left[ g_{\mu\nu} - (1 - \alpha)\frac{k_\mu k_\nu}{k^2 + i\epsilon} \right] e^{-ik\cdot(x-y)}$$
（在 **Feynman 规范**下取 $\alpha = 1$，化简为极简洁的 $\frac{-i g_{\mu\nu}}{k^2 + i\epsilon}$；在 **Landau 规范**下取 $\alpha = 0$，表现为横向投影 $\frac{-i}{k^2+i\epsilon}\left(g_{\mu\nu} - \frac{k_\mu k_\nu}{k^2}\right)$）。**推导完毕。**