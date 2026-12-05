这里是第九次作业中四道题目的详细解答与严谨推导。

---

# 1. 证明 QED 拉氏量在局部 $U(1)$ 规范变换下的不变性

已知 QED 拉氏量为：
$$\mathcal{L} = -\frac{1}{4} F^{\mu\nu} F_{\mu\nu} + \bar{\psi}(i\displaystyle{\not}D - m)\psi$$
其中 $F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$，协变微商为 $D_\mu = \partial_\mu + ie A_\mu$（即电子情况 $e_q = -1$ 时，$D_\mu = \partial_\mu - ie_q e A_\mu = \partial_\mu + ie A_\mu$）。

局域规范变换定义为：
$$\psi \to \psi' = e^{i\theta(x)} \psi$$
$$\bar{\psi} \to \bar{\psi}' = (\psi')^\dagger \gamma^0 = \psi^\dagger e^{-i\theta(x)} \gamma^0 = e^{-i\theta(x)} \bar{\psi}$$
$$A_\mu \to A'_\mu = A_\mu - \frac{1}{e}\partial_\mu \theta(x)$$

### (1) 证明电磁场强张量部分不变
计算变换后的场强张量 $F'_{\mu\nu}$：
$$F'_{\mu\nu} = \partial_\mu A'_\nu - \partial_\nu A'_\mu = \partial_\mu \left( A_\nu - \frac{1}{e}\partial_\nu \theta \right) - \partial_\nu \left( A_\mu - \frac{1}{e}\partial_\mu \theta \right)$$
$$= (\partial_\mu A_\nu - \partial_\nu A_\mu) - \frac{1}{e}(\partial_\mu \partial_\nu \theta - \partial_\nu \partial_\mu \theta)$$
由于二阶偏导数满足对易性 $\partial_\mu \partial_\nu \theta = \partial_\nu \partial_\mu \theta$，上式最后两项精确抵消：
$$F'_{\mu\nu} = F_{\mu\nu}$$
因此规范场动能项严格不变：
$$-\frac{1}{4} F'^{\mu\nu} F'_{\mu\nu} = -\frac{1}{4} F^{\mu\nu} F_{\mu\nu}$$

---

### (2) 证明费米子部分不变
先计算协变微商作用在变换后的旋量 $\psi'$ 上：
$$D'_\mu \psi' = \left( \partial_\mu + ie A'_\mu \right) \left( e^{i\theta(x)} \psi \right) = \left[ \partial_\mu + ie \left(A_\mu - \frac{1}{e}\partial_\mu \theta\right) \right] \left( e^{i\theta(x)} \psi \right)$$
利用乘积求导法则展开第一项 $\partial_\mu(e^{i\theta}\psi) = i(\partial_\mu\theta)e^{i\theta}\psi + e^{i\theta}\partial_\mu\psi$：
$$D'_\mu \psi' = e^{i\theta(x)} \partial_\mu \psi + i(\partial_\mu \theta) e^{i\theta(x)} \psi + ie A_\mu e^{i\theta(x)} \psi - i(\partial_\mu \theta) e^{i\theta(x)} \psi$$
其中附加项 $+i(\partial_\mu\theta)e^{i\theta}\psi$ 与 $-i(\partial_\mu\theta)e^{i\theta}\psi$ **精确抵消**，剩下：
$$D'_\mu \psi' = e^{i\theta(x)} (\partial_\mu + ie A_\mu)\psi = e^{i\theta(x)} (D_\mu \psi)$$
（这表明协变微商作用后，整体按旋量自身的规范变换规律协变）。

现在代入拉氏量的费米子部分 $\bar{\psi}(i\displaystyle{\not}D - m)\psi = \bar{\psi}(i\gamma^\mu D_\mu - m)\psi$：
$$\bar{\psi}' (i\gamma^\mu D'_\mu - m)\psi' = \left(e^{-i\theta(x)}\bar{\psi}\right) i\gamma^\mu \left(e^{i\theta(x)} D_\mu \psi\right) - m \left(e^{-i\theta(x)}\bar{\psi}\right)\left(e^{i\theta(x)}\psi\right)$$
因为 $e^{-i\theta(x)} e^{i\theta(x)} = 1$（且 $\gamma^\mu$ 只作用在旋量指标上，与时空函数 $e^{i\theta(x)}$ 对易）：
$$\bar{\psi}' (i\displaystyle{\not}D' - m)\psi' = \bar{\psi}(i\displaystyle{\not}D - m)\psi$$

### (3) 结论
将两项合并：
$$\mathcal{L}' = -\frac{1}{4} F'^{\mu\nu} F'_{\mu\nu} + \bar{\psi}'(i\displaystyle{\not}D' - m)\psi' = \mathcal{L}$$
因此 QED 拉氏量在局部 $U(1)$ 规范变换下严格不变。**证毕。**

---

# 2. 推导 QED 拉氏量下 $\psi, \bar{\psi}$ 和 $A_\mu$ 的运动方程

将 QED 拉氏量完全展开为基本场量 $\psi, \bar{\psi}, A_\mu$ 的显式函数：
$$\mathcal{L} = -\frac{1}{4} F_{\alpha\beta} F^{\alpha\beta} + \bar{\psi} (i\gamma^\mu \partial_\mu - e\gamma^\mu A_\mu - m)\psi$$
（注意：$i\displaystyle{\not}D = i\gamma^\mu(\partial_\mu + ie A_\mu) = i\gamma^\mu \partial_\mu - e\gamma^\mu A_\mu$）。

### (1) 推导 $\psi$ 的运动方程（对 $\bar{\psi}$ 变分）
使用关于 $\bar{\psi}$ 的 Euler-Lagrange 方程：
$$\partial_\mu \left(\frac{\partial \mathcal{L}}{\partial(\partial_\mu \bar{\psi})}\right) - \frac{\partial \mathcal{L}}{\partial \bar{\psi}} = 0$$
因为 $\mathcal{L}$ 中不含有 $\partial_\mu \bar{\psi}$ 项，故 $\frac{\partial \mathcal{L}}{\partial(\partial_\mu \bar{\psi})} = 0$。
直接对 $\bar{\psi}$ 求导：
$$\frac{\partial \mathcal{L}}{\partial \bar{\psi}} = (i\gamma^\mu \partial_\mu - e\gamma^\mu A_\mu - m)\psi = (i\displaystyle{\not}D - m)\psi = 0$$
即耦合的 Dirac 方程：
$$(i\displaystyle{\not}\partial - e\displaystyle{\not}A - m)\psi = 0 \quad \Longleftrightarrow \quad (i\displaystyle{\not}D - m)\psi = 0$$

---

### (2) 推导 $\bar{\psi}$ 的运动方程（对 $\psi$ 变分）
使用关于 $\psi$ 的 Euler-Lagrange 方程：
$$\partial_\mu \left(\frac{\partial \mathcal{L}}{\partial(\partial_\mu \psi)}\right) - \frac{\partial \mathcal{L}}{\partial \psi} = 0$$
（注意：旋量求导中 $\bar{\psi}$ 在左边，$\psi$ 在右边，求导后保持矩阵乘法位置关系，即把 $\bar{\psi}$ 看作行向量，$M\psi$ 对 $\psi$ 求偏导得 $\bar{\psi}M$ 的形式）。
分别求偏导：
$$\frac{\partial \mathcal{L}}{\partial(\partial_\mu \psi)} = i\bar{\psi} \gamma^\mu$$
$$\frac{\partial \mathcal{L}}{\partial \psi} = \bar{\psi}(-e\gamma^\mu A_\mu - m) = -\bar{\psi}(e\displaystyle{\not}A + m)$$
代入 Euler-Lagrange 方程：
$$\partial_\mu (i\bar{\psi}\gamma^\mu) - \left[ -\bar{\psi}(e\displaystyle{\not}A + m) \right] = 0$$
$$i(\partial_\mu \bar{\psi}) \gamma^\mu + e \bar{\psi} \displaystyle{\not}A + m\bar{\psi} = 0$$
两边乘以 $-1$（或写成左作用算符形式）：
$$\bar{\psi}(i\overleftarrow{\displaystyle{\not}\partial} + e\displaystyle{\not}A + m) = 0 \quad \Longleftrightarrow \quad \bar{\psi}(i\overleftarrow{\displaystyle{\not}D^\dagger} + m) = 0$$
（其中共轭协变微商定义：$i\bar{\psi}\overleftarrow{D}_\mu \equiv i(\partial_\mu\bar{\psi}) + e A_\mu \bar{\psi}$；也可直接验证把 $\psi$ 的运动方程取 Dirac 伴随：$\left[(i\gamma^\mu\partial_\mu - e\gamma^\mu A_\mu - m)\psi\right]^\dagger \gamma^0 = -i(\partial_\mu \bar{\psi})\gamma^\mu - e\bar{\psi}\displaystyle{\not}A - m\bar{\psi} = 0$，两者完全一致。*教材 8.1.16 常见的印刷错误往往是写错了 $+e\displaystyle{\not}A$ 与 $-e\displaystyle{\not}A$ 之间的正负号*）。

---

### (3) 推导 $A_\mu$ 的运动方程（对 $A_\nu$ 变分）
使用关于规范场 $A_\nu$ 的 Euler-Lagrange 方程：
$$\partial_\mu \left(\frac{\partial \mathcal{L}}{\partial(\partial_\mu A_\nu)}\right) - \frac{\partial \mathcal{L}}{\partial A_\nu} = 0$$
计算两项偏导数：
1. 第一项：
   $$\frac{\partial \mathcal{L}}{\partial(\partial_\mu A_\nu)} = \frac{\partial}{\partial(\partial_\mu A_\nu)}\left(-\frac{1}{4} F_{\alpha\beta} F^{\alpha\beta}\right) = -F^{\mu\nu}$$
2. 第二项（注意耦合项为 $-e \bar{\psi}\gamma^\nu\psi A_\nu$）：
   $$\frac{\partial \mathcal{L}}{\partial A_\nu} = -e \bar{\psi}\gamma^\nu\psi$$

代入 Euler-Lagrange 方程：
$$\partial_\mu (-F^{\mu\nu}) - (-e \bar{\psi}\gamma^\nu\psi) = 0 \implies \partial_\mu F^{\mu\nu} = -e \bar{\psi}\gamma^\nu\psi$$
若定义电子流四维密度为 $j^\nu \equiv e_q e \bar{\psi}\gamma^\nu\psi = -e \bar{\psi}\gamma^\nu\psi$（因电子带负电，电子流方向与正电荷约定相反，或记电荷密度流 $j^\nu = e\bar{\psi}\gamma^\nu\psi$ 时视方程符号为 $\partial_\mu F^{\mu\nu} = j^\nu$），即得带源非齐次 Maxwell 方程：
$$\partial_\mu F^{\mu\nu} = -e \bar{\psi}\gamma^\nu\psi$$

---

# 3. 证明演化算符 Dyson 级数满足微分方程

Dyson 级数展开为：
$$U(t, t_0) = \sum_{n=0}^{\infty} U^{(n)}(t, t_0)$$
其中 $U^{(0)}(t, t_0) = 1$，对于 $n \ge 1$：
$$U^{(n)}(t, t_0) = (-i)^n \int_{t_0}^{t} \mathrm{d}t_1 \int_{t_0}^{t_1} \mathrm{d}t_2 \cdots \int_{t_0}^{t_{n-1}} \mathrm{d}t_n \, \mathcal{H}_I(t_1)\mathcal{H}_I(t_2)\cdots\mathcal{H}_I(t_n)$$
（注：虽然题中符号写为 $\mathcal{H}_I(t)$，通常是指相互作用表象下的总相互作用哈密顿量 $H_I(t) = \int \mathrm{d}^3x \, \mathcal{H}_I(t, \boldsymbol{x})$；以下保持题目的符号 $\mathcal{H}_I(t)$ 进行证明）。

### 证明：
对 $U(t, t_0)$ 的每一项分别关于时间上限 $t$ 求偏导数（利用微积分基本定理 $\frac{\mathrm{d}}{\mathrm{d}t} \int_{t_0}^t f(t_1)\mathrm{d}t_1 = f(t)$）：

1. **对 $n=0$ 项**：
   $$i\frac{\partial}{\partial t} U^{(0)}(t, t_0) = i\frac{\partial}{\partial t}(1) = 0$$
2. **对 $n=1$ 项**：
   $$i\frac{\partial}{\partial t} U^{(1)}(t, t_0) = i\frac{\partial}{\partial t}\left[ (-i)\int_{t_0}^t \mathrm{d}t_1 \, \mathcal{H}_I(t_1) \right] = i(-i) \mathcal{H}_I(t) = \mathcal{H}_I(t) \cdot 1 = \mathcal{H}_I(t) U^{(0)}(t, t_0)$$
3. **对一般 $n \ge 2$ 项**：
   令内层多重积分简记为算符函数：
   $$F_{n-1}(t_1) \equiv (-i)^{n-1} \int_{t_0}^{t_1} \mathrm{d}t_2 \cdots \int_{t_0}^{t_{n-1}} \mathrm{d}t_n \, \mathcal{H}_I(t_2)\cdots\mathcal{H}_I(t_n) = U^{(n-1)}(t_1, t_0)$$
   于是 $U^{(n)}(t, t_0)$ 可写为单层积分：
   $$U^{(n)}(t, t_0) = (-i) \int_{t_0}^t \mathrm{d}t_1 \, \mathcal{H}_I(t_1) U^{(n-1)}(t_1, t_0)$$
   两边乘以 $i$ 并关于积分上限 $t$ 求导：
   $$i\frac{\partial}{\partial t} U^{(n)}(t, t_0) = i(-i) \left. \left[ \mathcal{H}_I(t_1) U^{(n-1)}(t_1, t_0) \right] \right|_{t_1 = t} = \mathcal{H}_I(t) U^{(n-1)}(t, t_0)$$

将所有项从 $n=0$ 到 $\infty$ 求和：
$$i\frac{\partial}{\partial t} U(t, t_0) = \sum_{n=0}^{\infty} i\frac{\partial}{\partial t} U^{(n)}(t, t_0) = 0 + \sum_{n=1}^{\infty} \mathcal{H}_I(t) U^{(n-1)}(t, t_0)$$
令下标 $k = n - 1$：
$$i\frac{\partial}{\partial t} U(t, t_0) = \mathcal{H}_I(t) \sum_{k=0}^{\infty} U^{(k)}(t, t_0) = \mathcal{H}_I(t) U(t, t_0)$$
（且显然满足初值条件 $U(t_0, t_0) = 1$）。**证毕。**

---

# 4. 以 $n=2$ 为例证明编时乘积公式及指数形式

目标验证当 $n=2$ 时：
$$U^{(2)}(t, t_0) \equiv (-i)^2 \int_{t_0}^{t} \mathrm{d}t_1 \int_{t_0}^{t_1} \mathrm{d}t_2 \, \mathcal{H}_I(t_1)\mathcal{H}_I(t_2) = \frac{(-i)^2}{2!} \int_{t_0}^{t} \mathrm{d}t_1 \int_{t_0}^{t} \mathrm{d}t_2 \, T[\mathcal{H}_I(t_1)\mathcal{H}_I(t_2)]$$

### (1) 证明 $n=2$ 的情况
将正方形积分区域 $[t_0, t] \times [t_0, t]$ 沿对角线 $t_1 = t_2$ 拆分为两个对称的三角形区域：
1. 区域 I：$t_1 > t_2$，此时时间编序为 $T[\mathcal{H}_I(t_1)\mathcal{H}_I(t_2)] = \mathcal{H}_I(t_1)\mathcal{H}_I(t_2)$；
2. 区域 II：$t_2 > t_1$，此时时间编序为 $T[\mathcal{H}_I(t_1)\mathcal{H}_I(t_2)] = \mathcal{H}_I(t_2)\mathcal{H}_I(t_1)$。

（注意：在算符物理意义上，$\mathcal{H}_I(t)$ 由玻色场或双线性费米场构成，属于玻色型算符，故编时算符内交换时间顺序无额外负号）。

因此积分拆分为：
$$I_2 \equiv \int_{t_0}^{t} \mathrm{d}t_1 \int_{t_0}^{t} \mathrm{d}t_2 \, T[\mathcal{H}_I(t_1)\mathcal{H}_I(t_2)] = \iint_{t_1 > t_2} \mathrm{d}t_1 \mathrm{d}t_2 \, \mathcal{H}_I(t_1)\mathcal{H}_I(t_2) + \iint_{t_2 > t_1} \mathrm{d}t_1 \mathrm{d}t_2 \, \mathcal{H}_I(t_2)\mathcal{H}_I(t_1)$$
写出具体的积分上下限：
* 第一项（区域 I）：$t_1 \in [t_0, t]$，$t_2 \in [t_0, t_1]$：
  $$\int_{t_0}^{t} \mathrm{d}t_1 \int_{t_0}^{t_1} \mathrm{d}t_2 \, \mathcal{H}_I(t_1)\mathcal{H}_I(t_2)$$
* 第二项（区域 II）：$t_2 \in [t_0, t]$，$t_1 \in [t_0, t_2]$：
  $$\int_{t_0}^{t} \mathrm{d}t_2 \int_{t_0}^{t_2} \mathrm{d}t_1 \, \mathcal{H}_I(t_2)\mathcal{H}_I(t_1)$$

在第二项中，因为 $t_1$ 和 $t_2$ 是积分哑变量，将符号互换 $t_1 \leftrightarrow t_2$：
$$\int_{t_0}^{t} \mathrm{d}t_2 \int_{t_0}^{t_2} \mathrm{d}t_1 \, \mathcal{H}_I(t_2)\mathcal{H}_I(t_1) = \int_{t_0}^{t} \mathrm{d}t_1 \int_{t_0}^{t_1} \mathrm{d}t_2 \, \mathcal{H}_I(t_1)\mathcal{H}_I(t_2)$$
可见两项积分**完全相等**！代回原式：
$$I_2 = 2 \int_{t_0}^{t} \mathrm{d}t_1 \int_{t_0}^{t_1} \mathrm{d}t_2 \, \mathcal{H}_I(t_1)\mathcal{H}_I(t_2)$$
两边同乘 $\frac{(-i)^2}{2!}$：
$$\frac{(-i)^2}{2!} \int_{t_0}^{t} \mathrm{d}t_1 \int_{t_0}^{t} \mathrm{d}t_2 \, T[\mathcal{H}_I(t_1)\mathcal{H}_I(t_2)] = (-i)^2 \int_{t_0}^{t} \mathrm{d}t_1 \int_{t_0}^{t_1} \mathrm{d}t_2 \, \mathcal{H}_I(t_1)\mathcal{H}_I(t_2) = U^{(2)}(t, t_0)$$
**$n=2$ 情况证毕。**

---

### (2) 推广至一般 $n$ 与编时指数形式
对于任意阶 $n$，积分超立方体 $[t_0, t]^n$ 可以按时间变量 $(t_1, t_2, \dots, t_n)$ 的大小排列顺序划分为 **$n!$ 个互不相交（除边界零测集外）的单纯形区域**，每个区域对应 $n$ 个时间变量的一个特定置换排列 $\pi \in S_n$：
$$t_{\pi(1)} > t_{\pi(2)} > \cdots > t_{\pi(n)}$$
在每一个区域中，编时算符 $T[\mathcal{H}_I(t_1)\cdots\mathcal{H}_I(t_n)]$ 自动将算符重排为按时间从大到小的标准乘积 $\mathcal{H}_I(t_{\pi(1)})\cdots\mathcal{H}_I(t_{\pi(n)})$。通过哑变量重新命名 $t_{\pi(k)} \to t_k$，这 $n!$ 个区域上的积分**彼此完全相等**，全都等于标准排序积分：
$$\int_{t_0}^{t} \mathrm{d}t_1 \cdots \int_{t_0}^{t} \mathrm{d}t_n \, T[\mathcal{H}_I(t_1)\cdots\mathcal{H}_I(t_n)] = n! \int_{t_0}^{t} \mathrm{d}t_1 \int_{t_0}^{t_1} \mathrm{d}t_2 \cdots \int_{t_0}^{t_{n-1}} \mathrm{d}t_n \, \mathcal{H}_I(t_1)\cdots\mathcal{H}_I(t_n)$$
因此对于任意 $n$：
$$U^{(n)}(t, t_0) = \frac{(-i)^n}{n!} \int_{t_0}^{t} \mathrm{d}t_1 \cdots \int_{t_0}^{t} \mathrm{d}t_n \, T[\mathcal{H}_I(t_1)\cdots\mathcal{H}_I(t_n)] = \frac{1}{n!} T\left[ \left( -i \int_{t_0}^t \mathrm{d}t' \, \mathcal{H}_I(t') \right)^n \right]$$

对所有 $n=0$ 到 $\infty$ 求和，借助指数函数泰勒展开定义 $\exp(X) = \sum_{n=0}^{\infty} \frac{X^n}{n!}$，便严格得到编时指数形式：
$$U(t, t_0) = \sum_{n=0}^{\infty} \frac{1}{n!} T\left[ \left( -i \int_{t_0}^t \mathrm{d}t' \, \mathcal{H}_I(t') \right)^n \right] = T\left[ \exp\left( -i \int_{t_0}^t \mathrm{d}t' \, \mathcal{H}_I(t') \right) \right]$$
**证毕。**