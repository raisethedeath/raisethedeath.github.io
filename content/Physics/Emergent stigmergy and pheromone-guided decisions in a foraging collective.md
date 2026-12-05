这篇文章由印度理工学院马德拉斯分校（IIT Madras）的 Manoj N H 与 S Ganga Prasath 撰写（arXiv:2611.02997v1, 2026），题为《*Emergent stigmergy and pheromone-guided decisions in a foraging collective*》（《觅食群体中的涌现共识主动性（Stigmergy）与信息素引导决策》）。全文包含 **7 页正文**与 **17 页补充材料（SM Secs. SI–SXV，含 Table S1、Figs. S1–S3 及 Eqs. S1–S99）**。

本文将传统生物学中依赖经验调参的“信息素沉积—趋化—挥发—状态切换”现象学模型，**完全重构为一个无穷时域（infinite-horizon）随机最优控制问题**，证明了信息素动力学、Weber–Fechner 趋化律、群体尺度相变、网络欧姆定律以及经典“双桥实验”中的对称性破缺与双稳态陷阱，均可以从最优控制的第一性原理中**自然涌现**。

下面对正文与补充材料的所有公式推导、物理机制与全部图表进行逐一严谨解析。

---

## 一、 研究背景与核心科学问题

### 1. 生物学背景：共识主动性（Stigmergy）与经典双桥实验
蚂蚁群体中单个个体仅掌握局域信息，却能通过 **stigmergy（共识主动性/迹线协同）** 实现高效的路径发现与食物搬运：成功觅食的返巢工蚁在路径上释放挥发性信息素，外出的觅食蚁沿信息素梯度向食物源移动，形成正反馈；同时信息素的自然挥发会清除过时路径信息 [1–7]。

在 Goss 等人 [8–11] 设计的经典**双桥实验（double-bridge experiments）**（详见 **SM Sec. SXV**）中，蚁巢与食物源之间由两条对称或长度比为 $r = \ell_2/\ell_1$ 的桥臂连接，实验揭示了三个标志性集体行为：
1. **$r = 1$（等长双桥）**：蚁群整体并无左右偏好（26 次试验中 12 次选一侧），但在**单次试验中会强烈锁定其中一条路径**（对称性破缺）；
2. **$r > 1$（不等长双桥）**：如 $r=1.4$（15/18 选短桥）与 $r=2.0$（14/14 全选短桥），且超过 $80\%$ 的蚂蚁流量集中在短桥上；
3. **路径捕获/滞留（Trapping / Bistability）**：在 $r=2.0$ 实验中，若先让蚁群在长桥上建立稳定交通（30 分钟后），再接入短桥，20–30 分钟后仅 2/18 的蚁群切换到短桥，其余 16 个仍**被困在长桥上**。

### 2. 传统建模的局限与本文的理论突破
* **传统模型的局限**：绝大多数理论依赖人为设定的现象学规则（例如 Goss 等人的幂律选择函数与无挥发延迟增长方程，见 **Eqs. S98–S99**），缺乏第一性原理基础。
* **本文的突破**：将集体觅食表述为外出的觅食蚁（$+$）与返巢蚁（$-$）之间的**随机最优控制博弈**。**原始问题设定中根本不包含“信息素”这一概念**——外出蚁仅因停留在返巢蚁密度 $\varrho_-$ 处及抵达食物源获得回报而优化自身代价；经由 **Cole–Hopf 变换**将耦合的 Hamilton–Jacobi–Bellman (HJB) 方程线性化后，变换后的价值场 $Z$ **数学上等价于信息素场**，而其最优控制反馈则自然呈现为生物趋化中的 **Weber–Fechner 对数感知律**。

---

## 二、 随机最优控制建模与控制方程推导（Main Eqs. 1–10, SM Secs. SIII–SVI）

### 1. 微观状态转移与随机动力学（Eq. 1）
蚂蚁在区域 $\Omega \subseteq \mathbb{R}^2$ 内运动，其中包含巢穴区 $\Omega_N$ 与食物区 $\Omega_F$。每只蚂蚁处于两种行为状态之一：$S_t \in \{+, -\}$（$+$ 表示离巢觅食者，$-$ 表示返巢者）。完整马尔可夫过程 $\mathbf{Y}_t = (\mathbf{X}_t, S_t)$ 满足过阻尼随机微分方程（**Eq. 1**）：
$$\mathrm{d}\mathbf{X}_t = \mathbf{u}_{\pm}(\mathbf{X}_t, t)\,\mathrm{d}t + \sqrt{2D}\,\mathrm{d}\mathbf{W}_t \tag{1}$$
其中 $D$ 为扩散系数，$\mathbf{W}_t$ 为标准维纳过程。状态在 $\Omega_F, \Omega_N$ 附近以位置依赖的泊松速率 $\Gamma_\pm(\mathbf{x})$ 发生跳变：$\mathbb{P}(S_{t+\mathrm{d}t} = \mp \mid S_t = \pm, \mathbf{X}_t = \mathbf{x}) = \Gamma_\pm(\mathbf{x})\,\mathrm{d}t$。

### 2. 耦合 Bellman 方程与 HJB 方程的推导（Eqs. 2–4, SM Eqs. S1–S9）
每只蚂蚁最小化截至下一次状态切换时刻 $\tau_\pm$ 的折现期望代价（以对立状态的价值函数减去切换奖励作为终端收益）。设 $V^\pm(\mathbf{x}, t)$ 为最优价值函数，满足耦合的 Bellman 方程（**Eqs. 2–3**）：
$$V^+ = \min_{\mathbf{u}_+} \mathbb{E}\left[ \int_t^{\tau_+} \mathrm{d}s\, e^{-\lambda(s-t)}\left( \frac{|\mathbf{u}_+|^2}{2\beta} - \alpha \varrho_- \right) + e^{-\lambda(\tau_+ - t)}(V^- - r_F) \right] \tag{2}$$
$$V^- = \min_{\mathbf{u}_-} \mathbb{E}\left[ \int_t^{\tau_-} \mathrm{d}s\, e^{-\lambda(s-t)}\left( \frac{|\mathbf{u}_-|^2}{2\beta} + U \right) + e^{-\lambda(\tau_- - t)}(V^+ - r_N) \right] \tag{3}$$
各参数物理意义（参见 **Table S1**）：
* $\beta$：迁移率/控制廉价度（running control cost 为 $|\mathbf{u}|^2/2\beta$，$\beta$ 越大控制代价越低）；
* $\lambda$：Bellman 时间折现率；
* $\alpha \varrho_-$：外出蚁因停留在返巢蚁密度 $\varrho_-$ 处而获得的**塑造奖励（shaping reward）**；
* $U(\mathbf{x}) = \frac{1}{2}\kappa |\mathbf{x}|^2$：引导返巢蚁归巢的简谐归巢势（homing potential，刚度 $\kappa$）[22, 23]；
* $r_F, r_N$：在食物区和巢穴区完成切换时获得的一次性终端奖励。
* **注意**：在第一阶段模型中，**奖励结构是单向的**——外出蚁追随返巢蚁（$\alpha\varrho_-$），而返巢蚁只受归巢势 $U$ 引导、不追随外出蚁。

**严格推导（SM Sec. SIII, Eqs. S1–S8）**：
在无穷小时间步 $[t, t+\Delta t]$ 内，状态以概率 $1-\Gamma_+(x)\Delta t$ 保持不变，以概率 $\Gamma_+(x)\Delta t$ 切换：
1. **运行代价**：展开至 $O(\Delta t)$ 得 $\left(\frac{|\mathbf{u}_+|^2}{2\beta} - \alpha\varrho_-\right)\Delta t$（**Eq. S2**）；
2. **延续项**：对 $V^+(\mathbf{X}_t, t)$ 沿 Eq. (1) 应用 **Itô 引理**（**Eq. S3**）：
   $$\mathrm{d}V^+ = \left(\partial_t V^+ + \mathbf{u}_+\cdot\nabla V^+ + D\nabla^2 V^+\right)\mathrm{d}t + \sqrt{2D}\,\nabla V^+\cdot\mathrm{d}\mathbf{W}_t$$
   随机积分期望为零，结合 $e^{-\lambda\Delta t} = 1 - \lambda\Delta t + O(\Delta t^2)$，消去两侧 $V^+$ 并除以 $\Delta t$，得 **Eq. S5**：
   $$0 = \min_{\mathbf{u}_+}\left\{ \frac{|\mathbf{u}_+|^2}{2\beta} + \mathbf{u}_+\cdot\nabla V^+ - \alpha\varrho_- + \partial_t V^+ + D\nabla^2 V^+ - \lambda V^+ + \Gamma_+ (V^- - V^+ - r_F) \right\}$$
3. **配方法求最优控制（Eq. S6–S7）**：
   $$\frac{|\mathbf{u}_+|^2}{2\beta} + \mathbf{u}_+\cdot\nabla V^+ = \frac{1}{2\beta}|\mathbf{u}_+ + \beta\nabla V^+|^2 - \frac{\beta}{2}|\nabla V^+|^2$$
   当且仅当 **$\mathbf{u}^*_\pm = -\beta \nabla V^\pm$** 时取极小值，由此得到耦合的非线性 **HJB 方程组（Eq. 4 / Eqs. S8–S9）**：
   $$\partial_t V^\pm + D\nabla^2 V^\pm - \frac{\beta}{2}|\nabla V^\pm|^2 - \lambda V^\pm + f_\pm + \Gamma_\pm(V^\mp - V^\pm - \delta_\pm) = 0 \tag{4}$$
   其中 $f_+ = -\alpha\varrho_-$，$f_- = U$，$\delta_+ = r_F$，$\delta_- = r_N$。

### 3. Cole–Hopf 变换与 Weber–Fechner 趋化律（Eqs. 5–8, SM Eqs. S10–S18）
由于控制代价 $|\mathbf{u}|^2/2\beta$ 与各向同性扩散 $D$ 具有对偶的二次结构，引入 **Cole–Hopf 变换（Eq. 5）**：
$$V^+ = -\frac{2D}{\beta}\ln Z, \qquad V^- = -\frac{2D}{\beta}\ln \Psi \qquad (Z, \Psi > 0) \tag{5}$$
利用恒等式 $\nabla^2(\ln Z) = \frac{\nabla^2 Z}{Z} - \frac{|\nabla Z|^2}{Z^2}$，HJB 方程中的二阶扩散项与二次梯度项精确抵消（**Eq. S11**）：
$$D\nabla^2 V^+ - \frac{\beta}{2}|\nabla V^+|^2 = -\frac{2D^2}{\beta}\frac{\nabla^2 Z}{Z} + \frac{2D^2}{\beta}\frac{|\nabla Z|^2}{Z^2} - \frac{\beta}{2}\cdot\frac{4D^2}{\beta^2}\frac{|\nabla Z|^2}{Z^2} = -\frac{2D^2}{\beta}\frac{\nabla^2 Z}{Z}$$
最优反馈速度瞬间化为对数梯度形式（**Eq. 6 / Eq. S12**）：
$$\mathbf{u}^*_+ = 2D\nabla\ln Z = 2D\frac{\nabla Z}{Z}, \qquad \mathbf{u}^*_- = 2D\nabla\ln \Psi \tag{6}$$
这在物理上正是生物趋化性中的 **Weber–Fechner 感知定律** [24, 25]（个体响应的是刺激浓度的相对变化 $\nabla Z / Z$）。将 Eq. (5) 代回 Eq. (4) 并乘以 $-\beta Z/2D$（及 $-\beta\Psi/2D$），得到变换后的严格演化方程（**Eqs. 7–8 / Eqs. S14–S15**）：
$$\partial_t Z = -\left( D\nabla^2 Z + \frac{\alpha\beta}{2D}\varrho_- Z - \lambda Z \ln Z \right) - \Gamma_+ Z \left( -\ln Z + \ln\Psi + \frac{\beta r_F}{2D} \right) \tag{7}$$
$$\partial_t \Psi = -\left( D\nabla^2 \Psi - \frac{\beta}{2D} U \Psi - \lambda \Psi \ln\Psi \right) - \Gamma_- \Psi \left( -\ln\Psi + \ln Z + \frac{\beta r_N}{2D} \right) \tag{8}$$

> **数值求解的关键技巧（SM Sec. SIV.a, Eqs. S16–S18）**：在强路径区域 $Z \gg 1$，直接对 $Z$ 做牛顿迭代极易发散。为此在做解析约化后，数值求解时再换回**对数变量** $w = \ln Z, v = \ln\Psi$，利用 $\nabla^2 Z = Z(\nabla^2 w + |\nabla w|^2)$，稳态体方程化为 $D(\nabla^2 w + |\nabla w|^2) - \lambda w + \frac{\alpha\beta}{2D}\varrho_- = 0$（**Eq. S17**），所有场量保持 $O(1)$ 量级；并且一切 $\int Z^{-2}$ 型积分均提取最小指数项 $\int e^{-2w}\mathrm{d}\tilde{x} = e^{-2w_{\min}} \int e^{-2(w - w_{\min})}\mathrm{d}\tilde{x}$（**Eq. S18**）以彻底避免数值上溢/下溢。

### 4. 集体 Fokker–Planck 方程与瞬时切换界面条件（Eqs. 9–10, SM Secs. SV–SVI）
由跳跃-扩散过程的生成元（**Eqs. S19–S20**）分部积分，得到蚂蚁数密度 $\varrho_\pm(\mathbf{x},t)$ 的演化方程（**Eq. 9 / Eqs. S21–S24**）：
$$\partial_t \varrho_\pm + 2D\nabla\cdot\left(\varrho_\pm \nabla\ln\chi_\pm\right) = D\nabla^2 \varrho_\pm \mp \Gamma_+ \varrho_+ \pm \Gamma_- \varrho_- \tag{9}$$
其中 $\chi_+ = Z, \chi_- = \Psi$，物种流密度为 $\mathbf{J}_\pm = 2D\varrho_\pm \nabla\ln\chi_\pm - D\nabla\varrho_\pm$。
* **零流平衡态（Eq. 10 / Sec. SV.a）**：当外出流 $\mathbf{J}_+ = \mathbf{0}$ 时，积分得 $\nabla\ln\varrho_+ = \nabla\ln Z^2$，即：
  $$\varrho_+ \propto Z^2 = e^{-\beta V^+/D} \tag{10}$$
  这正是有效温度 $D/\beta$ 下价值景观上的 **Boltzmann–Gibbs 分布**！在静止区域中，外出蚁驻留密度正比于信息素浓度的**平方**；而在循环流动的蚁群中，Eq. (10) 构成**局域热力学参考态**，偏离该参考态的密度超额（excess）正是驱动交通流的“化学势差”。
* **瞬时切换极限（$\Gamma_+ \to \infty$ 于 $\Omega_F$，$\Gamma_- \to \infty$ 于 $\Omega_N$，SM Sec. SVI, Eqs. S26–S33）**：
  * **界面钳位（Eq. S28）**：切换区内的无穷大速率迫使 Eq. (7)–(8) 的切换括号为零，从而将场值钳位：$Z = \Psi e^{\beta r_F/2D} \,(x \in \Omega_F)$，$\Psi = Z e^{\beta r_N/2D} \,(x \in \Omega_N)$。
  * **流通量与环流判据（Eqs. S29–S33）**：跨过转换区边界积分得 $\nabla\cdot\mathbf{J}_+ = -j_F\delta_{\partial\Omega_F} + j_N\delta_{\partial\Omega_N}$，$\nabla\cdot\mathbf{J}_- = +j_F\delta_{\partial\Omega_F} - j_N\delta_{\partial\Omega_N}$。**SM Sec. SVI.c–f** 严谨证明了一项重要拓扑约束：**若某一物种在某连通无源区的一端遇到纯反射壁（$\mathbf{J}_+\cdot\mathbf{n}=0$）、另一端遇到狄利克雷零条件（$\varrho_+=0$），则该区域必退化为零流 Gibbs 态，甚至导致全局无环流！** 解决办法是将蚁巢与反射壁共置于 $x=0$，将食物与反射壁共置于 $x=L$，使得两端同时充当源/汇与全反射边界，从而得到完全镜像对称的边界条件（**Eq. S33**）：
    $$Z'(0) = 0, \quad \Psi(0) = Z(0)e^{\beta r_N/2D}, \qquad \Psi'(L) = 0, \quad Z(L) = \Psi(L)e^{\beta r_F/2D}$$
    （其中 $\varrho_+(L)=0, \varrho_-(0)=0$ 是有限 $\Gamma$ 下厚度为 $\ell_\Gamma = \sqrt{D/\Gamma}$ 的内边界层的尖锐界面极限）。

---

## 三、 价值场即信息素：前向演化、弱迹极限与可行性条件（Main Eqs. 11–12, SM Secs. SVII–SIX）

### 1. 时间反演难题与“基质记忆”机制（Eq. 11）
Eq. (7) 是 HJB 方程，本质上**逆时间传播**（需要预知未来代价）。但蚂蚁与环境基质都不可能预知未来。因此，作者将非切换区内的 Eq. (7) 改为**正时间（forward-in-time）传播**（**Eq. 11**）：
$$\partial_t Z = D\nabla^2 Z + \underbrace{\frac{\alpha\beta}{2D}\varrho_- Z}_{\text{自催化沉积}} - \underbrace{\lambda Z \ln Z}_{\text{超线性降解}} \tag{11}$$
* **折现率即挥发率**：时间 $t$ 获得的奖励 $R$ 在 Bellman 目标中乘以 $e^{-\lambda t}$；而按速率 $\lambda$ 指数衰减的分子（$\dot{q}=-\lambda q$）同样满足 $q(t)=R e^{-\lambda t}$。因此，**最优控制的时间折现率 $\lambda$ 在物理上严格等价于信息素挥发率**。
* **迭代计算与稳态等价性**：正时间 Eq. (11) 在时间尺度 $\sim \lambda^{-1}$（信息素寿命）内弛豫到定态（见 **SM Fig. S2** 验证）。由于定态与时间方向无关，**正时间信息素场在稳态下精确收敛至逆时间最优控制 HJB 方程的解**！这意味着蚁群把地面当成外部存储器，通过迭代沉积自适应地“求解”出了最优控制策略（只要觅食持续时间远大于 $\lambda^{-1}$，策略即最优）。

### 2. 正定性 $Z \ge 1$ 与弱迹线性化极限（SM Secs. SVII & SIX, Eqs. S34, S42–S43）
* **极值原理证明 $Z \ge 1$（SM Eq. S34）**：若存在内点极小值 $0 < Z(x_*) < 1$，则 $\nabla^2 Z(x_*) \ge 0$；但由稳态方程 $D\nabla^2 Z = \lambda Z \ln Z - \frac{\alpha\beta}{2D}\varrho_- Z$，因 $\ln Z(x_*) < 0$ 且 $\varrho_- \ge 0$，右端严格小于 $0$，矛盾！结合食物处满足 $Z(x_F) > 1$，故在 $\Omega\setminus\Omega_F$ 上恒有 **$Z(\mathbf{x}) \ge 1$**。这一结论保证了三点核心物理性质：
  1. 降解项 $-\lambda Z \ln Z \le 0$ 处处为汇，不会出现虚假的自发产生项；
  2. 局域电阻率 $Z^{-2} \in (0, 1]$，信息素路径只能**降低**有效电阻（低于纯扩散几何长度），绝不会增大电阻；
* **弱迹极限（SM Sec. SIX, Eqs. S42–S43）**：令 $\phi = Z - 1 \ge 0$，仅在 $\phi \ll 1$ 且 $\varrho_- \ll 1$ 时展开 $(1+\phi)\ln(1+\phi) \approx \phi$，才能还原经典的线性信息素反应-扩散方程（**Eq. S43**）：
  $$\partial_t \phi = D\nabla^2 \phi + \frac{\alpha\beta}{2D}\varrho_- - \lambda \phi$$
  对比精确方程 Eq. (11) 可见：线性近似抹除了**沉积的自催化性（$\propto \varrho_- Z$）**、**有效挥发率的对数增长性（$\lambda \ln Z$）**以及**电阻的指数级衰减（$e^{-2w}$ vs $1-2\phi$）**。线性方程仅在远离食物源或觅食失败时有效；而在强路径区必须保留完整的非线性 Eq. (11)。

### 3. 觅食相 vs. 扎营相的必要判据（Eq. 12, SM Sec. SVIII, Eqs. S35–S41）
Eq. (2) 中的塑造奖励 $\alpha \varrho_-$ 是一把双刃剑：若过于强大，外出蚁的最优策略将是**永远停留在返巢蚁密度极大值 $\varrho_{\max} = \max_x \varrho_-$ 处“扎营”（camping）**，而不去食物源！
* **严格下界推导（SM Eqs. S36–S41）**：任何在随机时刻 $\tau$ 到达食物源的策略代价 $\mathcal{K}[\mathbf{u}_+, \tau]$，因控制代价非负且 $\varrho_- \le \varrho_{\max}$，必满足下界：
  $$\mathcal{K}_{\text{lb}}(\tau) = -\frac{\alpha\varrho_{\max}}{\lambda}(1 - e^{-\lambda\tau}) + e^{-\lambda\tau}(V^-(x_F) - r_F)$$
  而忽略抵抗扩散控制代价的理想“永久扎营”基准代价为 $\mathcal{K}_{\text{camp}} = -\frac{\alpha\varrho_{\max}}{\lambda}$。两者相减（**Eq. S40**）：
  $$\mathcal{K}_{\text{lb}}(\tau) - \mathcal{K}_{\text{camp}} = e^{-\lambda\tau}\left[ \frac{\alpha\varrho_{\max}}{\lambda} + V^-(x_F) - r_F \right]$$
  由于 $V^+(x_F) = V^-(x_F) - r_F = -\frac{2D}{\beta}\ln Z(x_F)$，要使存在比扎营更优的觅食策略，**必要条件**是方括号严格小于零，即（**Eq. 12 / Eq. S41**）：
  $$\Theta \equiv \frac{\alpha\beta\varrho_{\max}}{2D\lambda} < \ln Z(x_F) \tag{12}$$
  同时这也说明：只要路径存在且成功觅食，若 $\Theta$ 较大则必然有 $Z(x_F) \gg 1$，再次证明线性近似 $\phi = Z-1 \ll 1$ 在正常觅食状态下不适用。且因 $\mathcal{K}_{\text{camp}}$ 忽略了抗扩散的停驻代价，Eq. (12) 只是实际相变线的**严格下界**。

---

## 四、 单路径动力学与“欧姆定律”电路约化（Main Eqs. 13–17, Fig. 1, SM Figs. S1–S3）

### 1. 一维无量纲化与扎营相高斯解析近似（SM Sec. SX, Eqs. S44–S63）
在 $[0, L]$ 上（$\tilde{x} = x/L$），体系由五个核心无量纲数组控制：
$$\varepsilon = \frac{D}{\lambda L^2}\text{（约化扩散）}, \quad g_{F,N} = \frac{\beta r_{F,N}}{2D}\text{（切换奖励）}, \quad \mathcal{Q} = \frac{\alpha\beta Q}{2D\lambda L}\text{（约化蚁群规模）}, \quad \tilde{\kappa} = \frac{\beta \kappa L^2}{4D\lambda}\text{（归巢势刚度）}$$
在对数变量 $w = \ln Z, v = \ln \Psi$（及无量纲密度 $\varrho_\pm \leftarrow \frac{\alpha\beta}{2D\lambda}\varrho_\pm$、无量纲环流 $\mathcal{C} = \frac{\alpha\beta c}{2D\lambda^2 L}$）下，稳态体方程（**Eq. S54**）与边界条件（**Eq. S55**）极其简洁：
$$\varepsilon(w'' + w'^2) - w + \varrho_- = 0, \qquad \varepsilon(v'' + v'^2) - v - \tilde{U} = 0$$
$$w'(0) = 0, \quad v(0) = w(0) + g_N, \quad v'(1) = 0, \quad w(1) = v(1) + g_F$$

* **扎营相的解析近似（SM Eqs. S61–S63）**：当 $\mathcal{Q}$ 足够大时，$w$ 在区间内部 $\tilde{x}_*$ 处出现极大值（$w'(\tilde{x}_*)=0, w''(\tilde{x}_*)<0$），此时 $\varepsilon w''(\tilde{x}_*) = w(\tilde{x}_*) - \varrho_-(\tilde{x}_*) < 0$（即沉积压倒蒸发）。在其邻域展开成二次型 $w(\tilde{x}) \simeq w(\tilde{x}_*) - \frac{1}{2}|w''(\tilde{x}_*)|(\tilde{x}-\tilde{x}_*)^2$，由于 $w$ 在食物端最小，该营地附近通量极小、近似满足局域 Gibbs 态 $\varrho_+ \propto Z^2 = e^{2w}$，从而外出蚁密度呈现**高斯型聚集峰（Eq. S62）**：
  $$\varrho_+(\tilde{x}) \simeq \varrho_+(\tilde{x}_*) e^{-|w''(\tilde{x}_*)|(\tilde{x}-\tilde{x}_*)^2}, \qquad \text{方差 } \sigma_{\text{camp}}^2 = \frac{1}{2|w''|} = \frac{\varepsilon}{2(\varrho_- - w)}$$
  此时环流 $\mathcal{C}$ 呈指数衰减（**Eq. S63**）。

### 2. 微分欧姆定律与闭合密度解（Eqs. 13–15, SM Eqs. S56–S60）
在非切换区，稳态流守恒给出 $J_+ = \mathcal{C}, J_- = -\mathcal{C}$。定义**电路电势（circuit potentials, Eq. 13）**：
$$\varphi_+ \equiv \varepsilon \frac{\varrho_+}{Z^2} = \varepsilon \varrho_+ e^{-2w}, \qquad \varphi_- \equiv \varepsilon \frac{\varrho_-}{\Psi^2} = \varepsilon \varrho_- e^{-2v} \tag{13}$$
对其求导，$\varphi'_+ = \varepsilon e^{-2w}(\varrho'_+ - 2\varrho_+ w') = -e^{-2w} J_+$，漂移项精确对消，传输方程瞬间塌缩为**微分形式的欧姆定律（Eq. 14 / Eq. S57）**：
$$-\partial_{\tilde{x}} \varphi_+ = \mathcal{C} Z^{-2}, \qquad +\partial_{\tilde{x}} \varphi_- = \mathcal{C} \Psi^{-2} \tag{14}$$
* **物理本质**：$\varphi_+$ 度量的是实际密度超出局域 Gibbs 平衡权重（$Z^2$）的“化学势超额”，恰恰是该超额驱动了蚂蚁流量 $\mathcal{C}$；而 $Z^{-2} = e^{-2w}$ 则是**局域电阻率**——信息素越浓（$w$ 越大），路径的电导率呈**指数级增强**！
* 利用接地边界条件 $\varphi_+(1) = 0$（因 $\varrho_+(1)=0$）与 $\varphi_-(0) = 0$（因 $\varrho_-(0)=0$），积分直接给出密度的**精确闭合解析表达式（Eq. 15 / Eqs. S58–S59）**：
  $$\varrho_+(\tilde{x}) = \frac{\mathcal{C}}{\varepsilon} Z^2(\tilde{x}) \int_{\tilde{x}}^1 \frac{\mathrm{d}y}{Z^2(y)}, \qquad \varrho_-(\tilde{x}) = \frac{\mathcal{C}}{\varepsilon} \Psi^2(\tilde{x}) \int_0^{\tilde{x}} \frac{\mathrm{d}y}{\Psi^2(y)} \tag{15}$$
  再代入总蚁数约束 $\int_0^1 (\varrho_+ + \varrho_-)\mathrm{d}\tilde{x} = \mathcal{Q}$ 即可直接解出 $\mathcal{C}$（**Eq. S60**）。

### 3. 全图解析：Main Fig. 1 与 SM Figs. S1–S3
* **Main Fig. 1（正文第 2 页，所有参数取 $g_F=6, g_N=2, \tilde{\kappa}=4$）**：
  * **(a)** 单路径示意图：外出蚁 $X_+(t)$ 从巢穴（$\Gamma_-$）走向食物（$\Gamma_+$），返巢蚁 $X_-(t)$ 返回并留下轨迹供外出蚁追随。
  * **(b)** $(\mathcal{Q}, \varepsilon)$ 平面相图：色标表示最小外出漂移 $\min_{\tilde{x}} w'$。白色区域为**觅食相**（$w$ 单调递增至食物端，$w'(1) \ge 0$，最小漂移为 $0$）；橙褐色区域为**扎营相**（$w$ 出现内部极大值，最小漂移 $<0$）。实线为真实相边界 $w'(1)=0$，虚线为必要条件下界 Eq. (12) $\Theta = \ln Z(x_F)$。空心圆与方框分别标出 (c) 中的两个稳态（$\varepsilon=0.05$ 时 $\mathcal{Q}=5$ 与 $\mathcal{Q}=45$）。
  * **(c)** 上图：$\varepsilon=0.05$ 下的价值场 $w=\ln Z$（蓝）与 $v=\ln\Psi$（绿）。注意**在单向模型中，$v$ 不依赖 $\mathcal{Q}$，因此 $\mathcal{Q}=5$（实线）与 $\mathcal{Q}=45$（虚线）的绿色 $v$ 曲线完全重合**！而 $w$ 在 $\mathcal{Q}=5$ 时单调上升，在 $\mathcal{Q}=45$ 时于 $\tilde{x}\approx 0.15$ 处出现内部极大峰。下图：归一化密度 $\varrho_\pm/\mathcal{Q}$。觅食相（$\mathcal{Q}=5$）中 $\varrho_+$ 峰值在巢穴、$\varrho_-$ 峰值在食物端；扎营相（$\mathcal{Q}=45$）中 $\varrho_+$ 收缩成体内的高斯营地峰，$\varrho_-$ 也在体内出现聚集峰。
  * **(d)** 单个蚂蚁平均环流 $\mathcal{C}/\mathcal{Q}$ 随 $\mathcal{Q}$ 变化曲线（$\varepsilon=0.02, 0.05, 0.1$），红点标出扎营起始点 $w'(1)=0$。进入扎营相后，蚁群大量滞留营地，搬运效率 $\mathcal{C}/\mathcal{Q}$ 急剧跌落。
  * **(e)** **非线性欧姆定律与负微分电阻（NDR）**：$\varepsilon=0.05$ 下，嵌套端电势 $\varphi_+(0) = \mathcal{C} R^+$（下曲线）与食物端电势 $\varphi_-(1) = \mathcal{C} R^-$（上曲线）随总环流 $\mathcal{C}$ 的变化，虚线为零电流线性电阻 $R_0^\pm$ 对应的欧姆响应，红点为扎营阈值。极其关键的是：**两条电势曲线均先升后降，出现极大值后进入 $\mathrm{d}\varphi/\mathrm{d}\mathcal{C} < 0$ 的负微分电阻区**（且 $\varphi_+(0)$ 在扎营阈值之前就已进入 NDR 区！），即路径上电流越大、电阻指数下降得越快，反而需要更小的电势差来驱动！
  * **(f)** 空间电势剖面 $\varphi_+/\mathcal{C}$（实线）与 $\varphi_-/\mathcal{C}$（虚线）在 $\mathcal{Q}=0.3, 1, 3, 10, 30$ 下的变化（箭头指向 $\mathcal{Q}$ 增大方向）。因 $v$ 不变，所有虚线完全重合；而随着 $\mathcal{Q}$ 增大，实线 $\varphi_+/\mathcal{C}$ 整体下降数个量级（电导率指数剧增），在 $\mathcal{Q}=30$ 时体区内几乎平坦（局域 Gibbs 平衡），电势降落集中到靠近食物端的边界层。
* **SM Fig. S1（第 17 页）**：将单路径相图扩展至 $(\mathcal{Q}, g_F)$、$(\mathcal{Q}, g_N)$、$(\mathcal{Q}, \tilde{\kappa})$ 与 $(g_F, \varepsilon)$ 四个参数截面。图 (a)(d) 显示食物奖励 $g_F$ 越大，觅食相越宽；图 (b) 显示巢穴奖励 $g_N$ 几乎不影响相边界；图 (c) 显示归巢势刚度 $\tilde{\kappa}$ 过大（$\gtrsim 15$）会导致 $v(1)$ 过低进而拉低 $w(1)=v(1)+g_F$，从而压制觅食诱发扎营；所有截面上虚线下界均系统性位于实线相界内侧。
* **SM Fig. S2（第 18 页）**：正时间演化方程（Eqs. S64–S65）从无蚂蚁初态出发的弛豫动力学。$J_+(1/2,t)/\mathcal{C}$、$\Theta(t)/\Theta$ 与 $w(1,t)/w(1)$ 在觅食相（$\mathcal{Q}=5$）约 $\tilde{t}\simeq 20$、在扎营相（$\mathcal{Q}=45$）约 $\tilde{t}\simeq 40$ 经阻尼振荡精准收敛至 $1$（稳态求解器结果），严格验证了正时间传播与稳态 HJB 解的等价性。
* **SM Fig. S3（第 19 页）**：数值算法验证。(a) $\mathcal{Q}=45$ 时 Picard 外迭代对松弛因子 $\omega=0.1, 0.3$ 收敛至残差 $10^{-12}$，而 $\omega=0.6, 0.9$ 发散；(b) 后向欧拉时间步收敛阶为一阶 $\mathcal{O}(\Delta t)$；(c) 空间网格收敛阶为二阶 $\mathcal{O}(N^{-2})$。

### 4. 任意路径网络的电路约化（Eqs. 16–17, SM Eqs. S67–S80）
将欧姆定律推广至连接巢穴与食物的 $P$ 条并联路径（第 $i$ 条弧长 $L_i$）。由巢穴处 $\varrho_+$ 连续得 $\mathcal{C}_i^+ R_i^+ = \varphi_+(0)$，由食物处 $\varrho_-$ 连续得 $\mathcal{C}_i^- R_i^- = \varphi_-(L_i)$，结合节点流守恒 $\sum_i \mathcal{C}_i^+ = \sum_i \mathcal{C}_i^- = \mathcal{C}_{\text{tot}}$，导出**并联分流律（Eqs. 16–17 / Eqs. S75, S79）**：
$$\mathcal{C}_i^+ = \mathcal{C}_{\text{tot}} \frac{(R_i^+)^{-1}}{\sum_j (R_j^+)^{-1}}, \qquad \mathcal{C}_i^- = \mathcal{C}_{\text{tot}} \frac{(R_i^-)^{-1}}{\sum_j (R_j^-)^{-1}} \tag{16}$$
$$R_i^+ = \int_0^{L_i} e^{-2w_i}\mathrm{d}\tilde{x}, \qquad R_i^- = \int_0^{L_i} e^{-2v_i}\mathrm{d}\tilde{x} \tag{17}$$
* **两大深刻物理推论（SM Sec. SXI.c–d）**：
  1. **串并联电路代数**：一旦场 $w, v$ 已知，任意复杂路径网络完全约化为串并联非线性电阻网络，**无需再求解任何偏微分方程**（全部非线性来源于每条路径电阻率对所承载电流的指数依赖）；
  2. **必须引入四条独立电流（$\mathcal{C}_1^\pm, \mathcal{C}_2^\pm$）**：若错误假设每条路径上外出与返回电流大小相等（$\mathcal{C}_i^+ = \mathcal{C}_i^- = \mathcal{C}_i$），则两端连续性会同时给出 $\mathcal{C}_1 R_1^+ = \mathcal{C}_2 R_2^+$ 与 $\mathcal{C}_1 R_1^- = \mathcal{C}_2 R_2^-$，对单一比值 $\mathcal{C}_1/\mathcal{C}_2$ 施加两个独立约束，使网络超定！物理原因在于：**沿路径 1 到达食物的蚂蚁没有任何义务必须沿路径 1 返回**，外出流与返回流分别由各自的电阻网络独立分配，从而在环路上形成真正的净环流（$\mathcal{C}_i^+ - \mathcal{C}_i^- \neq 0$）。

---

## 五、 单向标记的局限性与双向标记对双桥实验的完整解释（Main Eqs. 18–20, Fig. 2, SM Secs. SXII–SXV）

### 1. 为何单向标记无法产生对称性破缺与双稳态（Eq. 18, SM Eq. S81）
利用电路约化，可以一眼看穿单向标记模型的因果链（**Eq. 18 / Eq. S81**）：
$$\tilde{U}_i \longrightarrow v_i \longrightarrow R_i^- \longrightarrow \mathcal{C}_i^- \longrightarrow \varrho_{-,i} \longrightarrow w_i \longrightarrow R_i^+ \longrightarrow \mathcal{C}_i^+ \tag{18}$$
这是一条**单向开环依赖链**：返巢场 $v_i$ 仅由归巢势 $\tilde{U}_i$ 与几何长度决定，完全不受蚂蚁密度影响；继而 $R_i^-, \mathcal{C}_i^-, \varrho_{-,i}$ 全部被几何结构彻底锁死！
* 当 $r = 1$（等长双桥）时，由弧交换对称性必有 $v_1 \equiv v_2 \implies R_1^+ = R_2^+$，无论蚁群规模 $\mathcal{Q}$ 多大，**唯一的定态永远是 50/50 均分**，不可能发生路径选择；
* 当 $r \neq 1$ 时，短弧永远分得更多流量，与历史无关，**绝无双稳态**。

### 2. 双向标记模型与沉积—感知矩阵（Eq. 19, SM Eqs. S82–S92）
受阿根廷蚁（*L. humile*）实验启发（Goss 等人 [9] 发现工蚁在离巢和返巢双向均留下并读取同一化学信息素），引入双向标记：设返巢蚁以单位速率沉积、外出蚁以相对速率 $\sigma \ge 0$ 沉积，则局部总标记密度为 $m(x) = \varrho_-(x) + \sigma\varrho_+(x)$（**Eq. S82**）；外出与返巢蚁分别以权重 $\alpha$ 和 $\alpha_-$ 追随该标记，运行代价变为 $f_+ = -\alpha m, f_- = U - \alpha_- m$（**Eq. S83**）。

定义感知不对称度 $\sigma_- \equiv \alpha_-/\alpha$ 与交叉耦合系数 $\eta \equiv \sigma\sigma_-$，经同样的 Cole–Hopf 变换与无量纲化，得到双向标记的稳态对数场方程（**Eq. 19 / Eqs. S90–S92**）：
$$\begin{aligned} \varepsilon(w'' + w'^2) - w + \varrho_- + \sigma\varrho_+ &= 0, \\ \varepsilon(v'' + v'^2) - v - \tilde{U} + \sigma_-\varrho_- + \eta\varrho_+ &= 0. \end{aligned} \tag{19}$$
其中矩阵 $\begin{pmatrix} 1 & \sigma \\ \sigma_- & \eta \end{pmatrix}$ 构成**沉积—感知矩阵**（行代表读取者，列代表沉积者）。正是交叉项 $\eta = \sigma\sigma_-$ 闭合了反馈回路，使返巢电阻 $R_i^-$ 反过来依赖于密度与电流；而将 $\sigma$ 或 $\sigma_-$ 任一设为零都会重新断开 Eq. (18) 的反馈链。注意：整个电路约化与欧姆定律 Eqs. (13)–(17) 保持**完全不变**！

### 3. 对称性破缺、短路径选择与双稳态陷阱（Eq. 20, Fig. 2, SM Secs. SXIV–SXV）
作者在 **AUTO-07p** 软件中使用伪弧长延拓（pseudo-arclength continuation，详见 **SM Sec. SXIV, Eqs. S93–S97**：将微分欧姆定律 Eq. S93 写入 ODE 状态，每条弧 10 维、总维度 $\mathrm{NDIM}=20$，共 $\mathrm{NBC}=26$ 个边界与节点耦合条件，精确匹配 7 个自由参数）求解双桥图上的 Eq. (19)，并定义交通不对称度作为序参量（**Eq. 20**）：
$$\mathcal{A} = \frac{\mathcal{C}_1^+ - \mathcal{C}_2^+}{\mathcal{C}_1^+ + \mathcal{C}_2^+}, \qquad \text{优势路径流量占比 } \mathcal{T} \equiv \frac{\max_i(\mathcal{C}_i^+)}{\mathcal{C}_{\text{tot}}} = \frac{1 + |\mathcal{A}|}{2} \tag{20}$$

结合 **Main Fig. 2**（$\varepsilon=0.05, g_F=6, g_N=2, \tilde{\kappa}=4, \mathcal{Q}=2.154, \sigma_-=1$）逐图解析三大核心物理发现：
1. **对称双桥（$r=1$）上的负微分电阻驱动分岔（Fig. 2b, c, d, f）**：
   * 当 $\sigma$ 较小时，外出蚁几乎不标记，扰动无法放大，对称解 $\mathcal{A}=0$ 稳定。
   * 随着 $\sigma$ 增大，同一批选择某条路径的蚂蚁会自己强化该路径、指数量级降低其电阻，即体现为**负微分电阻**（$\delta\varphi_+(0)/\delta\mathcal{C} < 0$）。在总蚁数守恒约束下，当有效微分电导达到临界条件 $\mathrm{d}\varphi_+(0)/\mathrm{d}\mathcal{C} = 0$ 时，系统在 $\sigma_c = 0.8954$ 处发生**弱亚临界叉式分岔（weakly subcritical pitchfork bifurcation）**（**Fig. 2b**）。对称分支在 $\sigma_c$ 之后失稳；两条破缺分支先微弱向后折返至折叠点（fold）$\sigma = 0.8905$（$|\mathcal{A}|=0.48$），随后迅速增长至最大不对称度 $|\mathcal{A}|=0.60$。分岔点附近满足平均场平方根标度 $|\mathcal{A}| \sim |\sigma - \sigma_c|^{1/2}$（Fig. 2b 插图，拟合指数 $0.496$）。
   * **Fig. 2f** 显示优势路径占比 $\mathcal{T}$ 饱和于 **$80.0\%$**，与 Goss 等人 [9] 测得的 $>80\%$ 以及 Perna 等人 [7] 模型的 $\simeq 81\%$ 上限高度吻合（且随 $\mathcal{Q}$ 增大，饱和度从 $\mathcal{Q}=2$ 的 $74.7\%$ 升至 $\mathcal{Q}=3$ 的 $92\%$；当 $\mathcal{Q} > 2.04$ 时分岔由超临界转为亚临界）。
   * **Fig. 2c** 显示总环流 $\mathcal{C}_{\text{tot}}$ 在大 $\sigma$ 下指数衰减（因蚁群被强标记吸引堆聚在巢穴附近宽度为 $\ell_N$ 的营地，导致 $\mathcal{C}_{\text{tot}} \approx \mathcal{C}_* e^{-2\mathcal{Q}\sigma/\ell_N}$；插图显示对称分支自身在 $\sigma=0.876$ 与 $0.907$ 处也存在一对折叠点）。**Fig. 2d** 展示了 $\sigma-\sigma_c=0.1, r=1$ 破缺分支上首选弧 1 与非首选弧 2 的密度分布 $\varrho_\pm$ 对比。
2. **不等长双桥（$r = \ell_2/\ell_1 \neq 1$）与双稳态陷阱（Fig. 2e）**：
   * 当 $r > 1$ 时，长弧上的归巢势代价 $\tilde{\kappa}\tilde{x}^2$ 更大，导致返巢电阻 $R_2^- > R_1^-$，从而天然偏向短弧 1。这种几何偏置将对称叉式分岔展开（unfold）为一条 **S 形分支曲线（Fig. 2e）**。
   * **双稳态窗口（$0.981 < r < 1.015$）**：在右侧灰色阴影区内，选择短弧（$\mathcal{A}>0$）与锁定长弧（$\mathcal{A}<0$）的两个稳态共存。因此，**若蚁群先前已经锁定了长弧，它就会留在这个亚稳态中直到长度差超过折叠分岔极限 $r \approx 1.015$ 才被迫切换**（这直接解释了 Goss 实验中后接入短桥时的“长桥陷阱”现象，以及长度比足够大时 100% 切换至短桥）。
   * **左侧第二对折叠点（$0.919 < r < 0.954$）**：当弧 2 更短时（$r < 1$），灰色窗口内共存的三个态全部满足 $\mathcal{A} < 0$（即全部偏好短弧 2，仅选择强度不同）。*（注：$r>1$ 与 $r<1$ 未呈严格反演对称，是因为无量纲化以 $\ell_1$ 为基准固定了 $\varepsilon = D/\lambda\ell_1^2$，改变 $r$ 相当于改变了系统总尺寸与相对扩散强度。）*

### 4. 与 Goss 等人现象学模型的本质物理差异（SM Sec. SXV, Eqs. S98–S99）
* **Goss 模型（Eqs. S98–S99）**：
  1. 短路径选择依赖**渡越时间延迟**（$t-20$ vs $t-20r$）；
  2. **完全丢弃了信息素挥发项**，导致标记量 $S_j, L_j \to \infty$ 无限增长，系统**不存在任何非平衡定态**——其选择是一个不可逆的瞬态棘轮（transient ratchet），所谓“陷阱”在构造上就是永久的。
* **本文理论**：
  1. 短路径选择源于**稳态电阻的指数长度/势场依赖**（$R_i^+ = \int e^{-2w_i}\mathrm{d}\tilde{x}$），无需诉诸传递时间延迟；
  2. **内禀包含信息素挥发（即 Bellman 折现率 $\lambda$）**，是一个真正的**非平衡定态理论**，路径陷阱必须由反馈强度克服几何偏置来“挣得”，且仅在双稳态窗口内存在（在有噪声的有限群体中具有有限的驻留时间）。

---

## 六、 物理意义总结与跨学科启示

1. **智能行为与热力学/电路物理的统一**：本文证明了生物群体看似复杂的自适应觅食与集体决策规则，可以由个体层面最简单的“代价最小化 + 折现”随机最优控制导出。通过 Cole–Hopf 变换与电路约化，生物化学信息素场与非线性电阻网络在数学上建立了严格的同构关系（负微分电阻 $\leftrightarrow$ 对称性破缺，化学势超额 $\leftrightarrow$ 环流驱动力，指数电导 $\leftrightarrow$ 正反馈放大）。
2. **理论与实验的桥梁**：明确指出传统线性化信息素方程仅在 $\Theta \ll 1$ 的极弱路径/失败区域成立；在真实的强信息素路径下，必须考虑自催化沉积与对数增长的降解项。这为理解蚁群在不等长路径间的动态切换与滞留提供了坚实且可定量检验的理论框架。