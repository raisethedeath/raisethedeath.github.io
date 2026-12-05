这篇文章由印度科学教育与研究学院莫哈利分校（IISER Mohali）的 Diganta Bhaskar、Abhishek Chaudhuri 和 Anil Kumar Dasanna 发表于 *Physical Review Research* **8**, 033191 (2026)，题为《*Intrinsic chirality reshapes collective states in perception-driven active matter*》（《内禀手性重塑感知驱动活性物质中的集体态》）。

下文将严格按照论文逻辑，对**研究背景与核心物理问题**、**微观动力学方程与参数体系（Eqs. 1–5, Fig. 1, Table I）**、**两大状态相图与涌现态图谱（Figs. 2–4, Table II）**、**动力学与结构序参量表征（Eqs. 6–11, Figs. 5–9）**、**涟漪态的微观结构与力矩驱动机理（Eqs. 12–15, Figs. 10–12）**以及**系统总结（Table III）**进行逐公式、逐图表的详尽解析。

---

## 一、 研究背景与核心科学问题

### 1. 活性物质中的两条研究脉络
传统主动布朗粒子（ABPs）研究自推进粒子在热/旋转噪声下的聚集与运动诱导相分离（MIPS）。在此基础上，近年的研究衍生出两个重要但长期**各自独立发展**的分支：
1. **手性活性物质（Chiral Active Matter）**：微游动体因结构不对称、壁面流体动力学相互作用、障碍物碰撞或时间延迟效应，受到内禀力矩作用而作圆周或螺旋运动（而非直线推进）。在具有**各向同性**极性对齐相互作用（如 Vicsek 模型或排斥圆盘模型）的体系中，手性引入了与对齐排序竞争的旋转退相干时间尺度，从而诱导出微群（microflocks）、涡旋（vortices）、旋转极性团簇（rotating polar packets）及手性反转等现象 [22–28]。
2. **感知驱动的非互易活性物质（Perception-Driven Nonreciprocal Active Matter）**：受生物群体（鱼群、鸟群）启发，粒子仅对前向有限视野锥（Vision Cone, VC）内的邻居做出响应。这种空间各向异性天然破坏了牛顿第三定律（作用力-反作用力对称性），产生**非互易相互作用（nonreciprocal interactions）**。研究表明，即使没有显式对齐，纯视觉模型也能产生聚集、环绕游动（milling）和向列序；而在“智能主动布朗粒子”（结合视觉转向、极性对齐与立体排斥，如 Negi 等人的工作 [35,39]）中，系统展现出从蠕虫状群聚（wormlike swarms）到致密聚集体的丰富形态。

### 2. 本文的核心科学问题与物理洞见
* **研究空白**：以往的视野锥模型几乎全部假设粒子做**直线自推进**，而以往的手性活性物质模型又普遍采用**各向同性**的相互作用规则。当**内禀手性（intrinsic chirality）**与**有限视野锥（anisotropic nonreciprocal perception）**同时存在时会发生什么？
* **非加和性的物理耦合**：两者的结合绝非简单的“小微扰”或“线性叠加”。因为**视觉感知锥永远朝向粒子的自推进方向 $\hat{\mathbf{e}}_i$**，内禀手性会持续旋转 $\hat{\mathbf{e}}_i$，从而带动整个感知扇区在空间中动态扫掠！这导致了四个物理要素——**内禀旋转（手性 $\omega$）、方向性视觉吸引（$\Omega_v$）、局域极性对齐（$\Omega_a$）以及立体排斥力（WCA 势）**——之间的复杂竞争。
* **核心结论**：这种耦合重塑了有效非互易相互作用网络，在非手性视野锥模型原本不产生旋转结构的参数区域中，催生出**涡旋（vortices）、涟漪环（ripple loops）与轨道旋转团簇（rotary clusters）**等全新的非平衡集体态，同时仅靠内禀手性就复现了过去需要归因于“时间延迟”或“感知错位”才能产生的环绕与自旋现象。

---

## 二、 物理模型、控制方程与参数体系（Eqs. 1–5, Fig. 1, Table I）

考虑二维平面内 $N$ 个相同的手性主动布朗粒子，位置为 $\mathbf{r}_i(t)$（$i=1,\dots,N$），自推进方向为单位矢量 $\hat{\mathbf{e}}_i(t) = (\cos\phi_i, \sin\phi_i)^T$，其中 $\phi_i$（图 1a 中亦记作 $\varphi_i$）是自推进方向与 $x$ 轴的夹角。

### 1. 平动动力学（过阻尼朗之万方程，Eq. 1）
$$\dot{\mathbf{r}}_i(t) = v_0 \hat{\mathbf{e}}_i + \frac{1}{\gamma} \mathbf{F}_i(\{\mathbf{r}\}) + \frac{1}{\gamma} \boldsymbol{\zeta}_i(t) \tag{1}$$
* **各项物理意义**：
  * $v_0 = F^a / \gamma$：恒定自推进速率（$F^a$ 为主动推进力，$\gamma$ 为平动摩擦系数）。
  * $\mathbf{F}_i = -\partial U(r)/\partial \mathbf{r}_i$：由体积排斥（steric repulsion）产生的粒子间作用力，采用截断纯排斥的 **Weeks–Chandler–Andersen (WCA) 势**：
    $$U(r) = \begin{cases} 4\epsilon \left[ \left(\dfrac{\sigma}{r}\right)^{12} - \left(\dfrac{\sigma}{r}\right)^6 \right] + \epsilon, & r \le 2^{1/6}\sigma, \\ 0, & \text{otherwise}, \end{cases}$$
    其中 $\sigma$ 为粒子直径，$\epsilon$ 为势阱深度参数。为确保在高活性下粒子仍不发生穿透，模拟中取 $\epsilon = (1 + \mathrm{Pe})k_B T$。
  * $\boldsymbol{\zeta}_i(t)$：二维平动高斯白噪声，满足 $\langle \boldsymbol{\zeta}_i(t) \rangle = 0$，以及二维内积关联：
    $$\langle \boldsymbol{\zeta}_i(t) \cdot \boldsymbol{\zeta}_j(t') \rangle = 4 \gamma k_B T \, \delta_{ij}\delta(t-t')$$
    （注：在二维中每个分量独立满足涨落-耗散关系 $2\gamma k_B T$，两分量点积求和即给出因子 $4$）。

### 2. 转动与感知动力学（Eqs. 2–4, Fig. 1）
粒子的角速度演化方程结合了四项贡献（**Eq. 2**）：
$$\dot{\phi}_i = \omega_i + \frac{\Omega_v}{N_{c,i}} \sum_{j \in \text{VC}} e^{-r_{ij}/R_0} \sin(\varphi_{ij} - \phi_i) + \frac{\Omega_a}{N_{a,i}} \sum_{j \in \text{PA}} \sin(\phi_j - \phi_i) + \Lambda_i(t) \tag{2}$$
结合 **Fig. 1** 示意图逐项剖析其物理与几何机制：
1. **内禀手性角速度 $\omega_i$**：所有粒子取相同的常值 $\omega$（如图 1a 中蓝色弯曲箭头所示的逆时针转动倾向），引入特征旋转时间尺度 $\tau_\omega = 1/\omega$。
2. **视觉感知转向力矩（第二项，内聚/追踪力矩）**：
   * $\mathbf{u}_{ij} = \mathbf{r}_j - \mathbf{r}_i$ 为从 $i$ 指向 $j$ 的相对矢径，$r_{ij} = |\mathbf{u}_{ij}|$，单位矢量 $\hat{\mathbf{u}}_{ij} = (\cos\varphi_{ij}, \sin\varphi_{ij})^T$。
   * 注意几何恒等式 $\sin(\varphi_{ij} - \phi_i) = (\hat{\mathbf{e}}_i \times \hat{\mathbf{u}}_{ij})_z$：当感知到的邻居 $j$ 位于 $i$ 的推进方向左侧时（$\varphi_{ij} > \phi_i$），力矩为正，使粒子 $i$ 逆时针转向邻居 $j$，因此视觉力矩本质上起**有效吸引/内聚（cohesive/pursuit）**作用。
   * **指数权重与归一化因子（Eq. 3）**：
     $$N_{c,i} = \sum_{j \in \text{VC}} e^{-r_{ij}/R_0} \tag{3}$$
     不同于突变的距离截断 [29]，指数衰减因子 $e^{-r_{ij}/R_0}$ 使粒子优先响应有效视觉程 $R_0$ 内的近邻。归一化因子 $N_{c,i}$ 使视觉力矩成为一种**加权平均力矩**（防止高密度时力矩发散），同时因为 $N_{c,i} \neq N_{c,j}$ 以及视野锥方向不对称，**显式破坏了作用力-反作用力对称性**，产生非互易相互作用。
   * **视野锥几何判据（Eq. 4）**：如图 1c 所示，粒子 $j$ 落入粒子 $i$ 的前向视野锥（VC，半张角为 $\theta$、最大几何截断距离为 $R_V$）的充要条件为：
     $$\hat{\mathbf{u}}_{ij} \cdot \hat{\mathbf{e}}_i \ge \cos\theta, \qquad |\mathbf{r}_j - \mathbf{r}_i| \le R_V \tag{4}$$
   * $\Omega_v$ 为视觉机动性（vision maneuverability），决定了视觉转向的特征时间尺度 $1/\Omega_v$。
3. **极性对齐力矩（第三项）**：如图 1a–1b 所示，每个粒子拥有半径为 $R_a$ 的各向同性极性对齐区（PA，灰色阴影圆）。当两粒子对齐区重叠（即 $|\mathbf{r}_i - \mathbf{r}_j| \le R_a$）时，力图使自身朝向与该区域内 $N_{a,i}$ 个邻居对齐。$\Omega_a$ 为对齐机动性（alignment maneuverability）。需要指出的是，视觉力矩与对齐力矩**独立叠加**（$M_i = M_i^a + M_i^v$）：若邻居 $j$ 同时处于 $i$ 的 $R_a$ 与 VC 内，则同时贡献两项力矩。
4. **旋转噪声 $\Lambda_i(t)$**：高斯马尔可夫白噪声，满足 $\langle \Lambda_i(t) \rangle = 0$ 与 $\langle \Lambda_i(t)\Lambda_j(t') \rangle = 2D_r \delta_{ij}\delta(t-t')$，其中 $D_r$ 为旋转扩散系数，定义体系的基本时间单位 $\tau = 1/D_r$。

### 3. 无量纲化参数与模拟细节（Eq. 5, Table I）
定义**佩克莱数（Péclet number, Eq. 5）**来表征活性强度：
$$\mathrm{Pe} = \frac{\sigma v_0}{D_T}, \qquad D_T = \frac{k_B T}{\gamma} \tag{5}$$
汇总 **Table I** 与第 III 节的模拟参数：
* 基本单位：长度 $\sigma = 1.0$，能量 $k_B T = 1.0$。摩擦系数 $\gamma = 100 \implies D_T = 0.01$；旋转扩散系数 $D_r = 0.08$（故 $D_T = 0.125 \sigma^2 D_r$）。
* 几何与相互作用范围：$R_0 = 1.5\sigma$，$R_V = 4R_0 = 6\sigma$，$R_a = 2\sigma$。
* 密度与边界：默认粒子数 $N = 625$，周期性边界条件（盒子尺寸 $L$ 由填充分数 $\Phi = \pi\sigma^2 N/(4L^2) = 0.00785$ 确定）。注意该极低填充分数远低于纯排斥 ABPs 发生运动诱导相分离（MIPS）的阈值 [42]，从而确保所有团聚现象均由视觉/对齐/手性驱动。
* 核心无量纲控制参数：在主文分析中固定 $\mathrm{Pe} = 10$（高活性 $\mathrm{Pe}=70$ 讨论见补充材料 [40]）和 $\Omega_v / D_r = 12.5$，系统调控三个无量纲量：
  1. 对齐与视觉机动性之比：$\Omega_a / \Omega_v \in [0.1, 20]$；
  2. 约化内禀手性：$\omega / D_r \in [0.125, 25]$；
  3. 视野半张角：$\theta \in [\pi/6, \pi]$（$\theta=\pi$ 时为全向 $360^\circ$ 视野，但仍保留指数距离加权与归一化）。
* 积分与初态：使用 LAMMPS 进行二维过阻尼布朗动力学模拟，时间步长 $\Delta t = 5 \times 10^{-4}$；先弛豫 $2 \times 10^7$ 步到达非平衡定态，再采集 $3 \times 10^7$ 步数据。默认初始条件为位于模拟盒中心、晶格间距为 $\sigma$ 的正方晶格（若从稀疏气态初始化，在单团簇参数区会出现扩散受限的多小团簇逐步并合过程）。

---

## 三、 集体动力学相图与涌现态分类（Figs. 2–4, Table II）

### 1. 五类典型集体态的形态与运动特征（Fig. 2 & Table II）
**Fig. 2** 展示了 $\omega/D_r = 0.25, \mathrm{Pe}=10$ 下五种典型集体态随时间演化的快照（粒子颜色编码自推进角 $\varphi \in [-\pi, \pi]$，黑色小箭头辅以指示方向；图 2(2) 和 2(5) 中的黑色曲线追踪了三个高亮灰色粒子的真实运动轨迹）。结合 **Table II**，五种状态的定义与特征如下：
1. **蠕虫状群聚（Wormlike cluster / Worms, Fig. 2(1), $\Omega_a/\Omega_v=20, \theta=\pi/3$）**：
   * 对齐主导下的典型态。呈长条形，内部高度极化（同一帧内粒子颜色高度一致，且随着时间推移整体朝向因手性等缓慢变化：青 $\to$ 绿 $\to$ 黄 $\to$ 紫）。以“领头者—追随者”（leader–follower）模式运动，瞬时领头粒子不断更替。
2. **自旋团簇（Spinners, Fig. 2(2), $\Omega_a/\Omega_v=0.1, \theta=\pi$）**：
   * 视觉追踪主导下的阻塞（jammed）致密团簇。粒子颜色呈杂乱的彩虹拼盘，**不存在全局或局域极性取向序**，但角速度在团簇内传播，产生类似刚体的整体自旋（SBS $\approx 0.015$）。图 2(2) 中的黑色轨迹线表明，整个致密团簇在空间上几乎静止不动（平动被抑制），仅绕自身中心原位自旋。因此文中严格区分 **spinning**（无取向序的阻塞自旋）与 **rotation**（有序旋转）。
3. **涟漪态（Ripples, Fig. 2(3), $\Omega_a/\Omega_v=0.5, \theta=\pi/4$）**：
   * 本文最具特色的动态结构之一。由致密涡旋中心粒子的净向外力矩驱动而发生径向膨胀，形成中空的动态环形波纹结构。图 2(3a)–(3d) 完整记录了一个**扩张—破裂—重聚—再生**循环：(a) 包裹所有粒子的完整涟漪环；(b) 旋转扩散破坏环周连续性，导致左侧断裂；(c) 断裂后粒子重新聚拢的放大图；(d) 新的涟漪环再度萌发。
4. **轨道旋转团簇（Rotating / Rotary clusters, Fig. 2(4), $\Omega_a/\Omega_v=20, \theta=\pi$）**：
   * 高度致密且具有**强全局极性序**（每帧内全团簇颜色几乎一致，随时间按青 $\to$ 蓝 $\to$ 绿 $\to$ 红周期性变化）。与原位不动的 spinners 不同，rotary clusters **保持整体迁移能力（mobile）**，所有粒子协同沿着大圆轨道做整体公转（orbitinglike motion）。
5. **涡旋态（Vortices, Fig. 2(5), $\Omega_a/\Omega_v=4, \theta=\pi/2$）**：
   * 具有**强烈的刚体自旋（SBS $\gtrsim 0.025$）**且内部存在**局域对齐的色块（patches）**（颜色沿圆周呈风车/涡旋状渐变）。图 2(5) 中的黑色轨迹显示，与完全静止的 spinners 不同，涡旋不仅高速旋转，还因局域对齐斑块的不对称性而伴随着整体的非相干平动/游走。

### 2. 状态相图 I：手性 $\omega/D_r$ 与机动性比 $\Omega_a/\Omega_v$ 的依赖关系（Fig. 3）
固定 $\mathrm{Pe}=10, \theta=\pi/3$，以时间平均的最大团簇占比（**聚簇系数 clustering coefficient** $s_l/N$）为背景热图（$s_l/N < 0.1$ 对应稀疏气态，$s_l/N \ge 0.2$ 对应强聚簇态），构建 $\omega/D_r$–$\Omega_a/\Omega_v$ 状态图（**Fig. 3**，红色虚线标示 $\omega/D_r = 0.25$ 截面）。需要强调的是，各区域间的边界是**平滑过渡（gradual crossovers）**而非尖锐的热力学相变。

* **追踪主导区（Pursuit-dominated regime, $\Omega_a \lesssim \Omega_v$）**：
  * 在 $\Omega_a/\Omega_v = 0.1$ 时，从极低手性到 $\omega/D_r \sim 1.25$ 均维持阻塞的 **spinners**（星号）；超过 $\omega/D_r \sim 1.25$ 后，团簇结构瓦解，逐步过渡到稀疏态（实心方块）。
  * 当对齐略增强至 $\Omega_a/\Omega_v = 0.5, 1$ 时，阻塞内部重排为相干涡流（空心圆）：
    * **极低手性**：径向膨胀在有限半径处饱和，形成稳定的**环绕游动环（milling-ring）**；
    * **中等手性（如 $\omega/D_r = 0.25$）**：手性持续维持膨胀动力学，形成不断扩张与重组的**涟漪态（ripples）**；
    * **更高手性（如 $\omega/D_r = 1.25$）**：大团簇碎裂为多个更小但致密的**涡旋（vortices）**（对应图 3 色标在 $\Omega_a/\Omega_v=0.5, \omega/D_r=1.25$ 处出现深蓝/绿色凹陷），这说明**涟漪的形成需要足够多粒子协同参与**；
* **对齐主导区（Alignment-dominated regime, $\Omega_a > \Omega_v$，即 $4, 10, 20$）**：
  * 极低手性下出现**蠕虫状团簇**（空心正三角），验证了模型在 $\omega \to 0$ 极限下可无缝还原已知的直线自推进对齐行为 [35,39]；
  * 随手性增大，蠕虫态转变为**旋转团簇**（实心倒三角）。
* **高手的普适失稳极限（$\omega/D_r \ge 6.25$）**：
  * 无论 $\Omega_a/\Omega_v$ 取何值，当手性足够大时，旋转时间尺度 $1/\omega$ 短于对齐时间尺度 $1/\Omega_a$ 和视觉内聚时间尺度 $1/\Omega_v$，粒子在来得及对齐或互相吸引前方向就已转偏，系统必然崩溃为**稀疏气态（dilute state）**（在 $\omega/D_r=6.25$ 处仅残存瞬态小斑块，故使用实心圆点与更高手性处的实心方块区分）。

### 3. 状态相图 II：视野角 $\theta$ 与 $\Omega_a/\Omega_v$ 的依赖关系（Fig. 4）
聚焦手性效应最丰富的截面 $\omega/D_r = 0.25, \mathrm{Pe}=10$，以无量纲时间平均刚体自旋 $|\Omega_{\text{cl}}|_t/D_r$（SBS）为背景热图（白色虚线为按 SBS 数值划分的视觉引导线），绘制 $\theta$–$\Omega_a/\Omega_v$ 状态图（**Fig. 4**）：
* **$\Omega_a < \Omega_v$（0.1）**：大视野角（$\pi/4$ 至 $\pi$）使每个粒子感知到更多邻居，维持致密性与角速度传递，稳定 **spinners**；当视野角降至 $\theta = \pi/6$ 时，有效邻居数锐减、内聚力丧失，团簇变为不规则变形的**混沌聚集体（chaotic aggregates，实心方块）**，集体自旋消失。
* **$\Omega_a \simeq \Omega_v$（0.5, 1）**：形成强旋转的涡旋、milling-ring 与涟漪（SBS 高达 $0.025 \sim 0.075$，图中呈亮青/黄绿色区域）：
  * **大视野角（如 $\theta=\pi$）**：过多的邻居干扰了维持涟漪扩张所需的局部领头—追随者链式组织，促进环碎裂为紧凑的小**涡旋**；
  * **中等视野角（如 $\theta=\pi/3, \pi/4$）**：恢复领头—追随者协同，稳定**涟漪态**；特殊组合 $\Omega_a/\Omega_v=1, \theta=\pi/2$ 处形成长寿命的稳定 **milling ring**；
  * **极小视野角（$\theta=\pi/6$）**：内聚丧失，退化为混沌聚集体。
* **$\Omega_a > \Omega_v$（4, 10, 20）与重入行为（Reentrant Behavior）**：
  * 在 $\Omega_a/\Omega_v = 4$ 时，随着 $\theta$ 减小，系统依次经历**涡旋（$\pi, \pi/2$）$\to$ 蠕虫（$\pi/3, \pi/4$）$\to$ 旋转团簇（$\pi/5, \pi/6$）**。其原因是小视野角削弱了边缘粒子向内的视觉拉力，使蠕虫结构失稳并卷曲成松散束缚的旋转团簇。
  * 在更强对齐（$\Omega_a/\Omega_v = 10, 20$）下，大视野角（$\pi, \pi/2$）形成高度有序的**旋转团簇**，中等视野角（$\pi/3, \pi/4$）重现**蠕虫**，小视野角（$\pi/5, \pi/6$）再度出现**旋转团簇**——即呈现显著的**重入现象（reentrant behavior）**。对比 Fig. 3 与 Fig. 4 可知，增大手性 $\omega$ 与调节视野角 $\theta$ 在诱导旋转团簇方面具有定性相似的作用。
* **重要的手性反转现象（Collective Chirality Reversal）**：
  * 在本文模型中，**涡旋（包括涟漪和 milling rings）以及 spinners 的集体旋转方向与单粒子内禀手性 $\omega$ 的方向相反**；而**旋转团簇（rotary clusters）的公转方向与单粒子内禀手性 $\omega$ 的方向相同**。这一发现与文献 [28,44,47] 中关于手性反转的报道高度一致。

---

## 四、 动力学特征表征：平动、转动与取向关联（Eqs. 6–9, Figs. 5–8）

以下结果均取自 $\omega/D_r = 0.25, \mathrm{Pe}=10$ 下 10 次独立模拟的平均（除涡旋取 $\theta=\pi/2$ 外，其余均取 $\theta=\pi/4$）。

### 1. 均方位移（MSD, Eq. 6, Fig. 5）
$$\langle \mathbf{r}^2(t) \rangle = \frac{1}{N} \sum_{i=1}^N \langle (\mathbf{r}_i(t + t_0) - \mathbf{r}_i(t_0))^2 \rangle_{t_0} \tag{6}$$
从 **Fig. 5**（与单粒子手性 ABP 解析 MSD 虚线对比）可见：
* **集体增强效应**：所有涌现态的 MSD 均显著高于同等条件下的孤立手性 ABP，体现了集体协同运动对平动输运的增强。
* **标度律差异**：
  * **蠕虫态（`4; wormlike`）**：在几乎整个中短时间尺度内保持清晰的弹道输运标度 $\langle \mathbf{r}^2(t)\rangle \sim t^2$，仅在极长时间端略微弯折；
  * **涟漪态（`1; ripple`）**：在中短时间呈超扩散/弹道增长，长时转向次扩散/慢增长；
  * **旋转团簇（`20; rotary`）与涡旋（`4; vortex`）**：中间尺度呈现弹道标度 $\sim t^2$，而在长时间尺度出现**显著的周期性振荡**——这是团簇整体做周期性圆周公转或自旋的直接反映；尤其旋转团簇的振荡幅度和周期特征甚至比单粒子手性 ABP 更鲜明（表观手性增强）；
  * **自旋态（`0.1; spinner`）**：中短时间呈现超扩散标度（$\sim t^{1.5}$），由于缺乏局域取向序、整体旋转时间尺度极长，在较长时间端才表现出较弱的振荡/平台倾向。

### 2. 均方角位移（MSAD, Eq. 7, Fig. 6）
$$\langle \Delta \vartheta^2(t) \rangle = \frac{1}{N} \sum_{i=1}^N \langle (\vartheta_i(t + t_0) - \vartheta_i(t_0))^2 \rangle_{t_0} \tag{7}$$
**Fig. 6** 展示了展开角度（unwrapped angle）的均方角位移：
* **弹道转动**：**旋转团簇**与**涡旋**在长时渐近达到严格的弹道转动标度 $\langle \Delta\vartheta^2(t) \rangle \sim t^{2.0}$，反映了全粒子高度相干的持续单向角运动。
* **超扩散转动**：**涟漪（$\sim t^{1.9}$）、蠕虫（$\sim t^{1.8}$）与自旋态（$\sim t^{1.8}$）**的长时角扩散指数略低于 $2$。
* **物理细节**：注意到在短时间内，自旋态（`0.1; spinner`）的 MSAD 绝对数值反而最大，而强对齐的旋转团簇与涡旋在短时数值较低。这是因为强极性对齐将多个粒子的旋转噪声平均抑制了，降低了短时角扩散，但一旦进入长时，集体协同的净手性使其超越其余状态。

### 3. 取向时间自关联函数（OCF, Eqs. 8–9, Figs. 7–8）
$$C_\theta(t) = \frac{1}{N} \sum_{i=1}^N \langle \mathbf{e}_i(t + t_0) \cdot \mathbf{e}_i(t_0) \rangle_{t_0} \tag{8}$$
* **非持续振荡态（Fig. 7）**：针对自旋（$\Omega_a/\Omega_v=0.1$）、涟漪（$1$）和蠕虫（$4$）（均在 $\theta=\pi/4$ 下），$\langle C_\theta(t) \rangle$ 单调快速衰减至零，衰减时间尺度严格按对齐强度递增：**自旋（最快）$<$ 涟漪 $<$ 蠕虫（最慢）**。
* **相干振荡态与有效手性重整化（Fig. 8, Eq. 9）**：针对旋转团簇（$\theta=\pi/4, \Omega_a/\Omega_v=20$）和涡旋（$\theta=\pi/2, \Omega_a/\Omega_v=4$），OCF 呈现持续的阻尼余弦振荡，用下式拟合（**Eq. 9**）：
  $$y = A \cos(\omega t + B) e^{-t/\tau_d} \tag{9}$$
  * **旋转团簇（Fig. 8 上图）**：拟合得到集体角频率 $\omega/D_r = 0.1975$，弛豫时间 $\tau_d \sim 536.23 \, D_r t$（注：以无量纲时间 $D_r t$ 计）。关键物理发现是：**集体的有效手性角频率 $0.1975$ 显著低于单粒子内禀设定值 $0.25$**。这与 Liebchen 和 Levis [22] 的解析结果完全一致——**密度与对齐的耦合会导致相互作用诱导的有效手性重整化（slowdown）**。此处的 $\omega/D_r$ 对应旋转团簇的**公转周期**。
  * **涡旋态（Fig. 8 下图）**：拟合得到 $\omega/D_r = 0.0702$，弛豫时间 $\tau_d \sim 1009 \, D_r t$。由于涡旋紧密堆积，其内部结构弛豫时间 $\tau_d$ 远长于旋转团簇；且其拟合频率 $0.0702$ 与 Fig. 4 中通过粒子真实速度测得的刚体自旋（SBS $\sim 0.07$）高度吻合，证实该频率反映的是**涡旋的自旋周期**。

---

## 五、 结构序参量：极化标度塌缩与刚体自旋（Eqs. 10–11, Fig. 9）

### 1. 全局极化度与视野角标度律（Eq. 10, Fig. 9）
全局极化序参量定义为（**Eq. 10**）：
$$P = \left\langle \frac{1}{N} \left| \sum_i \mathbf{e}_i \right| \right\rangle_t \tag{10}$$
**Fig. 9** 展示了在 $\mathrm{Pe}=10, \omega/D_r=0.25$ 下，三种视野角（$\theta = \pi/4, \pi/2, \pi$）的 $P$ 随 $\Omega_a/\Omega_v$ 的变化曲线：
* 当 $\Omega_a/\Omega_v \le 1$ 时，形成自旋、涟漪或涡旋，净极化 $P \approx 0$。
* 当 $\Omega_a/\Omega_v$ 增大时，**$P$ 的起跳阈值明显依赖于视野角 $\theta$**：视野角越小，极性序在越低的 $\Omega_a/\Omega_v$ 下就开始形成（$\theta=\pi/4$ 在 $\Omega_a/\Omega_v \sim 2$ 即迅速爬升至蠕虫态；$\theta=\pi/2$ 需更大比值；$\theta=\pi$ 在 $\Omega_a/\Omega_v \sim 3$ 处出现一个误差棒极大的峰值，表明该处存在涡旋与近旋转团簇之间的**多稳态共存**，随后在 $\Omega_a/\Omega_v=4$ 回落到涡旋，直至 $\ge 7$ 才跃迁至高极化的旋转团簇）。
* **核心理论标度塌缩（Fig. 9 插图）**：
  为何单纯的比值 $\Omega_a/\Omega_v$ 不能统一描述竞争？作者给出了一个极其精妙的物理论证：在均匀分布近似下，落入视野锥内的有效邻居数正比于张角宽度，即 $N_{\text{vis}} \sim \theta$。因此，视觉力矩的有效作用强度应正比于 **$\Omega_v \theta$**，而非裸的 $\Omega_v$。
  于是，极性对齐与视觉转向的真正无量纲竞争参数应当是**重标度比值**：
  $$\frac{\Omega_a}{\Omega_v \theta}$$
  如 **Fig. 9 插图**所示，以 $\Omega_a/(\Omega_v \theta)$ 为横坐标绘制三条不同 $\theta$ 的曲线时，**极化数据实现了近似的标度塌缩（data collapse）**！并且 $P$ 在 $\Omega_a/(\Omega_v \theta) \sim 2$ 处发生急剧上升，清晰界定了从“旋转主导、弱极化”到“对齐主导、强极化”的临界交叉线。

### 2. 刚体自旋（Solid-Body Spin, SBS, Eq. 11）
为直接从真实运动（而非仅从自推进朝向）刻画团簇旋转，定义团簇的刚体自旋（**Eq. 11**）：
$$\Omega_{\text{cl}} = \frac{\sum_i \left(\mathbf{r}_i^c \times \mathbf{v}_i^c\right)_z}{\sum_i |\mathbf{r}_i^c|^2} \tag{11}$$
其中 $\mathbf{r}_i^c = \mathbf{r}_i - \mathbf{r}_{\text{cm}}$，$\mathbf{v}_i^c = \mathbf{v}_i - \mathbf{v}_{\text{cm}}$ 分别为粒子相对于团簇质心的位置与速度，而真实速度通过中心差分由位移计算：$\mathbf{v}(t) = [\mathbf{x}(t+\Delta t) - \mathbf{x}(t-\Delta t)]/(2\Delta t)$。
* **方法论严谨性**：作者强调必须用**位移速度 $\mathbf{v}_i$** 而非**朝向矢量 $\hat{\mathbf{e}}_i$** 来定义 SBS，因为在致密阻塞或受约束的态（如涡旋、旋转团簇）中，由于立体排斥碰撞，粒子的实际瞬时位移方向并不总是与自推进矢量 $\hat{\mathbf{e}}_i$ 一致。
* **分类能力**：结合 Fig. 4 与 Table II，SBS 将高转速的**涡旋/涟漪/milling ring**（$0.025 \lesssim |\Omega_{\text{cl}}|/D_r \lesssim 0.075$）与中低转速的**自旋态**（$\approx 0.015$）以及弱自旋的**蠕虫/旋转团簇**（$\lesssim 0.015$）清晰区分开来（而自旋态与旋转团簇则进一步由极化度 $P$ 区分）。

---

## 六、 涟漪态（Ripple State）的深度结构与力矩机理分析（Eqs. 12–15, Figs. 10–12）

作者在 Sec. IV E 中专门针对“涟漪态是否为真实集体态”以及“其扩张的物理起源是什么”进行了系统论证。首先，补充材料 [40] 的**有限尺寸分析**表明，涟漪态在超过某一临界粒子数后出现，并且**随着系统尺寸增大，涟漪态在更宽的 $\Omega_a/\Omega_v$ 范围内保持稳定**（大团簇强化了中心视觉力矩驱动的向外膨胀，使其能抗衡更强的对齐竞争），从而排除了有限尺寸人工效应的可能性。

### 1. 涟漪动力学描述符与破裂-重聚循环（Eqs. 12–15, Fig. 10）
作者引入了四个定量描述符：
1. **非球度（Asphericity, Eq. 12）**：
   $$A = \frac{|I_1 - I_2|}{I_1 + I_2} \tag{12}$$
   其中 $I_1, I_2$ 为团簇主转动惯量。$A=0$ 为正圆环，$A=1$ 为极端扁平形变。
2. **团簇环流指数（Cluster circulation index, Eq. 13）**与**团簇平均角频率（Eq. 14）**：
   $$\mathcal{C}(t) = \frac{1}{N_c} \sum_{i=1}^{N_c} \left| \frac{\mathbf{r}_i^c(t) - \mathbf{r}_{\text{cm}}^c(t)}{|\mathbf{r}_i^c(t) - \mathbf{r}_{\text{cm}}^c(t)|} \times \hat{\mathbf{e}}_i(t) \right| \tag{13}$$
   $$\nu(t) = \frac{1}{N_c} \frac{\left| \sum_i \left(\mathbf{r}_i^c(t) - \mathbf{r}_{\text{cm}}^c(t)\right) \times \hat{\mathbf{e}}_i(t) \right|}{\sum_i \left(\mathbf{r}_i^c(t) - \mathbf{r}_{\text{cm}}^c(t)\right)^2} \tag{14}$$
   其中 $N_c$ 为团簇内粒子数，$\mathbf{r}_i^c$ 与 $\mathbf{r}_{\text{cm}}^c$ 分别为团簇内粒子位置与质心位置。注意 $\mathcal{C}(t) \in [0, 1]$ 无量纲，度量切向取向相干度；而 $\nu(t)$ 因未乘 $v_0$ 而具有**长度倒数**的量纲（故图中以无量纲 $\nu \sigma$ 绘制）。
3. **团簇平均半径（Eq. 15）**：
   $$R(t) = \frac{1}{N_c} \sum_{i=1}^{N_c} \sqrt{(\mathbf{r}_i(t) - \mathbf{r}_{\text{cm}}(t))^2} \tag{15}$$

**Fig. 10** 对比了一条**未破裂曲线（Non-breaking，蓝线）**与一条在 $D_r t \sim 1400$ 处**发生一次破裂并重聚的曲线（1 Break，红线）**（注：未做系综平均，因为破裂-重组事件高度随机，系综平均会抹除物理特征）：
* **未破裂演化（蓝线）**：半径 $R_{\text{av}}(t)/\sigma$ 从 $\sim 25$ 稳步膨胀至 $\sim 70$；与此同时，角频率 $\nu\sigma$ 从 $\sim 4 \times 10^{-3}$ 单调降至 $\sim 2 \times 10^{-3}$（环越大，转动越慢）；环流指数 $\mathcal{C}$ 稳定在 $\sim 0.85$ 的高位，非球度 $A$ 几乎恒为 $0$（高度圆形）。
* **破裂与重聚（红线）**：在 $D_r t \sim 1400$ 发生破裂后，(a) 半径 $R_{\text{av}}/\sigma$ 骤降至 $\sim 20$ 后再缓慢重新膨胀；(b) $\nu\sigma$ 因坍缩为致密核而瞬间跃升至 $>7.5 \times 10^{-3}$，随后随新环扩张再次下降；(c) 环流指数 $\mathcal{C}$ 仅短暂跌至 $\sim 0.4$ 便几乎立刻恢复到 $\sim 0.85$，表明**切向取向序在环破裂重组期间仍顽强保留**；(d) 非球度 $A$ 仅在破裂瞬间出现尖峰（$\sim 0.5$），重组后迅速回到 $0$ 附近。

### 2. 内部取向结构：涟漪态 vs. 环绕游动环（Milling Ring）（Fig. 11）
为了揭示为何涟漪能持续扩张而 milling ring 却停止在有限半径，作者计算了粒子朝向沿径向分量的概率分布 $\mathcal{P}(e_r)$，其中：
$$e_{ri} = \hat{\mathbf{e}}_i \cdot \hat{\mathbf{r}}_i = \cos(\Delta_i)$$
$\hat{\mathbf{r}}_i$ 为从质心指向粒子的径向单位矢量（$e_{ri} > 0$ 向外，$e_{ri} < 0$ 向内，$e_{ri} = 0$ 切向）。

**Fig. 11** 展示了相同半径尺度下的对比结果：
* **左图（示意图）**：上半部分为 **Milling ring**（红色，$\Omega_a/\Omega_v=1, \theta=\pi/2$），下半部分为早期 **Ripple**（绿色，$\Omega_a/\Omega_v=1, \theta=\pi/3$）。
* **右图（概率分布 $\mathcal{P}(e_r)$）**：
  * **涟漪（绿色圆圈，高斯型拟合 $\exp\{-(x-\mu)^2/\sigma^2\}$）**：分布**在 $e_r \approx 0$ 处呈现单峰极大**，表明粒子以**切向对齐为主**，且内缘粒子的微微向外倾斜（$e_r>0$）与外缘粒子的微微向内倾斜（$e_r<0$）基本对称平衡；
  * **Milling ring（红色方块，反高斯型拟合 $\exp\{(x-\mu)^2/\sigma^2\}$）**：呈显著的 **U 形双峰分布**，在 $e_r = -1$（尤其是朝内，峰值 $> 1.0$）和 $e_r = +1$（朝外，约 $0.75$）处极高，切向 $e_r \approx 0$ 处反而最低（约 $0.35$）。这种**强烈的净向内取向偏置（inward bias）产生了一种有效的向内压力（inward pressure）**，阻止了环的进一步扩张，将其锁定在稳定的有限半径。

### 3. 力矩竞争机理（Fig. 12）
**Fig. 12** 追踪了三种涡旋类形态中全体粒子平均的绝对视觉力矩 $\langle |\tau_v| \rangle$（红线）与绝对对齐力矩 $\langle |\tau_a| \rangle$（青线）随模拟步数（$10^6$ 步）的演化：
* **Milling ring（顶部，$\Omega_a/\Omega_v=1, \theta=\pi/2$）**：$\langle |\tau_a| \rangle \approx 0.21$ 与 $\langle |\tau_v| \rangle \approx 0.075$ 均保持平台稳态；
* **Vortex（中部，$\Omega_a/\Omega_v=4, \theta=\pi/2$）**：$\langle |\tau_a| \rangle \approx 0.44$ 远高于 $\langle |\tau_v| \rangle \approx 0.065$，两者均恒定；
* **Ripple（底部，$\Omega_a/\Omega_v=1, \theta=\pi/3$）**：尽管对齐力矩绝对值 $\langle |\tau_a| \rangle \approx 0.21$ 依然大于视觉力矩，但**$\langle |\tau_v| \rangle$ 表现出鲜明的动态演化特征**：随着涟漪环不断扩张，有效视觉力矩 $\langle |\tau_v| \rangle$ 持续稳步上升（从 $\sim 0.06$ 增至 $\sim 0.17$），在约 $3.6 \times 10^6$ 步发生破裂时陡然跌落，随后在重新成环时再次回升。这从动力学力矩层面直接证实了**视觉力矩的持续增强与主导演化是驱动涟漪扩张的先决条件**。

---

## 七、 总结、对比汇总表（Table III）与研究展望

**Table III** 给出了全文五种核心集体态在五个动力学与结构可观测量上的定性对比矩阵：

| 集体态 | 均方位移 (MSD) | 均方角位移 (MSAD, 长时) | 取向关联函数 (OCF) | 全局极化度 ($P$) | 角频率 / 刚体自旋 (SBS) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Worms（蠕虫）** | 中等尺度：弹道 ($\sim t^2$) | 超扩散 ($\sim t^{1.8}$) | 极快衰减 | 极高 | 低 |
| **Spinners（自旋）** | 中等尺度：超扩散；长时：振荡 | 超扩散 ($\sim t^{1.8}$) | 最快衰减 | $\sim 0$ | 低 ($\approx 0.015$) |
| **Vortices（涡旋）** | 中等尺度：弹道；长时：振荡 | 弹道 ($\sim t^2$) | 振荡（自旋周期） | 极低 | 高 ($\sim 0.07$) |
| **Ripples（涟漪）** | 中等尺度：超扩散；长时：振荡/次扩散 | 超扩散 ($\sim t^{1.9}$) | 极快衰减 | $\sim 0$ | 高 |
| **Rotary states（旋转团簇）** | 短时：弹道；中长时：振荡 | 弹道 ($\sim t^2$) | 振荡（公转周期） | 极高 | 极低 ($\lesssim 0.015$) |

### 核心学术贡献与未来方向
1. **理论桥梁作用**：将“各向同性手性活性物质”与“非手性感知驱动活性物质”这两大长期分离的理论框架统一起来。证明了内禀手性通过不断旋转感知锥的朝向，重构了有效非互易相互作用网络，进而催生出单纯直线视野模型中不存在的涟漪环与轨道旋转团簇。
2. **揭示重整化与标度律**：发现了密度-对齐耦合导致旋转团簇集体角频率低于单粒子手性（$\omega/D_r = 0.1975 < 0.25$）的重整化现象，并提出了能统一不同视野角极化转变的标度变量 $\Omega_a/(\Omega_v \theta)$。
3. **未来展望**：作者指出未来需进一步考察高密度效应（$\Phi$ 增大与 MIPS 耦合）、几何受限边界效应、三维空间推广（如 3D 螺旋波纹或涡旋结构是否存在）以及真实可实现的手性活性悬浮液实验验证。