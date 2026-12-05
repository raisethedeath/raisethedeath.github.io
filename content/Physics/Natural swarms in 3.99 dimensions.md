这篇文章发表于 *Nature Physics* **19**, 1043–1049 (2023)，由意大利罗马大学与 CNR 复杂系统研究所的 Andrea Cavagna、Luca Di Carlo、Irene Giardina、Tomás S. Grigera、Giulia Pisegna 和 Mattia Scandolo 等人合作完成，题为《*Natural swarms in 3.99 dimensions*》（《3.99 维中的自然虫群》）。

论文标题直接致敬了诺贝尔奖得主 Kenneth G. Wilson 与 Michael E. Fisher 于 1972 年发表的奠基性文章《*Critical Exponents in 3.99 Dimensions*》[11]（开创 $\epsilon = 4 - d$ 重整化群展开）。本文首次将**动态重整化群（Renormalization Group, RG）**的无参数定量预测成功应用于真实的活体生物群体，在**一圈（one-loop）近似（65 个费曼图）**下发现了一个**活性与惯性共同相关（relevant）的全新不动点**，预言三维动力学临界指数 $z = 1.35$，与野外天然摇蚊群实验测得结果（$z_{\text{exp}} = 1.37 \pm 0.11$）及三维微观模拟结果（$z_{\text{sim}} = 1.35 \pm 0.04$）高度吻合。

下面对全文的物理背景、场论方程推导、RG 流图与交叉机制、统计回归方法、微观模拟及全部 4 幅图表进行详尽严谨的解析。

---

## 一、 科学背景、核心谜题与不可压缩近似的物理基础

### 1. 动力学临界指数 $z$ 的巨大鸿沟
野外对自然摇蚊群（swarms of midges）的三维追踪观测已证实了统计物理学中临界现象的两大核心标志：
1. **无标度空间关联（scale-free correlations）**：关联长度 $\xi$ 随虫群系统尺寸 $L$ 线性增长 [8]；
2. **动力学标度律（dynamic scaling / 临界慢化）**：集体弛豫时间随关联长度呈幂律发散，$\tau \sim \xi^z$，从而定义了**动力学临界指数 $z$** [9]。

然而，实验测得的摇蚊群动力学指数（经本文统计学修正后）为 **$z_{\text{exp}} = 1.37 \pm 0.11$**，远小于标准过阻尼铁磁体（Hohenberg–Halperin 分类中的 **Model A** [35]）的 $z \approx 2$！较小的 $z$ 意味着方向涨落能在群体中以快得多的速度传播与弛豫。物理学必须回答：**究竟是什么机制将 $z$ 从 $2$ 压低到了 $1.37$？**

已知有两个分别能加速信息传播的因素：
* **因素一：活性（Activity / 自推进）**：粒子通过自身运动直接输运涨落。Chen、Toner 与 Lee（2015）[18] 对无惯性的不可压缩近临界活性流体做了 RG 分析，发现活性将 $d=3$ 的指数从 $2$ 降至 **$z = 1.73$**——虽有改善，但仍与 $1.37$ 存在巨大鸿沟。
* **因素二：惯性（Inertia / 自旋守恒）**：源于主序参量（极化/速度方向 $\boldsymbol{\psi}$）与旋转对称性生成元（自旋 $\mathbf{s}$）之间的**可逆耦合**。在无显式耗散的平衡态极限下，这种耦合导致全局自旋守恒，使动力学指数从 Model A 的 $z \approx 2$ 精确降为超流氦与反铁磁体（**Models E/F/G** [35,38]）的 **$z = d/2 = 1.5$**（对所有 $d \le 4$ 精确成立）。但这依然高于 $1.37$。

**本文核心洞察**：单独考虑活性（$1.73$）或单独考虑惯性（$1.5$）都无法解释自然虫群，只有**活性与惯性同时起作用**，才能在 RG 下流向一个全新的**活性-惯性不动点**并给出 $z \approx 1.35$！

### 2. 为何可以采用“不可压缩近似”（$\nabla \cdot \mathbf{v} = 0$）？
* **技术必然性**：若同时保留可逆惯性耦合与密度场涨落，理论需要处理速度 $\mathbf{v}$、自旋 $\mathbf{s}$、密度 $\rho$ 三个耦合场 [39,40]，导致单圈 RG 计算在技术上不可行。遵循文献 [18]，作者施加不可压缩条件 $\nabla\cdot\mathbf{v}(\mathbf{x},t) = 0$ 消去密度场。
* **物理合理性**：在可压缩活性物质中，极性相变通常因密度-取向耦合而变成**一阶相变（first-order）** [41]，这将直接破坏临界标度律。然而，自然虫群中确实观测到了微弱的密度涨落与清晰的二阶临界动力学标度律 [9]。近期研究表明 [42–44]，有限尺寸活性系统存在交叉现象：只要系统尺寸小于某阈值，密度涨落很弱，物理行为由**不可压缩二阶临界理论**支配（直到无限大系统极限下才转变为一阶相变）。这为使用不可压缩场论研究有限尺度自然虫群提供了坚实的物理依据。

---

## 二、 不可压缩活性惯性动态场论（Eqs. 1–7, Fig. 2）

### 1. 任意 $d$ 维张量自旋与辛泊松括号（Eq. 1）
定义极化矢量场 $\boldsymbol{\psi}(\mathbf{x}, t) = \mathbf{v}(\mathbf{x}, t)/v_0$（$v_0$ 为微观速率，保留 $v_0$ 以便取 $v_0 \to 0$ 平衡极限）。因为不可压缩约束要求 $\boldsymbol{\psi}$ 具有与空间相同的维度 $d$，且 RG 需在 $d = 4 - \epsilon$ 维展开，所以作为旋转生成元的“自旋”不能是仅在三维存在的轴矢量，而必须推广为 **$d \times d$ 反对称张量 $s_{\alpha\beta}(\mathbf{x}, t) = -s_{\beta\alpha}(\mathbf{x}, t)$**。

可逆惯性动力学由如下**泊松括号（Poisson bracket, Eq. 1）**定义 [35]：
$$\{s_{\alpha\beta}(\mathbf{x}, t), \psi_\gamma(\mathbf{x}', t)\} = 2g\,\mathbb{I}_{\alpha\beta\gamma\rho}\psi_\rho(\mathbf{x}, t)\delta^{(d)}(\mathbf{x} - \mathbf{x}') \tag{1}$$
其中 $g$ 为调控辛结构的可逆耦合常数，$\mathbb{I}_{\alpha\beta\gamma\nu} = \frac{1}{2}(\delta_{\alpha\gamma}\delta_{\beta\nu} - \delta_{\alpha\nu}\delta_{\beta\gamma})$ 为反对称空间单位张量。注意常数 $2$ 恰好抵消了 $\mathbb{I}$ 中的 $1/2$，表明总自旋 $S_{\alpha\beta} = \int \mathrm{d}^d x\, s_{\alpha\beta}$ 恰是 $\boldsymbol{\psi}$ 场在 $(\alpha,\beta)$ 平面内旋转的生成元。

### 2. 耦合运动方程与各向异性动理学系数（Eqs. 2–6）
将 Toner–Tu 非平衡对流项与反铁磁/超流的可逆泊松结构结合，得到不可压缩活性惯性动力学场方程（**Eqs. 2–5**）：
$$D_t \psi_\alpha = -\Gamma \frac{\delta\mathcal{H}}{\delta \psi_\alpha} + g \psi_\beta \frac{\delta\mathcal{H}}{\delta s_{\alpha\beta}} - \partial_\alpha \mathcal{P} + \theta_\alpha \tag{2}$$
$$D_t s_{\alpha\beta} = -\Lambda_{\alpha\beta\gamma\nu}\frac{\delta\mathcal{H}}{\delta s_{\gamma\nu}} + 2g\,\mathbb{I}_{\alpha\beta\gamma\nu}\psi_\gamma \frac{\delta\mathcal{H}}{\delta \psi_\nu} + \zeta_{\alpha\beta} \tag{3}$$
其中物质导数反映**活性打破了伽利略不变性**（故一般有 $\gamma_v, \gamma_s \neq 1$ 且 $\gamma_v \neq \gamma_s$）：
$$D_t \psi_\alpha = \partial_t \psi_\alpha + \gamma_v v_0 \psi_\nu \partial_\nu \psi_\alpha, \qquad D_t s_{\alpha\beta} = \partial_t s_{\alpha\beta} + \gamma_s v_0 \psi_\nu \partial_\nu s_{\alpha\beta} \tag{4}$$
粗粒化 Landau–Ginzburg 有效哈密顿量为（**Eq. 5**，在无标度临界流形 $r=0$ 上研究）：
$$\mathcal{H} = \int \mathrm{d}^d x \left[ \frac{1}{2}\partial_\beta\psi_\alpha\partial_\beta\psi_\alpha + \frac{r}{2}\psi^2 + \frac{u}{4}\psi^4 + \frac{1}{2}s^2 \right] \tag{5}$$
> *【张量缩并细节注记】*：在反对称张量空间中，内积按独立分量求和定义 $\frac{1}{2}s^2 \equiv \frac{1}{4}s_{\alpha\beta}s_{\alpha\beta}$（等价于 $\sum_{\alpha<\beta}\frac{1}{2}s_{\alpha\beta}^2$），对应泛函变分内积带有因子 $1/2$（即 $\mathbb{I}$ 的迹规则）。这一约定使 Eqs. (1)–(3) 的可逆项精确保持能量守恒，同时也解释了下文自旋噪声关联中的系数 $4$。

* **不可压缩投影**：压力 $\mathcal{P}$ 在动量空间中强制满足 $P^\perp_{\alpha\beta}\psi_\beta = \psi_\alpha$（投影算符 $P^\perp_{\alpha\beta} = \delta_{\alpha\beta} - k_\alpha k_\beta/k^2$）。因此 Eq. (2) 及其极化噪声 $\theta_\alpha$ 均需做横向投影：
  $$\langle \theta_\alpha(\mathbf{k}, t)\theta_\beta(\mathbf{k}', t') \rangle = (2\pi)^d 2\tilde{\Gamma} P^\perp_{\alpha\beta} \delta^{(d)}(\mathbf{k}+\mathbf{k}')\delta(t-t')$$
  非平衡状态下有 $\tilde{\Gamma} \neq \Gamma$（违反常规涨落-耗散定理）；且因投影操作，仅有横向系数 $\Gamma^\perp$ 保留（记为 $\Gamma$）。
* **自旋输运系数的各向异性（Eq. 6）**：因为 Eq. (3) 没有不可压缩投影，RG 在 $k$ 空间会自动生成各向异性修正 [47]，故必须从一开始取一般形式（**Eq. 6**）：
  $$\Lambda_{\alpha\beta\gamma\nu} = \left( \lambda^\perp \mathbb{P}^\perp_{\alpha\beta\gamma\nu} + \lambda^\parallel (\mathbb{I} - \mathbb{P}^\perp)_{\alpha\beta\gamma\nu} \right) k^2 \tag{6}$$
  其中 $\mathbb{P}^\perp_{\alpha\beta\gamma\nu}$ 为反对称张量空间的横向投影算符。**$\Lambda \propto k^2$（即 $k=0$ 处为零）保证了不可逆弛豫项依然严格守恒总自旋**（且即便初始忽略该 $k^2$ 项，泊松结构也会在 RG 下自动产生它 [46]）。自旋噪声关联为：
  $$\langle \zeta_{\alpha\beta}(\mathbf{k}, t)\zeta_{\gamma\nu}(\mathbf{k}', t') \rangle = (2\pi)^d 4\tilde{\Lambda}_{\alpha\beta\gamma\nu}\delta^{(d)}(\mathbf{k}+\mathbf{k}')\delta(t-t')$$
  同样在非平衡态下允许 $\lambda^{\perp,\parallel} \neq \tilde{\lambda}^{\perp,\parallel}$。

### 3. 有效耦合常数与上临界维数（Eq. 7）
在 RG 变换中提取出与场量纲无关、唯一决定物理预言的两大核心无量纲有效耦合常数（**Eq. 7**）：
$$c_v = v_0 \gamma_v \frac{\tilde{\Gamma}^{1/2}}{\Gamma^{3/2}}, \qquad f = g^2 \frac{\tilde{\lambda}^\parallel}{(\lambda^\parallel)^2 \Gamma} \tag{7}$$
* $c_v$：调控**活性（自推进对流）**的有效耦合（当 $v_0 \to 0$ 时归零）；
* $f$：调控**可逆惯性耦合**的有效常数。
所有有效耦合的标度维数均正比于 $4 - d$，表明理论的上临界维数为 **$d_c = 4$**，从而严格适用 **$\epsilon = 4 - d$ 动量壳层 RG 展开**（一圈近似共计算 65 个费曼图）。

---

## 三、 重整化群流图、新颖不动点与有限尺度交叉（Figs. 1–2）

### 1. 保守平面（$\eta = 0$）上的四个不动点（Fig. 1a）
**Fig. 1a（第 2 页）** 展示了无自旋耗散（$\eta = 0$）平面上由 RG 方程数值积分得到的流线，存在四个不动点：
1. **平衡非惯性不动点（黑方块，$c_v^* = 0, f^* = 0$）**：$z = 2.0$，对应经典偶极铁磁体（Model A + 螺线管约束 [35,48]），对 $c_v$ 和 $f$ 均不稳定；
2. **平衡惯性不动点（蓝菱形，$c_v^* = 0, f^* \neq 0$）**：$z = 1.5$（即 $d/2$），对应平衡态超流与各向同性反铁磁体（Models E/F/G），沿平衡轴稳定，但对活性微扰 $c_v$ 不稳定；
3. **活性非惯性不动点（绿三角，$c_v^* \neq 0, f^* = 0$）**：$z = 1.73$，对应 Chen 等人 [18] 的无惯性不可压缩活性流体。该点仅在严格 $f=0$ 轴上稳定，**一旦施加微弱可逆惯性微扰 $f \neq 0$，RG 流线立即进入灰色“RG 不稳定边界”而发散**！这揭示了一个深刻事实：*从惯性动力学通往过阻尼非惯性行为的物理途径，绝不是强行杀死坐标与动量间的可逆耦合，而是引入自旋耗散 $\eta$！*
4. **活性惯性不动点（红圆点，$c_v^* \neq 0, f^* \neq 0$）**：**$z = 1.34(8) \approx 1.35$**（在 $d=3$）。这是保守平面上**唯一全局稳定的不动点**，正是由活性与惯性协同催生的新普适类！

### 2. 引入自旋耗散 $\eta$ 后的三维 RG 流与交叉尺度（Fig. 1b, Fig. 2）
现实中的虫群可能与空气环境交换角动量，因此 $\Lambda$ 中可能存在非零的 $k$ 无关耗散项 $\eta$：$\Lambda \sim (\lambda^\parallel + \lambda^\perp)k^2 + \eta$。RG 计算表明 $\eta$ 的标度维数**恒为正（relevant）**，即随着大尺度粗粒化迭代，$\eta \to \infty$。

为此，作者在 **Fig. 1b** 中引入紧致化的**约化耗散 $\hat{\eta} = \frac{\eta}{1+\eta} \in [0, 1]$** 和**约化惯性耦合 $\hat{f} = (1-\hat{\eta})f$**（使得在过阻尼极限 $\hat{\eta} = 1$ 时 $\hat{f} \equiv 0$，惯性自动消去）：
* **Fig. 1b** 清晰显示：只要从接近 $\hat{\eta}=0$ 的弱耗散与强活性初始条件出发，RG 流首先迅速被吸引到活性惯性不动点（$z=1.35$）附近并在其邻域盘桓许多次迭代，最终才偏离保守平面、流向过阻尼线（$\hat{\eta}=1$）上的**活性过阻尼不动点（绿四面体，$z=1.73$）**！（注意尽管 $\hat{f}$ 在 $\eta=0, f=0$ 和 $\hat{\eta}=1$ 两条线上都为零，但唯有 $\hat{\eta}=1$ 才是物理正确的过阻尼极限。）

**为何渐近不稳定的不动点能统治真实自然虫群？（Fig. 2, 第 3 页）**
正如铁磁体在略高于 $T_c$ 时虽渐近流向 $T^*=\infty$，但只要尺寸 $L \ll \xi$ 仍受临界不动点控制一样，这里由交叉长度尺度 $\mathcal{R} = \sqrt{\lambda^\parallel / \eta}$ 与交叉指数 $\kappa = 2/z$ 决定：
* **欠阻尼有限尺寸区间（$L \ll \mathcal{R}^\kappa = (\lambda^\parallel/\eta)^{1/z}$，即 $\eta L^z \ll 1$）**：RG 迭代步数不足以逃离活性惯性不动点的吸引盆，体系宏观行为由 **$z = 1.35$** 支配（自然虫群所属区间！）；
* **过阻尼渐近区间（$L \gg (\lambda^\parallel/\eta)^{1/z}$，即 $\eta L^z \gg 1$）**：泊松结构被耗散冲刷殆尽，自旋退耦，指数交叉至 **$z = 1.73$**。

---

## 四、 弱耗散、强活性与 RG 交叉的实验-模拟验证（Fig. 3）

**Fig. 3（第 4 页）** 给出了证明自然摇蚊群确实处于“弱耗散 + 强活性”初始 RG 条件及真实交叉行为的关键证据：
1. **Fig. 3a（弱耗散验证）**：利用速度时间关联函数 $C(t/\tau)$ 定义形状函数 $h(t/\tau) = -\log C(t/\tau)/(t/\tau)$。当 $t/\tau \to 0$ 时：
   * 过阻尼指数弛豫 $C \sim e^{-t/\tau} \implies h \to 1$（Vicsek 模拟，绿色曲线）；
   * 欠阻尼惯性弛豫 $C \sim 1 - \mathcal{O}(t^2) \implies h \to 0$。
   图中**真实自然虫群（橙线）**与**近临界 ISM 模拟（紫线）**在 $t/\tau \to 0$ 时均明确趋向于 $0$，证实摇蚊群处于弱耗散欠阻尼区（$\eta \ll 1$）。
2. **Fig. 3b（强活性验证）**：同时对比速度时间关联函数（实线）与相互作用网络关联函数（虚线，测量 $t$ 时刻后仍保留在前 $n_c=18$ 个最近邻中的粒子比例）。无论是自然虫群（上，$\tau_{\text{vel}}=0.22\text{ s}$ vs $\tau_{\text{net}}=0.21\text{ s}$）还是 ISM 模拟（下，$\tau_{\text{vel}}=1.00$ vs $\tau_{\text{net}}=0.90$），**网络重排时间尺度与速度弛豫时间尺度几乎完全相等**——证明体系具有强活性（$c_v$ 远离零）。
3. **Fig. 3c 与 3d（RG 流与有效指数交叉）**：放大展示了从“弱耗散-强活性”出发的 RG 轨线（3c），以及有效临界指数 $z$ 和 $\hat{\eta}$ 随 RG 迭代步数的演化（3d）：$z$ 在迭代 $3\text{--}16$ 步内保持在 **$1.35$** 的稳定平台（对应实空间尺度 $L \ll \mathcal{R}^{2/z}$ 的自然虫群），随后在 $18\text{--}35$ 步经历交叉跃升，在超宏观尺度（$L \gg \mathcal{R}^{2/z}$）渐近收敛至 **$1.73$**。

---

## 五、 实验数据回归重构、三维 ISM 模拟与三重定量验证（Eqs. 8–12, Fig. 4, Methods）

### 1. 野外实验扩展与 RMA 回归分析（Eqs. 9–12, Fig. 4a, c, d）
* **数据集扩展**：采用三台同步高速相机（$170\text{ fps}$）结合 GReTA 三维追踪算法 [51]，在文献 [9] 基础上新增 8 组更大规模虫群事件（最大虫群由 $N=278$ 扩充至 **$N=780$**，覆盖 $80\text{ ms}<\tau<610\text{ ms}$ 与 $50\text{ mm}<\xi<250\text{ mm}$）。
* **为何摒弃最小二乘回归（LS）改用简化主轴回归（RMA）？**
  在模态 $k = \xi^{-1}$ 处检验标度律 $\log\tau = z\log\xi + c$ 时，标准 LS 回归假设横坐标 $x = \log\xi$ **绝对精确无误差**。当 $x$ 同样存在实验测量不确定度时，LS 会系统性地出现“衰减偏倚”从而**低估斜率** [49]（LS 在旧数据集给出 $1.12\pm 0.16$，在新数据集仅给出 $1.16\pm 0.12$）。
  因此作者采用了统计学中对 $x, y$ 误差一视同仁的 **Reduced Major Axis (RMA) 回归** [52,53]（**Eqs. 9–12**）：最小化每个数据点与拟合线之间以平行于坐标轴为两直角边的直角三角形面积之和（**Fig. 4a 插图**，$\Delta x_i \Delta y_i / 2$）：
  $$\Sigma(\alpha, \beta) = \frac{1}{N}\sum_{i=1}^N \frac{(y_i - \alpha x_i - \beta)^2}{|\alpha|} \implies \alpha^2 = \frac{\mathbb{E}[y^2] - \mathbb{E}[y]^2}{\mathbb{E}[x^2] - \mathbb{E}[x]^2}, \quad \beta = \mathbb{E}[y] - \alpha\mathbb{E}[x] \tag{11–12}$$
  RMA 同时满足**变量互换不变性**（$y(x) \leftrightarrow x(y)$）与**尺度缩放不变性**，且无需输入极难准确标定的单群误差 $\delta\tau$（作者亦用需要输入误差的有效方差法 EV 做了交叉检验，分别得到兼容的 $1.32\pm 0.18$ 与 $1.34\pm 0.18$）。
* **实验结果与重抽样误差（Fig. 4a, c, d）**：RMA 给出 **$z_{\text{exp}} = 1.37 \pm 0.11$**。通过 $10^7$ 次随机半数子集重抽样（Fig. 4c 展示 3 例抽样，Fig. 4d 橙色直方图给出分布及标准差 $\pm 0.11$；非物理的 $z<1$ 仅占 $0.002\%$）。

### 2. 三维微观 ISM 数值模拟检验（Eq. 8, Fig. 4b, d, Methods）
鉴于一圈 RG 使用了不可压缩近似且在 $d=3$（即 $\epsilon = 1$）处截断，作者用离散粒子模拟作为最终严格检验。模拟三维周期箱中 $N \in [256, 2048]$ 个粒子的**惯性自旋模型（Eq. 8）**：
$$\frac{\mathrm{d}\mathbf{v}_i}{\mathrm{d}t} = \frac{1}{\chi}\mathbf{s}_i \times \mathbf{v}_i, \qquad \frac{\mathrm{d}\mathbf{s}_i}{\mathrm{d}t} = \mathbf{v}_i \times \frac{J}{n_i}\sum_j n_{ij}(t)\mathbf{v}_j - \frac{\eta}{\chi}\mathbf{s}_i + \mathbf{v}_i \times \boldsymbol{\zeta}_i, \qquad \frac{\mathrm{d}\mathbf{r}_i}{\mathrm{d}t} = \mathbf{v}_i \tag{8}$$
其中 $\langle\boldsymbol{\zeta}_i(t)\cdot\boldsymbol{\zeta}_j(t')\rangle = 2d T \eta\delta_{ij}\delta(t-t')$。
* **模拟精巧细节**：采用 **RATTLE 约束算法**严格保持 $|\mathbf{v}_i(t)| = v_0$；选取度规邻域半径 $r_c = 1.6$（$\rho_0=1$ 下平均邻居数 $n_c \sim 18$），并采用**按局域邻居数归一化的对齐强度 $J/n_i$**（$n_i = \sum_k n_{ik}$）以抑制相分离 [50]（并逐一监控确认无相分离发生），从而在可压缩粒子模拟中实现与不可压缩临界理论对标的条件；取 $\chi=1, J=18, \eta=1, v_0=2$ 确保同时处于欠阻尼和强活性区；在各尺寸下通过极化磁化率（*注：Methods 第 8 页中亦记为 $\chi$，需注意与前文惯量 $\chi$ 区分*）峰值确定有限尺度临界温度 $T_c(N)$，由此测得 $\xi \sim L$ 及 $\tau$。
* **模拟结果（Fig. 4b, d）**：因数值误差极小，LS 与 RMA 给出完全一致的指数 **$z_{\text{sim}} = 1.35 \pm 0.04$**（Fig. 4d 中紫色竖带）。这一结果既验证了 $\epsilon=1$ 单圈 RG 的高精度，也证实了只要密度涨落不强，不可压缩场论完全适用于描述有限尺度可压缩生物集群！

---

## 六、 总结与深远物理意义

1. **核心物理图景**：**Fig. 4d** 将实测分布（$1.37\pm 0.11$）、ISM 模拟（$1.35\pm 0.04$）与 RG 预言（$1.35$）完美重叠，同时清晰排除了平衡态非惯性（$z=2.0$）、活性非惯性（$z=1.73$）与平衡态惯性（$z=1.5$）其他三个普适类。
2. **重整化群在生物学中的确立**：作者在结语中指出，RG 的两大支柱是“标度重整（rescaling）”与“粗粒化（coarse-graining）”，唯有**粗粒化（技术指纹即费曼圈图）**才会产生非平庸的反常临界指数。本文通过 65 个单圈费曼图算出的反常指数 $z = 1.35$ 在真实摇蚊群中获得证实，有力证明了**“普适性（Universality）”与重整化群这一理论物理皇冠上的明珠，在强关联活体生物系统中同样具有决定性的预测力量**。