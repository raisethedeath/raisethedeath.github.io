这里是图片中三道题目的详细解答与严格推导。

---

### 预备知识与标准符号约定
在自由实标量场 $\phi(x)$ 的正则量子化中，取自然单位制 $c=\hbar=1$，时空度规约定为 $g_{\mu\nu} = \text{diag}(1, -1, -1, -1)$。
色散关系（单粒子能量）为：
$$\omega_{\boldsymbol{p}} = E_{\boldsymbol{p}} = \sqrt{|\boldsymbol{p}|^2 + m^2}$$
洛伦兹协变的相对论平面波展开为：
$$\phi(x) = \int \frac{d^3p}{(2\pi)^3 \sqrt{2\omega_{\boldsymbol{p}}}} \left( a(\boldsymbol{p}) e^{-ip\cdot x} + a^\dagger(\boldsymbol{p}) e^{ip\cdot x} \right)$$
其中 $p\cdot x = p^0 x^0 - \boldsymbol{p}\cdot\boldsymbol{x} = \omega_{\boldsymbol{p}} t - \boldsymbol{p}\cdot\boldsymbol{x}$。
场的共轭动量为：
$$\pi(x) = \dot{\phi}(x) = \int \frac{d^3p}{(2\pi)^3 \sqrt{2\omega_{\boldsymbol{p}}}} (-i\omega_{\boldsymbol{p}}) \left( a(\boldsymbol{p}) e^{-ip\cdot x} - a^\dagger(\boldsymbol{p}) e^{ip\cdot x} \right)$$
产生与湮灭算符满足玻色量子化条件（连续谱对易子）：
$$[a(\boldsymbol{p}), a^\dagger(\boldsymbol{q})] = (2\pi)^3 \delta^{(3)}(\boldsymbol{p} - \boldsymbol{q})$$
$$[a(\boldsymbol{p}), a(\boldsymbol{q})] = [a^\dagger(\boldsymbol{p}), a^\dagger(\boldsymbol{q})] = 0$$

---

# 1. 计算四维平移变换生成元 $H$ 和 $\vec{P}$

由 Noether 定理，时空平移不变性对应的守恒荷为四动量：
$$P^\mu = \int d^3x \, T^{0\mu}$$
其中能量为 $H = P^0 = \int d^3x \, T^{00}$，三维动量为 $\boldsymbol{P} = \int d^3x \, T^{0i} \hat{e}_i$。

---

### (1) 计算哈密顿量 $H$
哈密顿量密度为：
$$\mathcal{H} = T^{00} = \frac{1}{2}\pi^2 + \frac{1}{2}(\nabla\phi)^2 + \frac{1}{2}m^2\phi^2$$
对空间积分后，利用分部积分可以将后两项化为 $-\frac{1}{2}\phi\nabla^2\phi + \frac{1}{2}m^2\phi^2 = \frac{1}{2}\phi(-\nabla^2 + m^2)\phi$。
将平面波展开代入并对空间坐标积分，利用积分恒等式 $\int d^3x \, e^{i(\boldsymbol{p}\pm\boldsymbol{q})\cdot\boldsymbol{x}} = (2\pi)^3 \delta^{(3)}(\boldsymbol{p}\pm\boldsymbol{q})$：

1. **计算动能部分** $\frac{1}{2}\int d^3x \, \pi^2$：
   $$\frac{1}{2}\int d^3x \, \pi^2 = -\frac{1}{4} \int \frac{d^3p}{(2\pi)^3} \omega_{\boldsymbol{p}} \left[ a(\boldsymbol{p})a(-\boldsymbol{p})e^{-2i\omega_{\boldsymbol{p}}t} + a^\dagger(\boldsymbol{p})a^\dagger(-\boldsymbol{p})e^{2i\omega_{\boldsymbol{p}}t} - a(\boldsymbol{p})a^\dagger(\boldsymbol{p}) - a^\dagger(\boldsymbol{p})a(\boldsymbol{p}) \right]$$

2. **计算势能与质量部分** $\frac{1}{2}\int d^3x \left[(\nabla\phi)^2 + m^2\phi^2\right]$：
   注意梯度算符作'
3. 用给出 $\nabla e^{\pm i\boldsymbol{p}\cdot\boldsymbol{x}} = \pm i\boldsymbol{p} e^{\pm i\boldsymbol{p}\cdot\boldsymbol{x}}$，故 $(\nabla\phi)^2 + m^2\phi^2$ 贡献因子 $|\boldsymbol{p}|^2 + m^2 = \omega_{\boldsymbol{p}}^2$：
   $$\frac{1}{2}\int d^3x \left[(\nabla\phi)^2 + m^2\phi^2\right] = \frac{1}{4} \int \frac{d^3p}{(2\pi)^3} \omega_{\boldsymbol{p}} \left[ a(\boldsymbol{p})a(-\boldsymbol{p})e^{-2i\omega_{\boldsymbol{p}}t} + a^\dagger(\boldsymbol{p})a^\dagger(-\boldsymbol{p})e^{2i\omega_{\boldsymbol{p}}t} + a(\boldsymbol{p})a^\dagger(\boldsymbol{p}) + a^\dagger(\boldsymbol{p})a(\boldsymbol{p}) \right]$$

将两部分相加，含时间振荡的非对角项 $a a$ 与 $a^\dagger a^\dagger$ **精确对消**，仅保留恒定项：
$$H = \frac{1}{4} \int \frac{d^3p}{(2\pi)^3} \omega_{\boldsymbol{p}} \left[ 2 a^\dagger(\boldsymbol{p})a(\boldsymbol{p}) + 2 a(\boldsymbol{p})a^\dagger(\boldsymbol{p}) \right] = \frac{1}{2} \int \frac{d^3p}{(2\pi)^3} \omega_{\boldsymbol{p}} \left( a^\dagger(\boldsymbol{p})a(\boldsymbol{p}) + a(\boldsymbol{p})a^\dagger(\boldsymbol{p}) \right)$$
利用对易关系 $a(\boldsymbol{p})a^\dagger(\boldsymbol{p}) = a^\dagger(\boldsymbol{p})a(\boldsymbol{p}) + (2\pi)^3\delta^{(3)}(0)$：
$$H = \int \frac{d^3p}{(2\pi)^3} \omega_{\boldsymbol{p}} a^\dagger(\boldsymbol{p})a(\boldsymbol{p}) + E_{vac}$$
其中真空零点能 $E_{vac} = \frac{1}{2}\int d^3p \, \omega_{\boldsymbol{p}} \delta^{(3)}(0)$ 作为一个无穷大常数（可通过重正化或正规序 $:H:$ 消除）。
若按算符的正规序定义（Normal Ordering），最终表达为：
$$:H: = \int \frac{d^3p}{(2\pi)^3} \omega_{\boldsymbol{p}} \, a^\dagger(\boldsymbol{p}) a(\boldsymbol{p})$$

---

### (2) 计算三维动量 $\vec{P}$
动量算符定义为：
$$\boldsymbol{P} = -\int d^3x \, \pi(x) \nabla\phi(x)$$
代入算符展开：
$$\pi(x) = \int \frac{d^3p}{(2\pi)^3 \sqrt{2\omega_{\boldsymbol{p}}}} (-i\omega_{\boldsymbol{p}}) \left( a(\boldsymbol{p}) e^{-ip\cdot x} - a^\dagger(\boldsymbol{p}) e^{ip\cdot x} \right)$$
$$\nabla\phi(x) = \int \frac{d^3q}{(2\pi)^3 \sqrt{2\omega_{\boldsymbol{q}}}} (i\boldsymbol{q}) \left( a(\boldsymbol{q}) e^{-iq\cdot x} - a^\dagger(\boldsymbol{q}) e^{iq\cdot x} \right)$$
将两式相乘并对 $d^3x$ 积分，同样产生 $\delta^{(3)}(\boldsymbol{p} + \boldsymbol{q})$ 和 $\delta^{(3)}(\boldsymbol{p} - \boldsymbol{q})$：
$$\boldsymbol{P} = -\frac{1}{2} \int \frac{d^3p}{(2\pi)^3} \boldsymbol{p} \left[ a(\boldsymbol{p})a(-\boldsymbol{p})e^{-2i\omega_{\boldsymbol{p}}t} - a^\dagger(\boldsymbol{p})a^\dagger(-\boldsymbol{p})e^{2i\omega_{\boldsymbol{p}}t} - a^\dagger(\boldsymbol{p})a(\boldsymbol{p}) - a(\boldsymbol{p})a^\dagger(\boldsymbol{p}) \right]$$
注意到前两项被积函数中，$\boldsymbol{p}$ 是奇函数，而 $a(\boldsymbol{p})a(-\boldsymbol{p})$ 和 $a^\dagger(\boldsymbol{p})a^\dagger(-\boldsymbol{p})$ 在对称区间积分为零。
因此只剩下后两项：
$$\boldsymbol{P} = \frac{1}{2} \int \frac{d^3p}{(2\pi)^3} \boldsymbol{p} \left( a^\dagger(\boldsymbol{p})a(\boldsymbol{p}) + a(\boldsymbol{p})a^\dagger(\boldsymbol{p}) \right)$$
利用对易子交换次序，零点能对应的项为 $\frac{1}{2}\int \frac{d^3p}{(2\pi)^3} \boldsymbol{p} (2\pi)^3\delta^{(3)}(0) = 0$（由于动量空间各向同性，奇函数积分为 0）。
因此动量没有真空发散，严格为：
$$\boldsymbol{P} = \int \frac{d^3p}{(2\pi)^3} \boldsymbol{p} \, a^\dagger(\boldsymbol{p}) a(\boldsymbol{p})$$

综合四维矢量形式即为：
$$P^\mu = \int \frac{d^3p}{(2\pi)^3} p^\mu a^\dagger(\boldsymbol{p}) a(\boldsymbol{p})$$

---

# 2. 计算因果对易子 $i\Delta(x - y)$ 并验证 Klein-Gordon 方程

### (1) 计算 $i\Delta(x - y) \equiv [\phi(x), \phi(y)]$
将平面波展开直接代入对易子：
$$[\phi(x), \phi(y)] = \int \frac{d^3p}{(2\pi)^3 \sqrt{2\omega_{\boldsymbol{p}}}} \int \frac{d^3q}{(2\pi)^3 \sqrt{2\omega_{\boldsymbol{q}}}} \left[ a(\boldsymbol{p})e^{-ip\cdot x} + a^\dagger(\boldsymbol{p})e^{ip\cdot x}, \, a(\boldsymbol{q})e^{-iq\cdot y} + a^\dagger(\boldsymbol{q})e^{iq\cdot y} \right]$$
利用产生湮灭算符的对易关系，只有交叉对易项非零：
$$[a(\boldsymbol{p}), a^\dagger(\boldsymbol{q})] = (2\pi)^3 \delta^{(3)}(\boldsymbol{p} - \boldsymbol{q}), \quad [a^\dagger(\boldsymbol{p}), a(\boldsymbol{q})] = -(2\pi)^3 \delta^{(3)}(\boldsymbol{p} - \boldsymbol{q})$$
代入并对 $d^3q$ 积分：
$$[\phi(x), \phi(y)] = \int \frac{d^3p}{(2\pi)^3 2\omega_{\boldsymbol{p}}} \left( e^{-ip\cdot(x-y)} - e^{ip\cdot(x-y)} \right)$$
在第二项中作动量变量代换 $\boldsymbol{p} \to -\boldsymbol{p}$，因为 $\omega_{-\boldsymbol{p}} = \omega_{\boldsymbol{p}}$，指数变为：
$$ip\cdot(x-y) = i\omega_{\boldsymbol{p}}(x^0-y^0) - i\boldsymbol{p}\cdot(\boldsymbol{x}-\boldsymbol{y}) \xrightarrow{\boldsymbol{p}\to -\boldsymbol{p}} i\omega_{\boldsymbol{p}}(x^0-y^0) + i\boldsymbol{p}\cdot(\boldsymbol{x}-\boldsymbol{y})$$
所以可写为纯实数函数乘以虚数单位 $i$：
$$i\Delta(x - y) = \int \frac{d^3p}{(2\pi)^3 2\omega_{\boldsymbol{p}}} \left[ e^{-i\omega_{\boldsymbol{p}}(x^0-y^0) + i\boldsymbol{p}\cdot(\boldsymbol{x}-\boldsymbol{y})} - e^{i\omega_{\boldsymbol{p}}(x^0-y^0) + i\boldsymbol{p}\cdot(\boldsymbol{x}-\boldsymbol{y})} \right]$$
提取出时间正弦函数：
$$i\Delta(x - y) = -i \int \frac{d^3p}{(2\pi)^3 \omega_{\boldsymbol{p}}} \sin\left[\omega_{\boldsymbol{p}}(x^0 - y^0)\right] e^{i\boldsymbol{p}\cdot(\boldsymbol{x} - \boldsymbol{y})}$$
即 Pauli-Jordan 奇交换函数 $\Delta(x - y)$ 形式：
$$\Delta(x - y) = -\int \frac{d^3p}{(2\pi)^3 \omega_{\boldsymbol{p}}} \sin\left[\omega_{\boldsymbol{p}}(x^0 - y^0)\right] e^{i\boldsymbol{p}\cdot(\boldsymbol{x} - \boldsymbol{y})}$$

---

### (2) 验证 $(\partial_\mu\partial^\mu + m^2) i\Delta(x - y) = 0$
设偏导数算符 $\partial_\mu$ 作用在变量 $x$ 上：
$$\partial_\mu \partial^\mu + m^2 = \frac{\partial^2}{\partial (x^0)^2} - \nabla_{\boldsymbol{x}}^2 + m^2$$
直接将该微分算符作用到对易子被积函数的两个指数平面波 $e^{\mp ip\cdot(x-y)}$ 上：
1. 对于负能级波 $e^{-ip\cdot(x-y)}$：
   $$\partial_\mu \partial^\mu e^{-ip\cdot(x-y)} = (-ip_\mu)(-ip^\mu) e^{-ip\cdot(x-y)} = -p^2 e^{-ip\cdot(x-y)}$$
2. 对于正能级波 $e^{ip\cdot(x-y)}$：
   $$\partial_\mu \partial^\mu e^{ip\cdot(x-y)} = (ip_\mu)(ip^\mu) e^{ip\cdot(x-y)} = -p^2 e^{ip\cdot(x-y)}$$

由于在平面波积分中，四动量满足在壳质壳条件（On-shell condition）：
$$p^2 = (p^0)^2 - |\boldsymbol{p}|^2 = \omega_{\boldsymbol{p}}^2 - |\boldsymbol{p}|^2 = m^2$$
因此对于被积函数中的任意平面波项：
$$(\partial_\mu \partial^\mu + m^2) e^{\mp ip\cdot(x-y)} = (-m^2 + m^2) e^{\mp ip\cdot(x-y)} = 0$$
算符可与积分互换位置，故整体严格为 0：
$$(\partial_\mu\partial^\mu + m^2) i\Delta(x - y) = 0$$
**证毕。**

---

# 3. 证明推迟传播子与超前传播子满足的 Green 函数方程

题中定义推迟和超前关联函数为（令 $x - y \to x$）：
$$i\Delta_R(x) = -\theta(x_0) i\Delta(x)$$
$$i\Delta_A(x) = \theta(-x_0) i\Delta(x)$$
其中 $\theta(x_0)$ 为阶跃函数（Heaviside step function），满足重要导数性质：
$$\frac{d}{dx^0} \theta(x_0) = \delta(x^0), \quad \frac{d}{dx^0} \theta(-x_0) = -\delta(x^0)$$

目标证明：
$$(\partial_\mu\partial^\mu + m^2) i\Delta_R(x) = (\partial_\mu\partial^\mu + m^2) i\Delta_A(x) = i\delta^4(x)$$

---

### (1) 准备工作：计算 $i\Delta(x)$ 在等时极限下的边界条件
由第 2 题的显式表达：
$$i\Delta(x) = -i \int \frac{d^3p}{(2\pi)^3 \omega_{\boldsymbol{p}}} \sin(\omega_{\boldsymbol{p}} x^0) e^{i\boldsymbol{p}\cdot\boldsymbol{x}}$$

1. **计算 $x^0 = 0$ 处的值**：
   $$\left. i\Delta(x) \right|_{x^0 = 0} = -i \int \frac{d^3p}{(2\pi)^3 \omega_{\boldsymbol{p}}} \sin(0) e^{i\boldsymbol{p}\cdot\boldsymbol{x}} = 0$$
   （这就是经典量子力学中等时对易子 $[\phi(\boldsymbol{x}, t), \phi(\boldsymbol{y}, t)] = 0$ 的体现）。

2. **计算对时间的一阶导数在 $x^0 = 0$ 处的值**：
   $$\partial_0 [i\Delta(x)] = -i \int \frac{d^3p}{(2\pi)^3 \omega_{\boldsymbol{p}}} \left[ \omega_{\boldsymbol{p}} \cos(\omega_{\boldsymbol{p}} x^0) \right] e^{i\boldsymbol{p}\cdot\boldsymbol{x}} = -i \int \frac{d^3p}{(2\pi)^3} \cos(\omega_{\boldsymbol{p}} x^0) e^{i\boldsymbol{p}\cdot\boldsymbol{x}}$$
   令 $x^0 \to 0$：
   $$\left. \partial_0 [i\Delta(x)] \right|_{x^0 = 0} = -i \int \frac{d^3p}{(2\pi)^3} e^{i\boldsymbol{p}\cdot\boldsymbol{x}} = -i \delta^{(3)}(\boldsymbol{x})$$
   （这对应等时对易关系 $[\dot{\phi}(\boldsymbol{x}, t), \phi(\boldsymbol{y}, t)] = -i\delta^{(3)}(\boldsymbol{x}-\boldsymbol{y})$）。

---

### (2) 证明推迟传播子方程：$(\partial_\mu\partial^\mu + m^2) i\Delta_R(x) = i\delta^4(x)$
将微分算符分为时间二阶导数和空间导数：
$$(\partial_\mu\partial^\mu + m^2) = \partial_0^2 - \nabla^2 + m^2$$
作用于 $i\Delta_R(x) = -\theta(x_0) i\Delta(x)$：
$$\partial_0 [i\Delta_R(x)] = -\partial_0 \left[ \theta(x_0) i\Delta(x) \right] = -\delta(x^0) i\Delta(x) - \theta(x_0) \partial_0 [i\Delta(x)]$$
由性质 $f(x^0)\delta(x^0) = f(0)\delta(x^0)$，由于 $\left. i\Delta(x) \right|_{x^0=0} = 0$，第一项严格为零：
$$\partial_0 [i\Delta_R(x)] = -\theta(x_0) \partial_0 [i\Delta(x)]$$

对时间再求一次导数：
$$\partial_0^2 [i\Delta_R(x)] = -\partial_0 \left[ \theta(x_0) \partial_0 [i\Delta(x)] \right] = -\delta(x^0) \partial_0 [i\Delta(x)] - \theta(x_0) \partial_0^2 [i\Delta(x)]$$
将边界值 $\left. \partial_0 [i\Delta(x)] \right|_{x^0 = 0} = -i \delta^{(3)}(\boldsymbol{x})$ 代入第一项：
$$\partial_0^2 [i\Delta_R(x)] = -\delta(x^0) \left[ -i \delta^{(3)}(\boldsymbol{x}) \right] - \theta(x_0) \partial_0^2 [i\Delta(x)] = i \delta(x^0)\delta^{(3)}(\boldsymbol{x}) - \theta(x_0) \partial_0^2 [i\Delta(x)]$$
而四维 Dirac 脉冲函数为 $\delta^4(x) = \delta(x^0)\delta^{(3)}(\boldsymbol{x})$，所以：
$$\partial_0^2 [i\Delta_R(x)] = i \delta^4(x) - \theta(x_0) \partial_0^2 [i\Delta(x)]$$

现在将整体算符作用在 $i\Delta_R(x)$ 上（注意空间导数 $\nabla^2$ 对 $\theta(x_0)$ 无作用）：
$$(\partial_\mu\partial^\mu + m^2) i\Delta_R(x) = \left( \partial_0^2 - \nabla^2 + m^2 \right) \left[ -\theta(x_0) i\Delta(x) \right]$$
$$= i \delta^4(x) - \theta(x_0) \left[ \partial_0^2 - \nabla^2 + m^2 \right] i\Delta(x)$$
由第 2 题已证明的结论，方括号内 $(\partial_\mu\partial^\mu + m^2)i\Delta(x) = 0$，因此第二项消失：
$$(\partial_\mu\partial^\mu + m^2) i\Delta_R(x) = i \delta^4(x)$$
**推迟传播子证毕。**

---

### (3) 证明超前传播子方程：$(\partial_\mu\partial^\mu + m^2) i\Delta_A(x) = i\delta^4(x)$
对于 $i\Delta_A(x) = \theta(-x_0) i\Delta(x)$：
求一阶导数（利用 $\partial_0 \theta(-x_0) = -\delta(x^0)$）：
$$\partial_0 [i\Delta_A(x)] = -\delta(x^0) i\Delta(x) + \theta(-x_0) \partial_0 [i\Delta(x)] = 0 + \theta(-x_0) \partial_0 [i\Delta(x)]$$
求二阶导数：
$$\partial_0^2 [i\Delta_A(x)] = -\delta(x^0) \partial_0 [i\Delta(x)] + \theta(-x_0) \partial_0^2 [i\Delta(x)]$$
代入 $\left. \partial_0 [i\Delta(x)] \right|_{x^0=0} = -i\delta^{(3)}(\boldsymbol{x})$：
$$\partial_0^2 [i\Delta_A(x)] = -\delta(x^0)[-i\delta^{(3)}(\boldsymbol{x})] + \theta(-x_0)\partial_0^2 [i\Delta(x)] = i\delta^4(x) + \theta(-x_0)\partial_0^2 [i\Delta(x)]$$

代入整个波动算符：
$$(\partial_\mu\partial^\mu + m^2) i\Delta_A(x) = i\delta^4(x) + \theta(-x_0) \underbrace{(\partial_\mu\partial^\mu + m^2) i\Delta(x)}_{= 0} = i \delta^4(x)$$
**超前传播子证毕。**

> **物理意义总结**：
> 这证明了 $\Delta_R(x)$ 和 $\Delta_A(x)$ 是 Klein-Gordon 微分方程的**基本解（格林函数 Green's functions）**，其在动量空间中对应不同的闭合围道极点绕行方式（Retarded 极点均在实轴上方，保证了时间因果律只在未来非零）。