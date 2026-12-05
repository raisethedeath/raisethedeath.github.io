这里是这两道题目的详细解答与推导过程。

---

# 第一部分：类氢离子的 Klein-Gordon (K-G) 方程求解与能级展开

### 1. 建立 Klein-Gordon 方程
在有心库仑场中，势能为 $V(r) = -\frac{Ze^2}{r}$（高斯单位制）。
最小耦合下，四动量满足 $p^\mu \to p^\mu - \frac{e}{c}A^\mu$，即：
$$i\hbar \frac{\partial}{\partial t} \to i\hbar \frac{\partial}{\partial t} - V(r)$$
静止能为 $mc^2$。稳态解设为 $\psi(\vec{r}, t) = \psi(\vec{r})e^{-iEt/\hbar}$，代入定态 Klein-Gordon 方程：
$$\left[ \left(E + \frac{Ze^2}{r}\right)^2 - c^2 \vec{p}^{\,2} - m^2 c^4 \right] \psi(\vec{r}) = 0$$
利用动量算符 $\vec{p}^{\,2} = -\hbar^2 \nabla^2$，并在球坐标系下将拉普拉斯算子分解为径向与角动量部分：
$$\nabla^2 = \frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2 \frac{\partial}{\partial r}\right) - \frac{\vec{L}^2}{\hbar^2 r^2}$$
令 $\psi(\vec{r}) = R(r) Y_{lm}(\theta, \phi)$，利用 $\vec{L}^2 Y_{lm} = \hbar^2 l(l+1) Y_{lm}$，并将方程两边除以 $\hbar^2 c^2$：
$$\left\{ \frac{1}{r^2}\frac{d}{dr}\left(r^2 \frac{d}{dr}\right) - \frac{l(l+1)}{r^2} + \frac{1}{\hbar^2 c^2}\left[ \left(E + \frac{Ze^2}{r}\right)^2 - m^2 c^4 \right] \right\} R(r) = 0$$

展开方括号：
$$\left(E + \frac{Ze^2}{r}\right)^2 - m^2 c^4 = (E^2 - m^2 c^4) + \frac{2E Ze^2}{r} + \frac{(Ze^2)^2}{r^2}$$
定义无量纲精细结构参数：
$$\gamma \equiv \frac{Ze^2}{\hbar c}$$
方程变为：
$$\left\{ \frac{1}{r^2}\frac{d}{dr}\left(r^2 \frac{d}{dr}\right) - \frac{l(l+1) - \gamma^2}{r^2} + \frac{2E\gamma}{\hbar c \, r} - \frac{m^2 c^4 - E^2}{\hbar^2 c^2} \right\} R(r) = 0$$

---

### 2. 求解径向方程
令 $u(r) = r R(r)$，代入后消去一阶导数：
$$\frac{d^2 u}{dr^2} + \left[ -\frac{m^2 c^4 - E^2}{\hbar^2 c^2} + \frac{2E\gamma}{\hbar c \, r} - \frac{l(l+1) - \gamma^2}{r^2} \right] u = 0$$
为了映射到标准形式，定义等效参数：
1. 渐近衰减参数：$A^2 = \frac{m^2 c^4 - E^2}{\hbar^2 c^2}$ （束缚态满足 $E < mc^2$）
2. 引入无量纲变量 $\rho = 2Ar$
3. 定义参数 $s$ 满足角动量有效离心势项：
   $$s(s+1) = l(l+1) - \gamma^2$$
   取正根（保证 $r \to 0$ 处波函数平方可积）：
   $$\left(s + \frac{1}{2}\right)^2 - \frac{1}{4} = \left(l + \frac{1}{2}\right)^2 - \frac{1}{4} - \gamma^2 \implies s = -\frac{1}{2} + \sqrt{\left(l+\frac{1}{2}\right)^2 - \gamma^2}$$
4. 定义无量纲能量参数：
   $$\lambda_0 = \frac{E\gamma}{\hbar c A} = \frac{E \gamma}{\sqrt{m^2 c^4 - E^2}}$$

以 $\rho$ 为自变量，方程改写为：
$$\frac{d^2 u}{d\rho^2} + \left( -\frac{1}{4} + \frac{\lambda_0}{\rho} - \frac{s(s+1)}{\rho^2} \right) u = 0$$

渐近行为分析：
* 当 $\rho \to \infty$ 时，$u(\rho) \sim e^{-\rho/2}$
* 当 $\rho \to 0$ 时，$u(\rho) \sim \rho^{s+1}$

设解的形式为：
$$u(\rho) = \rho^{s+1} e^{-\rho/2} f(\rho)$$
代入方程可得 $f(\rho)$ 满足合流超几何方程：
$$\rho \frac{d^2 f}{d\rho^2} + (2s + 2 - \rho) \frac{df}{d\rho} - (s + 1 - \lambda_0) f = 0$$
其正则解为合流超几何函数 $F(s + 1 - \lambda_0,\, 2s+2,\, \rho)$。

---

### 3. 截断条件与能量本征值
为使波函数在 $\rho \to \infty$ 处平方可积，合流超几何级数必须截断为多项式，要求参数为非正整数：
$$s + 1 - \lambda_0 = -n_r \quad (n_r = 0, 1, 2, \dots \text{ 为径向量子数})$$
因此：
$$\lambda_0 = n_r + s + 1$$
主量子数定义为 $n = n_r + l + 1$（$n_r = n - l - 1$），记 $\lambda \equiv \lambda_0$：
$$\lambda = n - l - 1 + \frac{1}{2} + \sqrt{\left(l+\frac{1}{2}\right)^2 - \gamma^2} = n - l - 1 + \left[\left(l+\frac{1}{2}\right)^2 - \gamma^2\right]^{1/2}$$

根据 $\lambda = \frac{E\gamma}{\sqrt{m^2 c^4 - E^2}}$，两边平方并解出 $E$：
$$\lambda^2 (m^2 c^4 - E^2) = E^2 \gamma^2 \implies E^2 \left(1 + \frac{\gamma^2}{\lambda^2}\right) = m^2 c^4$$
$$\therefore E = mc^2 \left( 1 + \frac{\gamma^2}{\lambda^2} \right)^{-1/2}$$
**证毕。**

---

### 4. 能量本征值的 Taylor 展开（展开到次领头阶 $\gamma^4$）
首先展开 $\lambda$：
$$\left[\left(l+\frac{1}{2}\right)^2 - \gamma^2\right]^{1/2} = \left(l+\frac{1}{2}\right) \left[ 1 - \frac{\gamma^2}{\left(l+\frac{1}{2}\right)^2} \right]^{1/2} \approx \left(l+\frac{1}{2}\right) - \frac{\gamma^2}{2\left(l+\frac{1}{2}\right)}$$
代入 $\lambda$：
$$\lambda \approx n - \frac{\gamma^2}{2\left(l+\frac{1}{2}\right)}$$
计算 $\frac{1}{\lambda^2}$：
$$\frac{1}{\lambda^2} = \frac{1}{n^2}\left[ 1 - \frac{\gamma^2}{2n\left(l+\frac{1}{2}\right)} \right]^{-2} \approx \frac{1}{n^2} \left[ 1 + \frac{\gamma^2}{n\left(l+\frac{1}{2}\right)} \right]$$
因此：
$$\frac{\gamma^2}{\lambda^2} \approx \frac{\gamma^2}{n^2} + \frac{\gamma^4}{n^3\left(l+\frac{1}{2}\right)}$$

再将能量公式作二项式展开 $(1+x)^{-1/2} \approx 1 - \frac{1}{2}x + \frac{3}{8}x^2$：
$$E \approx mc^2 \left[ 1 - \frac{1}{2}\left( \frac{\gamma^2}{\lambda^2} \right) + \frac{3}{8}\left( \frac{\gamma^2}{\lambda^2} \right)^2 \right]$$
将 $\frac{\gamma^2}{\lambda^2}$ 代入，保留到 $\gamma^4$ 阶：
$$E \approx mc^2 \left[ 1 - \frac{1}{2}\left( \frac{\gamma^2}{n^2} + \frac{\gamma^4}{n^3(l+1/2)} \right) + \frac{3}{8}\left( \frac{\gamma^4}{n^4} \right) \right]$$
$$E \approx mc^2 \left[ 1 - \frac{\gamma^2}{2n^2} - \frac{\gamma^4}{2n^4}\left( \frac{n}{l+1/2} - \frac{3}{4} \right) \right]$$
**证毕。**

> **物理说明**：第一项 $mc^2$ 为静止能；第二项 $-\frac{mc^2 \gamma^2}{2n^2} = -\frac{m(Ze^2)^2}{2\hbar^2 n^2}$ 恰为非相对论玻尔能级；第三项为精细结构修正。由于 Klein-Gordon 描述的是自旋为 0 的粒子，缺少了**电子自旋与自旋-轨道耦合效应**，因此得到的精细结构分裂与真实氢原子光谱不符（真实的电子需由 Dirac 方程描述）。

---

# 第二部分：Dirac 矩阵与角动量代数

设光速 $c=1, \hbar=1$（或显式保留 $\hbar$）：
$$H = \vec{\alpha}\cdot\vec{p} + \beta m = \alpha_j p_j + \beta m$$
$$\vec{L} = \vec{r}\times\vec{p}, \quad L_i = \varepsilon_{ijk} r_j p_k$$
$$\vec{S} = -\frac{i}{4} \vec{\alpha}\times\vec{\alpha} \quad \implies \quad S_i = -\frac{i}{4} \varepsilon_{ijk} \alpha_j \alpha_k$$

利用标准 Dirac 矩阵性质：
$$\{\alpha_i, \alpha_j\} = 2\delta_{ij}, \quad \{\alpha_i, \beta\} = 0, \quad \beta^2 = 1, \quad \alpha_i \alpha_j = \delta_{ij} + i\Sigma_k \varepsilon_{ijk}$$
其中 $\vec{\Sigma} = \begin{pmatrix} \vec{\sigma} & 0 \\ 0 & \vec{\sigma} \end{pmatrix}$，注意有：
$$S_i = -\frac{i}{4}\varepsilon_{ijk} \alpha_j \alpha_k = -\frac{i}{4}\varepsilon_{ijk} (i\varepsilon_{jkm}\Sigma_m) = \frac{1}{4} (2\delta_{im}\Sigma_m) = \frac{1}{2}\Sigma_i = \frac{1}{2}\begin{pmatrix} \sigma_i & 0 \\ 0 & \sigma_i \end{pmatrix}$$

---

### 证明 (a)：$[ \vec{L}, H ] \neq 0$ 且 $[ \vec{L}+\vec{S}, H ] = 0$

#### 1. 计算 $[L_i, H]$
由于 $[L_i, \beta m] = 0$，只需计算与 $\vec{\alpha}\cdot\vec{p}$ 的对易子：
$$[L_i, H] = [L_i, \alpha_k p_k] = \alpha_k [L_i, p_k]$$
根据量子力学基本对易关系 $[r_a, p_b] = i\hbar \delta_{ab}$：
$$[L_i, p_k] = [\varepsilon_{iab} r_a p_b, p_k] = \varepsilon_{iab}[r_a, p_k]p_b = i\hbar \varepsilon_{ikb} p_b = i\hbar (\vec{p}\times\hat{e}_i)_k \implies [\vec{L}, \vec{p}] = i\hbar \vec{p}$$
代入得到：
$$[L_i, H] = \alpha_k (i\hbar \varepsilon_{ikj} p_j) = i\hbar (\vec{\alpha}\times\vec{p})_i \neq 0$$
向量形式为：
$$[\vec{L}, H] = i\hbar (\vec{\alpha} \times \vec{p}) \neq 0$$

#### 2. 计算 $[S_i, H]$
由于 $S_i = \frac{1}{2}\Sigma_i$，且 $\Sigma_i$ 与坐标和动量 $\vec{p}$ 对易，又与 $\beta$ 对易：
$$\beta = \begin{pmatrix} I & 0 \\ 0 & -I \end{pmatrix}, \quad \Sigma_i = \begin{pmatrix} \sigma_i & 0 \\ 0 & \sigma_i \end{pmatrix} \implies [\Sigma_i, \beta] = 0$$
因此只需计算 $[\Sigma_i, \vec{\alpha}\cdot\vec{p}]$：
$$[S_i, H] = [S_i, \alpha_j] p_j = \frac{1}{2} [\Sigma_i, \alpha_j] p_j$$
利用矩阵乘法：
$$\Sigma_i \alpha_j = \begin{pmatrix} \sigma_i & 0 \\ 0 & \sigma_i \end{pmatrix}\begin{pmatrix} 0 & \sigma_j \\ \sigma_j & 0 \end{pmatrix} = \begin{pmatrix} 0 & \sigma_i \sigma_j \\ \sigma_i \sigma_j & 0 \end{pmatrix}$$
$$\alpha_j \Sigma_i = \begin{pmatrix} 0 & \sigma_j \\ \sigma_j & 0 \end{pmatrix}\begin{pmatrix} \sigma_i & 0 \\ 0 & \sigma_i \end{pmatrix} = \begin{pmatrix} 0 & \sigma_j \sigma_i \\ \sigma_j \sigma_i & 0 \end{pmatrix}$$
因此：
$$[\Sigma_i, \alpha_j] = \begin{pmatrix} 0 & [\sigma_i, \sigma_j] \\ [\sigma_i, \sigma_j] & 0 \end{pmatrix} = 2i\varepsilon_{ijk}\begin{pmatrix} 0 & \sigma_k \\ \sigma_k & 0 \end{pmatrix} = 2i\varepsilon_{ijk}\alpha_k$$
所以：
$$[S_i, H] = \frac{1}{2} (2i \varepsilon_{ijk} \alpha_k) p_j = -i\hbar (\vec{\alpha}\times\vec{p})_i$$（恢复 $\hbar$ 时为 $-i\hbar(\vec{\alpha}\times\vec{p})$）

#### 3. 组合
$$[\vec{L} + \vec{S}, H] = [\vec{L}, H] + [\vec{S}, H] = i\hbar(\vec{\alpha}\times\vec{p}) - i\hbar(\vec{\alpha}\times\vec{p}) = 0$$

> **物理含义**：
> 1. 单独的轨道角动量 $\vec{L}$ 与自旋角动量 $\vec{S}$ 都不与哈密顿量对易，说明在相对论性量子力学中，它们**都不是守恒量**（存在内在的自旋-轨道动力学耦合）。
> 2. **总角动量 $\vec{J} = \vec{L} + \vec{S}$ 与哈密顿量对易，是守恒量**。这反映了相对论自由空间（或中心势场）的空间旋转各向同性对称性。

---

### 证明 (b)：$[S^i, S^j] = i \varepsilon^{ijk} S^k$

因为 $S^i = \frac{1}{2}\Sigma_i = \frac{1}{2}\begin{pmatrix} \sigma_i & 0 \\ 0 & \sigma_i \end{pmatrix}$，利用 Pauli 矩阵的代数性质 $[\sigma_i, \sigma_j] = 2i \varepsilon_{ijk}\sigma_k$：
$$[S^i, S^j] = \frac{1}{4} [\Sigma_i, \Sigma_j] = \frac{1}{4} \begin{pmatrix} [\sigma_i, \sigma_j] & 0 \\ 0 & [\sigma_i, \sigma_j] \end{pmatrix} = \frac{1}{4} \begin{pmatrix} 2i\varepsilon_{ijk}\sigma_k & 0 \\ 0 & 2i\varepsilon_{ijk}\sigma_k \end{pmatrix} = i \varepsilon^{ijk} S^k$$
**证毕。**

> **物理含义**：
> 这一对易关系是标准的三维空间旋转群的李代数 $\mathfrak{su}(2)$（或 $\mathfrak{so}(3)$）对易关系。它严格证明了算符 $\vec{S}$ 构成了量子力学中的**角动量算符**，其物理本质是粒子内禀的**自旋角动量**。

---

### 证明 (c)：$\vec{S}^2 = \frac{3}{4}$

计算 $\vec{S}^2$：
$$\vec{S}^2 = S_1^2 + S_2^2 + S_3^2 = \frac{1}{4}(\Sigma_1^2 + \Sigma_2^2 + \Sigma_3^2)$$
对于每个分量：
$$\Sigma_i^2 = \begin{pmatrix} \sigma_i & 0 \\ 0 & \sigma_i \end{pmatrix}^2 = \begin{pmatrix} \sigma_i^2 & 0 \\ 0 & \sigma_i^2 \end{pmatrix} = \begin{pmatrix} I_{2\times 2} & 0 \\ 0 & I_{2\times 2} \end{pmatrix} = I_{4\times 4}$$
因此：
$$\vec{S}^2 = \frac{1}{4} (I + I + I) = \frac{3}{4} I_{4\times 4} = \frac{3}{4}$$
（若显式保留 $\hbar$，则为 $\vec{S}^2 = \frac{3}{4}\hbar^2$）。
**证毕。**

> **物理意义**：
> 按照角动量本征值公式 $\vec{S}^2 = s(s+1)\hbar^2$，令：
> $$s(s+1) = \frac{3}{4} \implies s = \frac{1}{2}$$
> 这表明 Dirac 方程所描述的粒子（如电子）具有**自旋 $s = \frac{1}{2}$**，是标准的自旋 $1/2$ 费米子。