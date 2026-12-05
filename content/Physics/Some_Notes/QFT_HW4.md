这里是两道题目的严谨推导与详细解答。

---

# 第一题：Lorentz 变换及其性质的深度理解

已知度规张量为：
$$g_{\mu\nu} = g^{\mu\nu} = \text{diag}(1, -1, -1, -1)$$
四维逆变坐标为 $x^\mu = (x^0, x^1, x^2, x^3) = (t, x, y, z)$。
沿 $x$ 方向的 Boost 变换为：
$$t' = \cosh\eta \, t - \sinh\eta \, x$$
$$x' = -\sinh\eta \, t + \cosh\eta \, x$$
$$y' = y, \quad z' = z$$

---

### (1) 写出 $\Lambda^\mu_{\ \nu}$ 的所有非零分量及其 $4\times 4$ 矩阵形式

根据逆变坐标变换定义 $x'^\mu = \Lambda^\mu_{\ \nu} x^\nu$（指标约定：$\mu$ 为行指标，$\nu$ 为列指标）：
* **非零分量**：
  $$\Lambda^0_{\ 0} = \cosh\eta, \quad \Lambda^0_{\ 1} = -\sinh\eta$$
  $$\Lambda^1_{\ 0} = -\sinh\eta, \quad \Lambda^1_{\ 1} = \cosh\eta$$
  $$\Lambda^2_{\ 2} = 1, \quad \Lambda^3_{\ 3} = 1$$
  其余所有分量均为 $0$。

* **$4\times 4$ 矩阵形式**：
  $$\Lambda = (\Lambda^\mu_{\ \nu}) = \begin{pmatrix}
  \cosh\eta & -\sinh\eta & 0 & 0 \\
  -\sinh\eta & \cosh\eta & 0 & 0 \\
  0 & 0 & 1 & 0 \\
  0 & 0 & 0 & 1
  \end{pmatrix}$$

---

### (2) 求 $\Lambda_\mu^{\ \nu}$ 的矩阵形式，并利用度规张量验证

协变坐标定义为 $x_\mu = g_{\mu\alpha} x^\alpha = (t, -x, -y, -z)$。
变换后对应的协变坐标为 $x'_\mu = (t', -x', -y', -z')$。

将变换关系代入：
* $x'_0 = t' = \cosh\eta \, t - \sinh\eta \, x = \cosh\eta \, x_0 + \sinh\eta \, x_1$
* $x'_1 = -x' = \sinh\eta \, t - \cosh\eta \, x = \sinh\eta \, x_0 + \cosh\eta \, x_1$
* $x'_2 = -y' = -y = x_2$
* $x'_3 = -z' = -z = x_3$

由定义 $x'_\mu = \Lambda_\mu^{\ \nu} x_\nu$（$\mu$ 表示行，$\nu$ 表示列），直接写出其矩阵形式：
$$\Lambda_\mu^{\ \nu} = \begin{pmatrix}
\cosh\eta & \sinh\eta & 0 & 0 \\
\sinh\eta & \cosh\eta & 0 & 0 \\
0 & 0 & 1 & 0 \\
0 & 0 & 0 & 1
\end{pmatrix}$$

#### 用度规张量验证：$\Lambda_\mu^{\ \nu} = g_{\mu\alpha} g^{\nu\beta} \Lambda^\alpha_{\ \beta}$
矩阵形式下，上式等价于：
$$(\Lambda_\mu^{\ \nu}) = g \, \Lambda \, g^{-1} = g \, \Lambda \, g$$
进行矩阵乘法：
$$g \, \Lambda = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & -1 & 0 & 0 \\ 0 & 0 & -1 & 0 \\ 0 & 0 & 0 & -1 \end{pmatrix} \begin{pmatrix} \cosh\eta & -\sinh\eta & 0 & 0 \\ -\sinh\eta & \cosh\eta & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix} = \begin{pmatrix} \cosh\eta & -\sinh\eta & 0 & 0 \\ \sinh\eta & -\cosh\eta & 0 & 0 \\ 0 & 0 & -1 & 0 \\ 0 & 0 & 0 & -1 \end{pmatrix}$$
再右乘 $g$：
$$(g \, \Lambda) \, g = \begin{pmatrix} \cosh\eta & -\sinh\eta & 0 & 0 \\ \sinh\eta & -\cosh\eta & 0 & 0 \\ 0 & 0 & -1 & 0 \\ 0 & 0 & 0 & -1 \end{pmatrix} \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & -1 & 0 & 0 \\ 0 & 0 & -1 & 0 \\ 0 & 0 & 0 & -1 \end{pmatrix} = \begin{pmatrix} \cosh\eta & \sinh\eta & 0 & 0 \\ \sinh\eta & \cosh\eta & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}$$
这与直接由坐标变换求出的矩阵完全吻合。**验证完毕。**

---

### (3) 验证恒等式、推导逆矩阵及验证时空间隔不变

#### ① 验证 $\Lambda_\mu^{\ \alpha} \Lambda^\mu_{\ \beta} = \delta^\alpha_{\ \beta}$
直接计算矩阵乘积 $(\Lambda_\mu^{\ \alpha})^T (\Lambda^\mu_{\ \beta})$：
注意 $\Lambda_\mu^{\ \alpha}$ 中 $\mu$ 是行、$\alpha$ 是列，故在求和式 $\sum_\mu \Lambda_\mu^{\ \alpha} \Lambda^\mu_{\ \beta}$ 中，相当于矩阵 $A_{\alpha\mu} = \Lambda_\mu^{\ \alpha}$（即转置）乘以矩阵 $B_{\mu\beta} = \Lambda^\mu_{\ \beta}$。
由于 $\Lambda_\mu^{\ \alpha}$ 本身是对称矩阵，其转置等于自身。
我们只需要验算 $0, 1$ 块（其余分量均为 $1\times 1 = 1$）：
* $\alpha=0, \beta=0$：
  $$\Lambda_0^{\ 0} \Lambda^0_{\ 0} + \Lambda_1^{\ 0} \Lambda^1_{\ 0} = (\cosh\eta)(\cosh\eta) + (\sinh\eta)(-\sinh\eta) = \cosh^2\eta - \sinh^2\eta = 1$$
* $\alpha=0, \beta=1$：
  $$\Lambda_0^{\ 0} \Lambda^0_{\ 1} + \Lambda_1^{\ 0} \Lambda^1_{\ 1} = (\cosh\eta)(-\sinh\eta) + (\sinh\eta)(\cosh\eta) = 0$$
* $\alpha=1, \beta=0$：
  $$\Lambda_0^{\ 1} \Lambda^0_{\ 0} + \Lambda_1^{\ 1} \Lambda^1_{\ 0} = (\sinh\eta)(\cosh\eta) + (\cosh\eta)(-\sinh\eta) = 0$$
* $\alpha=1, \beta=1$：
  $$\Lambda_0^{\ 1} \Lambda^0_{\ 1} + \Lambda_1^{\ 1} \Lambda^1_{\ 1} = (\sinh\eta)(-\sinh\eta) + (\cosh\eta)(\cosh\eta) = \cosh^2\eta - \sinh^2\eta = 1$$
对于 $\alpha, \beta \in \{2, 3\}$，显然等于 $\delta^\alpha_\beta$。
因此：
$$\Lambda_\mu^{\ \alpha} \Lambda^\mu_{\ \beta} = \delta^\alpha_{\ \beta}$$

#### ② 推导 $(\Lambda^{-1})^\alpha_{\ \mu} = \Lambda_\mu^{\ \alpha}$
逆矩阵 $(\Lambda^{-1})^\alpha_{\ \mu}$ 的定义为：
$$(\Lambda^{-1})^\alpha_{\ \mu} \Lambda^\mu_{\ \beta} = \delta^\alpha_{\ \beta}$$
对比刚证明的恒等式：
$$\Lambda_\mu^{\ \alpha} \Lambda^\mu_{\ \beta} = \delta^\alpha_{\ \beta}$$
由于逆矩阵存在且唯一，直接得出：
$$(\Lambda^{-1})^\alpha_{\ \mu} = \Lambda_\mu^{\ \alpha}$$

#### ③ 验证时空间隔不变 $x'_\mu x'^\mu = x_\mu x^\mu$
将坐标代入：
$$x'_\mu x'^\mu = (x'_0)^2 - (x'_1)^2 - (x'_2)^2 - (x'_3)^2$$
计算前两项：
$$(t')^2 - (x')^2 = (\cosh\eta \, t - \sinh\eta \, x)^2 - (-\sinh\eta \, t + \cosh\eta \, x)^2$$
$$= (\cosh^2\eta \, t^2 - 2\cosh\eta\sinh\eta \, tx + \sinh^2\eta \, x^2) - (\sinh^2\eta \, t^2 - 2\sinh\eta\cosh\eta \, tx + \cosh^2\eta \, x^2)$$
$$= (\cosh^2\eta - \sinh^2\eta) t^2 - (\cosh^2\eta - \sinh^2\eta) x^2 = t^2 - x^2$$
后两项显然 $(y')^2 + (z')^2 = y^2 + z^2$。
因此：
$$x'_\mu x'^\mu = t^2 - x^2 - y^2 - z^2 = x_\mu x^\mu$$
**时空间隔严格不变。**

---

### (4) 证明 Lorentz 标量场的梯度满足：$\partial'^\mu \phi'(x') = \Lambda^\mu_{\ \nu} \partial^\nu \phi(x)$

由题意：
$$\phi'(x') = \phi(x), \quad x^\alpha = (\Lambda^{-1})^\alpha_{\ \beta} x'^\beta = \Lambda_\beta^{\ \alpha} x'^\beta$$
先根据多元函数链式法则求**协变微商** $\partial'_\mu \equiv \frac{\partial}{\partial x'^\mu}$：
$$\partial'_\mu \phi'(x') = \frac{\partial \phi(x)}{\partial x'^\mu} = \frac{\partial x^\alpha}{\partial x'^\mu} \frac{\partial \phi(x)}{\partial x^\alpha}$$
因为 $x^\alpha = \Lambda_\beta^{\ \alpha} x'^\beta$，所以：
$$\frac{\partial x^\alpha}{\partial x'^\mu} = \Lambda_\mu^{\ \alpha}$$
代入得协变微商的变换规律：
$$\partial'_\mu \phi'(x') = \Lambda_\mu^{\ \alpha} \partial_\alpha \phi(x)$$

现在升指标求**逆变微商** $\partial'^\mu \equiv g^{\mu\rho} \partial'_\rho$：
$$\partial'^\mu \phi'(x') = g^{\mu\rho} \left[ \Lambda_\rho^{\ \alpha} \partial_\alpha \phi(x) \right]$$
利用度规张量升降指标 $\partial_\alpha \phi = g_{\alpha\nu} \partial^\nu \phi$：
$$\partial'^\mu \phi'(x') = g^{\mu\rho} \Lambda_\rho^{\ \alpha} g_{\alpha\nu} \partial^\nu \phi(x)$$
回顾第 (2) 问中的恒等式 $\Lambda^\mu_{\ \nu} = g^{\mu\rho} g_{\nu\alpha} \Lambda_\rho^{\ \alpha} = g^{\mu\rho} \Lambda_\rho^{\ \alpha} g_{\alpha\nu}$，括号前系数恰好正是 $\Lambda^\mu_{\ \nu}$！
因此：
$$\partial'^\mu \phi'(x') = \Lambda^\mu_{\ \nu} \partial^\nu \phi(x)$$
**证毕。**（这说明标量场的逆变微商按标准的四维矢量规律变换）。

---

# 第二题：证明公式 3.5.1, 3.5.2, 3.5.3 对构造旋量场 Lagrangian 的帮助

在 Peskin & Schroeder《An Introduction to Quantum Field Theory》第 3.5 节（以及同类高等量子力学/量子场论标准教材）中，为了构造具有洛伦兹标量性质的 Dirac 旋量场拉氏量，必须寻找由旋量双线性项构成的物理不变量。

对应的核心公式即为 **Dirac 旋量变换性质与伴随旋量关系**：
* **公式 3.5.1**：旋量变换矩阵的关系式
  $$S[\Lambda]^\dagger \gamma^0 = \gamma^0 S[\Lambda]^{-1}$$
* **公式 3.5.2**：Dirac 伴随（Dirac adjoint）旋量的变换规律
  $$\bar{\psi} \to \bar{\psi}' = \bar{\psi} S[\Lambda]^{-1} \quad \left(\text{定义 } \bar{\psi} \equiv \psi^\dagger \gamma^0\right)$$
* **公式 3.5.3**：双线性项的 Lorentz 标量与矢量性质
  $$\bar{\psi}' \psi' = \bar{\psi}\psi \quad (\text{Lorentz 标量})$$
  $$\bar{\psi}' \gamma^\mu \psi' = \Lambda^\mu_{\ \nu} (\bar{\psi} \gamma^\nu \psi) \quad (\text{Lorentz 四维矢量})$$

下面给出严格证明，并说明其如何帮助构造 Lagrangian。

---

### 1. 证明公式 3.5.1：$S[\Lambda]^\dagger \gamma^0 = \gamma^0 S[\Lambda]^{-1}$

#### 证明：
Dirac 旋量在 Lorentz 变换下的表示矩阵为：
$$S[\Lambda] = \exp\left( -\frac{i}{4} \omega_{\mu\nu} \sigma^{\mu\nu} \right), \quad \sigma^{\mu\nu} = \frac{i}{2}[\gamma^\mu, \gamma^\nu]$$
这里参数 $\omega_{\mu\nu}$ 为实反对称张量。
对 $\gamma^\mu$ 矩阵取厄米共轭，在标准 Dirac 表象（及任意物理表象）中均满足：
$$(\gamma^0)^\dagger = \gamma^0, \quad (\gamma^i)^\dagger = -\gamma^i \implies (\gamma^\mu)^\dagger = \gamma^0 \gamma^\mu \gamma^0$$

计算 $(\sigma^{\mu\nu})^\dagger$：
$$(\sigma^{\mu\nu})^\dagger = \left(\frac{i}{2}[\gamma^\mu, \gamma^\nu]\right)^\dagger = -\frac{i}{2} [(\gamma^\nu)^\dagger, (\gamma^\mu)^\dagger] = -\frac{i}{2} [\gamma^0 \gamma^\nu \gamma^0, \gamma^0 \gamma^\mu \gamma^0]$$
由于 $(\gamma^0)^2 = I$：
$$(\sigma^{\mu\nu})^\dagger = -\frac{i}{2} \gamma^0 [\gamma^\nu, \gamma^\mu] \gamma^0 = \frac{i}{2} \gamma^0 [\gamma^\mu, \gamma^\nu] \gamma^0 = \gamma^0 \sigma^{\mu\nu} \gamma^0$$

对 $S[\Lambda]$ 取厄米共轭：
$$S[\Lambda]^\dagger = \exp\left( \frac{i}{4} \omega_{\mu\nu} (\sigma^{\mu\nu})^\dagger \right) = \exp\left( \frac{i}{4} \omega_{\mu\nu} \gamma^0 \sigma^{\mu\nu} \gamma^0 \right) = \gamma^0 \exp\left( \frac{i}{4} \omega_{\mu\nu} \sigma^{\mu\nu} \right) \gamma^0$$
注意到括号内的指数与原矩阵相比正好差一个负号：
$$\exp\left( \frac{i}{4} \omega_{\mu\nu} \sigma^{\mu\nu} \right) = S[\Lambda]^{-1}$$
因此：
$$S[\Lambda]^\dagger = \gamma^0 S[\Lambda]^{-1} \gamma^0$$
两边右乘 $\gamma^0$，利用 $(\gamma^0)^2 = I$ 即得：
$$S[\Lambda]^\dagger \gamma^0 = \gamma^0 S[\Lambda]^{-1}$$
**证毕。**

---

### 2. 证明公式 3.5.2：伴随旋量变换 $\bar{\psi}' = \bar{\psi} S[\Lambda]^{-1}$

#### 证明：
若旋量场按 $\psi \to \psi' = S[\Lambda] \psi$ 变换，其通常的复共轭转置为：
$$(\psi')^\dagger = \psi^\dagger S[\Lambda]^\dagger$$
由于 $S[\Lambda]^\dagger \neq S[\Lambda]^{-1}$（即 $S[\Lambda]$ 不是幺正矩阵，因为 Lorentz 群是非紧致李群），单纯的 $\psi^\dagger \psi$ 在洛伦兹变换下并不守恒。

定义 **Dirac 伴随** $\bar{\psi} \equiv \psi^\dagger \gamma^0$，变换后：
$$\bar{\psi}' = (\psi')^\dagger \gamma^0 = \psi^\dagger S[\Lambda]^\dagger \gamma^0$$
利用刚证明的公式 3.5.1（$S[\Lambda]^\dagger \gamma^0 = \gamma^0 S[\Lambda]^{-1}$）代入：
$$\bar{\psi}' = \psi^\dagger \gamma^0 S[\Lambda]^{-1} = \bar{\psi} S[\Lambda]^{-1}$$
**证毕。**

---

### 3. 证明公式 3.5.3：双线性项的变换规律

#### (a) 证明 $\bar{\psi}' \psi' = \bar{\psi}\psi$（Lorentz 标量）
$$\bar{\psi}' \psi' = (\bar{\psi} S[\Lambda]^{-1}) (S[\Lambda] \psi) = \bar{\psi} (S[\Lambda]^{-1} S[\Lambda]) \psi = \bar{\psi}\psi$$
其在任何 Lorentz 变换下绝对不变，是严格的 **Lorentz 标量**。

#### (b) 证明 $\bar{\psi}' \gamma^\mu \psi' = \Lambda^\mu_{\ \nu} (\bar{\psi} \gamma^\nu \psi)$（Lorentz 矢量）
根据定义代入变换：
$$\bar{\psi}' \gamma^\mu \psi' = (\bar{\psi} S^{-1}) \gamma^\mu (S \psi) = \bar{\psi} (S^{-1} \gamma^\mu S) \psi$$
根据 Dirac 理论的基本协变关系（上一问中由 $[\gamma^\mu, \sigma_{\rho\sigma}]$ 所保证的性质）：
$$S[\Lambda]^{-1} \gamma^\mu S[\Lambda] = \Lambda^\mu_{\ \nu} \gamma^\nu$$
代入上式即得：
$$\bar{\psi}' \gamma^\mu \psi' = \bar{\psi} (\Lambda^\mu_{\ \nu} \gamma^\nu) \psi = \Lambda^\mu_{\ \nu} (\bar{\psi} \gamma^\nu \psi)$$
这表明 $\bar{\psi} \gamma^\mu \psi$ 在洛伦兹变换下按标准的**四维逆变矢量**规律变换。

---

### 4. 总结：这三个公式对构造旋量场 Lagrangian 提供了什么帮助？

作用量必须是实数且在 Lorentz 变换下是标量（不变的），这就要求拉格朗日量密度 $\mathcal{L}$ **必须是一个实 Lorentz 标量**。上述三个公式为构造合法的 Lagrangian 提供了直接指导：

1. **排除了天真构造**：它直接指明普通内积 $\psi^\dagger \psi$ 不是标量，不能用来作为质量项。
2. **锁定了质量项的形式**：利用 3.5.3(a)，**$\bar{\psi}\psi$ 是唯一的非导数阶双线性洛伦兹标量**，因此自由旋量场的质量项必须唯一构造为：
   $$\mathcal{L}_{mass} = -m \bar{\psi}\psi$$
3. **锁定了动能项（导数项）的形式**：
   由第 1 题知导数算符 $\partial_\mu$ 变换为协变矢量，由 3.5.3(b) 知 $\bar{\psi}\gamma^\mu\psi$ 变换为逆变矢量。两者的缩并：
   $$\bar{\psi} \gamma^\mu \partial_\mu \psi$$
   恰好是一个**完全缩并的 Lorentz 标量**！为了保证厄米性（作用量为实数），前面配上虚数因子 $i$，形成动能项：
   $$\mathcal{L}_{kinetic} = \bar{\psi}(i\gamma^\mu \partial_\mu)\psi$$
4. **最终直接合成了 Dirac 场的拉氏量**：
   将上述唯一允许的标量候选者相加，便自然构造出著名的 **Dirac Lagrangian**：
   $$\mathcal{L}_{Dirac} = \bar{\psi}(i\gamma^\mu \partial_\mu - m)\psi$$