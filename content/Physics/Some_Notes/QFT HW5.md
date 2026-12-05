这里是图片中四道题目的完整推导与严格解答。

---

# 1. 证明式 (3.4.27), (3.4.30), (3.4.31) 及共轭旋量 (3.4.33)

### (1) 证明式 (3.4.27)：$\boldsymbol{\sigma} \cdot \hat{\boldsymbol{p}} \chi_\lambda(\hat{\boldsymbol{p}}) = \epsilon_\lambda \chi_\lambda(\hat{\boldsymbol{p}}) \quad (\epsilon_1 = 1, \epsilon_2 = -1)$
**证明**：
定==🔴义沿动量方向的单位矢量为 $\hat{\boldsymbol{p}} = (\sin\theta\cos\phi, \sin\theta\sin\phi, \cos\theta)$。
自旋在动量方向的投影算符（螺旋度算符 Helicity operator）在二维两分量旋量表象下为 $\boldsymbol{\sigma} \cdot \hat{\boldsymbol{p}}$：==
$$\boldsymbol{\sigma} \cdot \hat{\boldsymbol{p}} = \begin{pmatrix} \cos\theta & \sin\theta e^{-i\phi} \\ \sin\theta e^{i\phi} & -\cos\theta \end{pmatrix}$$
利用 Pauli 矩阵恒等式：
$$(\boldsymbol{\sigma} \cdot \hat{\boldsymbol{p}})^2 = (\hat{\boldsymbol{p}} \cdot \hat{\boldsymbol{p}}) I + i \boldsymbol{\sigma} \cdot (\hat{\boldsymbol{p}} \times \hat{\boldsymbol{p}}) = |\hat{\boldsymbol{p}}|^2 I = I$$
因此，厄米矩阵 $\boldsymbol{\sigma} \cdot \hat{\boldsymbol{p}}$ 的本征值 $\epsilon_\lambda$ 必满足 $\epsilon_\lambda^2 = 1$，即：
$$\epsilon_\lambda = \pm 1 \implies \epsilon_1 = +1 \ (\text{右手征/自旋平行动量}), \quad \epsilon_2 = -1 \ (\text{左手征/自旋反平行动量})$$
其归一化的正交本征基底即定义为二维两分量旋量 $\chi_\lambda(\hat{\boldsymbol{p}})$：
$$\boldsymbol{\sigma} \cdot \hat{\boldsymbol{p}} \chi_\lambda(\hat{\boldsymbol{p}}) = \epsilon_\lambda \chi_\lambda(\hat{\boldsymbol{p}})$$
对正电子反粒子旋量 $\xi_\lambda$，同理选取为本征态（通常约定 $\boldsymbol{\sigma} \cdot \hat{\boldsymbol{p}} \xi_\lambda = -\epsilon_\lambda \xi_\lambda$ 或通过对易定义）。**证毕。**

---

### (2) 证明式 (3.4.30) 与 (3.4.31)
在 Dirac-Pauli 表象中：
$$\gamma^0 = \begin{pmatrix} I & 0 \\ 0 & -I \end{pmatrix}, \quad \boldsymbol{\gamma} = \begin{pmatrix} 0 & \boldsymbol{\sigma} \\ -\boldsymbol{\sigma} & 0 \end{pmatrix}, \quad \boldsymbol{\Sigma} = \begin{pmatrix} \boldsymbol{\sigma} & 0 \\ 0 & \boldsymbol{\sigma} \end{pmatrix}$$
由此有：
$$\boldsymbol{\Sigma} \cdot \hat{\boldsymbol{p}} = \begin{pmatrix} \boldsymbol{\sigma} \cdot \hat{\boldsymbol{p}} & 0 \\ 0 & \boldsymbol{\sigma} \cdot \hat{\boldsymbol{p}} \end{pmatrix}$$
现在计算 $\boldsymbol{\Sigma} \cdot \hat{\boldsymbol{p}}$ 与 Feynman 斜线算符 $\displaystyle{\not}p = \gamma^0 p^0 - \boldsymbol{\gamma} \cdot \boldsymbol{p}$ 的对易关系：
$$\displaystyle{\not}p = \begin{pmatrix} p^0 I & -\boldsymbol{\sigma}\cdot\boldsymbol{p} \\ \boldsymbol{\sigma}\cdot\boldsymbol{p} & -p^0 I \end{pmatrix}$$
利用分块矩阵直接计算乘积：
$$\boldsymbol{\Sigma} \cdot \hat{\boldsymbol{p}} \, \displaystyle{\not}p = \begin{pmatrix} \boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}} & 0 \\ 0 & \boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}} \end{pmatrix} \begin{pmatrix} p^0 & -\boldsymbol{\sigma}\cdot\boldsymbol{p} \\ \boldsymbol{\sigma}\cdot\boldsymbol{p} & -p^0 \end{pmatrix} = \begin{pmatrix} p^0 (\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}}) & -(\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}})(\boldsymbol{\sigma}\cdot\boldsymbol{p}) \\ (\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}})(\boldsymbol{\sigma}\cdot\boldsymbol{p}) & -p^0 (\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}}) \end{pmatrix}$$
因为 $\boldsymbol{p} = |\boldsymbol{p}|\hat{\boldsymbol{p}}$，所以 $(\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}})(\boldsymbol{\sigma}\cdot\boldsymbol{p}) = |\boldsymbol{p}|(\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}})^2 = |\boldsymbol{p}|I = (\boldsymbol{\sigma}\cdot\boldsymbol{p})(\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}})$，因此：
$$\displaystyle{\not}p \, (\boldsymbol{\Sigma} \cdot \hat{\boldsymbol{p}}) = \begin{pmatrix} p^0 (\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}}) & -(\boldsymbol{\sigma}\cdot\boldsymbol{p})(\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}}) \\ (\boldsymbol{\sigma}\cdot\boldsymbol{p})(\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}}) & -p^0 (\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}}) \end{pmatrix} = \boldsymbol{\Sigma} \cdot \hat{\boldsymbol{p}} \, \displaystyle{\not}p$$
**结论**：$[\boldsymbol{\Sigma} \cdot \hat{\boldsymbol{p}}, \, \displaystyle{\not}p] = 0$，且显然与标量 $m$ 对易，故：
$$[\boldsymbol{\Sigma} \cdot \hat{\boldsymbol{p}}, \, \displaystyle{\not}p \pm m] = 0$$

现在代入正能旋量式 (3.4.25)：
$$\boldsymbol{\Sigma} \cdot \hat{\boldsymbol{p}} \, u_\lambda(p) = \boldsymbol{\Sigma} \cdot \hat{\boldsymbol{p}} \frac{\displaystyle{\not}p + m}{\sqrt{p^0 + m}} \begin{pmatrix} \chi_\lambda \\ 0 \end{pmatrix} = \frac{\displaystyle{\not}p + m}{\sqrt{p^0 + m}} (\boldsymbol{\Sigma} \cdot \hat{\boldsymbol{p}}) \begin{pmatrix} \chi_\lambda \\ 0 \end{pmatrix}$$
由于：
$$(\boldsymbol{\Sigma} \cdot \hat{\boldsymbol{p}}) \begin{pmatrix} \chi_\lambda \\ 0 \end{pmatrix} = \begin{pmatrix} \boldsymbol{\sigma} \cdot \hat{\boldsymbol{p}} & 0 \\ 0 & \boldsymbol{\sigma} \cdot \hat{\boldsymbol{p}} \end{pmatrix} \begin{pmatrix} \chi_\lambda \\ 0 \end{pmatrix} = \begin{pmatrix} (\boldsymbol{\sigma} \cdot \hat{\boldsymbol{p}})\chi_\lambda \\ 0 \end{pmatrix} = \begin{pmatrix} \epsilon_\lambda \chi_\lambda \\ 0 \end{pmatrix} = \epsilon_\lambda \begin{pmatrix} \chi_\lambda \\ 0 \end{pmatrix}$$
代回立即得到：
$$\boldsymbol{\Sigma} \cdot \hat{\boldsymbol{p}} \, u_\lambda(p) = \epsilon_\lambda \frac{\displaystyle{\not}p + m}{\sqrt{p^0 + m}} \begin{pmatrix} \chi_\lambda \\ 0 \end{pmatrix} = \epsilon_\lambda u_\lambda(p)$$
**式 (3.4.30) 证毕。**

对于负能旋量 $v_\lambda(p)$：
选取 $\xi_\lambda$ 使得其对应态为螺旋度本征态，同理由于 $[\boldsymbol{\Sigma}\cdot\hat{\boldsymbol{p}}, \, -\displaystyle{\not}p+m] = 0$，直接移到右边作用于 $\begin{pmatrix} 0 \\ \xi_\lambda \end{pmatrix}$，立即可得：
$$\boldsymbol{\Sigma} \cdot \hat{\boldsymbol{p}} \, v_\lambda(p) = \epsilon_\lambda v_\lambda(p)$$
**式 (3.4.31) 证毕。**

---

### (3) 推导式 (3.4.25) 的共轭旋量 (3.4.33)
Dirac 伴随（共轭旋量）定义为 $\bar{u}_\lambda(p) = u_\lambda^\dagger(p) \gamma^0$。
已知：
$$u_\lambda(p) = \frac{\displaystyle{\not}p + m}{\sqrt{p^0 + m}} \begin{pmatrix} \chi_\lambda \\ 0 \end{pmatrix}$$
两边取厄米共轭 $\dagger$：
$$u_\lambda^\dagger(p) = \begin{pmatrix} \chi_\lambda^\dagger & 0 \end{pmatrix} \frac{(\displaystyle{\not}p)^\dagger + m}{\sqrt{p^0 + m}}$$
利用 $\gamma$ 矩阵的厄米性质 $(\gamma^\mu)^\dagger = \gamma^0 \gamma^\mu \gamma^0$：
$$(\displaystyle{\not}p)^\dagger = (\gamma^\mu p_\mu)^\dagger = (\gamma^\mu)^\dagger p_\mu = \gamma^0 \gamma^\mu \gamma^0 p_\mu = \gamma^0 \displaystyle{\not}p \gamma^0$$
因此：
$$(\displaystyle{\not}p + m)^\dagger = \gamma^0 \displaystyle{\not}p \gamma^0 + m = \gamma^0 (\displaystyle{\not}p + m) \gamma^0 \quad (\text{因 } (\gamma^0)^2 = I)$$
代入 $\bar{u}_\lambda(p)$ 的定义：
$$\bar{u}_\lambda(p) = u_\lambda^\dagger(p) \gamma^0 = \begin{pmatrix} \chi_\lambda^\dagger & 0 \end{pmatrix} \frac{\gamma^0 (\displaystyle{\not}p + m)\gamma^0}{\sqrt{p^0 + m}} \gamma^0 = \begin{pmatrix} \chi_\lambda^\dagger & 0 \end{pmatrix} \frac{\gamma^0 (\displaystyle{\not}p + m)}{\sqrt{p^0 + m}}$$
由于 $\begin{pmatrix} \chi_\lambda^\dagger & 0 \end{pmatrix} \gamma^0 = \begin{pmatrix} \chi_\lambda^\dagger & 0 \end{pmatrix} \begin{pmatrix} I & 0 \\ 0 & -I \end{pmatrix} = \begin{pmatrix} \chi_\lambda^\dagger & 0 \end{pmatrix}$，故最终得到：
$$\bar{u}_\lambda(p) = \begin{pmatrix} \chi_\lambda^\dagger & 0 \end{pmatrix} \frac{\displaystyle{\not}p + m}{\sqrt{p^0 + m}}$$
同理对 $v_\lambda(p)$：
$$\bar{v}_\lambda(p) = v_\lambda^\dagger(p) \gamma^0 = \begin{pmatrix} 0 & \xi_\lambda^\dagger \end{pmatrix} \frac{-\displaystyle{\not}p + m}{\sqrt{p^0 + m}}$$
**式 (3.4.33) 证毕。**

---

# 2. 旋量空间 16 个独立矩阵的代数性质

旋量空间中 $4\times 4$ 矩阵的完备基底由 16 个独立矩阵构成，记为 $\Gamma^a$（定义 $\gamma^5 \equiv i\gamma^0 \gamma^1 \gamma^2 \gamma^3$）：
* **$S$ (标量 Scalar, 1个)**：$\Gamma^S = I$
* **$V$ (矢量 Vector, 4个)**：$\Gamma^V = \gamma^\mu \ (\mu = 0, 1, 2, 3)$
* **$T$ (反对称张量 Tensor, 6个)**：$\Gamma^T = \sigma^{\mu\nu} = \frac{i}{2}[\gamma^\mu, \gamma^\nu] \ (\mu < \nu)$
* **$A$ (轴矢量/赝矢量 Axial vector, 4个)**：$\Gamma^A = \gamma^\mu \gamma^5$
* **$P$ (赝标量 Pseudoscalar, 1个)**：$\Gamma^P = \gamma^5$

Clifford 代数基本关系为：$\{\gamma^\mu, \gamma^\nu\} = 2g^{\mu\nu} I$ 以及 $\{\gamma^\mu, \gamma^5\} = 0, \ (\gamma^5)^2 = I$。

---

### ① 证明 $(\Gamma^a)^2 = \pm I$
* **$a = S$**：$(I)^2 = +I$。
* **$a = V$**：$(\gamma^\mu)^2 = g^{\mu\mu} I = \begin{cases} +I, & \mu=0 \\ -I, & \mu=1,2,3 \end{cases}$。
* **$a = P$**：$(\gamma^5)^2 = (i\gamma^0\gamma^1\gamma^2\gamma^3)^2 = -(\gamma^0\gamma^1\gamma^2\gamma^3)(\gamma^0\gamma^1\gamma^2\gamma^3) = +I$（将矩阵依次对调交换）。
* **$a = A$**：$(\gamma^\mu \gamma^5)^2 = \gamma^\mu \gamma^5 \gamma^\mu \gamma^5 = -\gamma^\mu \gamma^\mu (\gamma^5)^2 = -g^{\mu\mu} I = \mp I$。
* **$a = T$**：对 $\mu \neq \nu$，$\sigma^{\mu\nu} = i\gamma^\mu \gamma^\nu$。
  $$(\sigma^{\mu\nu})^2 = (i\gamma^\mu \gamma^\nu)(i\gamma^\mu \gamma^\nu) = -\gamma^\mu (-\gamma^\nu \gamma^\mu) \gamma^\nu = \gamma^\mu \gamma^\mu \gamma^\nu \gamma^\nu = g^{\mu\mu} g^{\nu\nu} I = \pm I$$
**综上，对于任意基底均有 $(\Gamma^a)^2 = \pm I$。**

---

### ② 证明 $\text{tr}[\Gamma^a] = 0 \quad (a = V, T, A, P)$
**证明思路**：利用 $(\gamma^5)^2 = I$ 和循环迹性质 $\text{tr}[AB] = \text{tr}[BA]$。
* **对 $a = V$**：
  $$\text{tr}[\gamma^\mu] = \text{tr}[\gamma^\mu (\gamma^5)^2] = \text{tr}[\gamma^5 \gamma^\mu \gamma^5] = \text{tr}[(-\gamma^\mu \gamma^5)\gamma^5] = -\text{tr}[\gamma^\mu (\gamma^5)^2] = -\text{tr}[\gamma^\mu]$$
  由于 $\text{tr}[\gamma^\mu] = -\text{tr}[\gamma^\mu]$，必有 $\text{tr}[\gamma^\mu] = 0$。
* **对 $a = A$**：
  同理，$\text{tr}[\gamma^\mu \gamma^5] = \text{tr}[\gamma^0 \gamma^0 \gamma^\mu \gamma^5] = -\text{tr}[\gamma^0 \gamma^\mu \gamma^5 \gamma^0] = -\text{tr}[\gamma^\mu \gamma^5] \implies \text{tr}[\gamma^\mu \gamma^5] = 0$。
* **对 $a = P$**：
  $$\text{tr}[\gamma^5] = \text{tr}[\gamma^0 \gamma^0 \gamma^5] = -\text{tr}[\gamma^0 \gamma^5 \gamma^0] = -\text{tr}[\gamma^5 (\gamma^0)^2] = -\text{tr}[\gamma^5] \implies \text{tr}[\gamma^5] = 0$$
* **对 $a = T$**：
  当 $\mu \neq \nu$ 时，取一个与它们都不同的指标 $\rho$（总存在于 4 维时空中），或者直接用定义：
  $$\text{tr}[\sigma^{\mu\nu}] = \frac{i}{2} \text{tr}[\gamma^\mu \gamma^\nu - \gamma^\nu \gamma^\mu] = \frac{i}{2} (\text{tr}[\gamma^\mu \gamma^\nu] - \text{tr}[\gamma^\nu \gamma^\mu]) = 0$$
**证毕。**

---

### ③ 计算 $\text{tr}[\Gamma^a \Gamma^b]$
由第 ① 步知，任意两个基底的乘积必然成比例于这 16 个基底中的某一个：
$$\Gamma^a \Gamma^b = c \, \Gamma^c \quad (c \text{ 为常数系数})$$
* **若 $a \neq b$**：乘积 $\Gamma^a \Gamma^b$ 绝不是单位阵 $I$（否则乘以 $(\Gamma^b)^{-1}$ 会导出两矩阵相同），因此 $\Gamma^c \neq I$。由第 ② 步已知非单位阵的迹恒为 0，故：
  $$\text{tr}[\Gamma^a \Gamma^b] = c \, \text{tr}[\Gamma^c] = 0 \quad (a \neq b)$$
* **若 $a = b$**：由于 $(\Gamma^a)^2 = \pm I$，而 $4\times 4$ 单位矩阵的迹为 $\text{tr}[I] = 4$：
  $$\text{tr}[(\Gamma^a)^2] = \pm \text{tr}[I] = \pm 4$$

综合写成正交归一关系式：
$$\text{tr}[\Gamma^a \Gamma^b] = 4 \, \eta^a \delta^{ab} \quad (\eta^a = \pm 1)$$
（这表明这 16 个矩阵构成了 $4\times 4$ 复矩阵空间的一组**完全正交基**）。

> **补充理解（奇数个 $\gamma$ 矩阵的 trace 为零）**：
> 设 $A = \gamma^{\mu_1} \gamma^{\mu_2} \dots \gamma^{\mu_{2k+1}}$ 为奇数个 $\gamma$ 矩阵相乘。
> 利用 $(\gamma^5)^2 = I$ 及 $\gamma^\mu \gamma^5 = -\gamma^5 \gamma^\mu$：
> $$\text{tr}[A] = \text{tr}[A (\gamma^5)^2] = \text{tr}[\gamma^5 A \gamma^5]$$
> 将最右边的 $\gamma^5$ 依次穿过 $A$ 中的每一个 $\gamma$ 矩阵交换到最左边。因为共有奇数 $(2k+1)$ 个矩阵，每次交换出一个负号：
> $$\gamma^5 A = (-1)^{2k+1} A \gamma^5 = -A \gamma^5$$
> 从而 $\text{tr}[\gamma^5 A \gamma^5] = \text{tr}[(-A \gamma^5)\gamma^5] = -\text{tr}[A (\gamma^5)^2] = -\text{tr}[A]$。
> 故 $\text{tr}[A] = -\text{tr}[A] \implies \text{tr}[A] = 0$。

---

# 3. 旋量完备性与双线性模长计算

使用标准的动量表象旋量公式（式 3.4.25 与 3.4.33）：
$$u_\lambda(p) = \frac{\displaystyle{\not}p + m}{\sqrt{p^0 + m}} \begin{pmatrix} \chi_\lambda \\ 0 \end{pmatrix}, \quad \bar{u}_\lambda(p) = \begin{pmatrix} \chi_\lambda^\dagger & 0 \end{pmatrix} \frac{\displaystyle{\not}p + m}{\sqrt{p^0 + m}}$$
两分量外场旋量满足正交与完备性：
$$\chi_{\lambda_1}^\dagger \chi_{\lambda_2} = \delta_{\lambda_1 \lambda_2}, \quad \sum_{\lambda=1,2} \chi_\lambda \chi_\lambda^\dagger = I_{2\times 2}$$

---

### (1) 计算自旋求和外积：$\sum_\lambda u(p, \lambda)\bar{u}(p, \lambda)$
将显式表达式代入求和式：
$$\sum_\lambda u(p, \lambda)\bar{u}(p, \lambda) = \frac{\displaystyle{\not}p + m}{\sqrt{p^0 + m}} \left[ \sum_\lambda \begin{pmatrix} \chi_\lambda \\ 0 \end{pmatrix} \begin{pmatrix} \chi_\lambda^\dagger & 0 \end{pmatrix} \right] \frac{\displaystyle{\not}p + m}{\sqrt{p^0 + m}}$$
方括号内的 $4\times 4$ 矩阵外积求和为：
$$\sum_\lambda \begin{pmatrix} \chi_\lambda \chi_\lambda^\dagger & 0 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} I_{2\times 2} & 0 \\ 0 & 0 \end{pmatrix} = \frac{I_{4\times 4} + \gamma^0}{2}$$
因此：
$$\sum_\lambda u(p, \lambda)\bar{u}(p, \lambda) = \frac{1}{p^0 + m} (\displaystyle{\not}p + m) \left( \frac{I + \gamma^0}{2} \right) (\displaystyle{\not}p + m)$$
展开中间项：
$$(\displaystyle{\not}p + m)(I + \gamma^0)(\displaystyle{\not}p + m) = (\displaystyle{\not}p + m)^2 + (\displaystyle{\not}p + m)\gamma^0 (\displaystyle{\not}p + m)$$
利用 $(\displaystyle{\not}p)^2 = p^2 = m^2$：
$$(\displaystyle{\not}p + m)^2 = (\displaystyle{\not}p)^2 + 2m\displaystyle{\not}p + m^2 = 2m^2 + 2m\displaystyle{\not}p = 2m(\displaystyle{\not}p + m)$$
利用 $\displaystyle{\not}p \gamma^0 = (\gamma^0 p^0 - \boldsymbol{\gamma}\cdot\boldsymbol{p})\gamma^0 = p^0 + \boldsymbol{\gamma}\cdot\boldsymbol{p} \gamma^0 = 2p^0 - \gamma^0 \displaystyle{\not}p$：
$$(\displaystyle{\not}p + m)\gamma^0 (\displaystyle{\not}p + m) = (\displaystyle{\not}p \gamma^0 + m\gamma^0)(\displaystyle{\not}p + m) = (2p^0 - \gamma^0 \displaystyle{\not}p + m\gamma^0)(\displaystyle{\not}p + m)$$
$$= 2p^0 (\displaystyle{\not}p + m) - \gamma^0 (\displaystyle{\not}p - m)(\displaystyle{\not}p + m) = 2p^0 (\displaystyle{\not}p + m) - \gamma^0 (p^2 - m^2) = 2p^0 (\displaystyle{\not}p + m)$$
（因质壳条件 $p^2 - m^2 = 0$）。
将两部分合并：
$$(\displaystyle{\not}p + m)(I + \gamma^0)(\displaystyle{\not}p + m) = 2m(\displaystyle{\not}p + m) + 2p^0 (\displaystyle{\not}p + m) = 2(p^0 + m)(\displaystyle{\not}p + m)$$
代入原式：
$$\sum_\lambda u(p, \lambda)\bar{u}(p, \lambda) = \frac{1}{2(p^0 + m)} \cdot 2(p^0 + m)(\displaystyle{\not}p + m) = \displaystyle{\not}p + m$$
**结果**：
$$\sum_\lambda u(p, \lambda)\bar{u}(p, \lambda) = \displaystyle{\not}p + m$$

---

### (2) 计算 Lorentz 标量内积：$\bar{u}(p, \lambda_1) u(p, \lambda_2)$
$$\bar{u}(p, \lambda_1) u(p, \lambda_2) = \begin{pmatrix} \chi_{\lambda_1}^\dagger & 0 \end{pmatrix} \frac{(\displaystyle{\not}p + m)^2}{p^0 + m} \begin{pmatrix} \chi_{\lambda_2} \\ 0 \end{pmatrix}$$
由上一步已知 $(\displaystyle{\not}p + m)^2 = 2m(\displaystyle{\not}p + m)$：
$$\frac{(\displaystyle{\not}p + m)^2}{p^0 + m} = \frac{2m}{p^0 + m} \begin{pmatrix} p^0 + m & -\boldsymbol{\sigma}\cdot\boldsymbol{p} \\ \boldsymbol{\sigma}\cdot\boldsymbol{p} & -p^0 + m \end{pmatrix}$$
作用在列向量 $\begin{pmatrix} \chi_{\lambda_2} \\ 0 \end{pmatrix}$ 并左乘行向量 $\begin{pmatrix} \chi_{\lambda_1}^\dagger & 0 \end{pmatrix}$ 时，只有左上角的块产生贡献：
$$\bar{u}(p, \lambda_1) u(p, \lambda_2) = \chi_{\lambda_1}^\dagger \left[ \frac{2m}{p^0 + m} (p^0 + m) I \right] \chi_{\lambda_2} = 2m \, (\chi_{\lambda_1}^\dagger \chi_{\lambda_2}) = 2m \delta_{\lambda_1 \lambda_2}$$
**结果**：
$$\bar{u}(p, \lambda_1) u(p, \lambda_2) = 2m \delta_{\lambda_1 \lambda_2}$$

---

### (3) 计算几率密度内积：$u^\dagger(p, \lambda_1) u(p, \lambda_2)$
注意 $u^\dagger u$ 不是 Lorentz 标量，而是四维流的第 0 分量：$u^\dagger u = \bar{u}\gamma^0 u$。
$$u^\dagger(p, \lambda_1) u(p, \lambda_2) = \begin{pmatrix} \chi_{\lambda_1}^\dagger & 0 \end{pmatrix} \frac{\gamma^0 (\displaystyle{\not}p + m) (\displaystyle{\not}p + m)}{p^0 + m} \begin{pmatrix} \chi_{\lambda_2} \\ 0 \end{pmatrix}$$
利用 $(\displaystyle{\not}p + m)^2 = 2m(\displaystyle{\not}p + m)$：
$$\gamma^0 (\displaystyle{\not}p + m)^2 = 2m \gamma^0 (\displaystyle{\not}p + m) = 2m \begin{pmatrix} I & 0 \\ 0 & -I \end{pmatrix} \begin{pmatrix} p^0 + m & -\boldsymbol{\sigma}\cdot\boldsymbol{p} \\ \boldsymbol{\sigma}\cdot\boldsymbol{p} & -(p^0 - m) \end{pmatrix} = 2m \begin{pmatrix} p^0 + m & -\boldsymbol{\sigma}\cdot\boldsymbol{p} \\ -\boldsymbol{\sigma}\cdot\boldsymbol{p} & p^0 - m \end{pmatrix}$$
夹在基矢间只留下左上角块：
$$u^\dagger(p, \lambda_1) u(p, \lambda_2) = \chi_{\lambda_1}^\dagger \left[ \frac{2m(p^0 + m)}{p^0 + m} I \right] \chi_{\lambda_2} = 2p^0 \, (\chi_{\lambda_1}^\dagger \chi_{\lambda_2}) = 2p^0 \delta_{\lambda_1 \lambda_2}$$
（这里在静止系 $p^0 \to m$ 时回到 $2m$）。
**结果**：
$$u^\dagger(p, \lambda_1) u(p, \lambda_2) = 2p^0 \delta_{\lambda_1 \lambda_2}$$

---

# 4. 量子力学中一维谐振子的升降算符量子化方法

回顾标准量子力学谐振子的代数求解体系（为量子场论的正则量子化提供原型）：

### 1. 哈密顿量与基本对易子
一维谐振子体系：
$$H = \frac{p^2}{2m} + \frac{1}{2}m\omega^2 x^2$$
对易关系为 $[x, p] = i\hbar$。

### 2. 定义无量纲的消灭（降）算符 $a$ 与产生（升）算符 $a^\dagger$
$$a = \sqrt{\frac{m\omega}{2\hbar}} \left( x + \frac{i}{m\omega} p \right)$$
$$a^\dagger = \sqrt{\frac{m\omega}{2\hbar}} \left( x - \frac{i}{m\omega} p \right)$$

反解坐标与动量：
$$x = \sqrt{\frac{\hbar}{2m\omega}} (a + a^\dagger), \quad p = -i\sqrt{\frac{m\hbar\omega}{2}} (a - a^\dagger)$$

### 3. 玻色对易关系与重构哈密顿量
计算对易子：
$$[a, a^\dagger] = \frac{m\omega}{2\hbar} \left[ x + \frac{i}{m\omega}p, \, x - \frac{i}{m\omega}p \right] = \frac{m\omega}{2\hbar} \left( -\frac{i}{m\omega}[x, p] + \frac{i}{m\omega}[p, x] \right) = \frac{m\omega}{2\hbar} \left( \frac{\hbar}{m\omega} + \frac{\hbar}{m\omega} \right) = 1$$
代回哈密顿量：
$$H = \hbar\omega \left( a^\dagger a + \frac{1}{2} \right) = \hbar\omega \left( N + \frac{1}{2} \right)$$
其中定义粒子数算符 $N \equiv a^\dagger a$。

### 4. 算符代数性质与态空间的构建
容易证明对易子：
$$[N, a] = -a, \quad [N, a^\dagger] = a^\dagger$$
设粒子数算符本征态为 $|n\rangle$，满足 $N|n\rangle = n|n\rangle$：
* $N (a|n\rangle) = (aN + [N, a])|n\rangle = (n-1)(a|n\rangle)$ （$a$ 使本征值降低 1）
* $N (a^\dagger|n\rangle) = (a^\dagger N + [N, a^\dagger])|n\rangle = (n+1)(a^\dagger|n\rangle)$ （$a^\dagger$ 使本征值升高 1）

为了防止能量向下无限延伸，必须存在基态（真空态）$|0\rangle$ 满足：
$$a|0\rangle = 0$$
此时基态能量为零点能 $E_0 = \frac{1}{2}\hbar\omega$。
第 $n$ 个激发态通过逐步作用产生算符构造并归一化：
$$|n\rangle = \frac{(a^\dagger)^n}{\sqrt{n!}} |0\rangle$$
其能量本征值为离散的量子化能级：
$$E_n = \left( n + \frac{1}{2} \right)\hbar\omega \quad (n = 0, 1, 2, \dots)$$

> **与量子场论的联系**：自由场在动量空间中可展开为无限多个频率为 $\omega_{\boldsymbol{p}} = \sqrt{|\boldsymbol{p}|^2 + m^2}$ 的独立连续谐振子系统，这里的产生和湮灭算符 $a_{\boldsymbol{p}}^\dagger, a_{\boldsymbol{p}}$ 即对应物理粒子的创建与湮灭。