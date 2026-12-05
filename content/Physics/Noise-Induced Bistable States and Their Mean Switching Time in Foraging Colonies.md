本文由 Tommaso Biancalani、Louise Dyson 与 Alan J. McKane 发表于 *Physical Review Letters* **112**, 038101 (2014)，题为《*Noise-Induced Bistable States and Their Mean Switching Time in Foraging Colonies*》（《觅食蚁群中的噪声诱导双稳态及其平均切换时间》），并附有详尽的补充材料（Supplementary Material, SM）。

下面将从**研究背景与核心物理图像**、**微观模型到一维随机微分方程（SDE）的严格推导**、**稳态分布与临界种群规模 $N_c$**、**平均切换时间（MST）的解析求解与边界奇异性分析**、**全图解析与数值模拟对比**以及**实验测量方案与理论局限性**六个方面，对正文与补充材料进行逐公式、逐图片的严谨解析。

---

## 一、 研究背景与核心物理问题

### 1. 传统双稳态 vs. 噪声诱导双稳态（Noise-Induced Bistability）
* **传统双稳态图像**：标准理论通常“自上而下”（top-down）地先建立宏观确定性常微分/差分方程，确定其本身存在两个稳定定态（如双势阱中的布朗粒子），再人为附加（通常是加性的）噪声以诱导系统在两个稳定定态之间发生稀有的跃迁。在这种框架下，噪声**仅负责状态间的切换**，改变噪声强度只会改变系统在各稳态停留的特征时间，而不会改变定态本身的存在性。
* **噪声诱导双稳态图像**：必须采用“自下而上”（bottom-up）的建模逻辑——从微观离散随机过程（反应网络、主方程）出发，在有限系统尺度 $N$ 下展开，同时得到宏观确定性漂移项与正确的内在噪声结构。在这类系统中，**确定性极限（$N \to \infty$）下仅存在唯一的稳定不动点**（单稳态），并不存在双稳态；但在有限种群规模下，由于内在噪声具有**非线性的乘性（multiplicative）结构**（即噪声强度依赖系统状态），噪声在确定性稳定点附近最强、将系统推离该点，而在相空间边界附近最弱，从而**既“构造”了双稳态本身，又驱动了双稳态之间的随机切换**。
* **核心判据——临界系统规模 $N_c$**：由于内在噪声幅值随系统规模 $N$ 增大而按 $N^{-1/2}$ 衰减，这类系统存在一个临界规模 $N_c$：当 $N < N_c$ 时系统呈现双稳态；当 $N > N_c$ 时噪声不足以维持双稳态，系统退化为围绕确定性不动点的单峰分布。

### 2. 跨学科背景与实验可检验性困境
* **生物与社会经济背景**：
  * **蚂蚁觅食实验**（Pasteels & Deneubourg 等 [9,10]）：面对两个完全相同的食物源，蚁群不会平均分配（50%-50%），而是集体偏向其中某一个食物源；经过一段时间后，又会自发切换并集中前往另一个食物源。
  * **跨领域普适性**：Kirman [11] 等人指出，排队选择 [12]、股票市场羊群效应 [13] 等群体系统具有相同的行为，其共同微观机制在于**自催化招募动力学（autocatalytic recruitment）**叠加较慢的自发随机转变。
  * **生化反应原型**：该模型本质上是生化反应中 **Togashi–Kaneko 模型** [4] 的简化版本（正文中文献 [5,6]）。
* **核心痛点与本文突破**：
  * 先前通过稳态分布给出过临界规模 $N_c = 1/\epsilon$（无量纲化后）的表达式，但在真实生物实验（如蚂蚁觅食）中，微观反应速率常数 $r$（自催化招募率）和 $\epsilon$（自发转换率）极难直接测定。
  * **本文的核心贡献**：转向**含时动力学分析**，严格推导出两稳态间**平均切换时间（Mean Switching Time, MST）**随种群规模 $N$ 变化的解析公式（式 (6) 与小规模极限式 (7)）。通过测量不同蚁群规模 $N$ 下的平均切换时间，即可在不知道微观速率 $r,\epsilon$ 的情况下直接拟合出 $\epsilon/r$ 与临界种群规模 $N_c$，从而在实验上证实或证伪“噪声诱导双稳态”假说。

---

## 二、 微观模型与一维随机微分方程（SDE）的严格推导

本部分结合**正文 Eq. (1)–(4)** 与 **SM Eq. (1)–(10)** 进行完整推导。

### 1. 微观反应网络与主方程
设蚁群总数量 $N$ 守恒，前往食物源 1 和 2 的蚂蚁分别记为 $X_1, X_2$，其数量占比为 $x_i = n_i/N$（$i=1,2$，满足 $x_1 + x_2 = 1$）。微观反应包含两类（**正文 Eq. (1)**）：
1. **自催化招募（Autocatalytic recruitment）**：速率常数 $r$
   $$X_1 + X_2 \xrightarrow{r} 2X_1, \qquad X_2 + X_1 \xrightarrow{r} 2X_2$$
2. **自发转换（Spontaneous switching）**：速率常数 $\epsilon$（且招募占主导：$0 < \epsilon \ll r$）
   $$X_2 \xrightarrow{\epsilon} X_1, \qquad X_1 \xrightarrow{\epsilon} X_2$$

依据质量作用定律（mass action），从状态 $(x_1, x_2)$ 跃迁至 $(x_1 \pm \frac{1}{N}, x_2 \mp \frac{1}{N})$ 的转移速率定义为（**正文 Eq. (2) / SM Eq. (1)**）：
$$T_1 \equiv T\left(x_1 + \frac{1}{N}, x_2 - \frac{1}{N} \Big| x_1, x_2\right) = r x_1 x_2 + \epsilon x_2$$
$$T_2 \equiv T\left(x_1 - \frac{1}{N}, x_2 + \frac{1}{N} \Big| x_1, x_2\right) = r x_1 x_2 + \epsilon x_1$$

由此写出概率密度函数 $P(x_1, x_2, t)$ 满足的**主方程（Master Equation）**（**正文 Eq. (3) / SM Eq. (2)**）：
$$\partial_t P(x_1, x_2, t) = \sum_{(x_1' \neq x_1, x_2' \neq x_2)} \left[ T(x_1, x_2 | x_1', x_2') P(x_1', x_2', t) - T(x_1', x_2' | x_1, x_2) P(x_1, x_2, t) \right]$$

### 2. 步长算符与 $1/N$ 展开（Kramers–Moyal 展开）
为了保留乘性噪声项，作者**没有采用 van Kampen 线性噪声近似（LNA）**（LNA 只在确定性轨线附近做线性化，会丢失状态依赖的噪声结构），而是直接对主方程进行 $1/N$ 展开。

定义步长算符（step operators）$\varepsilon_i^\pm$ 及其截断至 $\mathcal{O}(1/N^2)$ 的泰勒展开（**SM Eq. (3)**）：
$$\varepsilon_i^\pm f(x_i) = f\left(x_i \pm \frac{1}{N}\right) \approx \left( 1 \pm \frac{1}{N} \partial_{x_i} + \frac{1}{2N^2} \partial_{x_i}^2 \right) f(x_i)$$

利用步长算符，主方程中的增益项与损失项可改写为（以 $T_1$ 为例，只有当上一状态为 $(x_1 - \frac{1}{N}, x_2 + \frac{1}{N})$ 时才会通过 $T_1$ 跃迁至 $(x_1, x_2)$）：
$$\partial_t P(x_1, x_2, t) = \left[ (\varepsilon_1^- \varepsilon_2^+ - 1) T_1 + (\varepsilon_1^+ \varepsilon_2^- - 1) T_2 \right] P(x_1, x_2, t)$$
将 SM Eq. (3) 代入算符乘积并忽略 $\mathcal{O}(1/N^3)$ 项：
$$\varepsilon_1^- \varepsilon_2^+ - 1 = \left(1 - \frac{1}{N}\partial_{x_1} + \frac{1}{2N^2}\partial_{x_1}^2\right)\left(1 + \frac{1}{N}\partial_{x_2} + \frac{1}{2N^2}\partial_{x_2}^2\right) - 1 = \frac{1}{N}(\partial_{x_2} - \partial_{x_1}) + \frac{1}{2N^2}(\partial_{x_1} - \partial_{x_2})^2 + \mathcal{O}\left(\frac{1}{N^3}\right)$$
同理，$\varepsilon_1^+ \varepsilon_2^- - 1 = \frac{1}{N}(\partial_{x_1} - \partial_{x_2}) + \frac{1}{2N^2}(\partial_{x_1} - \partial_{x_2})^2 + \mathcal{O}(1/N^3)$。由此得到 **SM Eq. (4)**：
$$\partial_t P(x_1, x_2, t) \approx \left[ \frac{1}{N}(\partial_{x_2} - \partial_{x_1}) T_1 + \frac{1}{N}(\partial_{x_1} - \partial_{x_2}) T_2 + \frac{1}{2N^2}(\partial_{x_1} - \partial_{x_2})^2 (T_1 + T_2) \right] P(x_1, x_2, t)$$

### 3. 福克-普朗克方程与等价的 Itô 随机微分方程
对时间进行重标度 $t/N \to t$（即两边同乘 $N$），并代入 $T_1, T_2$ 的表达式，得到福克-普朗克方程（FPE）（**SM Eq. (5)**）：
$$\partial_t P(x_1, x_2, t) = \left[ -\partial_{x_1} \mathcal{A}_1 - \partial_{x_2} \mathcal{A}_2 + \frac{1}{2N} \sum_{i,j=1}^2 \partial_{x_i} \partial_{x_j} \mathcal{B}_{ij} \right] P(x_1, x_2, t)$$
其中漂移矢量与扩散矩阵分别为：
$$\mathcal{A}_1 = T_1 - T_2 = \epsilon(x_2 - x_1) = -\mathcal{A}_2, \qquad \mathcal{B}_{ij} = (T_1 + T_2)(-1)^{i+j} = \left[2r x_1 x_2 + \epsilon(x_1 + x_2)\right](-1)^{i+j}$$

> **数学严谨性注记**：由于扩散矩阵 $\mathcal{B}_{ij}$ 位于二阶偏导数 $\partial_{x_i}\partial_{x_j}$ 内部，根据随机微积分理论，上述 FPE 严格等价于如下 **Itô 型**随机微分方程组（**SM Eq. (6)**）：
$$\dot{x}_1 = \mathcal{A}_1 + \frac{1}{\sqrt{N}} \xi_1, \qquad \dot{x}_2 = \mathcal{A}_2 + \frac{1}{\sqrt{N}} \xi_2, \qquad \langle \xi_i(t)\xi_j(t') \rangle = \mathcal{B}_{ij} \delta(t-t')$$

为了将关联噪声 $\xi_i$ 化为独立标准白噪声 $\eta_j$（满足 $\langle \eta_i(t)\eta_j(t') \rangle = \delta_{ij}\delta(t-t')$），作线性变换 $\xi_i = \sum_{j=1}^2 \mathcal{G}_{ij} \eta_j$。要求 $\mathcal{B} = \mathcal{G}\mathcal{G}^T$，可取：
$$\mathcal{G}_{ij} = (-1)^{i+j+1} \frac{\sqrt{2rx_1x_2 + \epsilon(x_1 + x_2)}}{\sqrt{2}}$$
验证：$(\mathcal{G}\mathcal{G}^T)_{11} = \frac{D}{2}(1+1) = D$，$(\mathcal{G}\mathcal{G}^T)_{12} = \frac{D}{2}(-1-1) = -D$（其中 $D = 2rx_1x_2 + \epsilon(x_1+x_2)$），完全满足 $\mathcal{B} = \mathcal{G}\mathcal{G}^T$。于是 $\xi_1 = -\xi_2 = \sqrt{\frac{D}{2}}(\eta_2 - \eta_1)$，得到 **SM Eq. (7)**：
$$\dot{x}_1 = \epsilon(x_2 - x_1) + \sqrt{\frac{2rx_1x_2 + \epsilon(x_1+x_2)}{2N}} (\eta_2 - \eta_1) = -\dot{x}_2$$

### 4. 变量代换与一维约化方程
引入总和变量 $w = x_1 + x_2$ 与差值变量 $z = x_1 - x_2 \in [-1, 1]$（$z = \pm 1$ 分别对应所有蚂蚁全部选择食物源 1 或食物源 2）。利用恒等式 $4x_1 x_2 = w^2 - z^2$，将 $\dot{x}_1, \dot{x}_2$ 相加与相减，得到 **SM Eq. (8)**：
$$\dot{w} = 0, \qquad \dot{z} = 2\dot{x}_1 = -2\epsilon z + \sqrt{\frac{1}{N}}\sqrt{r(w^2 - z^2) + 2\epsilon w}\, (\eta_2 - \eta_1)$$

接下来进行两步简化：
1. **高斯噪声合并**：由于 $\eta_1, \eta_2$ 独立同分布，其线性组合 $\eta_1 - \eta_2 = \sqrt{2}\eta$（或由对称性 $\eta_2 - \eta_1 = \sqrt{2}\eta$），其中 $\eta$ 为归一化高斯白噪声。
2. **第二次时间重标度**：令 $2\epsilon t \to \tau$（结合前面 $t_{\text{orig}}/N \to t$，总时间尺度变换为 $\tau = \frac{2\epsilon t_{\text{orig}}}{N}$）。导数变换为 $\frac{d}{dt} = 2\epsilon \frac{d}{d\tau}$，而白噪声的 $\delta$ 函数变换满足 $\delta(t-t') = 2\epsilon \delta(\tau-\tau')$，故噪声 $\eta(t) = \sqrt{2\epsilon}\eta(\tau)$（噪声系数按平方根规律缩放）。代入 SM Eq. (8) 并除以 $2\epsilon$，得到 **SM Eq. (9)**：
$$w' = 0, \qquad z' = -z + \sqrt{\frac{r}{N\epsilon}} \sqrt{(w^2 - z^2) + 2\frac{\epsilon}{r}w}\, \eta(\tau)$$
（其中撇号 $'$ 表示对 $\tau$ 求导）。

最后，由于不失一般性可通过重新标度 $\epsilon/r \to \epsilon$ 来**令 $r = 1$**，且蚂蚁总数守恒使得 $w = x_1 + x_2 = 1$，定义临界规模 $N_c \equiv 1/\epsilon$，便得到本文最核心的一维约化随机微分方程（**正文 Eq. (4) / SM Eq. (10)**）：
$$z' = -z + \sqrt{\frac{N_c}{N}} \sqrt{1 + 2\epsilon - z^2}\, \eta(\tau)$$

### 5. 物理机制解析与极限情况
* **确定性极限（$N \to \infty$）**：随机项消失，方程退化为 $\dot{z} = -2\epsilon z$（在原时间尺度下）或 $z' = -z$，仅存在唯一全局稳定不动点 $z^* = 0$（两食物源蚂蚁各占一半）。这与真实随机模拟中的双稳态完全不符。
* **有限 $N$ 下的双稳态起源**：噪声幅值正比于 $\sqrt{1 + 2\epsilon - z^2}$。在确定性稳态 $z^* = 0$ 处，噪声**最强**，把系统推向两侧；而在边界 $z = \pm 1$ 处，噪声强度降至**极小值** $\sqrt{2\epsilon}$，同时确定性回复力 $-z$ 将试图拉回 $z^*$。正是“中心强扩散、边缘弱扩散”的乘性噪声空间异质性，使系统长时间停留在 $z \approx \pm 1$ 附近。
* **与群体遗传学的联系**：当 $\epsilon = 0$ 时，做变量替换 $x = (1+z)/2$，方程 (4) 严格等价于不含突变的 **Wright–Fisher 模型**（存在吸收态）；$\epsilon > 0$ 则对应带有对称突变的 Wright–Fisher 模型。

---

## 三、 稳态分析与临界种群规模 $N_c$（图 1 与图 2 解析）

### 1. 图 1（正文第 2 页）详析：时间序列快照
* **图像内容**：利用 Gillespie 精确随机模拟算法对反应网络 (1) 进行模拟，绘制 $z = x_1 - x_2$ 随重标度时间 $\tau = 2\epsilon t / N$（范围 $[0, 1.4]$）变化的典型时间序列。
* **参数**：$\epsilon = 1/500$（故 $N_c = 500$），$N = 250 < N_c$。
* **物理特征**：系统处于双稳态区域。无论初始条件如何，轨迹迅速演化并稳定在 $z \approx +1$ 或 $z \approx -1$ 附近波动（对应绝大多数蚂蚁选择单一食物源）；在经历一段较长停留后（如 $\tau \approx 0.4, 0.96, 1.13$ 等时刻），系统发生快速反转，切换至另一稳态。注意由于 $\epsilon > 0$，边界 $z = \pm 1$ 并非完全吸收态，自发转换允许轨迹离开边界并受强噪声驱动跨越 $z=0$。

### 2. 稳态概率分布 $P_s(z)$ 的推导（正文 Eq. (5)）
由一维 SDE（正文 Eq. (4)）写出对应的前向福克-普朗克方程（记 $\lambda = N/N_c$）：
$$\partial_\tau P(z, \tau) = -\partial_z \left[ -z P(z, \tau) \right] + \frac{1}{2\lambda} \partial_z^2 \left[ (1 + 2\epsilon - z^2) P(z, \tau) \right] \equiv -\partial_z J(z, \tau)$$
在 $[-1, 1]$ 上取稳态（$\partial_\tau P = 0$）并施加**零通量边界条件** $J(\pm 1) = 0$，即：
$$-z P_s(z) - \frac{1}{2\lambda} \frac{d}{dz} \left[ (1 + 2\epsilon - z^2) P_s(z) \right] = 0$$
令 $Q(z) = (1 + 2\epsilon - z^2) P_s(z)$，则上式化为：
$$\frac{Q'(z)}{Q(z)} = -\frac{2\lambda z}{1 + 2\epsilon - z^2} = \lambda \frac{d}{dz} \ln(1 + 2\epsilon - z^2)$$
积分即得 $Q(z) = \mathcal{C}_0 (1 + 2\epsilon - z^2)^\lambda$，从而得到稳态概率密度函数（**正文 Eq. (5)**）：
$$P_s(z) = \frac{\mathcal{C}_0}{(1 + 2\epsilon - z^2)^{1 - N/N_c}}$$
其中 $\mathcal{C}_0$ 为归一化常数，满足 $\int_{-1}^1 P_s(z) dz = 1$。

### 3. 临界相变与图 2（正文第 3 页）详析
* **临界行为分析**：分布的凹凸性完全由指数 $1 - N/N_c$ 的符号决定：
  * **$N < N_c$**：指数 $> 0$，$P_s(z)$ 在 $z=0$ 处取极小值，向 $z = \pm 1$ 单调递增，呈现 **U 形双峰分布**（注意数学上的发散点在 $\pm\sqrt{1+2\epsilon}$，位于定义域 $[-1,1]$ 之外，故在 $[-1,1]$ 上有限且可归一化）。系统主要驻留在两极附近（噪声诱导双稳态）。
  * **$N = N_c$**：指数 $= 0$，$P_s(z) = 1/2$ 为**完全均匀分布**，标志着相变临界点。
  * **$N > N_c$**：指数 $< 0$，$P_s(z)$ 在 $z=0$ 处取极大值，向两端衰减，呈现**倒 U 形单峰分布**。此时系统退化为以确定性不动点 $z^*=0$ 为中心的涨落，这也是传统线性噪声近似（van Kampen 展开）唯一能捕捉到的区域。
* **图 2 图像内容**：将 Eq. (5) 的理论曲线（实线）与反应网络 (1) 的 Gillespie 模拟归一化直方图（离散符号，模拟总时长 $\tau = 2.5 \times 10^9$）进行对比。参数 $\epsilon = 10^{-3}$（$N_c = 1000$）：
  * $N = 1500 > N_c$（蓝色实线，三角形）：倒 U 形，峰值在 $z=0$（约 $0.63$），边界处趋近于 $0$；
  * $N = N_c = 1000$（红色实线，正方形）：水平直线 $P_s(z) = 0.5$；
  * $N = 500 < N_c$（紫色实线，圆形）：U 形分布，中心凹陷（约 $0.32$），边界处升至约 $0.7$。
  * **结论**：理论公式 (5) 与微观离散模拟在三个区域均高度吻合。

---

## 四、 平均切换时间（MST）的解析推导与边界奇异性分析

为了解决 $N_c$ 难以直接通过微观参数测定的问题，作者计算了系统从稳态 $z = -1$ 出发首次到达另一稳态 $z = 1$ 的平均时间 $\mathcal{T}_\epsilon \equiv \langle T_\epsilon \rangle(-1)$。本节完整还原 **SM Eq. (11)–(32)** 及 **正文 Eq. (6)–(7)** 的推导。

### 1. 后向福克-普朗克方程与平均退出时间方程
设 $G(z, t)$ 为系统从 $z \in [-1, 1]$ 出发、到时刻 $t$（此处 $t$ 代表无量纲时间 $\tau$）仍未离开区间 $[-1, 1]$ 的存活概率（survival probability）。它满足与 SDE (10) 对应的**后向福克-普朗克方程**（**SM Eq. (11)**）：
$$\frac{\partial G}{\partial t} = -z \frac{\partial G}{\partial z} + \frac{1}{2\lambda} (1 - z^2 + 2\epsilon) \frac{\partial^2 G}{\partial z^2}, \qquad \lambda = \frac{N}{N_c}$$
边界条件为：**$z = -1$ 处为反射边界条件（reflecting boundary），$z = 1$ 处为吸收边界条件（absorbing boundary）**。

系统从 $z$ 出发并在时刻 $t$ 到达吸收边界 $z=1$（从而退出区间）的概率密度为 $-\partial_t G(z,t)$。假设 $t \to \infty$ 时 $G(z,t)$ 充分衰减（$\lim_{t\to\infty} t G(z,t) = 0$），分部积分可得平均切换时间（**SM Eq. (12)**）：
$$\langle T_\epsilon \rangle(z) = -\int_0^\infty t \partial_t G(z, t) \, dt = \int_0^\infty G(z, t) \, dt$$
对 SM Eq. (11) 两边关于 $t$ 从 $0$ 到 $\infty$ 积分，利用初始时刻系统必在区间内，即 $G(z,0)=1$、$G(z,\infty)=0$（**SM Eq. (14)**）：
$$\int_0^\infty \partial_t G(z, t) \, dt = -G(z, 0) = -1$$
得到 $\langle T_\epsilon \rangle(z)$ 满足的二阶常微分方程（**SM Eq. (13)**）：
$$\frac{1}{2\lambda} (1 - z^2 + 2\epsilon) \langle T_\epsilon \rangle'' - z \langle T_\epsilon \rangle' + 1 = 0$$

### 2. 两次积分与超几何函数表示
将 SM Eq. (13) 两边同乘积分因子 $2\lambda (1 + 2\epsilon - z^2)^{\lambda - 1}$，左边恰好构成全导数（**SM Eq. (15)**）：
$$\frac{d}{dz} \left( (1 + 2\epsilon - z^2)^\lambda \langle T_\epsilon \rangle' \right) = -2\lambda (1 + 2\epsilon - z^2)^{\lambda - 1}$$

为积分右端，利用二项式级数展开并逐项积分，引入高斯超几何函数 ${}_2F_1$（**SM Eq. (16)**）：
$$I_1(\mu) \equiv \int (1 + 2\epsilon - z^2)^\mu \, dz = (1+2\epsilon)^\mu z \, {}_2F_1\left(\frac{1}{2}, -\mu; \frac{3}{2}; \frac{z^2}{1+2\epsilon}\right)$$
再应用 **Euler 变换** ${}_2F_1(a,b;c;w) = (1-w)^{c-a-b}{}_2F_1(c-a, c-b; c; w)$（其中 $w = \frac{z^2}{1+2\epsilon}$，$c-a-b = 1+\mu$），即得文中形式：
$$I_1(\mu) = \frac{z (1 - z^2 + 2\epsilon)^{1+\mu}}{1 + 2\epsilon} {}_2F_1\left(1, \frac{3}{2}+\mu; \frac{3}{2}; \frac{z^2}{1+2\epsilon}\right)$$
将 $\mu = \lambda - 1$ 代入 SM Eq. (15) 积分一次，两边除以 $(1 + 2\epsilon - z^2)^\lambda$，得（**SM Eq. (17)**）：
$$\langle T_\epsilon \rangle' = -\frac{2\lambda z}{1 + 2\epsilon} {}_2F_1\left(1, \frac{1}{2} + \lambda; \frac{3}{2}; \frac{z^2}{1+2\epsilon}\right) + C_1 (1 + 2\epsilon - z^2)^{-\lambda}$$

对 SM Eq. (17) 再次积分（**SM Eq. (18)**）：
$$\langle T_\epsilon \rangle = I_2 + C_1 I_1(-\lambda) + \mathcal{C}_2$$
* 对于第一项 $I_2$，作变量代换 $u = \frac{z^2}{1+2\epsilon}$（$z\,dz = \frac{1+2\epsilon}{2}du$），利用广义超几何函数积分公式（**SM Eq. (20)**）：
  $$\int u^{\alpha - 1} {}_2F_1(a, b; c; u) \, du = \frac{u^\alpha}{\alpha} {}_3F_2(a, b, \alpha; c, 1+\alpha; u)$$
  取 $\alpha = 1$，得（**SM Eq. (19)**）：
  $$I_2 = -\frac{2\lambda}{1+2\epsilon} \int z \, {}_2F_1\left(1, \frac{1}{2}+\lambda; \frac{3}{2}; \frac{z^2}{1+2\epsilon}\right) dz = -\frac{\lambda z^2}{1+2\epsilon} {}_3F_2\left(1, 1, \frac{1}{2}+\lambda; \frac{3}{2}, 2; \frac{z^2}{1+2\epsilon}\right)$$
* 对于第二项 $C_1 I_1(-\lambda)$，再次逆用 Euler 变换消去 $(1 - \frac{z^2}{1+2\epsilon})^{1-\lambda}$ 因子：
  $$C_1 I_1(-\lambda) = C_1 (1+2\epsilon)^{-\lambda} z \, {}_2F_1\left(\frac{1}{2}, \lambda; \frac{3}{2}; \frac{z^2}{1+2\epsilon}\right)$$
  于是得到通解（**SM Eq. (21)**）：
  $$\langle T_\epsilon \rangle(z) = \mathcal{C}_2 + z \mathcal{C}_1 \, {}_2F_1\left(\frac{1}{2}, \lambda; \frac{3}{2}; \frac{z^2}{1+2\epsilon}\right) - \frac{z^2 \lambda}{1+2\epsilon} {}_3F_2\left(1, 1, \frac{1}{2}+\lambda; \frac{3}{2}, 2; \frac{z^2}{1+2\epsilon}\right)$$

> **【严谨性勘误注记 1】**：SM Eq. (21) 下方文字写为“where $\mathcal{C}_1 = C_1/(1+2\epsilon)$”，这属于作者的一个笔误，准确关系应为 $\mathcal{C}_1 = C_1 (1+2\epsilon)^{-\lambda}$。不过由于 $C_1$ 本身是待定积分常数，且后续完全通过 SM Eq. (24) 直接确定 $\mathcal{C}_1$，此笔误对后续所有公式与最终结果均无任何影响。

### 3. 边界条件定常数与精确解 $\mathcal{T}_\epsilon$
施加吸收与反射边界条件（**SM Eq. (22)**）：
$$\langle T_\epsilon \rangle(z = 1) = 0, \qquad \langle T_\epsilon \rangle'(z = -1) = 0$$
1. 由 $\langle T_\epsilon \rangle(1) = 0$ 直接从 SM Eq. (21) 解出 $\mathcal{C}_2$（**SM Eq. (23)**）：
   $$\mathcal{C}_2 = -\mathcal{C}_1 \, {}_2F_1\left(\frac{1}{2}, \lambda; \frac{3}{2}; \frac{1}{1+2\epsilon}\right) + \frac{\lambda}{1+2\epsilon} {}_3F_2\left(1, 1, \frac{1}{2}+\lambda; \frac{3}{2}, 2; \frac{1}{1+2\epsilon}\right)$$
2. 对 SM Eq. (21) 求导，并再次对 $I_2$ 的导数项使用 Euler 变换 ${}_2F_1(1, \frac{1}{2}+\lambda; \frac{3}{2}; w) = (1-w)^{-\lambda}{}_2F_1(\frac{1}{2}, 1-\lambda; \frac{3}{2}; w)$，提取公因子得（**SM Eq. (24)**）：
   $$\langle T_\epsilon \rangle'(z) = \left(1 - \frac{z^2}{1+2\epsilon}\right)^{-\lambda} \left[ \mathcal{C}_1 - \frac{2\lambda z}{1+2\epsilon} {}_2F_1\left(\frac{1}{2}, 1-\lambda; \frac{3}{2}; \frac{z^2}{1+2\epsilon}\right) \right]$$
   由于 $\epsilon > 0$ 时前置因子 $(1 - \frac{1}{1+2\epsilon})^{-\lambda}$ 在 $z \to -1$ 处有限非零，故反射条件 $\langle T_\epsilon \rangle'(-1) = 0$ 要求方括号内为零，即（**SM Eq. (25)**）：
   $$\mathcal{C}_1 = -\frac{2\lambda}{1+2\epsilon} {}_2F_1\left(\frac{1}{2}, 1-\lambda; \frac{3}{2}; \frac{1}{1+2\epsilon}\right)$$
3. 将 SM Eq. (25) 代入 SM Eq. (23) 得 $\mathcal{C}_2$（**SM Eq. (26)**），随后连同初始位置 $z = -1$ 一并代入 SM Eq. (21)。注意 ${}_3F_2$ 项正好相互抵消，两项含 $\mathcal{C}_1$ 的表达式相加，最终得到**在重标度时间 $\tau$ 下的精确平均切换时间**（**SM Eq. (27) / 正文 Eq. (6)**）：
   $$\mathcal{T}_\epsilon \equiv \langle T_\epsilon \rangle(-1) = \frac{4\lambda}{1+2\epsilon} {}_2F_1\left(\frac{1}{2}, 1-\lambda; \frac{3}{2}; \frac{1}{1+2\epsilon}\right) {}_2F_1\left(\frac{1}{2}, \lambda; \frac{3}{2}; \frac{1}{1+2\epsilon}\right)$$
   （将 $\lambda = N/N_c$ 代回即得正文 Eq. (6)）。

### 4. $\epsilon \to 0$ 极限与 $\mathcal{T}_0$ 的推导
当 $\epsilon \to 0$ 时，超几何函数的自变量 $\frac{1}{1+2\epsilon} \to 1$。使用高斯超几何求和定理（**SM Eq. (29)**）：
$${}_2F_1(a, b; c; 1) = \frac{\Gamma(c)\Gamma(c-a-b)}{\Gamma(c-a)\Gamma(c-b)}, \qquad \text{要求 } \mathrm{Re}(c-a-b) > 0$$
* 对第一项 ${}_2F_1(\frac{1}{2}, 1-\lambda; \frac{3}{2}; 1)$：$c - a - b = \lambda > 0$，恒收敛。
* 对第二项 ${}_2F_1(\frac{1}{2}, \lambda; \frac{3}{2}; 1)$：$c - a - b = 1 - \lambda > 0$，**仅当 $\lambda < 1$（即 $N < N_c$）时收敛**。

代入高斯公式并利用 $\Gamma(3/2) = \frac{\sqrt{\pi}}{2}$、$\Gamma(1) = 1$：
$$\mathcal{T}_0 = 4\lambda \frac{\Gamma\left(\frac{3}{2}\right)^2 \Gamma(\lambda)\Gamma(1-\lambda)}{\Gamma(1)^2 \Gamma\left(\frac{1}{2}+\lambda\right)\Gamma\left(\frac{3}{2}-\lambda\right)} = \pi\lambda \frac{\Gamma(\lambda)\Gamma(1-\lambda)}{\Gamma\left(\frac{1}{2}+\lambda\right)\Gamma\left(\frac{3}{2}-\lambda\right)}$$

> **【严谨性勘误注记 2】**：原文 **SM Eq. (28)** 在印刷时将上式中的所有 $\lambda$ 误印为了 $\lambda/2$（即误写成了 $\frac{\Gamma(\lambda/2)\Gamma(1-\lambda/2)}{\Gamma((\lambda+1)/2)\Gamma((3-\lambda)/2)}$），但紧接着 **SM Eq. (29)** 下方列出的恒等式及最终结果 **SM Eq. (30)** 均是按正确的 $\lambda$ 推导出来的！

具体化简过程如下：利用余元公式 $\Gamma(z)\Gamma(1-z) = \pi \csc(\pi z)$、递推公式 $\Gamma(z+1) = z\Gamma(z)$ 以及 $\csc(z + \pi/2) = \sec(z)$：
* 分子：$\Gamma(\lambda)\Gamma(1-\lambda) = \pi \csc(\pi\lambda)$；
* 分母：$\Gamma\left(\frac{3}{2}-\lambda\right) = \left(\frac{1}{2}-\lambda\right)\Gamma\left(\frac{1}{2}-\lambda\right) = \frac{1-2\lambda}{2}\Gamma\left(1 - \left(\frac{1}{2}+\lambda\right)\right)$，故
  $$\Gamma\left(\frac{1}{2}+\lambda\right)\Gamma\left(\frac{3}{2}-\lambda\right) = \frac{1-2\lambda}{2} \pi \csc\left(\pi\lambda + \frac{\pi}{2}\right) = \frac{1-2\lambda}{2}\pi \sec(\pi\lambda)$$
两者相除，即得 $\epsilon \to 0$ 极限下的平均切换时间（**SM Eq. (30) / 正文 Eq. (7)**）：
$$\mathcal{T}_0 = \pi \frac{2\lambda}{1-2\lambda} \cot(\pi\lambda) = 2\pi \frac{N}{N_c - 2N} \cot\left(\pi \frac{N}{N_c}\right)$$
*注：在 $\lambda = 1/2$（即 $N = N_c/2$）处是可去奇点：$\lim_{\lambda \to 1/2} \frac{\cot(\pi\lambda)}{1-2\lambda} = \frac{\pi}{2}$，故 $\mathcal{T}_0(\lambda=1/2) = \pi^2/2$。*

### 5. 边界分类与 $\lambda \to 1$ 发散及 $\epsilon = 0$ 奇异性的深刻物理原因
* **为何 $\mathcal{T}_0$ 在 $\lambda \to 1$（$N \to N_c$）处发散？**
  对于乘性噪声 SDE，需按 van Kampen 的方法计算三个边界积分 $\mathcal{L}_1, \mathcal{L}_2, \mathcal{L}_3$ 来分类边界。其中第一个积分 $\mathcal{L}_1(z)$（即尺度函数积分，决定随机轨迹能否到达点 $z$）为（**SM Eq. (31)**）：
  $$\mathcal{L}_1(z) = \int_0^z dy \left(1 - \frac{y^2}{1+2\epsilon}\right)^{-\lambda} = z \, {}_2F_1\left(\frac{1}{2}, \lambda; \frac{3}{2}; \frac{z^2}{1+2\epsilon}\right)$$
  > **【严谨性勘误注记 3】**：原文 **SM Eq. (31)** 被积函数的指数漏印了一个负号（印成了 $+\lambda$），而其右侧的 ${}_2F_1$ 表达式及后续发散分析均对应正确的 $-\lambda$ 指数。

  当 $\mathcal{L}_1(z) = \infty$ 时，轨迹无法抵达 $z$，该点被称为**自然排斥边界（natural repulsive boundary）**。
  * 当 $\epsilon = 0$ 且 $\lambda \ge 1$（$N \ge N_c$）时，在 $z=1$ 处 $\frac{z^2}{1+2\epsilon} = 1$，$\int_0^1 (1-y^2)^{-\lambda} dy$ 发散，说明 $z=1$ 不可达，因此从 $z=-1$ 到达 $z=1$ 的平均时间 $\mathcal{T}_0$ 发散；
  * 当 $\epsilon > 0$ 时，奇点 $z = \pm \sqrt{1+2\epsilon}$ 落在区间 $[-1,1]$ 之外，因此对任意 $\lambda$，$z = \pm 1$ 均是可达的，$\mathcal{T}_\epsilon$ 始终有限。
* **若直接从 $\epsilon = 0$ 的方程 (13) 出发如何求解？**
  当 $\epsilon = 0$ 时，SM Eq. (13) 退化为 $\frac{1}{2\lambda}(1-z^2)\langle T_0\rangle'' - z\langle T_0\rangle' + 1 = 0$。在 $z \to -1$ 处最高阶导数系数 $(1-z^2) \to 0$，方程变为**奇异微分方程**。此时反射边界条件必须修正为（**SM Eq. (32)**）：
  $$\langle T_0 \rangle(z = 1) = 0, \qquad \lim_{z \to -1} (1 - z^2) \langle T_0 \rangle'(z) = 0$$
  但由于通解中 $\langle T_0 \rangle' \propto (1-z^2)^{-\lambda}$，在 $\lambda < 1$ 时 $(1-z^2)\langle T_0 \rangle' \propto (1-z^2)^{1-\lambda} \to 0$ 对**任意常数 $\mathcal{C}_1$** 都自动成立，无法用来定解！必须额外施加物理正则性条件——**要求平均切换时间的导数在 $z \to -1$ 处保持有限**（当 $\epsilon > 0$ 时由 SM Eq. (24) 自动满足），方能唯一确定 $\mathcal{C}_1$ 并导出 Eq. (30)。

---

## 五、 全图解析、理论失效机制与实验测定方案（图 3–5）

### 1. 图 3（正文第 3 页）详析：$\mathcal{T}_\epsilon$ 与全随机模拟对比
* **图像内容**：横轴为 $N/N_c \in [0, 1.0]$，纵轴为重标度平均切换时间 $\mathcal{T}_\epsilon$（范围 $0$ 至 $9$）。实线为解析式 (6)，离散符号为 Gillespie 模拟（每个点对 500 次实现取平均）。测试了三组参数：$\epsilon = 1/50$（蓝线/三角形）、$\epsilon = 1/100$（绿线/正方形）、$\epsilon = 1/2000$（红线/圆形）。
* **物理现象与失效机制**：
  1. **大种群区（$N \sim N_c$ 及 $N > N_c$）**：解析式 (6) 与模拟数据高度一致，且切换时间强烈依赖于 $\epsilon$（$\epsilon$ 越小，在 $N \sim N_c$ 附近切换时间越长）。
  2. **小种群区（$N \ll N_c$）**：三组不同 $\epsilon$ 的**模拟数据重合到同一条曲线上**，在 $N \to 0$ 时趋向于非零极限 $\approx 2$（即在 $\tau$ 单位下独立于 $\epsilon$，真实时间 $t = N\tau / (2\epsilon)$ 仍含 $\epsilon$）。相反，**解析式 (6) 在小 $N$ 处失效，随 $N \to 0$ 迅速跌落至 $0$**。
  3. **失效原因**：当 $N$ 很小时，由截断至 $\mathcal{O}(1/N^2)$ 的 Kramers–Moyal 展开导出的连续 SDE (4) 不再代表真实的离散跳跃过程（高阶矩不可忽略）。在 SDE (4) 中，噪声系数 $\sqrt{N_c/N}$ 在 $N \to 0$ 时发散，导致从 $-1$ 到 $1$ 的扩散时间趋于 $0$（由式 (6) 渐近可得 $\mathcal{T}_\epsilon \sim 2\frac{N}{N_c}\ln(2/\epsilon) \to 0$）；而在真实离散模拟中，有限只蚂蚁的逐个跳变不可能在零时间内完成。

### 2. 图 4（正文第 4 页）详析：小种群区 $\epsilon \to 0$ 的渐近收敛性
* **图像内容**：放大展示极小种群区 $N/N_c \in [0.00, 0.20]$，纵轴“Mean time”范围 $[0, 3.0]$。空心圆圈为 $\epsilon = 1/100$ 的随机模拟结果（每个点取 2500 次平均），在 $N \to 0$ 时外推至纵轴截距 $2.0$。四条实线均为解析式 (6)，但分别取逐渐减小的 $\epsilon$：$\epsilon = 1/2000$（红）、$10^{-5}$（紫）、$10^{-10}$（绿）、$10^{-15}$（蓝）。
* **物理结论**：随着 $\epsilon$ 呈指数级减小，解析式 (6) 贴合模拟数据斜线的有效区间不断向左延伸（仅在 $N/N_c \lesssim 1/\ln(2/\epsilon)$ 的极窄区域才跌落至零）。这有力地验证了：**虽然有限 $\epsilon$ 的式 (6) 在小 $N$ 处崩溃，但对其先取 $\epsilon \to 0$ 极限得到的 $\mathcal{T}_0$（式 (7)）却能够精确捕捉小种群区的真实离散动力学**。

### 3. 图 5（正文第 4 页）详析：双公式拼接覆盖全参数域
* **图像内容**：以 $\epsilon = 1/500$ 为例，在 $N/N_c \in [0, 1.0]$（纵轴 $0$ 至 $14$）范围内同时对比：
  * 红色实线：小种群近似公式 $\mathcal{T}_0$（正文 Eq. (7)）；
  * 蓝色实线：大种群精确解 $\mathcal{T}_\epsilon$（正文 Eq. (6)）；
  * 空心圆圈：$\epsilon = 1/500$ 的随机模拟数据（同图 3）。
* **物理结论**：两个解析公式形成了完美互补——红色曲线 $\mathcal{T}_0$ 在小 $N/N_c$ 区（约 $< 0.6$）与模拟完美重合，但在 $N \to N_c$ 时发散而失效；蓝色曲线 $\mathcal{T}_\epsilon$ 在较大 $N/N_c$ 区（直至 $N=N_c$）精确预测模拟结果，仅在极小 $N/N_c$ 处（图左侧边缘）向下偏离。

### 4. 实验测定 $N_c$ 与 $\epsilon$ 的具体方案
利用上述两个区域的特性，作者设计了一套无需预先知道反应速率的实验标定流程：
1. **小种群区线性拟合（利用 Eq. (7)）**：
   对 $\mathcal{T}_0 = 2\pi \frac{N}{N_c - 2N} \cot\left(\pi \frac{N}{N_c}\right)$ 在 $x = N/N_c \ll 1$ 处作泰勒展开：
   $$\mathcal{T}_0 = \frac{2\pi x}{1 - 2x} \left(\frac{1}{\pi x} - \frac{\pi x}{3} - \cdots\right) = 2(1 + 2x + \cdots)\left(1 - \frac{\pi^2 x^2}{3} - \cdots\right) \approx \frac{4N}{N_c} + 2$$
   由于 $\mathcal{T}_0$ 是在无量纲时间 $\tau = 2\epsilon t / N$ 下定义的，将 $\tau$ 换回真实实验测量时间 $t$：
   $$\frac{2\epsilon t}{N} \approx \frac{4N}{N_c} + 2 \implies \frac{t}{N} \approx \frac{1}{\epsilon} + \frac{2}{N_c \epsilon} N$$
   **实验操作**：在不同较小的蚁群规模 $N$ 下测量平均切换时间 $t$，以 **$t/N$ 为纵轴、$N$ 为横轴作图**，应得到一条直线：
   * **纵轴截距（y-intercept）** $= \epsilon^{-1}$，直接测定 $\epsilon$（严格来说是无量纲比值 $\epsilon/r$，因前文已令 $r=1$）；
   * **斜率（gradient）** $= \frac{2}{N_c \epsilon}$，结合已测得的 $\epsilon$ 即可直接算出临界种群规模 **$N_c$**。
2. **大种群区交叉验证（利用 Eq. (6)）**：
   随后在较大的蚁群规模 $N$（接近或高于测算出的 $N_c$）下测量切换时间，将实验数据与包含 $\epsilon$ 依赖关系的精确公式 Eq. (6) 比对，用以检验此前测得 $\epsilon$ 值的自洽性，并最终验证“噪声诱导双稳态”是否是该生物系统行为的真正机制。

---

## 六、 总结、局限性与推广意义

1. **主要理论贡献**：完整构建了从微观自催化离散网络到一维乘性噪声 SDE 的桥梁，解析求出了任意有限 $\epsilon$ 下的平均切换时间（含 ${}_2F_1$ 乘积）及其小规模 $\epsilon \to 0$ 极限（含 $\cot$ 函数），并揭示了双稳态切换动力学中两个互补的标度区域，使“临界种群规模 $N_c$”成为可实验测量的物理量。
2. **工作局限与未来方向**：
   * 本文仅考察了切换时间的**平均值**（一阶矩），未来需研究切换时间的**完整概率分布**（特别是分布的偏度 skewness），以评估平均时间对典型实验样本的代表性；
   * 小种群规模下连续近似崩溃的根本原因在于主方程截断丢弃了高阶跳变项，在该区域只能依靠 $\epsilon \to 0$ 极限或直接离散主方程求解。
3. **普适性**：由于一维方程 (4) 是一大类“自催化网络 + 慢线性反应”随机系统（包括化学中的 Togashi–Kaneko 模型 [4,6]、生态演化与群体经济模型等）在慢流形上的约化形式，本文所揭示的乘性噪声诱导双稳态机制及平均切换时间标度律具有广泛的跨学科适用性。