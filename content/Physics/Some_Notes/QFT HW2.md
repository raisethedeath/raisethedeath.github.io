这里是题目中四道题目的完整推导与详细解答。

---

### (1) 两个实标量场可写为一个复标量场：分别计算运动方程并证明等价性

#### 1. 从实标量场形式求解运动方程
拉氏量为：
$$\mathcal{L} = \frac{1}{2}\partial_\mu \phi_1 \partial^\mu \phi_1 - \frac{1}{2}m^2 \phi_1^2 + \frac{1}{2}\partial_\mu \phi_2 \partial^\mu \phi_2 - \frac{1}{2}m^2 \phi_2^2$$
这里的独立场量为 $\phi_1$ 和 $\phi_2$。

对场 $\phi_a$ ($a=1, 2$)，Euler-Lagrange 方程为：
$$\partial_\mu \left(\frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi_a)}\right) - \frac{\partial \mathcal{L}}{\partial \phi_a} = 0$$
分别计算偏导数：
* 对 $\phi_1$：
  $$\frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi_1)} = \partial^\mu \phi_1, \quad \frac{\partial \mathcal{L}}{\partial \phi_1} = -m^2 \phi_1$$
  代入得：
  $$\partial_\mu \partial^\mu \phi_1 + m^2 \phi_1 = 0 \quad \Longleftrightarrow \quad (\partial^2 + m^2)\phi_1 = 0$$
* 对 $\phi_2$：
  $$\frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi_2)} = \partial^\mu \phi_2, \quad \frac{\partial \mathcal{L}}{\partial \phi_2} = -m^2 \phi_2$$
  代入得：
  $$\partial_\mu \partial^\mu \phi_2 + m^2 \phi_2 = 0 \quad \Longleftrightarrow \quad (\partial^2 + m^2)\phi_2 = 0$$

这是两个具有相同质量 $m$ 的非耦合实标量场的 Klein-Gordon 方程。

---

#### 2. 从复标量场形式求解运动方程
引入复标量场变换：
$$\phi = \frac{1}{\sqrt{2}}(\phi_1 + i\phi_2), \quad \phi^* = \frac{1}{\sqrt{2}}(\phi_1 - i\phi_2)$$
此时拉氏量写作：
$$\mathcal{L} = \partial_\mu \phi \, \partial^\mu \phi^* - m^2 \phi \phi^*$$
由于 $\phi$ 与 $\phi^*$ 是彼此共轭的复数场，在变分法中可以将 $\phi$ 与 $\phi^*$ 视为两个相互**独立的场变量**。

对场量 $\phi^*$ 应用 Euler-Lagrange 方程：
$$\partial_\mu \left(\frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi^*)}\right) - \frac{\partial \mathcal{L}}{\partial \phi^*} = 0$$
计算偏导数：
$$\frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi^*)} = \partial_\mu \phi, \quad \frac{\partial \mathcal{L}}{\partial \phi^*} = -m^2 \phi$$
代入即得 $\phi$ 的运动方程：
$$\partial_\mu \partial^\mu \phi + m^2 \phi = 0 \quad \Longleftrightarrow \quad (\partial^2 + m^2)\phi = 0$$

同理，对场量 $\phi$ 应用 Euler-Lagrange 方程：
$$\partial_\mu \left(\frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi)}\right) - \frac{\partial \mathcal{L}}{\partial \phi} = 0 \implies \partial_\mu \partial^\mu \phi^* + m^2 \phi^* = 0 \quad \Longleftrightarrow \quad (\partial^2 + m^2)\phi^* = 0$$

---

#### 3. 证明两者的等价性
将 $\phi = \frac{1}{\sqrt{2}}(\phi_1 + i\phi_2)$ 代入复标量场方程 $(\partial^2 + m^2)\phi = 0$：
$$\frac{1}{\sqrt{2}}\left[ (\partial^2 + m^2)\phi_1 + i(\partial^2 + m^2)\phi_2 \right] = 0$$
由于实部和虚部必须分别独立为零，直接得到：
$$(\partial^2 + m^2)\phi_1 = 0 \quad \text{且} \quad (\partial^2 + m^2)\phi_2 = 0$$
反之，将两实场方程按 $\frac{1}{\sqrt{2}}[(1) + i(2)]$ 线性组合，立即可还原复标量场方程。
因此，**两种形式的动力学运动方程完全等价**。

---

### (2) 标量场的内部对称性与 Noether 守恒流

#### 1. 证明拉氏量具有该对称性
* **在复标量表述下：**
  整体 $U(1)$ 变换为 $\phi \to \phi' = e^{i\theta}\phi$（因此 $\phi^* \to \phi'^* = e^{-i\theta}\phi^*$，$\theta$ 为常数）。
  由于 $\partial_\mu$ 对常数 $\theta$ 无作用：
  $$\partial_\mu \phi' = e^{i\theta}\partial_\mu \phi, \quad \partial^\mu \phi'^* = e^{-i\theta}\partial^\mu \phi^*$$
  代入拉氏量：
  $$\mathcal{L}' = (\partial_\mu \phi e^{i\theta})(\partial^\mu \phi^* e^{-i\theta}) - m^2 (e^{i\theta}\phi)(e^{-i\theta}\phi^*) = \partial_\mu \phi \partial^\mu \phi^* - m^2 \phi \phi^* = \mathcal{L}$$
  拉氏量形式完全不变（$\Delta \mathcal{L} = 0$），故系统存在该连续对称性。

* **在实标量表述下：**
  这等价于 $SO(2)$ 旋转：
  $$\begin{pmatrix} \phi_1' \\ \phi_2' \end{pmatrix} = \begin{pmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{pmatrix} \begin{pmatrix} \phi_1 \\ \phi_2 \end{pmatrix}$$
  因为正交矩阵保内积：${\phi_1'}^2 + {\phi_2'}^2 = \phi_1^2 + \phi_2^2$ 且 $\partial_\mu \phi_1' \partial^\mu \phi_1' + \partial_\mu \phi_2' \partial^\mu \phi_2' = \partial_\mu \phi_1 \partial^\mu \phi_1 + \partial_\mu \phi_2 \partial^\mu \phi_2$，拉氏量同样保持严格不变。

---

#### 2. 利用无穷小变换推导守恒流
考虑无穷小参数 $\theta \ll 1$：
$$\phi \to \phi' \approx (1 + i\theta)\phi \implies \delta \phi = i\theta \phi$$
$$\phi^* \to \phi'^* \approx (1 - i\theta)\phi^* \implies \delta \phi^* = -i\theta \phi^*$$

根据内部对称性的 **Noether 第一定理**：若拉氏量在连续内部变换 $\phi_a \to \phi_a + \delta \phi_a$ 下满足 $\delta \mathcal{L} = 0$，则守恒流为：
$$J^\mu = \sum_a \frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi_a)} \frac{\delta \phi_a}{\theta}$$
将 $\phi$ 和 $\phi^*$ 作为独立场代入：
$$J^\mu = \frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi)} \frac{\delta \phi}{\theta} + \frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi^*)} \frac{\delta \phi^*}{\theta}$$
将共轭动量 $\frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi)} = \partial^\mu \phi^*$ 以及 $\frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi^*)} = \partial^\mu \phi$ 代入：
$$J^\mu = (\partial^\mu \phi^*)(i\phi) + (\partial^\mu \phi)(-i\phi^*) = i \left( \phi \partial^\mu \phi^* - \phi^* \partial^\mu \phi \right)$$
（注：物理上常提取负号或记为 $J^\mu = i(\phi^* \partial^\mu \phi - \phi \partial^\mu \phi^*)$，两者仅差一个无关紧要的整体正负号规范约定）。

* **检验守恒性：**
  $$\partial_\mu J^\mu = i \left[ (\partial_\mu \phi)(\partial^\mu \phi^*) + \phi(\partial^2 \phi^*) - (\partial_\mu \phi^*)(\partial^\mu \phi) - \phi^*(\partial^2 \phi) \right] = i \left[ \phi (-m^2 \phi^*) - \phi^* (-m^2 \phi) \right] = 0$$
  守恒流 $\partial_\mu J^\mu = 0$ 得到验证。

* **实场分量形式：**
  代入 $\phi = \frac{1}{\sqrt{2}}(\phi_1 + i\phi_2)$，守恒流化为实场表示：
  $$J^\mu = \phi_1 \partial^\mu \phi_2 - \phi_2 \partial^\mu \phi_1$$

---

### (3) 时空平移变换与相应的守恒流（能动张量）

#### 1. 变换规律
在时空无穷小平移下：
$$x^\mu \to {x'}^\mu = x^\mu + a^\mu$$
标量场的值在对应时空点处保持不变：$\phi'(x') = \phi(x)$，由此求在同一点 $x$ 处的场形式改变量：
$$\phi'(x) = \phi(x - a) \approx \phi(x) - a^\nu \partial_\nu \phi(x) \implies \delta \phi = -a^\nu \partial_\nu \phi$$
拉氏量作为标量，其全变分为全微分：
$$\delta \mathcal{L} = -a^\nu \partial_\nu \mathcal{L} = -\partial_\nu (a^\nu \mathcal{L}) = -\partial_\mu (a^\mu \mathcal{L})$$

#### 2. 利用 Noether 定理推导
拉氏量的直接变分等于：
$$\delta \mathcal{L} = \frac{\partial \mathcal{L}}{\partial \phi} \delta \phi + \frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi)} \delta(\partial_\mu \phi) = \left[ \frac{\partial \mathcal{L}}{\partial \phi} - \partial_\mu \left(\frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi)}\right) \right] \delta \phi + \partial_\mu \left( \frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi)} \delta \phi \right)$$
利用运动方程，方括号项为 0，得到：
$$\delta \mathcal{L} = \partial_\mu \left( \frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi)} \delta \phi \right)$$
将两式对比：
$$\partial_\mu \left( \frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi)} \delta \phi \right) = -\partial_\mu (a^\mu \mathcal{L}) = -\partial_\mu (a^\nu \delta^\mu_\nu \mathcal{L})$$
把 $\delta \phi = -a^\nu \partial_\nu \phi$ 代入并移项：
$$a^\nu \partial_\mu \left[ \frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi)} \partial_\nu \phi - \delta^\mu_\nu \mathcal{L} \right] = 0$$
由于时空平移参数 $a^\nu$ 是任意常数，方括号内的张量在散度下必为零。

#### 3. 守恒流（正则能量-动量张量）
平移不变性对应的守恒流为**正则能量-动量张量** $T^\mu_{\ \nu}$（或升指标写成 $T^{\mu\nu}$）：
$$T^\mu_{\ \nu} = \frac{\partial \mathcal{L}}{\partial(\partial_\mu \phi)} \partial_\nu \phi - \delta^\mu_\nu \mathcal{L}$$
守恒律为：
$$\partial_\mu T^\mu_{\ \nu} = 0$$
对于实标量场 $\mathcal{L} = \frac{1}{2}\partial_\alpha \phi \partial^\alpha \phi - \frac{1}{2}m^2 \phi^2$，具体形式为：
$$T^{\mu\nu} = \partial^\mu \phi \partial^\nu \phi - g^{\mu\nu}\left(\frac{1}{2}\partial_\alpha \phi \partial^\alpha \phi - \frac{1}{2}m^2 \phi^2\right)$$
* $\nu=0$ 对应**时间平移不变性**，积分给出**总能量守恒**；
* $\nu=1,2,3$ 对应**空间平移不变性**，积分给出**总动量守恒**。

---

### (4) 4 个复标量场的耦合体系与 $\psi$ 的运动方程

#### 1. 独立计算每个分量的运动方程
对 $\psi_k^*$ 进行变分：由于拉氏量中不含 $\partial_\mu \psi_k^*$ 的项，Euler-Lagrange 方程退化为超简单的形式：
$$\frac{\partial \mathcal{L}}{\partial \psi_k^*} = 0 \quad (k=1, 2, 3, 4)$$
直接对四个复共轭分量求偏导：
1. **对 $\psi_1^*$ 求导：**
   $$\frac{\partial \mathcal{L}}{\partial \psi_1^*} = (i\partial_0 - m)\psi_1 + i\partial_3 \psi_3 + (i\partial_1 + \partial_2)\psi_4 = 0$$
2. **对 $\psi_2^*$ 求导：**
   $$\frac{\partial \mathcal{L}}{\partial \psi_2^*} = (i\partial_0 - m)\psi_2 + (i\partial_1 - \partial_2)\psi_3 - i\partial_3 \psi_4 = 0$$
3. **对 $\psi_3^*$ 求导：**
   $$\frac{\partial \mathcal{L}}{\partial \psi_3^*} = i\partial_3 \psi_1 + (i\partial_1 + \partial_2)\psi_2 + (i\partial_0 + m)\psi_3 = 0$$
4. **对 $\psi_4^*$ 求导：**
   $$\frac{\partial \mathcal{L}}{\partial \psi_4^*} = (i\partial_1 - \partial_2)\psi_1 - i\partial_3 \psi_2 + (i\partial_0 + m)\psi_4 = 0$$

---

#### 2. 写成 4 分量列向量 $\psi$ 的矩阵方程
定义 4 分量旋量场：
$$\psi = \begin{pmatrix} \psi_1 \\ \psi_2 \\ \psi_3 \\ \psi_4 \end{pmatrix}$$
将上述 4 个方程联立写成统一的矩阵形式：
$$\begin{pmatrix}
i\partial_0 - m & 0 & i\partial_3 & i\partial_1 + \partial_2 \\
0 & i\partial_0 - m & i\partial_1 - \partial_2 & -i\partial_3 \\
i\partial_3 & i\partial_1 + \partial_2 & i\partial_0 + m & 0 \\
i\partial_1 - \partial_2 & -i\partial_3 & 0 & i\partial_0 + m
\end{pmatrix}
\begin{pmatrix} \psi_1 \\ \psi_2 \\ \psi_3 \\ \psi_4 \end{pmatrix} = 0$$

将时间导数、空间导数和质量项分离拆开：
$$i\partial_0 \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix} \psi 
+ i\partial_1 \begin{pmatrix} 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \end{pmatrix} \psi
+ i\partial_2 \begin{pmatrix} 0 & 0 & 0 & -i \\ 0 & 0 & i & 0 \\ 0 & -i & 0 & 0 \\ i & 0 & 0 & 0 \end{pmatrix} \psi
+ i\partial_3 \begin{pmatrix} 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & -1 \\ 1 & 0 & 0 & 0 \\ 0 & -1 & 0 & 0 \end{pmatrix} \psi
- m \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & -1 & 0 \\ 0 & 0 & 0 & -1 \end{pmatrix} \psi = 0$$

定义 $2\times 2$ 泡利矩阵 $\vec{\sigma}$，上述各系数矩阵可以用标准的 **Dirac $\gamma$ 矩阵（Dirac-Pauli 表象）** 表示：
* $\gamma^0 = \begin{pmatrix} I & 0 \\ 0 & -I \end{pmatrix}$
* $\gamma^1 = \begin{pmatrix} 0 & \sigma_1 \\ -\sigma_1 & 0 \end{pmatrix}, \quad \gamma^2 = \begin{pmatrix} 0 & \sigma_2 \\ -\sigma_2 & 0 \end{pmatrix}, \quad \gamma^3 = \begin{pmatrix} 0 & \sigma_3 \\ -\sigma_3 & 0 \end{pmatrix}$

给整个方程左乘 $\gamma^0$：
因为：
* $(\gamma^0)^2 = I$
* 观察可知，空间导数项前面的 $4\times 4$ 矩阵恰好满足：
  $\gamma^0 \begin{pmatrix} 0 & \vec{\sigma} \\ \vec{\sigma} & 0 \end{pmatrix} = \begin{pmatrix} I & 0 \\ 0 & -I \end{pmatrix}\begin{pmatrix} 0 & \vec{\sigma} \\ \vec{\sigma} & 0 \end{pmatrix} = \begin{pmatrix} 0 & \vec{\sigma} \\ -\vec{\sigma} & 0 \end{pmatrix} = \vec{\gamma}$
* 质量项前面的矩阵正是 $\gamma^0$。

于是上式紧凑地写为：
$$(i \gamma^0 \partial_0 + i \gamma^1 \partial_1 + i \gamma^2 \partial_2 + i \gamma^3 \partial_3 - m)\psi = 0$$
即标准形式的**协变 Dirac 方程**：
$$(i\gamma^\mu \partial_\mu - m)\psi = 0$$

> **说明（题目目的揭示）**：这道题直观地展示了 **Dirac 场在数学上本质就是 4 个相互耦合的复标量场**。这种特定的耦合方式消除了单独标量场时空二阶导数的问题，并通过矩阵结构天然地引入了相对论自旋。原拉氏量亦可紧凑写为 $\mathcal{L} = \bar{\psi}(i\gamma^\mu\partial_\mu - m)\psi$（其中 $\bar{\psi} \equiv \psi^\dagger \gamma^0$）。