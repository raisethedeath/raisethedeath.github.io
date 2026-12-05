这三张幻灯片展示了量子力学中一个非常经典且重要的推导：**从相对论性的狄拉克方程（Dirac equation）出发，取其非相对论极限，从而自然地推导出泡利方程（Pauli equation），并揭示了电子“自旋”以及自旋-磁场相互作用的相对论起源。**

下面我将规范化并详细解析这一推导过程的每一步。

---

### 前提与符号约定
*   $\psi$ 是四分量旋量（bispinor），由两个二分量旋量组成：$\psi = \begin{pmatrix} \tilde{\varphi} \\ \tilde{\chi} \end{pmatrix}$。
*   $\boldsymbol{\sigma} = (\sigma_x, \sigma_y, \sigma_z)$ 是泡利矩阵向量。
*   $\hat{\mathbf{p}} = -i\hbar\nabla$ 是动量算符。
*   $e$ 是粒子的电荷（注意：对于电子 $e < 0$）。
*   $\mathbf{A}, \Phi$ 分别是电磁场的矢量势和标量势。
*   定义**机械动量（或规范协变动量）**：$\hat{\boldsymbol{\pi}} = \hat{\mathbf{p}} - \frac{e}{c}\mathbf{A}$。

---

### 第一步：狄拉克方程的分块表示与提取静止质量项 (图1)

含电磁场的狄拉克方程为：
$$
 \hat{H}_D \psi = (c \boldsymbol{\alpha} \cdot \hat{\mathbf{p}} + \beta mc^2 + e\Phi)\psi 
$$
利用泡利矩阵的表示，将 $\boldsymbol{\alpha}$ 和 $\beta$ 展开，并代入二分量的形式，可写为：
$$
 i\hbar\partial_t \begin{pmatrix} \tilde{\varphi} \\ \tilde{\chi} \end{pmatrix} = c \begin{pmatrix} (\boldsymbol{\sigma} \cdot \hat{\boldsymbol{\pi}})\tilde{\chi} \\ (\boldsymbol{\sigma} \cdot \hat{\boldsymbol{\pi}})\tilde{\varphi} \end{pmatrix} + e\Phi \begin{pmatrix} \tilde{\varphi} \\ \tilde{\chi} \end{pmatrix} + mc^2 \begin{pmatrix} \tilde{\varphi} \\ -\tilde{\chi} \end{pmatrix} 
$$

**非相对论极限的处理：**
在非相对论极限下，系统的总能量主要由静止质量能量主导。我们提取出随时间快速振荡的静止质量相因子，令：
$$
 \begin{pmatrix} \tilde{\varphi} \\ \tilde{\chi} \end{pmatrix} = e^{-\frac{imc^2}{\hbar}t} \begin{pmatrix} \varphi \\ \chi \end{pmatrix} 
$$
将其代入上述方程。注意到 $i\hbar\partial_t \left( e^{-\frac{imc^2}{\hbar}t} \varphi \right) = e^{-\frac{imc^2}{\hbar}t} (i\hbar\partial_t \varphi + mc^2 \varphi)$。
静止质量项 $mc^2 \varphi$ 与方程右边的 $mc^2 \tilde{\varphi}$ 刚好抵消。整理后得到关于 $\varphi$ 和 $\chi$ 的耦合方程组：
$$
 i\hbar\partial_t \begin{pmatrix} \varphi \\ \chi \end{pmatrix} = c \begin{pmatrix} (\boldsymbol{\sigma} \cdot \hat{\boldsymbol{\pi}})\chi \\ (\boldsymbol{\sigma} \cdot \hat{\boldsymbol{\pi}})\varphi \end{pmatrix} + e\Phi \begin{pmatrix} \varphi \\ \chi \end{pmatrix} - 2mc^2 \begin{pmatrix} 0 \\ \chi \end{pmatrix} 
$$

---

### 第二步：求解小分量 $\chi$ 并代入大分量方程 (图2)

分离上述矩阵方程：
*   上分量：$i\hbar\partial_t \varphi = c(\boldsymbol{\sigma} \cdot \hat{\boldsymbol{\pi}})\chi + e\Phi \varphi$
*   下分量：$i\hbar\partial_t \chi = c(\boldsymbol{\sigma} \cdot \hat{\boldsymbol{\pi}})\varphi + e\Phi \chi - 2mc^2 \chi$

**近似处理：**
在下分量的方程中，非相对论极限下，动能和电磁势能都远小于静止质量能。因此，左边的时间导数项 $i\hbar\partial_t \chi$ 和势能项 $e\Phi \chi$ 相对项 $2mc^2 \chi$ 来说非常微小，可以忽略。得到近似关系：
$$
 0 \approx c(\boldsymbol{\sigma} \cdot \hat{\boldsymbol{\pi}})\varphi - 2mc^2 \chi \quad \implies \quad \chi \approx \frac{\boldsymbol{\sigma} \cdot \hat{\boldsymbol{\pi}}}{2mc} \varphi 
$$
*物理意义：这说明小分量 $\chi$ 比大分量 $\varphi$ 小约 $v/c$ 的量级。*

将 $\chi$ 的表达式代回上分量方程，得到只含 $\varphi$ 的方程：
$$
 i\hbar\partial_t \varphi = \frac{1}{2m} (\boldsymbol{\sigma} \cdot \hat{\boldsymbol{\pi}})(\boldsymbol{\sigma} \cdot \hat{\boldsymbol{\pi}}) \varphi + e\Phi \varphi 
$$

---

### 第三步：利用泡利矩阵恒等式展开动能项 (图2)

利用泡利矩阵的基本恒等式：
$$
 \sigma^i \sigma^j = \delta_{ij} + i\varepsilon^{ijk}\sigma^k 
$$
对于任意两个矢量算符 $A$ 和 $B$，有：
$$
 (\boldsymbol{\sigma} \cdot \mathbf{A})(\boldsymbol{\sigma} \cdot \mathbf{B}) = \mathbf{A} \cdot \mathbf{B} + i\boldsymbol{\sigma} \cdot (\mathbf{A} \times \mathbf{B}) 
$$
将 $\hat{\boldsymbol{\pi}}$ 代入，有：
$$
 (\boldsymbol{\sigma} \cdot \hat{\boldsymbol{\pi}})^2 = \hat{\boldsymbol{\pi}}^2 + i\boldsymbol{\sigma} \cdot (\hat{\boldsymbol{\pi}} \times \hat{\boldsymbol{\pi}}) 
$$
这里的难点在于计算叉乘项 $(\hat{\boldsymbol{\pi}} \times \hat{\boldsymbol{\pi}})$。因为 $\hat{\boldsymbol{\pi}}$ 包含空间导数算符和依赖于空间坐标的矢量势 $\mathbf{A}$，它们不对易。

---

### 第四步：计算叉乘项与磁场项的浮现 (图3)

计算 $(\hat{\boldsymbol{\pi}} \times \hat{\boldsymbol{\pi}})^i \varphi$。利用分量形式及爱因斯坦求和约定：
$$
 (\hat{\boldsymbol{\pi}} \times \hat{\boldsymbol{\pi}})^i \varphi = \varepsilon^{ijk} \hat{\pi}^j \hat{\pi}^k \varphi 
$$
代入 $\hat{\pi}^j = -i\hbar\partial_j - \frac{e}{c}A^j$：
$$
 = \varepsilon^{ijk} \left(-i\hbar\partial_j - \frac{e}{c}A^j\right)\left(-i\hbar\partial_k - \frac{e}{c}A^k\right)\varphi 
$$
展开后，包含纯导数 $\partial_j\partial_k$ 的项和纯势能 $A^jA^k$ 的项，由于 $\varepsilon^{ijk}$ 的反对称性（交换 $j,k$ 变号）以及偏导数和势能的对称性，这些项求和为零。只留下交叉项：
$$
 = \varepsilon^{ijk} \left[ -i\hbar\left(-\frac{e}{c}\right)(\partial_j A^k) - i\hbar\left(-\frac{e}{c}\right)A^k \partial_j \right] \varphi 
$$
化简并将 $A^k \partial_j \varphi$ 利用分部积分/导数乘积法则处理（或者利用反对称性将导数转移到 $A^k$ 上），最终得到：
$$
 = \frac{i\hbar e}{c} \varepsilon^{ijk} (\partial_j A^k) \varphi 
$$
根据磁场定义 $\mathbf{B} = \nabla \times \mathbf{A}$，即 $B^i = \varepsilon^{ijk} \partial_j A^k$，上式变为：
$$
 (\hat{\boldsymbol{\pi}} \times \hat{\boldsymbol{\pi}})^i \varphi = \frac{i\hbar e}{c} B^i \varphi 
$$

将这个结果代回泡利矩阵恒等式：
$$
 i\boldsymbol{\sigma} \cdot (\hat{\boldsymbol{\pi}} \times \hat{\boldsymbol{\pi}}) = i \sigma_i \left( \frac{i\hbar e}{c} B^i \right) = -\frac{\hbar e}{c} \boldsymbol{\sigma} \cdot \mathbf{B} 
$$

---

### 第五步：最终结果：泡利方程与自旋-磁场耦合

将上述结果代入含 $\varphi$ 的哈密顿量方程中：
$$
 \hat{H}_D \varphi = i\hbar\partial_t \varphi = \left[ \frac{1}{2m} \left(\hat{\mathbf{p}} - \frac{e}{c}\mathbf{A}\right)^2 - \frac{e\hbar}{2mc} \boldsymbol{\sigma} \cdot \mathbf{B} + e\Phi \right] \varphi 
$$

这就是著名的**泡利方程（Pauli Equation）**。

#### 物理意义深度解析（对应图3的底部注释）：
1.  **第一项** $\frac{1}{2m} \left(\hat{\mathbf{p}} - \frac{e}{c}\mathbf{A}\right)^2$：经典的非相对论动能项（包含轨道运动的抗磁性/顺磁性）。
2.  **第三项** $e\Phi$：电场标量势。
3.  **第二项** $-\frac{e\hbar}{2mc} \boldsymbol{\sigma} \cdot \mathbf{B}$：**自旋-磁场相互作用项（塞曼效应 Zeeman effect）**。
    *   定义自旋角动量算符 $\hat{\mathbf{S}} = \frac{\hbar}{2}\boldsymbol{\sigma}$。
    *   该项可写为 $- \boldsymbol{\mu}_s \cdot \mathbf{B}$，其中电子自旋磁矩 $\boldsymbol{\mu}_s = \frac{e}{mc} \hat{\mathbf{S}}$。
    *   引入玻尔磁子 $\mu_B = \frac{|e|\hbar}{2mc}$，可以发现朗德 $g$ 因子（g-factor）自然等于 $2$。

**核心结论：**
正如幻灯片最后指出的，在传统非相对论量子力学中，人们必须**唯象地（phenomenologically）**引入“自旋”角动量，并**人为地（by hand）**乘以一个因子 $2$ 才能使理论符合实验。**而在相对论量子力学（狄拉克方程）中，自旋和 $g=2$ 的磁矩完全是相对论效应自动涌现的必然结果。** 这就是自旋的真正起源。