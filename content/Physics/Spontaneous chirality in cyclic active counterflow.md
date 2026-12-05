这篇文章由武汉大学物理科学与技术学院及武汉量子技术研究院的张叶（Ye Zhang）、肖孟（Meng Xiao）与万端端（Duanduan Wan）合作撰写（arXiv:2612.00758v1 [cond-mat.soft], 2026），题为《*Spontaneous chirality in cyclic active counterflow*》（《循环主动对向流中的自发手性》），包含 **6 页正文**与 **27 页补充材料（SM Secs. I–VIII，含 Figs. S1–S11、Movies S1–S6 及 Eqs. S1.1–S6.1）**。

本文在传统“对向流自发成道（lane formation）”的认知之外，揭示了**循环对向流（cyclic counterflow）**这一普遍却长期被忽视的物理情境会从根本上改变群体的集体组织形态——从非手性微观规则与镜面对称几何中自发涌现宏观手性涡旋环流。以下对正文及补充材料的全部模型、推导、机制与图片进行逐一严谨解析。

---

## 一、 研究背景与核心科学问题

### 1. 传统对向流中的“成道” vs. 现实中的“循环对向流”
在行人与动物交通、带电胶体混合物及二元自驱动体系中，朝相反方向运动的两个种群共享同一空间时，最经典的自组织图样是**自发成道（lane formation）** [1–18]：相向运动的粒子排斥分凝为多条平行的同向流道，从而减小碰撞阻碍并维持双向输运。

然而，自然界与工程界中大量输运过程本质上是**循环的（cyclic）**：
* 上下班通勤者在“家 $\leftrightarrow$ 工作地”间往返 [19]；
* 觅食蚂蚁在“蚁巢 $\leftrightarrow$ 食物源”间穿梭 [20,21]；
* 纤毛内鞭毛运输（IFT）列车在“基部 $\leftrightarrow$ 顶端”间循环 [22,23]；
* 光响应人工微游动体在图案化光场中来回往复 [24,25]。

在这些系统中，个体抵达目标后**不会离开系统，而是切换内部目标状态并立即加入反向回流**。这意味着两个相反方向的粒子流在**单粒子轨迹层面发生了强耦合**。

### 2. 核心科学问题与主要发现
1. 循环耦合是否会定性地改变经典的“成道”组织结构？
2. 靶区域界面（target interfaces）的几何形状如何调控集体动力学？
* **核心物理突破**：作者发现循环对向流并不成道，而是在密度增加时依次展现**非环流输运、相干手性环流、堵塞态**的竞争与多稳态；即便**微观动力学完全非手性、无对齐力矩、无吸引相互作用且边界镜面对称**，系统也会自发破缺镜面对称，等概率地选择顺时针（CW）或逆时针（CCW）宏观涡旋环流；引入界面横向错位破坏镜面对称后，可对环流手性实现强几何调控。

---

## 二、 通道模型、靶向场构建与微观动力学（Main Eqs. 1–3, Fig. 1, SM Secs. I.A & II.A）

### 1. 通道几何与正弦调制靶界面（Main Fig. 1a, SM Fig. S1, Eqs. S1.1–S1.4）
粒子运动在二维矩形通道 $[-L_x/2, L_x/2) \times [-L_y/2, L_y/2]$ 内：$x$ 方向周期性边界，$y = \pm L_y/2$ 为纯排斥 WCA 刚性壁面（垂向距离 $d_{iw} = \hat{\mathbf{n}}_w\cdot(\mathbf{r}_i - \mathbf{r}_{0w})$，**Eq. S1.1**）。

两条**可渗透且不施加任何机械力**的正弦调制界面将通道划分为顶部的浅蓝色靶区 $\mathcal{R}_{\text{b}}$（$y > y_{\text{b}}(x)$）、底部的浅红色靶区 $\mathcal{R}_{\text{r}}$（$y < y_{\text{r}}(x)$）以及中间的中性输运区 $\mathcal{R}_{\text{n}}$（**Eqs. S1.2–S1.3**）：
$$y_{\text{b}}(x) = \frac{L_y}{2} - h_0 - h_m \sin\left[\frac{2\pi}{L_x}(x + \Delta_{\text{b}})\right], \qquad y_{\text{r}}(x) = -\frac{L_y}{2} + h_0 + h_m \sin\left[\frac{2\pi}{L_x}(x + \Delta_{\text{r}})\right]$$
其中 $h_0$ 为靶区平均高度，$h_m$ 为调制振幅，$\Delta_{\text{b}}, \Delta_{\text{r}}$ 为两界面的横向平移。定义归一化相对界面偏置（**Main Eq. 1 / Eq. S1.4**）：
$$\widetilde{\Delta}_{\text{br}} = \frac{2(\Delta_{\text{b}} - \Delta_{\text{r}})}{L_x}$$
其对应正弦调制的相对相位差 $\Phi_{\text{br}} = \pi \widetilde{\Delta}_{\text{br}}$（周期等价性 $\widetilde{\Delta}_{\text{br}} \to \widetilde{\Delta}_{\text{br}} + 2$）。
* **对称性严格分析**：当 $\widetilde{\Delta}_{\text{br}} = 0$（相位差 $0$）或 $\widetilde{\Delta}_{\text{br}} = 1$（相位差 $\pi$）时，上下两个正弦函数共用同一条竖直对称轴（如在 $\Delta_{\text{b}}=\Delta_{\text{r}}=0$ 时关于 $x = L_x/4$ 镜面对称，此时 $\sin(u+\pi)=-\sin(u)$ 依然关于同一竖直轴对称），因此系统具有**整体竖直镜像对称性**，CW 与 CCW 运动严格等价；而当 $0 < \widetilde{\Delta}_{\text{br}} < 1$ 时，公共镜面轴被打破（仅保留关于中心点的二维反演对称 $C_2$，该对称性不交换 CW 与 CCW），从而在几何上允许并诱导特定的手性偏置！

### 2. 最近点靶向方向场 $\beta_s(\mathbf{r})$ 及其几何性质（Fig. 1b, SM Fig. S1b–c, Eqs. S1.5–S1.8）
每个粒子携带内部二值标记 $s_i \in \{\text{b}, \text{r}\}$：一旦进入浅蓝（浅红）靶区，标记切换为 $\text{b}$（$\text{r}$）并保持至进入对面靶区。其目标方向 $\beta_{s_i}(\mathbf{r})$ 指向**目的地界面上距离最近的点**（在 $x$ 方向考虑周期性最小镜像距离，见 **Eqs. S1.5–S1.6**）。
* **SM Eq. (S1.8) 的直线场线证明**：设 $\mathbf{p}$ 是目标界面上到 $\mathbf{r}$ 的唯一最近点，对线段 $\mathbf{r}_\lambda = (1-\lambda)\mathbf{r} + \lambda\mathbf{p}$ ($0\le\lambda<1$) 上任意点及界面上任意点 $\mathbf{q}$，由三角不等式：
  $$|\mathbf{r}_\lambda - \mathbf{q}| \ge |\mathbf{r} - \mathbf{q}| - |\mathbf{r} - \mathbf{r}_\lambda| = |\mathbf{r} - \mathbf{q}| - \lambda|\mathbf{r} - \mathbf{p}| \ge (1-\lambda)|\mathbf{r} - \mathbf{p}| = |\mathbf{r}_\lambda - \mathbf{p}|$$
  且 $\mathbf{p} - \mathbf{r}_\lambda = (1-\lambda)(\mathbf{p} - \mathbf{r})$，故积分 $\mathrm{d}\mathbf{r}/\mathrm{d}\ell = (\cos\beta_s, \sin\beta_s)$（**Eq. S1.7**）得到的靶向场线在最近点唯一处**严格为直线段**。而在 **SM Fig. S1(b)** 中的蓝色虚线上（中轴割迹），存在界面上两个等距最近点，方向场在此发生左右跳变分岔。

### 3. 过阻尼动力学方程与无量纲参数（Main Eqs. 2–3, SM Eqs. S2.1–S2.9）
粒子 $i$ 的位置 $\mathbf{r}_i$ 与推进方向角 $\theta_i$（$\mathbf{n}(\theta_i)=(\cos\theta_i,\sin\theta_i)$）满足过阻尼朗之万方程（**Main Eqs. 2–3 / Eqs. S2.1–S2.3**）：
$$\dot{\mathbf{r}}_i = \frac{1}{\gamma}\left[F_0\mathbf{n}(\theta_i) - \nabla_i U_i\right] + \sqrt{2D_{\text{t}}}\,\boldsymbol{\eta}_i^{\text{t}} \tag{2}$$
$$\dot{\theta}_i = J \sin\left[\beta_{s_i}(\mathbf{r}_i) - \theta_i\right] + \sqrt{2D_{\text{r}}}\,\eta_i^{\text{r}} \tag{3}$$
其中 $U_i = \sum_{j\neq i} U_{\text{WCA}}(r_{ij}) + \sum_w U_{\text{WCA}}(d_{iw} + 2^{1/6}\sigma/2)$（**Eqs. S2.3–S2.6**，壁面排斥力在 $d_{iw} = 2^{1/6}\sigma/2$ 处连续光滑归零），$J$ 为趋向靶向场的重取向速率。
* **无量纲默认参数**：以 $\sigma = k_B T = \gamma = \epsilon = 1$ 为基准（$D_{\text{t}} = 1$，$\tau_{\text{B}} = \sigma^2/D_{\text{t}} = 1$），默认取 $D_{\text{r}} = 3$，$F_0 = 100$（自由推进速率 $v_0 = 100$，Péclet 数 $\mathrm{Pe} = 100$），$J = 10$，$L_x = L_y = 30$，$h_0 = 5$，$h_m = 3.5$。使用 HOOMD-blue 以步长 $\Delta t = 5\times 10^{-6}\tau_{\text{B}}$ 积分，每 10 步更新一次内部标记，每 $\Delta t_{\text{f}} = 0.01\tau_{\text{B}}$ 存储一帧。平均数密度定义为 $\rho = N/A$（**Eqs. S2.8–S2.9**）。
* **Main Fig. 1（第 2 页）详析**：
  * **1(a)**：系统构型及参数示意图；
  * **1(b)**：目标为浅蓝区时的靶向场线 $\beta_{\text{r}}(\mathbf{r})$；
  * **1(c)**：单粒子循环重定位轨迹（颜色随时间从 $t_0 \to t_1 \to t_2$ 演化，展示进入靶区后切换标记并掉头）；
  * **1(d)**：低密度 $\rho=0.2$ 快照，为**非环流输运态**（流线灰色，流强 $|\mathbf{j}|$ 极弱）；
  * **1(e)** 与 **1(f)**：同一高密度 $\rho=1.30$、**完全相同控制参数**下的两种截然不同的长寿命稳态——**(e) 堵塞态（jammed state）**（蓝粒子堵在上中部、红粒子堵在下部，相向运动互相死锁，流场微弱）与 **(f) 相干环流态（coherently circulating state）**（围绕通道中央形成稳定 CCW 宏观大涡旋，外环流强 $|\mathbf{j}|$ 高达 $60\text{--}80$，黄色矩形框标出评估环流的区域 $\mathcal{B}^*$）。

---

## 三、 密度相图、多稳态与态间动态切换（Main Eq. 4, Fig. 2, SM Secs. II.B–C & III, Figs. S3–S5）

### 1. 宏观序参量与四态分类标准
利用 $60\times 60$ 网格对有限差分速度 $\mathbf{v}_i(t_k)$（$x$ 方向取最小镜像）粗粒化并作宽度为 $T_{\text{w}} = 5\tau_{\text{B}}$（500 帧）的尾随时间窗口平均（**Eqs. S2.10–S2.14**），构造流场 $\mathbf{j}(\mathbf{r}_{mn}, t_p)$ 与单粒子平均标记切换速率 $\mathcal{R}_{\text{tr}}(t_p)$。

定义**矩形框粒子流环量 $\Gamma_{\text{box}}$（Main Eq. 4 / Eqs. S2.15–S2.17）**：
$$\Gamma_{\mathcal{B}}(t_p) = \int_{\mathcal{B}} (\nabla \times \mathbf{j})_z\,\mathrm{d}A = \oint_{\partial\mathcal{B}} \mathbf{j}(\mathbf{r}, t_p)\cdot \mathrm{d}\boldsymbol{\ell} \tag{4}$$
在通道中线高度上沿周期 $x$ 方向扫描大小为 $L_x/2 \times L_y/2$（$15\sigma\times 15\sigma$）的候选框，直接用离散边界线积分（避免空间数值微分的放大噪声）选取 $|\Gamma_{\mathcal{B}}|$ 最大处 $\mathcal{B}^*$ 并保留环量正负号（$\Gamma_{\text{box}} > 0$ 为 CCW，$< 0$ 为 CW）。

在 **SM Sec. III** 中，基于阈值 $|\Gamma_{\text{box}}| = 300\,\tau_{\text{B}}^{-1}$ 与 $\mathcal{R}_{\text{tr}} = 5\times 10^{-2}\,\tau_{\text{B}}^{-1}$，将每个窗口样本严格划分为四类：
1. **CCW 环流态**：$\Gamma_{\text{box}} > 300\,\tau_{\text{B}}^{-1}$ 且 $\mathcal{R}_{\text{tr}} > 0.05\,\tau_{\text{B}}^{-1}$；
2. **CW 环流态**：$\Gamma_{\text{box}} < -300\,\tau_{\text{B}}^{-1}$ 且 $\mathcal{R}_{\text{tr}} > 0.05\,\tau_{\text{B}}^{-1}$；
3. **非环流输运态**：$|\Gamma_{\text{box}}| \le 300\,\tau_{\text{B}}^{-1}$ 且 $\mathcal{R}_{\text{tr}} > 0.05\,\tau_{\text{B}}^{-1}$；
4. **堵塞态**：$\mathcal{R}_{\text{tr}} \le 0.05\,\tau_{\text{B}}^{-1}$（极少数满足 $|\Gamma_{\text{box}}|>300$ 且 $\mathcal{R}_{\text{tr}}\le 0.05$ 的样本被剔除归一化）。

### 2. Main Fig. 2（第 3 页）与 SM Figs. S3–S5 详析
* **Fig. 2(a)**：$\Gamma_{\text{box}}$ 随密度 $\rho$ 的分岔图（$\rho<1.3$ 每点 40 次独立模拟，$\rho\ge 1.3$ 每点 100 次模拟）。低密度区 $\Gamma_{\text{box}}\simeq 0$；随 $\rho$ 增大，各次模拟对称地向正（CCW）或负（CW）分支劈裂，黄线 $\pm\langle|\Gamma_{\text{box}}|\rangle$ 在 $\rho \simeq 1.2$ 附近达到极大值；更高密度下越来越多样本因堵塞重新跌回 $\Gamma_{\text{box}}\simeq 0$。
* **Fig. 2(b)**：单粒子切换率 $\mathcal{R}_{\text{tr}}$ 随 $\rho$ 变化。在稀疏区（$\rho \lesssim 0.6$），$\mathcal{R}_{\text{tr}}$ 随拥挤线性下降，与低密度连续动理学理论（红色虚线）精确吻合；但**一旦宏观环流形成，环流通过规避正面堵塞使 $\mathcal{R}_{\text{tr}}$ 在宽密度区间内显著高于均质有效速度模型的预言**，维持了高效循环输运，直至高密度完全堵塞时 $\mathcal{R}_{\text{tr}}$ 断崖跌向零。
* **Fig. 2(c)**：四类状态占比相图：非环流态（青绿）主导低密度区 $\to$ 中高密度区由等概率的 CCW（橙红）和 CW（蓝）环流态接管 $\to$ 极高密度区由堵塞态（灰）主导。
* **SM Figs. S3–S5（SM 第 20–21 页）**：在 $\rho = 1.3$ 的多稳态区间内追踪 $t/\tau_{\text{B}} \in [250, 500]$ 的代表性时间序列：
  * **Fig. S3（$\widetilde{\Delta}_{\text{br}} = 0$）**：同一轨迹自发从堵塞态跃迁至持久 CCW 环流（$t \approx 285\text{--}390$），随后又切回堵塞态（$t > 390$），证实了动力学多稳态及噪声诱导的态间切换；
  * **Fig. S4（$\widetilde{\Delta}_{\text{br}} = 0.5$）**：持续稳定的 CCW 环流（$\Gamma_{\text{box}} \approx +2800$，$\mathcal{R}_{\text{tr}} \approx 0.8$）；
  * **Fig. S5（$\widetilde{\Delta}_{\text{br}} = 1$）**：在镜面对称反相界面下，系统在堵塞、CW 与 CCW 之间反复频繁切换。

---

## 四、 低密度连续动理学模型与有效速度闭合（SM Sec. IV, Eqs. S4.1–S4.11, Figs. S6–S8）

为了定量刻画低密度区输运行为并界定高密度涌现效应的起点，作者在 **SM Sec. IV** 构建了连续介质动理学模型：
1. **双标记取向 Fokker–Planck 方程（Eqs. S4.1–S4.4）**：
   设标记分布函数为 $f_s(\mathbf{r},\theta,t)$（$s\in\{\text{b},\text{r}\}$），其局域数密度 $\rho_s = \int_0^{2\pi} f_s\,\mathrm{d}\theta$，总密度 $\rho = \rho_{\text{b}} + \rho_{\text{r}}$。用密度依赖的有效推进速率 $v(\rho)$ 替代显式排斥碰撞，满足：
   $$\partial_t f_s = -\nabla\cdot\left[v(\rho)\mathbf{n}(\theta)f_s - D_{\text{t}}\nabla f_s\right] - \partial_\theta\left[J\sin(\beta_s(\mathbf{r}) - \theta)f_s - D_{\text{r}}\partial_\theta f_s\right] \tag{S4.4}$$
2. **均匀参考系独立标定有效速度闭合（Eqs. S4.5–S4.6, SM Fig. S6）**：
   在一个无壁面、无靶区的 $30\times 30$ 双周期均匀体系中（50/50 固定标记）模拟测量平均速率 $\langle |\mathbf{v}_i| \rangle$ 随均匀密度 $\rho_0$ 的衰减（**SM Fig. S6**），在 $\rho_0 \le 0.5$ 线性拟合得 $v_{\text{ref}}(\rho_0) = 100 - 54\rho_0$，并做局域密度近似 $v[\rho(\mathbf{r},t)] = 100 - 54\rho(\mathbf{r},t)$。
3. **无通量边界与瞬时投影循环规则（Eqs. S4.7–S4.11）**：
   在 $y = \pm y_{\text{PDE}} \simeq \pm 14.44$ 施加法向零流条件 $[v(\rho)\sin\theta f_s - D_{\text{t}}\partial_y f_s]_{y=\pm y_{\text{PDE}}} = 0$（**Eq. S4.7**）；每步演化后在 $\mathcal{R}_{\text{b}}, \mathcal{R}_{\text{r}}$ 内执行瞬时投影 $f_{\text{b}}(\mathbf{r},\theta,t^+) = f_{\text{b}}(t^-) + f_{\text{r}}(t^-), f_{\text{r}}(t^+) = 0$（**Eqs. S4.8–S4.9**），由此精确积分得出转换率 $\mathcal{R}_{\text{tr}}$（**Eqs. S4.10–S4.11**），即 **Fig. 2(b) 中的红色虚线**。
4. **无参数定量验证与失效边界（SM Figs. S7–S8）**：
   在 $\rho_0 = 0.1, \widetilde{\Delta}_{\text{br}} = 0$ 下，连续理论预测的二维稳态密度场（**Fig. S7a–c**）与一维 $x$ 平均横向剖面（**Fig. S8**）在**没有任何拟合参数**的情况下与颗粒模拟（**Fig. S7d–f**）高度吻合。同时这也反衬出高密度偏离（$\rho \gtrsim 0.7$）的本质：高密度下的手性环流与堵塞是由局域有效速度近似无法捕捉的**异种粒子互阻、解混（demixing）、笼蔽与流场协同**所驱动的。

---

## 五、 自发手性破缺的物理机制：环形几何与涨落放大（Main Fig. 3, SM Secs. I.B & V, Figs. S2, S9）

为什么一个微观非手性、边界镜面对称的系统会产生单向宏观手性环流？主文观察到通道环流主要沿涡旋中心做切向角运动，于是设计了**简化环形几何（annular geometry）**来剥离径向运动的干扰、精准锁定物理机制。

### 1. 环形几何设计（Main Fig. 3a, SM Fig. S2, Eqs. S1.9–S1.10, S2.18）
粒子被限制在内外半径为 $R_{\text{in}} = 10$、$R_{\text{out}} = 15$ 的同心 WCA 圆环之间；顶部（$\phi = \pi/2$）与底部（$\phi = -\pi/2$）各设角宽 $\theta_{\text{t}} = \pi/3$ 的浅红、浅蓝靶扇区。靶向场 $\beta_s(\mathbf{r})$ 严格限制在两个局域切向方向之一——取到目标扇区的**较短圆弧路径**（**Eq. S1.10**）：
$$\beta_s(\mathbf{r}) = \begin{cases} \phi + \pi/2, & \text{若 CCW 路径更短}, \\ \phi - \pi/2, & \text{若 CW 路径更短}. \end{cases}$$
因此，对于指向顶部浅红区的 `b` 粒子，其方向切换分界线（蓝色虚线）恰好位于底部浅蓝区正中央（$\phi = -\pi/2$）；对于指向底部浅蓝区的 `r` 粒子，红色虚线位于顶部浅红区正中央（$\phi = +\pi/2$）。环形环量 $\Gamma_{\text{ann}}$ 由内外圆周反向线积分（**Eq. S2.18**）严格计算。

### 2. 四步正反馈“涨落放大机制”（Main Fig. 3bI–bIV, $\rho = 1.4$, Movie S4）
1. **Fig. 3(bI) 近似均衡的瞬时堵塞态**：高密度下，沿顺时针与逆时针相向运动的粒子相互阻塞，所占角跨度近似平衡：
   $$\theta_{\text{r,CW}} + \theta_{\text{b,CW}} \simeq \theta_{\text{r,CCW}} + \theta_{\text{b,CCW}}$$
2. **Fig. 3(bII) 初始微观涨落打破对称**：随机涨落使顺时针运动的红色粒子群略微占优（图中加粗的红色 CW 箭头）。
3. **Fig. 3(bIII) 拥挤挤压越过分界线 + 有限弛豫时间（$1/J$）重定向**：在右侧拥挤碰撞下，部分原本逆时针（CCW）朝向的蓝色粒子被推入底部浅蓝靶区并**越过蓝色虚线分界线**进入左侧，此时它们仍短暂保留原有的 CCW 朝向；但一旦越过虚线，局域靶向场 $\beta_{\text{b}}$ 立即反转为偏好 **CW 方向**。粒子实际朝向以有限时间尺度 $\tau_J = 1/J$ 向新方向弛豫（伴随特征滑行距离 $v_0/J = 10\sigma$），从而使这批被挤过界线的蓝色粒子（图 3bIII 中品红色圆圈与箭头标出）转向 CW 并**汇入左侧的 CW 蓝色流**！
4. **Fig. 3(bIV) 正反馈雪崩 $\to$ 宏观手性环流**：CW 蓝色流的增强进一步把顶部红粒子挤过红色虚线加入 CW 运动，形成自我强化的正反馈闭环，最终使整个圆环进入持久稳定的宏观顺时针环流（灰色大箭头）。反之，反向涨落则等概率放大为 CCW 环流。
   *(注：在低密度 $\rho=0.3$ 下，见 Movie S5，因缺乏拥挤挤压，粒子抵达目标后平稳折返而不会越过虚线产生正反馈，故 $\Gamma_{\text{ann}}\simeq 0$。)*

### 3. 环形环量密度依赖与几何鲁棒性（Main Fig. 3c, SM Fig. S9）
* **Main Fig. 3(c)** 展示 $\Gamma_{\text{ann}}$ 随 $\rho$ 的变化，完美复现了通道模型中的自发分岔（对称的正负黄线分支 $\pm\langle|\Gamma_{\text{ann}}|\rangle$）；
* **SM Fig. S9（SM 第 28 页）** 系统测试了 $R_{\text{in}}/R_{\text{out}} \in \{1/3, 2/3\}$、$R_{\text{out}} \in \{10, 15, 20\}$ 与 $\theta_{\text{t}} \in \{\pi/6, \pi/3\}$ 共 **12 组几何参数组合**，证明高于阈值密度后的自发手性环流在所有几何尺度下均**完全鲁棒**（且较窄靶区 $\theta_{\text{t}}=\pi/6$ 通常产生更大的环量幅值）。

---

## 六、 几何手性调控、界面形状优化与多涡旋共存（Main Fig. 4, SM Secs. VI–VII, Figs. S10–S11）

回到平面通道，作者进一步探究如何通过边界几何精准控制环流方向与相区比例（**Main Fig. 4，第 5 页**）：
1. **相对偏置 $\widetilde{\Delta}_{\text{br}}$ 实现确定性手性选择（Fig. 4a, SM Fig. S10）**：
   * 在 $\widetilde{\Delta}_{\text{br}} = 0$（Fig. 2c）和 $1$ 时，CW 与 CCW 概率均等；
   * 只要引入 $0 < \widetilde{\Delta}_{\text{br}} < 1$（图 4a 展示 $0.1, 0.3, 0.5, 0.7, 0.9$），哪怕偏置小至 $0.1$，系统也几乎压倒性地锁定 **CCW 环流（橙红色）**！在 $\widetilde{\Delta}_{\text{br}} = 0.5$ 时，CCW 态在宽广密度范围内占比接近 $100\%$。（由镜像反演对称性可知，取 $-1 < \widetilde{\Delta}_{\text{br}} < 0$ 则会等强度地偏置为 CW 环流）。
   * **低密度前兆信号（SM Sec. VI, Eq. S6.1, Fig. S10）**：即使在尚未形成自发环流的极稀区 $\rho = 0.1$（$\widetilde{\Delta}_{\text{br}}=0.5$），将 $\Gamma_{\mathcal{B}}$ 分解为 $\Gamma_{\mathcal{B},\text{b}} + \Gamma_{\mathcal{B},\text{r}}$（**Eq. S6.1**）也显示：在左侧最优方框 $\mathcal{B}^*$ 上沿，累积的 $\text{b}$ 粒子受到向左的 $\beta_{\text{b}}$ 引导；在下沿，累积的 $\text{r}$ 粒子受到向右的 $\beta_{\text{r}}$ 引导，两者沿着逆时针闭合积分路径协同产生正的局域环量 $\Gamma_{\text{box}} \simeq +87.62\,\tau_{\text{B}}^{-1}$（与高密度的 CCW 偏置同号）。
2. **调制振幅 $h_m$ 与靶区平均高度 $h_0$ 调控“环流 vs 堵塞”竞争（Fig. 4b–c）**：
   * 固定 $\widetilde{\Delta}_{\text{br}} = 0.5$：
   * **Fig. 4(b)**（$h_0=5$）：减小 $h_m$（如 $1.5$，界面趋于平坦）会减弱横向偏转分量，使双向粒子更容易在通道中央正面互阻，从而显著拓宽**堵塞态**的密度范围；增大 $h_m$（如 $4.5$）则增强横向分流，将相干 **CCW 环流**稳定到更高的密度区间。
   * **Fig. 4(c)**（$h_m=3.5$）：减小靶区高度 $h_0$（如 $4$）助长堵塞，增大 $h_0$（如 $6$，缩小中性过渡区宽度并加快靶向偏转反馈）同样压制堵塞并强力拓宽 CCW 环流区。
3. **大尺度通道中的关联多涡旋共存（SM Sec. VII, Fig. S11, Movie S6）**：
   将通道沿周期方向加倍至 $L_x = 60, L_y = 30$（$\rho=1.4, \widetilde{\Delta}_{\text{br}}=0$）。**SM Fig. S11（SM 第 31 页）** 清晰展示：**两个空间分离的宏观涡旋在通道中共存，且它们的旋转手性并不独立，而是形成高度关联的反向旋转涡旋对**（左侧涡旋呈 CCW 旋转，右侧涡旋呈 CW 旋转，两者在通道中央 $x=0$ 处共享同一股向上的垂直粒子流，在周期边界 $x=\pm 30$ 处共享同一股向下的垂直粒子流，犹如一对咬合传动的流体齿轮）。

---

## 七、 全文总结与物理意义

1. **新颖的非平衡组织范式**：传统活性对向流以“成道（laning）”为典型组织形态；本文证明，当输运具有**循环重定位（cyclic retargeting）**特征时，轨迹层面的双向耦合会彻底取代成道，诱导出随密度演化的非环流态、堵塞态以及宏观手性环流态。
2. **无手性成分的自发对称性破缺机制**：利用环形几何揭示的“**拥挤越界 + 有限重取向时间 $1/J$ 放大**”正反馈机制，完美解释了非手性微观粒子如何在完全对称的约束边界中自发产生宏观手性涡旋流。
3. **非侵入式几何手性控制与跨学科应用**：仅通过轻微错位边界靶区（$0 < \widetilde{\Delta}_{\text{br}} < 1$）或调节波纹振幅 $h_m$，即可无需改变粒子微观属性而高效选定单一宏观手性并抑制交通堵塞。这不仅为理解生物交通网络（蚁群、细胞骨架输运）提供了全新物理视角，也为光控微游动体芯片与群体微型机器人的无接触手性输运控制提供了直接的设计蓝图。****