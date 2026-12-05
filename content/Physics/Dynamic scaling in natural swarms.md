这篇文章发表于 *Nature Physics* **13**, 914–918 (2017)，由意大利罗马大学与 CNR 复杂系统研究所的 Andrea Cavagna、Irene Giardina、Tomas S. Grigera、Stefania Melillo 等人合作完成，题为《*Dynamic scaling in natural swarms*》（《自然虫群中的动力学标度》），并配有 **7 页补充材料（SI，含 Figs. SF1–SF4、Appendices A–C 及 30 组野外数据的完整汇总表 Table I）**。

在生物集群物理的研究脉络中，这篇文章承接了该团队 2014 年（证明无序摇蚊群存在强静态空间关联与近临界性）与 2015 年（提出鸟群惯性自旋模型 ISM）的工作，**首次在野生动物群体中定量证实了“动力学标度假设（Dynamic Scaling Hypothesis）”**，并揭示了两大颠覆性发现：（1）自然摇蚊群的动力学临界指数 $z \approx 1$（拟合 $1.12 \pm 0.16$，塌缩 $1.2$），远低于三维近临界 Vicsek 模型的 $z = 1.96 \pm 0.04$；（2）摇蚊群的时间关联函数呈现显著的**非指数平坦初态导数**，揭示了过去被忽视的**非耗散惯性模式**与**“近临界水动力学审查（near-critical censorship of hydrodynamics）”**机制。

下面对正文与补充材料的全部公式推导、物理图像及所有图表进行逐一严谨解析。

---

## 一、 研究背景与核心科学问题

1. **从静态标度到动力学标度**：
   * **静态标度假设** [1,2] 指出，靠近临界点的强关联系统中，所有微观控制参数 $\mathbf{P} = (p_1, p_2, \dots)$ 对宏观静态关联的影响只能通过唯一自然长度尺度——**关联长度 $\xi(\mathbf{P})$** 来体现（前提仅需 $\xi$ 远大于微观尺度）。
   * **动力学标度假设** [3,4] 将其推广至时间维：在临界慢化（critical slowing down）支配下，特征弛豫时间 $\tau_k$ 与时空关联函数同样仅通过 $\xi$ 依赖控制参数，且空间与时间标度通过**动力学临界指数 $z$** 耦合在一起（$\tau \sim \xi^z$）。$z$ 决定了系统的**动力学普适类**。
2. **自然摇蚊群的挑战**：
   野外摇蚊群（midges）既受密度、环境噪声等已知参数调控，还受未知生物生理与生态因子影响，但此前已证明其满足近临界无标度静态关联（$\xi \sim L$）[7,22]。本文旨在检验：动力学标度律在如此复杂的活体系统中是否依然成立？若成立，其所属的动力学普适类是否异于已知平衡态模型与极简自驱动模型？

---

## 二、 野外三维实验、时空关联函数与特征时间定义（Main Fig. 1, Methods Eqs. 8–14, SI Appendix A, SI Table I, SI Fig. SF1）

### 1. 数据集与三维追踪（Methods p. 6, SI Table I, Fig. 1a–c）
* **观测规模**：2011、2012 和 2015 年间采用三台同步高速相机（IDT-M5，$170\text{ fps}$，曝光 $3\text{ ms}$）采集罗马公园自然摇蚊群（摇蚊科 Chironomidae 与蠓科 Ceratopogonidae），利用 GReTA 算法 [14] 重建三维轨迹，共获 **30 组独立虫群事件**（完整清单见 **SI Table I，SI 第 7 页**）：
  * 群体数量 $N$ 跨度为 **$69$（`20120918_A2`）至 $312$（`20110909_A3`）**；
  * 有效持续时长为 **$0.88\text{ s}$（`20110511_A2`）至 $15.8\text{ s}$（`20120918_A2`）**（*注：正文 Methods 第 6 页概述为 $1.5\text{--}15.8\text{ s}$，SI Table I 第一行精确记录最短序列为 $0.88\text{ s}$*）；
  * 关联长度 $\xi \in [4.30, 21.9]\text{ cm}$，特征时间 $\tau \in [0.09, 0.62]\text{ s}$，平均最近邻距离 $r_1 \in [2.59, 7.52]\text{ cm}$。

### 2. 傅里叶空间时空关联函数（Main p. 1, Methods Eqs. 8–11）
扣除群体整体平动、转动和胀缩模态 $\mathbf{V}$ 后，定义无量纲个体速度涨落 $\delta\hat{\mathbf{v}}_i = \delta\mathbf{v}_i / \sqrt{\frac{1}{N}\sum_k |\delta\mathbf{v}_k|^2}$（**Eq. 8**），满足求和规则 $\sum_{i=1}^N \delta\hat{\mathbf{v}}_i = \mathbf{0}$。

在质心参考系 $\mathbf{r}_i(t_0) = \mathbf{R}_i(t_0) - \mathbf{R}_{\text{CM}}(t_0)$ 中，定义两时刻空间距离 $r_{ij}(t_0, t) = |\mathbf{r}_i(t_0) - \mathbf{r}_j(t_0+t)|$（**Fig. 1c**）。实空间时空关联函数 $C(r, t)$ 对前一时标 $t_0$ 取滑动平均 $\langle f(t_0, t)\rangle_{t_0} = \frac{1}{t_{\max}-t}\sum_{t_0=1}^{t_{\max}-t} f(t_0, t)$（**Eq. 9**）。对 $C(r,t)$ 做三维空间傅里叶变换 $C(k,t) = \rho\int \mathrm{d}\mathbf{r}\,e^{i\mathbf{k}\cdot\mathbf{r}}C(r,t)$（**Eq. 10**），利用球壳近似 $\sum_{i,j}\delta[r - r_{ij}(t_0,t)] \sim 4\pi r^2 \rho N$ 并对立体角积分（$\frac{2\pi}{4\pi}\int_{-1}^1 \mathrm{d}(\cos\theta) e^{ikr_{ij}\cos\theta} = \frac{\sin(k r_{ij})}{k r_{ij}}$），得到实验直接计算的各向同性时空关联函数（**Eq. 11**）：
$$C(k, t) = \left\langle \frac{1}{N}\sum_{i,j}^N \frac{\sin[k r_{ij}(t_0, t)]}{k r_{ij}(t_0, t)}\, \delta\hat{\mathbf{v}}_i(t_0)\cdot\delta\hat{\mathbf{v}}_j(t_0 + t) \right\rangle_{t_0} \tag{11}$$
由求和规则 $\sum_i \delta\hat{\mathbf{v}}_i = \mathbf{0}$，必有 **$C(k=0, t) = 0$**，因此最小非零波矢受限于系统尺度 $k_{\min} = 2\pi/L$。进一步定义归一化关联函数 $\hat{C}(k, t) \equiv C(k, t)/C(k, t=0)$。

### 3. 关联长度 $\xi$ 与无模型特征时间 $\tau_k$（Methods Eqs. 12–14, SI Appendix A, SI Fig. SF1）
* **关联长度 $\xi$ 的两种等价测度（Eq. 14, SI Fig. SF1）**：
  在静态极限 $C_0(k) \equiv C(k, t=0)$（**Eq. 14**）中，随着波矢 $k$ 减小，积分覆盖更多正相关粒子对，使 $C_0(k)$ 升高；当 $k \sim 1/\xi$ 时开始纳入无关粒子对而趋平；因 $C_0(k=0)=0$，在 $k \sim 1/L$ 处又必须回落至零。对于无标度虫群（$\xi \sim L$），$C_0(k)$ 呈现单一尖锐极大值点 $k_{\max}$，由此直接定义 **$\xi = 1/k_{\max}$**。**SI Fig. SF1（SI 第 1 页）** 证实它与此前在实空间由首次过零点定义的 $\xi = r_0$（$C_0(r_0)=0$）高度线性一致（$P = 10^{-6}$）。
* **特征时间 $\tau_k$ 的严谨定义（Eqs. 12–13, SI Appendix A Eqs. A1–A11）**：
  为避免依赖具体弛豫函数形式（如强行指数拟合或简单截断），作者采用 Halperin–Hohenberg 在频率域的经典中位频率定义：设动态标度形式 $C(k, \xi, \omega) = \frac{2\pi}{\omega_k(k,\xi)} C_0(k,\xi) F\left(k, \xi, \frac{\omega}{\omega_k}\right)$（**Eq. A1**），要求特征频率 $\omega_k$ 满足区间 $[-\omega_k, +\omega_k]$ 包含总谱积分面积的一半（**Eqs. A2–A3**）：
  $$\int_{-1}^1 F(k, \xi, x)\,\mathrm{d}x = \frac{1}{2}, \qquad \int_{-\infty}^{\infty} F(k, \xi, x)\,\mathrm{d}x = 1 \quad \left(x = \frac{\omega}{\omega_k}\right)$$
  利用傅里叶反演关系 $F(k\xi, x) = \frac{1}{\pi}\int_0^\infty \cos(xy) f(k\xi, y)\,\mathrm{d}y$（其中 $y = \omega_k t = t/\tau_k$，$f = \hat{C}$，**Eqs. A6–A9**），将 $F$ 对 $x \in [-1, 1]$ 积分：
  $$\frac{1}{2} = \frac{2}{\pi}\int_0^\infty \frac{\sin y}{y} f(k\xi, y)\,\mathrm{d}y \implies \int_0^\infty \frac{\mathrm{d}t}{t} \sin(t/\tau_k)\hat{C}(k, t) = \frac{\pi}{4} \tag{12 / A11}$$
  **精妙验证**：对于纯指数衰减 $\hat{C} = e^{-t/\tau_k}$，该积分 $\int_0^\infty \frac{\sin y}{y} e^{-y}\,\mathrm{d}y = \arctan(1) = \pi/4$，$\tau_k$ 精确还原指数衰减时间；对于纯余弦振荡 $\hat{C} = \cos(\omega^* t)$，积分给出 $\frac{1}{2}\cdot\frac{\pi}{2} = \pi/4$ 当且仅当 $\tau_k = 1/\omega^*$，精确还原振荡周期尺度！实际数据中通过有限时长数值求和（**Eq. 13**）求解 $\tau_k$。

---

## 三、 动力学标度塌缩与反常临界指数 $z \approx 1$（Main Eqs. 1–6, Main Fig. 2, SI Fig. SF2）

### 1. 单变量重标度的失败与联合无量纲标度（Fig. 1d, Eqs. 1–5）
**Fig. 1d（第 2 页）** 展示了逐步揭示动力学标度律的实验过程：
* **上图**：同一虫群内不同波矢 $k = 4.53 \sim 23.9\,\text{m}^{-1}$ 的 $\hat{C}(k, t)$ 衰减速率明显不同；
* **下左图（同虫群、不同 $k$，按 $t/\tau_k$ 缩放）**：曲线**不重合**——不仅特征时间 $\tau_k$ 依赖 $k$，连关联函数的**形状也依赖 $k$**；
* **下中图（不同虫群、固定 $k=4.53$，按 $t/\tau_k$ 缩放）**：曲线同样**不重合**——形状还显式依赖生物与环境控制参数 $\mathbf{P}$；
* **下右图（不同虫群与不同 $k$，固定无量纲乘积 $k\xi \sim 1$ 即 $k = 1/\xi$）**：离散度大幅收敛！这直接支持**动力学标度假设（Eqs. 2–3 / Eqs. A4–A5）**：
  $$\hat{C}(k, t, \mathbf{P}) = \hat{C}(t/\tau_k;\, k\xi(\mathbf{P})), \qquad \tau_k = k^{-z} g(k\xi(\mathbf{P})) \tag{2–3}$$
  在恒定 $k\xi = 1$（即 $k = 1/\xi$）路径上，缩放函数 $g(1)$ 为常数，从而预言两项核心标度律（**Eqs. 4–6**）：
  $$\tau_k \sim k^{-z} \sim \xi^z \quad (\text{Eqs. 4, 6}), \qquad \hat{C} = \hat{C}(k^z t, 1) \quad (\text{Eq. 5})$$

### 2. 实验 $z \approx 1$ vs. 三维 Vicsek 基准 $z \approx 2$（Fig. 2, SI Fig. SF2）
* **自然摇蚊群结果（Fig. 2a–c，第 3 页）**：
  * **2a–2b**：选取 5 个不同尺度虫群（$N=100\text{--}300$，$\xi = 6.06\text{--}12.7\text{ cm}$），在 $k=1/\xi$ 处按 $k^z t$ 重标度后，在 **$z = 1.2$** 处获得极佳曲线塌缩（2b）（长时尾部略分散是因 $t_{\max}-t$ 平均样本数减少导致的统计噪声）。
  * **SI Fig. SF2（SI 第 1 页）**：专门对比了 $z=2$（SF2a，曲线完全错开）、$z=1$（SF2b，良好重合）与 $z=1.2$（SF2c，视觉最优塌缩），无可辩驳地排除了 $z=2$。
  * **2c**：全部 30 组野外数据的 $\log\tau_k$ 对 $\log k$ 线性拟合（$k=1/\xi$），尽管有散点分布，相关性极显著（$P = 10^{-6}$），斜率给出 **$z = 1.12 \pm 0.16$**，与塌缩法结果自洽。
* **三维近临界 Vicsek 模型对比（Methods Eqs. 15–16, Fig. 2d–f）**：
  为检验“自推进非平衡效应”本身能否把 $z$ 从平衡态的 $2$ 降至 $1$，作者模拟了三维无序相近临界点（$x_c(N)$ 处静态峰值 $C_{\max}$ 即磁化率极大值，满足 $k_{\max}\xi \sim 1$）的 Vicsek 模型（$\eta=0.45, v_0=0.05, r_c=1, N=128\text{--}2048$）：
  $$\mathbf{v}_i(t+1) = v_0 \mathcal{R}_\eta\left[\sum_{j\in S_i}\mathbf{v}_j(t)\right], \qquad \mathbf{r}_i(t+1) = \mathbf{r}_i(t) + \mathbf{v}_i(t+1) \tag{15–16}$$
  结果（**Fig. 2d–f**）：三维近临界 Vicsek 同样极好地满足动力学标度，但无论是曲线塌缩还是 $\tau_k \sim k^{-z}$ 拟合均给出 **$z = 1.96 \pm 0.04$**，几乎完全等同于经典平衡态 Heisenberg 铁磁体（Model A, $z \approx 2$），也远高于三维有序相 Toner–Tu 预言（$z=1.6$）及 Model G（$z=1.5$）/ Model J（$z=2.5$）。**这强有力地表明自然摇蚊群属于一个全新的动力学普适类！**

---

## 四、 非指数弛豫、复频率极点定理与“自旋波残余”（Main Eq. 7, Fig. 3, SI Appendices B–C, Figs. SF3–SF4）

比指数异常更深刻的线索藏在**时间关联函数的波形**中。如 **Fig. 3a（第 4 页）** 半对数坐标所示：Vicsek 模型呈直线衰减（纯指数弛豫），而所有自然摇蚊群曲线在 $t < \tau_k$ 处呈现**明显的上凸平坦形态——初始斜率趋于零**！

为此作者定义诊断函数（**Eq. 7 / Eq. C17**）：
$$h(x) \equiv -\frac{1}{x}\log \hat{C}(x), \qquad x \equiv \frac{t}{\tau_k} \in [0, 1] \tag{7}$$
**Fig. 3b–c** 展示：在 $x = 0.1$ 处提取截距 $h_0 = h(0.1)$，所有 Vicsek 虫群分布峰值都在 $h_0 \sim 1$（纯耗散指数型），而所有自然虫群均分布在低值区（$h_0 \sim 0.0\text{--}0.3$，非耗散特征）。

### 1. 复频率平面极点结构定理的严格证明（SI Appendix B, Eqs. B1–B4, Fig. SF3）
为什么 $\lim_{t\to 0^+} \dot{\hat{C}}(t) = 0$ 是惯性（二阶时间导数）的铁证？由傅里叶变换：
$$C(t) = \int_{-\infty}^{+\infty} \mathrm{d}\omega\, e^{i\omega t} C(\omega) \implies \dot{C}(t) = \int_{-\infty}^{+\infty} \mathrm{d}\omega\, e^{i\omega t} F(\omega), \qquad F(\omega) = i\omega C(\omega) \tag{B1–B2}$$
因物理关联函数偶对称 $C(t)=C(-t) \implies C(\omega)=C(-\omega)$，其在复 $\omega$ 平面上的极点必对称分布（**Eq. B3, Fig. SF3**）：
$$C(\omega) = \frac{1}{\prod_{i=1}^K (\omega - \omega_i)^{n_i}(\omega + \omega_i)^{n_i}}$$
利用 $F(-\omega) = -F(\omega)$ 及留数定理对上半平面（仅含全部 $K$ 个正虚部极点 $+\omega_i$）闭合积分，等价于计算无穷远点留数（令 $\omega = 1/z$，$\hat{F}(z) = F(1/z)/z^2$）：
$$\operatorname{Res}(\hat{F}(z), 0) = \lim_{\epsilon \to 0} \oint_{\mathcal{C}(\epsilon)} \mathrm{d}z\, \frac{z^{\left(2\sum_i n_i - 3\right)}}{\prod_i (z^2 - 1/\omega_i^2)^{n_i} \prod_i \omega_i^{2n_i}}$$
看分子中 $z$ 的幂次 **$2\sum_{i=1}^K n_i - 3$**：
* 当且仅当上半平面只有**唯一单极点**（$\sum_i n_i = 1$，对应 Lorentz 谱和一阶耗散方程）时，$z$ 的幂次为 $-1$，留数非零，**$\lim_{t\to 0^+}\dot{C}(t) \neq 0$**（指数弛豫）；
* 只要上半平面存在**两个或更多极点**（$\sum_i n_i \ge 2$，即色散多项式次数 $\ge 2$，**动力学方程必须含二阶或更高阶时间导数——惯性项**），幂次 $\ge +1$，被积函数在 $z=0$ 解析，留数为零，必有 **$\lim_{t\to 0^+}\dot{C}(t) = 0$**！

### 2. 随机谐振子玩具模型与“自旋波残余”悖论的消解（SI Appendix C, Eqs. C1–C19, Fig. SF4）
作者在 **SI Appendix C** 用随机阻尼谐振子（**Eqs. C1–C2**）：$m\ddot{u} + \eta\dot{u} + \kappa u = \zeta(t)$（$\langle\zeta(t)\zeta(t')\rangle = 2T\eta\delta(t-t')$）进行了极其透彻的剖析。其传播子 $G(\omega) = (-m\omega^2 + i\omega\eta + \kappa)^{-1}$ 具有两个复极点（**Eqs. C10–C14**）：
$$\omega^{(\pm)} = i\omega_d \pm \sqrt{\omega_0^2 - \omega_d^2}, \qquad \omega_d = \frac{\eta}{2m}, \quad \omega_0 = \sqrt{\frac{\kappa}{m}}$$
留数积分得出精确归一化时间关联函数（**Eq. C15**）：
$$\hat{C}(t) = e^{-\omega_d t}\left[ \frac{\omega_d}{\Delta\omega}\sin(\Delta\omega\, t) + \cos(\Delta\omega\, t) \right], \qquad \Delta\omega = \sqrt{\omega_0^2 - \omega_d^2}$$
求导立得 $\dot{\hat{C}}(t) = -\frac{\omega_0^2}{\Delta\omega}e^{-\omega_d t}\sin(\Delta\omega\, t)$，因此**无论阻尼比 $\omega_d/\omega_0$ 多大，理论上恒有 $\lim_{t\to 0^+}\dot{\hat{C}}(t) = 0$（Eq. C16）**。

那么为何强过阻尼曲线看上去仍像纯指数呢？**Fig. SF4（SI 第 5 页）** 用 $h(x)$ 完美消解了这一悖论：
* **Fig. SF4a–c**：分别展示欠阻尼（$\omega_d/\omega_0 < 1$，有清晰振荡，对应铁磁自旋波相）、临界阻尼（$\omega_d/\omega_0 = 1$，无振荡但初态明显平坦，对应相变临界点）与过阻尼（$\omega_d/\omega_0 > 1$，渐近趋于指数，对应顺磁无序相）；
* **Fig. SF4d**：随着阻尼增大，虽然数学上 $h(0)=0$ 恒成立，但 $h(x)$ 从 $1$ 跌落至 $0$ 的短时弯曲区间越来越窄。任何真实实验都有有限时间分辨率 $\epsilon = t_{\min}/\tau$（如图中 $\epsilon = 0.1$）：
  * 在**深过阻尼区**，$h(\epsilon) \approx 1$，实验上与纯指数不可区分；
  * 而在**临界阻尼与弱过阻尼无序区**，尽管振荡完全消失，在实验可分辨尺度 $x > \epsilon$（即 $t \sim \tau$）内 $h(\epsilon) \ll 1$ 依然清晰可见——这正是凝聚态磁学中所称的**“顺磁自旋波残余（paramagnetic spin-wave remnant）”** [43,44]！

自然摇蚊群恰好就处于这种带有鲜明“自旋波残余”的弱阻尼惯性区。*(注：作者亦审慎提到另一微弱备选可能——Toner–Tu 式密度波与速度涨落耦合也能制造非耗散模，但因自驱动 Vicsek 模拟只呈现纯指数弛豫，故认为直接的二阶惯性动力学是更可能的机制。)*

---

## 五、 近临界水动力学审查与全篇总结（Main pp. 4–5）

为什么在普通顺磁无序相中，只要观测尺度远大于关联长度（进入水动力学区 $k\xi \ll 1$），非耗散自旋波残余就会被彻底阻尼掉、恢复纯指数衰减，而在自然摇蚊群中却始终能测到非耗散行为？

作者提出了一个极为深刻的物理概念——**“近临界水动力学审查（near-critical censorship of hydrodynamics）”**：
1. 进入水动力学区需要探测波矢满足 $k \ll 1/\xi$；
2. 但自然摇蚊群处于近临界无标度状态，关联长度等于群体自身尺寸（**$\xi \sim L$**）[22]；
3. 受有限虫群尺寸 $L$ 限制，系统内部所能存在的最小非零波矢为 **$k_{\min} \sim 1/L \sim 1/\xi$**；
4. 因此在自然虫群中，**$k\xi \ll 1$ 的长波水动力学区间在物理上根本不可达！** 虫群永远只能被观察在 **$k\xi \sim 1$** 的单一关联团内部尺度上，从而豁免了水动力学极限的纯指数阻尼审查，让二阶惯性模式及其驱动的低临界指数 $z \approx 1$ 在整个有限尺度生物群体中得以完整呈现。

**总结**：本文证明了动力学标度律不仅适用于热平衡态临界现象，同样强有力地统治着远离平衡的活体生物群体；它突破了传统水动力学长波极限的限制，将无数复杂的生物学细节凝练为单一关联长度 $\xi$ 与动力学临界指数 $z \approx 1$，并为后续推导包含活性与惯性的重整化群理论（即后来的《3.99 维中的自然虫群》）奠定了坚不可摧的实验事实基础。