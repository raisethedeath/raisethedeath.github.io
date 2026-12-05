以下是本套试题的详细完整解答与推导过程：

---

### **1. 一维与二维谐振子**

#### **a. 利用代数方法求解基态波函数与基态能量**
一维谐振子哈密顿量为：
$$
\hat{H} = \frac{\hat{p}^2}{2m} + \frac{1}{2}m\omega^2\hat{x}^2
$$
定义湮灭算符 $\hat{a}$ 与创生算符 $\hat{a}^\dagger$：
$$
\hat{a} = \sqrt{\frac{m\omega}{2\hbar}}\left(\hat{x} + \frac{i}{m\omega}\hat{p}\right), \quad \hat{a}^\dagger = \sqrt{\frac{m\omega}{2\hbar}}\left(\hat{x} - \frac{i}{m\omega}\hat{p}\right)
$$
它们满足对易关系 $[\hat{a}, \hat{a}^\dagger] = 1$。哈密顿量可化为：
$$
\hat{H} = \hbar\omega\left(\hat{a}^\dagger\hat{a} + \frac{1}{2}\right)
$$
基态 $|0\rangle$ 对应能量最低态，由湮灭算符作用为零定义：
$$
\hat{a}|0\rangle = 0
$$
在坐标表象中，$\hat{x} \to x$，$\hat{p} \to -i\hbar \frac{d}{dx}$，代入得：
$$
\sqrt{\frac{m\omega}{2\hbar}}\left(x + \frac{\hbar}{m\omega}\frac{d}{dx}\right)\psi_0(x) = 0 \implies \frac{d\psi_0(x)}{dx} = -\frac{m\omega}{\hbar}x\,\psi_0(x)
$$
解此一阶常微分方程：
$$
\psi_0(x) = C e^{-\frac{m\omega}{2\hbar}x^2}
$$
利用归一化条件 $\int_{-\infty}^\infty |\psi_0(x)|^2 dx = 1$：
$$
|C|^2 \int_{-\infty}^\infty e^{-\frac{m\omega}{\hbar}x^2} dx = |C|^2 \sqrt{\frac{\pi\hbar}{m\omega}} = 1 \implies C = \left(\frac{m\omega}{\pi\hbar}\right)^{1/4}
$$
因此，基态本征波函数为：
$$
\psi_0(x) = \left(\frac{m\omega}{\pi\hbar}\right)^{1/4} \exp\left(-\frac{m\omega}{2\hbar}x^2\right)
$$
由于 $\hat{a}|0\rangle = 0$，最低本征能量为：
$$
E_0 = \langle 0|\hat{H}|0\rangle = \hbar\omega\left(\langle 0|\hat{a}^\dagger\hat{a}|0\rangle + \frac{1}{2}\right) = \frac{1}{2}\hbar\omega
$$

---

#### **b. 计算所有能量本征态上的 $\langle \hat{x}^2 \rangle$ 和 $\langle \hat{x}\hat{p} \rangle$**
用产生和湮灭算符表示坐标和动量算符：
$$
\hat{x} = \sqrt{\frac{\hbar}{2m\omega}}(\hat{a} + \hat{a}^\dagger), \quad \hat{p} = -i\sqrt{\frac{m\hbar\omega}{2}}(\hat{a} - \hat{a}^\dagger)
$$
能量本征态 $|n\rangle$ 满足：
$$
\hat{a}|n\rangle = \sqrt{n}|n-1\rangle, \quad \hat{a}^\dagger|n\rangle = \sqrt{n+1}|n+1\rangle
$$
1. **计算 $\langle n|\hat{x}^2|n\rangle$**：
   $$
   \hat{x}^2 = \frac{\hbar}{2m\omega}(\hat{a} + \hat{a}^\dagger)^2 = \frac{\hbar}{2m\omega}(\hat{a}^2 + \hat{a}\hat{a}^\dagger + \hat{a}^\dagger\hat{a} + (\hat{a}^\dagger)^2)
   $$
   由于 $\langle n|\hat{a}^2|n\rangle = \langle n|(\hat{a}^\dagger)^2|n\rangle = 0$，且 $\hat{a}\hat{a}^\dagger = \hat{a}^\dagger\hat{a} + 1$，有：
   $$
   \langle n|\hat{x}^2|n\rangle = \frac{\hbar}{2m\omega}\langle n|(2\hat{a}^\dagger\hat{a} + 1)|n\rangle = \frac{\hbar}{m\omega}\left(n + \frac{1}{2}\right)
   $$

2. **计算 $\langle n|\hat{x}\hat{p}|n\rangle$**：
   $$
   \hat{x}\hat{p} = -\frac{i\hbar}{2}(\hat{a} + \hat{a}^\dagger)(\hat{a} - \hat{a}^\dagger) = -\frac{i\hbar}{2}(\hat{a}^2 - \hat{a}\hat{a}^\dagger + \hat{a}^\dagger\hat{a} - (\hat{a}^\dagger)^2)
   $$
   同理，非对角项在 $|n\rangle$ 下期望值为零：
   $$
   \langle n|\hat{x}\hat{p}|n\rangle = -\frac{i\hbar}{2}\langle n|(-\hat{a}\hat{a}^\dagger + \hat{a}^\dagger\hat{a})|n\rangle = -\frac{i\hbar}{2}\langle n|(-1)|n\rangle = \frac{i\hbar}{2}
   $$
   *(另解：$\langle \hat{x}\hat{p} \rangle = \frac{1}{2}\langle [\hat{x},\hat{p}] \rangle + \frac{1}{2}\langle \hat{x}\hat{p} + \hat{p}\hat{x} \rangle$。因为对束缚态有 $\frac{d}{dt}\langle \hat{x}^2 \rangle = \frac{1}{i\hbar}\langle [\hat{x}^2, \hat{H}] \rangle = \frac{1}{m}\langle \hat{x}\hat{p} + \hat{p}\hat{x} \rangle = 0$，直接得到 $\langle \hat{x}\hat{p} \rangle = \frac{1}{2}(i\hbar) = \frac{i\hbar}{2}$。)*

---

#### **c. 计算二维谐振子基态的 $\langle \hat{x}^2 + \hat{y}^2 \rangle$**
二维各向同性谐振子哈密顿量为两个独立一维谐振子之和：
$$
\hat{H}_{2D} = \hat{H}_x + \hat{H}_y = \left(\frac{\hat{p}_x^2}{2m} + \frac{1}{2}m\omega^2\hat{x}^2\right) + \left(\frac{\hat{p}_y^2}{2m} + \frac{1}{2}m\omega^2\hat{y}^2\right)
$$
基态为 $|0, 0\rangle = |0\rangle_x \otimes |0\rangle_y$。
由 (b) 小问结论（取 $n=0$）：
$$
\langle 0, 0|\hat{x}^2|0, 0\rangle = \langle 0|\hat{x}^2|0\rangle_x = \frac{\hbar}{2m\omega}
$$
同理：
$$
\langle 0, 0|\hat{y}^2|0, 0\rangle = \langle 0|\hat{y}^2|0\rangle_y = \frac{\hbar}{2m\omega}
$$
因此：
$$
\langle \hat{x}^2 + \hat{y}^2 \rangle = \langle \hat{x}^2 \rangle + \langle \hat{y}^2 \rangle = \frac{\hbar}{2m\omega} + \frac{\hbar}{2m\omega} = \frac{\hbar}{m\omega}
$$

---

### **2. 恒定磁场中的二维带电粒子与规范势**

#### **a. 求解哈密顿量的本征值（朗道能级）**
在二维平面 $(x,y)$ 内，磁场 $\mathbf{B} = (0, 0, B)$。取朗道规范（Landau Gauge）：
$$
\mathbf{A} = (0, Bx, 0) \implies \nabla \times \mathbf{A} = B\hat{\mathbf{z}}
$$
粒子的二维哈密顿量为：
$$
\hat{H} = \frac{1}{2m}(\hat{\mathbf{p}} - e\mathbf{A})^2 = \frac{\hat{p}_x^2}{2m} + \frac{1}{2m}(\hat{p}_y - eBx)^2
$$
由于 $[\hat{H}, \hat{p}_y] = 0$，动量分量 $\hat{p}_y$ 守恒，波函数可取本征函数形式 $\psi(x,y) = e^{ik_y y}\phi(x)$。代入得一维有效哈密顿量：
$$
\hat{H}_{eff}\phi(x) = \left[ \frac{\hat{p}_x^2}{2m} + \frac{1}{2}m\omega_c^2 \left(x - x_0\right)^2 \right] \phi(x)
$$
其中回旋频率 $\omega_c = \frac{|e|B}{m}$，简谐振动的平衡中心为 $x_0 = \frac{\hbar k_y}{eB}$。
这是一个中心平移了的 standard 一维谐振子，其本征值即为朗道能级：
$$
E_n = \left(n + \frac{1}{2}\right)\hbar\omega_c = \left(n + \frac{1}{2}\right)\frac{|e|\hbar B}{m}, \quad n = 0, 1, 2, \dots
$$

---

#### **b. 基态能量的简并度**
对于有限大小区域（设尺寸为 $L_x \times L_y$，面积 $A = L_x L_y$）：
谐振子中心 $x_0 = \frac{\hbar k_y}{eB}$ 必须位于样品内部，即：
$$
0 \le x_0 \le L_x \implies 0 \le \frac{\hbar k_y}{|e|B} \le L_x
$$
在周期性边界条件 $\psi(y + L_y) = \psi(y)$ 下，$k_y$ 的取值为量子化的：
$$
k_y = \frac{2\pi n_y}{L_y}, \quad n_y \in \mathbb{Z}
$$
$n_y$ 的最大值与最小值之差即为可容纳的量子态数（简并度 $g$）：
$$
g = \Delta n_y = \frac{L_y}{2\pi}\Delta k_y = \frac{L_y}{2\pi}\frac{|e|B L_x}{\hbar} = \frac{|e|B A}{2\pi\hbar} = \frac{|e|BA}{h} = \frac{\Phi}{\Phi_0}
$$
其中 $\Phi = BA$ 为穿过样品的总磁通量，$\Phi_0 = \frac{h}{|e|}$ 为磁通量子。
因此，基态具有宏观简并度，简并度为 $g = \frac{\Phi}{\Phi_0} = \frac{|e|BA}{2\pi\hbar}$（若在无限大平面上，则简并度为无限大）。

---

#### **c. 零场区域但存在矢势时的量子效应（Aharonov-Bohm 效应）**
**可以改变量子动力学过程。**
即使在粒子运动的区域处处有 $\mathbf{B} = \nabla \times \mathbf{A} = 0$，但由于无限长螺线管的存在，空间变为多连通区域（拓扑非单连通）。根据 **Aharonov-Bohm (AB) 效应**：
1. 沿绕过螺线管的闭合路径 $C$，矢势的线积分不为零，对应穿过螺线管内部的磁通量 $\Phi_B$：
   $$
   \oint_C \mathbf{A} \cdot d\mathbf{r} = \iint \mathbf{B} \cdot d\mathbf{S} = \Phi_B \ne 0
   $$
2. 沿不同路径运动的带电粒子波函数会积累一个规范不变的拓扑相位差：
   $$
   \Delta \phi = \frac{e}{\hbar} \oint_C \mathbf{A} \cdot d\mathbf{r} = \frac{e}{\hbar}\Phi_B
   $$
3. 该相位差会导致可观测的干涉条纹移动、改变束缚态能谱（如环形导体能级）以及微观粒子的散射截面。这表明在量子力学中，电磁势 $(\mathbf{A}, \Phi)$ 比经典的场强 $(\mathbf{E}, \mathbf{B})$ 具有更根本的物理意义。

---

### **3. 狄拉克哈密顿量与自旋进动**

#### **a. 库仑势与弱磁场下狄拉克哈密顿量的非相对论极限本征能量**
在非相对论极限下对狄拉克方程作 Foldy-Wouthuysen 变换或两分量 Pauli 近似，库仑势 $V(r) = -\frac{Ze^2}{4\pi\epsilon_0 r}$ 下的氢原子具有精细结构修正。
当进一步施加足够弱的均匀外磁场 $\mathbf{B} = B\hat{\mathbf{z}}$ 时，精细结构能级分裂（反常塞曼效应）：
1. **精细结构能级**（考虑相对论动能修正、自旋-轨道耦合和达尔文项）：
   $$
   E_{n,j} \approx -\frac{m c^2 (Z\alpha)^2}{2n^2} \left[ 1 + \frac{(Z\alpha)^2}{n^2} \left( \frac{n}{j + 1/2} - \frac{3}{4} \right) \right]
   $$
   （若计入静止质能，需加上 $mc^2$）。
2. **弱磁场引起的塞曼裂分**：
   在弱磁场下，$j$ 和 $m_j$ 是好量子数，一阶微扰能级移动为：
   $$
   \Delta E_Z = g_j \mu_B B m_j
   $$
   其中 $\mu_B = \frac{|e|\hbar}{2m}$ 为玻尔磁子，$m_j = -j, -j+1, \dots, j$，朗德 $g$ 因子为：
   $$
   g_j = 1 + \frac{j(j+1) + s(s+1) - l(l+1)}{2j(j+1)}, \quad \left(s = \frac{1}{2}\right)
   $$
因此，总本征能量为：
$$
E_{n, j, l, m_j} = E_{n,j} + g_j \mu_B B m_j
$$
*(注：若仅考虑非相对论薛定谔-泡利极限而不计精细结构，则能级简并为 $E = -\frac{m(Ze^2/4\pi\epsilon_0)^2}{2\hbar^2 n^2} + \mu_B B (m_l + 2 m_s)$。)*

---

#### **b. 自由粒子狄拉克哈密顿量矩阵形式（$\hat{\mathbf{p}} = (p_x, 0, p_z)$）**
自由粒子狄拉克哈密顿量为：
$$
\hat{H}_D = c \boldsymbol{\alpha}\cdot\hat{\mathbf{p}} + \beta m c^2 = c (\alpha_x p_x + \alpha_z p_z) + \beta m c^2
$$
在标准（Dirac-Pauli）表象中，$4\times 4$ 矩阵形式为：
$$
\alpha_i = \begin{pmatrix} 0 & \sigma_i \\ \sigma_i & 0 \end{pmatrix}, \quad \beta = \begin{pmatrix} I & 0 \\ 0 & -I \end{pmatrix}
$$
其中泡利矩阵为：
$$
\sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad \sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}
$$
因此：
$$
\alpha_x p_x + \alpha_z p_z = \begin{pmatrix} 0 & 0 & p_z & p_x \\ 0 & 0 & p_x & -p_z \\ p_z & p_x & 0 & 0 \\ p_x & -p_z & 0 & 0 \end{pmatrix}
$$
将所有项组装为 $4\times 4$ 矩阵：
$$
\hat{H}_D = \begin{pmatrix} 
mc^2 & 0 & c p_z & c p_x \\ 
0 & mc^2 & c p_x & -c p_z \\ 
c p_z & c p_x & -mc^2 & 0 \\ 
c p_x & -c p_z & 0 & -mc^2 
\end{pmatrix}
$$

---

#### **c. 静止自旋-1/2 粒子的自旋动力学期望值计算**
粒子静止无轨道运动，磁矩为 $\boldsymbol{\mu} = g\frac{e}{2m}\mathbf{S} \approx \frac{e}{m}\mathbf{S}$（对于电子等自旋 $1/2$ 狄拉克粒子，$g \approx 2$）。
外磁场 $\mathbf{B} = (0, 0, B)$，相互作用哈密顿量为：
$$
\hat{H} = -\boldsymbol{\mu} \cdot \mathbf{B} = -\frac{e B}{m} S_z \equiv \omega_0 S_z
$$
由于 $e < 0$，定义角频率 $\omega_0 = \frac{|e|B}{m} = -\frac{eB}{m} > 0$。

根据海森堡运动方程或埃伦费斯特定理（Ehrenfest Theorem）：
$$
\frac{d}{dt}\langle \mathbf{S} \rangle = \frac{1}{i\hbar}\langle [\mathbf{S}, \hat{H}] \rangle
$$
利用对易关系 $[S_x, S_z] = -i\hbar S_y$ 与 $[S_y, S_z] = i\hbar S_x$：
$$
\frac{d\langle S_x \rangle}{dt} = \frac{\omega_0}{i\hbar}\langle [S_x, S_z] \rangle = -\omega_0 \langle S_y \rangle
$$
$$
\frac{d\langle S_y \rangle}{dt} = \frac{\omega_0}{i\hbar}\langle [S_y, S_z] \rangle = \omega_0 \langle S_x \rangle
$$
$$
\frac{d\langle S_z \rangle}{dt} = 0
$$
解此线性常微分方程组：
$$
\langle S_z(t) \rangle = \langle S_z(0) \rangle = s_0
$$
$$
\begin{cases}
\langle S_x(t) \rangle = \langle S_x(0) \rangle \cos(\omega_0 t) - \langle S_y(0) \rangle \sin(\omega_0 t) \\
\langle S_y(t) \rangle = \langle S_x(0) \rangle \sin(\omega_0 t) + \langle S_y(0) \rangle \cos(\omega_0 t)
\end{cases}
$$
代入初始条件 $\langle S_x(0) \rangle = \frac{s_0}{2}$，$\langle S_y(0) \rangle = 0$：
$$
\langle S_x(t) \rangle = \frac{s_0}{2}\cos(\omega_0 t) = \frac{s_0}{2}\cos\left(\frac{|e|B}{m}t\right)
$$
$$
\langle S_y(t) \rangle = \frac{s_0}{2}\sin(\omega_0 t) = \frac{s_0}{2}\sin\left(\frac{|e|B}{m}t\right)
$$
$$
\langle S_z(t) \rangle = s_0
$$

---

### **4. 算符对易子、厄米性与量子力学测量假设**

#### **a. 计算对易子**
1. **$[\hat{x}, \hat{p}]$**：
   根据正则对易关系：
   $$
   [\hat{x}, \hat{p}] = i\hbar
   $$
2. **$[\hat{x}\hat{p}, \hat{x}\hat{p}]$**：
   任何算符与其自身对易：
   $$
   [\hat{x}\hat{p}, \hat{x}\hat{p}] = 0
   $$

---

#### **b. 算符的厄米性（Hermiticity）判断**
1. **算符 i) $\hat{p}$**：
   **是厄米算符。**
   **理由**：在合适希尔伯特空间（波函数在无穷远处衰减为 0）中：
   $$
   \langle \psi | \hat{p} \phi \rangle = \int_{-\infty}^\infty \psi^*(x)\left(-i\hbar\frac{d\phi(x)}{dx}\right)dx = \left[-i\hbar \psi^*(x)\phi(x)\right]_{-\infty}^\infty + \int_{-\infty}^\infty \left(-i\hbar\frac{d\psi(x)}{dx}\right)^* \phi(x) dx = \langle \hat{p}\psi | \phi \rangle
   $$
   因此 $\hat{p}^\dagger = \hat{p}$，为厄米算符。

2. **算符 ii) $\hat{A} = -\frac{i}{2}\hat{p}\hat{x}$**：
   **不是厄米算符。**
   **理由**：计算其厄米共轭 $\hat{A}^\dagger$：
   $$
   \hat{A}^\dagger = \left(-\frac{i}{2}\hat{p}\hat{x}\right)^\dagger = \left(-\frac{i}{2}\right)^* \hat{x}^\dagger \hat{p}^\dagger = \frac{i}{2}\hat{x}\hat{p}
   $$
   若 $\hat{A}$ 为厄米算符，则需满足 $\hat{A}^\dagger = \hat{A}$，即：
   $$
   \frac{i}{2}\hat{x}\hat{p} = -\frac{i}{2}\hat{p}\hat{x} \implies \hat{x}\hat{p} + \hat{p}\hat{x} = 0
   $$
   然而在一般态上反对易子并不为零（例如对易子 $[\hat{x}, \hat{p}] = i\hbar \ne 0$ 决定了 $\hat{x}\hat{p} \ne -\hat{p}\hat{x}$）。
   差值为 $\hat{A}^\dagger - \hat{A} = \frac{i}{2}(\hat{x}\hat{p} + \hat{p}\hat{x}) \ne 0$。因此 $\hat{A}$ 不是厄米算符。

---

#### **c. 测量结果与量子力学基本公设的一致性分析**
**该结果与量子力学公设不一致（矛盾）。**
**理由**：
1. **测量公设**：对可观测量（厄米算符）进行单次测量，其可能的测量结果**必须且只能是该算符的本征值之一**。
2. 轨道角动量 $z$ 分量算符 $\hat{L}_z$ 的本征值完全由整数确定：
   $$
   \text{Eigenvalues}(\hat{L}_z) = m\hbar, \quad m \in \{0, \pm 1, \pm 2, \dots\}
   $$
3. 虽然大量测量的**统计平均值** $\langle L_z \rangle = 3\hbar$ 可以是任意实数，但题目指出“少数单次测量结果为 $\hbar / 2.5 = 0.4\hbar$”。
4. 由于 $0.4\hbar$ 不是 $\hbar$ 的整数倍，即**它不是 $\hat{L}_z$ 的本征值**，因此单次物理测量绝不可能得到该数值。这违反了量子力学的投影测量公设。

---

### **5. 角动量算符与中心势场中的本征态**

#### **a. $\hat{L}_z$ 算符的本征值与本征矢**
在球坐标系中，$\hat{L}_z$ 算符表象为：
$$
\hat{L}_z = -i\hbar\frac{\partial}{\partial \phi}
$$
设其本征函数为 $\Phi(\phi)$，本征方程为：
$$
-i\hbar\frac{d\Phi(\phi)}{d\phi} = \lambda \Phi(\phi) \implies \Phi(\phi) = C e^{i\frac{\lambda}{\hbar}\phi}
$$
由于方位角 $\phi$ 的物理空间具有周期性，波函数必须满足单值性条件：
$$
\Phi(\phi + 2\pi) = \Phi(\phi) \implies e^{i\frac{\lambda}{\hbar}2\pi} = 1 \implies \frac{\lambda}{\hbar} = m \in \mathbb{Z}
$$
- **本征值**：
  $$
  \lambda_m = m\hbar, \quad m = 0, \pm 1, \pm 2, \dots
  $$
- **归一化本征函数（本征矢）**：
  $$
  \Phi_m(\phi) = \frac{1}{\sqrt{2\pi}}e^{im\phi} \quad \left(\text{在完整球面上即球谐函数 } Y_l^m(\theta, \phi), \, l \ge |m|\right)
  $$

---

#### **b. 球面刚性转子的本征态与简并度（$l = 73$）**
哈密顿量为 $\hat{H} = \frac{\hat{L}^2}{2MR^2}$。其本征函数由球谐函数 $Y_l^m(\theta, \phi)$ 给出：
$$
\hat{H} Y_l^m(\theta, \phi) = \frac{\hbar^2 l(l+1)}{2MR^2} Y_l^m(\theta, \phi)
$$
对于 $l = 73$：
1. **简并度**：磁量子数 $m$ 可取 $-l, -l+1, \dots, l$，因此态的简并度为：
   $$
   g = 2l + 1 = 2(73) + 1 = 147
   $$
2. **写出两个对应的本征函数**：
   可任取两个不同的 $m$（例如 $m=0$ 和 $m=73$）：
   - **本征函数 1**（取 $m=0$）：
     $$
     \psi_1(\theta, \phi) = Y_{73}^0(\theta, \phi) = \sqrt{\frac{2(73)+1}{4\pi}} P_{73}(\cos\theta) = \sqrt{\frac{147}{4\pi}} P_{73}(\cos\theta)
     $$
     （其中 $P_{73}$ 为第 73 阶勒让德多项式）
   - **本征函数 2**（取 $m=73$）：
     $$
     \psi_2(\theta, \phi) = Y_{73}^{73}(\theta, \phi) = (-1)^{73}\sqrt{\frac{147}{4\pi}\frac{1}{(146)!}}\frac{(146)!}{2^{73}(73)!} (\sin\theta)^{73} e^{i 73 \phi} \propto (\sin\theta)^{73} e^{i 73 \phi}
     $$

---

#### **c. 三维谐振子势 $V(r) = kr^2$ 下本征态的判断**
体系变为三维空间粒子，受中心势 $V(r) = kr^2$ 作用。哈密顿量为：
$$
\hat{H} = -\frac{\hbar^2}{2M}\nabla^2 + kr^2 = -\frac{\hbar^2}{2M}\frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial}{\partial r}\right) + \frac{\hat{L}^2}{2Mr^2} + kr^2
$$
中心力场满足 $[\hat{H}, \hat{L}^2] = 0$ 和 $[\hat{H}, \hat{L}_z] = 0$。

1. **对于 $\psi \propto \cos\theta$**：
   - **若允许包含合适的径向部分 $R(r)$**：
     由于 $\cos\theta = \sqrt{\frac{4\pi}{3}} Y_1^0(\theta, \phi)$，它对应角动量量子数 $l = 1, m = 0$ 的纯态。
     在三维各向同性势场中，存在可分离变量的本征态 $\psi_{n,l,m}(\mathbf{r}) = R_{n, l}(r) Y_l^m(\theta, \phi)$。选取 $l=1$ 的径向解 $R_{n, 1}(r)$，态 $\psi(r,\theta,\phi) = R_{n,1}(r)\cos\theta$ **完全可以成为 $\hat{H}$ 的能量本征态**。
   - *(注：若严格将 $\psi$ 视为不含 $r$ 的函数 $\psi(r,\theta,\phi) \equiv C\cos\theta$，代入作用时势能项 $kr^2\cos\theta$ 无法被常数能量吸收，且波函数空间不可归一化，此时不能成为本征态。)*

2. **对于 $\psi \propto \cos\theta - \sin\theta$**：
   - **绝不能成为 $\hat{H}$ 的本征态**。
   - **严格理由**：
     - 项 $\cos\theta \propto Y_1^0(\theta, \phi)$ 具有确定的角动量 $l=1$，其宇称（Parity）为奇宇称：$(-1)^l = (-1)^1 = -1$。
     - 考察 $\sin\theta$ 项：在不含 $\phi$ 依赖的情形下，它是极角 $\theta$ 的偶函数（在空间反射 $\theta \to \pi - \theta$ 下保持不变，具有偶宇称）。根据勒让德多项式的完备性展开，$\sin\theta = \sum_{k=0}^\infty c_{2k} P_{2k}(\cos\theta)$ 必须由**所有偶数阶** $l = 0, 2, 4, \dots$ 的球谐函数线性叠加而成（包含无穷多个不同的 $l$ 分量）。
     - 三维各向同性谐振子的能级由主量子数 $N = 2k + l$ 决定，任何一个确定能级 $E_N = \hbar\omega(N + 3/2)$ 的简并子空间内仅包含有限个、且宇称相同的 $l$ 取值（$l$ 具有与 $N$ 相同的奇偶性）。
     - $\cos\theta - \sin\theta$ 同时混合了奇宇称（$l=1$）和无穷多个偶宇称（$l=0, 2, 4, \dots$）分量，跨越了无穷多个不同的不相关能量本征子空间。无论乘以何种径向函数 $R(r)$，都**绝不可能**是哈密顿量 $\hat{H}$ 的本征态。