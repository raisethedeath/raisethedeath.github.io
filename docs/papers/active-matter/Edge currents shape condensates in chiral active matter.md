这篇论文《Edge currents shape condensates in chiral active matter》（发表于 *Physical Review Research* 8, 043093 (2026)，作者 Boyi Wang, Patrick Pietzonka, Frank Jülicher）研究了二维守恒手性活性物质中的相分离动力学与凝聚体（condensate）几何成形机制。

以下我将严格按照论文的逻辑脉络，结合正文与全部七个附录（Appendices A–G）以及所有九张插图（Figs. 1–9），对物理背景、模型构建、模拟现象、公式推导与理论分析进行全面、严谨的解析。

---

## 一、 研究背景与核心物理问题

### 1.1 手性活性物质（Chiral Active Matter）的物理背景
* **对称性破缺**：手性（Chirality）指系统缺乏镜像对称性（宇称对称性破缺，Parity symmetry breaking）。**手性活性物质**不仅打破宇称对称性，还通过持续的能量输入同时打破**时间反演对称性**（Time-reversal symmetry breaking）。
* **自然与人工体系**：在生物系统中，从分子马达与细胞骨架纤维产生的活性力矩，到细胞手性、器官球（organoids）自发旋转，再到胚胎左右对称性破缺，手性活性起着核心作用；在人工体系中（如活性旋转子 active spinners、手性活性布朗粒子、手性颗粒气），常表现出奇异流变学响应（odd viscosity / odd elasticity）、界面振荡、手性边缘流（edge currents）以及自发旋转液滴等非平衡现象。

### 1.2 核心科学问题：非平衡态相分离凝聚体的几何决定原理
* **平衡态相分离的经典图像**：在平衡态二元守恒系统（如带守恒律的 Ising 模型或 Model B / Cahn-Hilliard 动力学）中，若界面张力各向同性，二维凝聚体在稳态下会粗化为**圆形**（最小化界面自由能）；若晶体表面张力具有各向异性，其刻面（faceted）多边形稳态形状可由经典的 **Wulff 构造**（自由能泛函极小化）唯一确定。
* **非平衡态的挑战**：当系统存在手性且处于非平衡稳态时，动力学不再由自由能泛函极小化主导。论文要解决的核心问题是：
  1. 在最简单的微观手性活性格气模型中，局域非平衡手性旋转如何诱导出宏观尺度上的手性刻面凝聚体与定向边缘流？
  2. 这种边缘流在粗粒化连续场论中应如何刻画？
  3. 在脱离自由能极小化原则的条件下，**究竟是什么动力学原理决定了非平衡手性凝聚体的特征倾角与多边形几何形状？**

---

## 二、 微观模型：最小手性活性晶格气（Section II & Appendix A）

### 2.1 模型定义与热力学驱动
作者考虑一个具有周期性边界条件、共 $N = L \times L$ 个格点的二维正方晶格。每个格点 $\mathbf{m} = (i, j)$ 占据一个 Ising 自旋 $\sigma_{\mathbf{m}} \in \{+1, -1\}$，分别代表两种粒子 $A$（$\sigma = +1$）和 $B$（$\sigma = -1$）。在粒子数守恒动力学下，粒子总数 $N_A = \sum_{\mathbf{m}} \delta_{\sigma_{\mathbf{m}}, 1}$ 和 $N_B = \sum_{\mathbf{m}} \delta_{\sigma_{\mathbf{m}}, -1}$ 均固定不变（$N = N_A + N_B$）。

任意微观构型 $\{\sigma_{\mathbf{m}}\}$ 的 Ising 相互作用能量为（Eq. 1）：
$$E(\{\sigma_{\mathbf{m}}\}) = -J \sum_{\langle \mathbf{m}, \mathbf{n} \rangle} \sigma_{\mathbf{m}} \sigma_{\mathbf{n}}$$
其中 $J > 0$ 为最近邻铁磁（吸引）耦合常数，$\langle \mathbf{m}, \mathbf{n} \rangle$ 表示最近邻格点对。

### 2.2 随机偏置局部旋转动力学与局域细致平衡
为了在保持粒子数守恒的同时打破时间反演和宇称对称性，作者引入了基于 $2 \times 2$ 格点方盒的局部旋转规则（**图 1**）：
1. **选择单元**：每次更新随机选取一个 $2 \times 2$ 的局部方盒（概率为 $1/N$）。
2. **偏置尝试**：以概率 $p_c$ 尝试将方盒内 4 个格点顺时针（CW）旋转 $\pi/2$，以概率 $1 - p_c$ 尝试逆时针（CCW）旋转 $\pi/2$。
3. **Metropolis 接收准则**（Eq. 2）：从 $\{\sigma_{\mathbf{m}}\}$ 变为 $\{\sigma'_{\mathbf{m}}\}$ 的接收概率为
   $$P_{\mathrm{acc}}(\Delta E) = \min\left(1, e^{-\frac{\Delta E}{k_B T}}\right), \quad \Delta E = E(\{\sigma'_{\mathbf{m}}\}) - E(\{\sigma_{\mathbf{m}}\})$$
   于是，顺时针和逆时针的总跃迁概率分别为 $P_{\circlearrowright}(\{\sigma_{\mathbf{m}}\}) = \frac{p_c}{N} P_{\mathrm{acc}}(\Delta E)$ 和 $P_{\circlearrowleft}(\{\sigma_{\mathbf{m}}\}) = \frac{1-p_c}{N} P_{\mathrm{acc}}(\Delta E)$。

* **图 1 (Fig. 1) 细节解析**：
  图 1 展示了从中间构型出发，选中中央粉色 $2\times 2$ 方盒（内部左上为蓝/B，其余三格为黄/A）进行 $\pi/2$ 旋转的两种可能结果：左侧为逆时针旋转（蓝色粒子由左上移至左下），右侧为顺时针旋转（蓝色粒子由左上移至右上），并标出了对应的能量变化（左图注 $\Delta E = 2J$，右图注 $\Delta E = 0$）。*（严谨注记：图 1 图形中左、右白色直箭头上方的文字标签印刷为 $p_c$ 和 $1-p_c$，与图题及正文公式定义“逆时针为 $1-p_c$（左）、顺时针为 $p_c$（右）”刚好互换；按正文 Eq. (2)–(3) 与图题文字为准，逆时针概率应为 $1-p_c$、顺时针为 $p_c$。此外，严格就最近邻对求和 Eq. (1) 而言，方格上任意置换改变的断键数必为偶数，每条断键代价为 $2J$。）*

* **局域细致平衡关系推导（Eq. 3）**：
  考虑正过程 $\{\sigma_{\mathbf{m}}\} \xrightarrow{\circlearrowright} \{\sigma'_{\mathbf{m}}\}$（能量差 $\Delta E$）与同一方盒上的逆过程 $\{\sigma'_{\mathbf{m}}\} \xrightarrow{\circlearrowleft} \{\sigma_{\mathbf{m}}\}$（能量差 $-\Delta E$）。利用恒等式 $\frac{\min(1, e^{-x})}{\min(1, e^{x})} = e^{-x}$ 对所有 $x \in \mathbb{R}$ 成立，有：
  $$\frac{P_{\circlearrowright}(\{\sigma_{\mathbf{m}}\})}{P_{\circlearrowleft}(\{\sigma'_{\mathbf{m}}\})} = \frac{p_c}{1 - p_c} \frac{\min(1, e^{-\Delta E/k_B T})}{\min(1, e^{\Delta E/k_B T})} = \frac{p_c}{1 - p_c} e^{-\frac{\Delta E}{k_B T}}$$
  定义燃料库提供的化学自由能驱动 $\Delta \mu \equiv k_B T \ln\left(\frac{p_c}{1 - p_c}\right)$，两边取对数即得局域细致平衡关系（Eq. 3）：
  $$\ln \frac{P_{\circlearrowright}(\{\sigma_{\mathbf{m}}\})}{P_{\circlearrowleft}(\{\sigma'_{\mathbf{m}}\})} = \frac{\Delta \mu - \Delta E}{k_B T}$$
  * 当 $p_c = 1/2$ 时，$\Delta \mu = 0$，退化为**全局细致平衡**，系统处于平衡态（等价于无手性的守恒 Ising 模型）。
  * 当 $p_c \neq 1/2$ 时，$\Delta \mu \neq 0$，系统同时破坏时间反演和宇称对称性，维持在非平衡稳态（NESS）。

### 2.3 遍历性（Ergodicity）的严格证明（Appendix A & Fig. 5）
一个守恒自旋晶格动力学具备遍历性，等价于任意两个相反自旋的格点可以在**不改变系统其余任何格点状态**的前提下完成交换（因为连续的最近邻对换可生成全晶格上的任意置换）。

1. **单向极限的等价性**：即使在纯手性极限 $p_c = 1$（仅顺时针）或 $p_c = 0$（仅逆时针）下，对同一 $2\times 2$ 方盒连续做 3 次顺时针旋转等价于 1 次逆时针旋转（反之亦然）。因此，同时使用顺时针和逆时针旋转完成的证明对 $p_c=0, 1$ 依然严格成立。
2. **局部 $3\times 3$ 块的构造性证明（图 5）**：
   设 $3\times 3$ 块内格点按行编号为 $1$–$9$（中心为 $5$）。由正方形晶格的四重旋转对称性，只需证明能将中心格点 $5$ 与其左邻格点 $4$ 对换即可。
   * **图 5(a)（通用策略）**：通过四步连续的 $2\times 2$ 旋转——依次作用在 $\{4,5,7,8\}$（CW）、$\{4,6,5,9\}$（CW）、$\{7,5,8,9\}$（CCW）和 $\{9,4,8,6\}$（CCW）——可将初始构型 `(1,2,3 / 4,5,6 / 7,8,9)` 精确变为 `(1,2,3 / 5,4,6 / 7,9,8)`。*（注：图 5(a) 中第 2 步和第 4 步方盒的红/蓝边框颜色在示意图中绘反了，但按上述方向旋转的格点映射关系在每一步中完全准确。）* 若 `8-9` 对状态相同，此操作不影响其它位点；同理对称操作可牺牲 `2-3` 对。
   * **图 5(b)–(d)（特殊情形）**：当 `2-3` 对和 `8-9` 对均由不同状态（空位与 `X`）组成时，利用自旋反演对称性固定 `4` 为空位、`5` 为 `X`（位点 `1, 6, 7` 任意），图 5(b)–(d) 展示了相应替代旋转序列（其中 (c) 和 (d) 利用了邻近外围格点作为中转辅助，注意在 (d) 中标记为 `B` 的辅助位点状态亦保持不变），最终均仅交换了 `4` 和 `5` 而保持其余所有位点还原。从而严格证明了动力学在任意 $p_c \in [0, 1]$ 下的遍历性。

---

## 三、 晶格模拟现象与手性边缘流的微观起源（Section III, Appendix B & C）

### 3.1 低温相分离形貌与定量谱分析（图 2a–c & Appendix B）
作者采用动力学蒙特卡洛（KMC）模拟 $512 \times 512$ 晶格（40% $A$ 粒子/白色，60% $B$ 粒子/黑色），温度设为 $k_B T / J = 1.2$。与二维正方晶格 Ising 临界温度 $k_B T_c / J \approx 2.27$（Onsager 解 $2/\ln(1+\sqrt{2})$）相比，$T \approx 0.53 T_c$，既保证强相分离又保留了足够的热涨落以抑制平衡态晶格各向异性。

* **图 2(a)–(c) 对比**：经过 $10^6$ 次蒙特卡洛扫描（sweeps）后：
  * **$p_c = 1$（图 2a）**：系统粗化为带有直界面的非平衡迷宫状凝聚体，界面相对于晶格轴呈现出明确的特征倾角 $\theta^*$。
  * **$p_c = 1/2$（图 2b）**：形成无择优取向的不规则凝聚体，与平衡态 Kawasaki 动力学一致。
  * **$p_c = 0$（图 2c）**：形成图 2(a) 的精确镜像构型。由于 $\theta^*$ 不是 $\pi/4$ 的整数倍，两个镜像构型无法通过晶格对称操作重合，因此宏观结构本身具有**手性**。
* **二维傅里叶谱与 $C_4$ 序参量（图 2a–c 插图 & Appendix B）**：
  手性体系的傅里叶谱呈倾斜的**十字交叉结构**，反映出强烈的四重取向各向异性。定义低波数结构因子 $S(\mathbf{k})$ 的相干四重分量（Eq. B1）：
  $$C_4 = \left| \left\langle \frac{\sum_{0<|\mathbf{k}|\le 1} S(\mathbf{k}) e^{4i\theta_{\mathbf{k}}}}{\sum_{0<|\mathbf{k}|\le 1} S(\mathbf{k})} \right\rangle \right|$$
  在 $k_B T = 1.2 J$ 时测得（Eq. B2）：$p_c=0$ 为 $0.538 \pm 0.008$，$p_c=1$ 为 $0.543 \pm 0.009$（满足镜像对称 $C_4(p_c)=C_4(1-p_c)$）；而平衡态对照组 $p_c=1/2$ 仅为 $0.043 \pm 0.019$，Kawasaki 动力学为 $0.037 \pm 0.012$。
* **有限尺寸标度（Eq. B3）**：在 $L=256, 512, 1024$ 下提取的最优倾角分别为 $0.3857\pm 0.0049$、$0.3845\pm 0.0021$ 和 $0.3853\pm 0.0004$，无明显尺寸依赖性；32 次平行模拟（$L=512$）给出的精确统计值为：
  $$\theta^* = 0.3854 \pm 0.0007\ \text{rad}\ (\approx 22.08^\circ)$$
  四个对称等价方向为 $\theta^* + n\pi/2\ (n=0,1,2,3)$。

### 3.2 边缘流的微观机制：台阶激发与“粒子-空穴对”（图 2d–e & 图 7）
在低温相分离态下，体相内部几乎纯为同种粒子，局域旋转在各方向上等概率移动单粒子，动力学仅表现为无偏扩散。然而在界面处，局部旋转会产生持久、单向的切向输运——即**边缘流（edge current）**（**图 2d** 展示了矩形凝聚体四条边上逆时针绕行的白色 $A$ 粒子流）。

**图 2(e)** 与 **图 7 (Appendix C)** 揭示了 $p_c=1$（CW 旋转）低温极限下边缘流的精确微观序列：
1. 倾斜界面在晶格上呈现**阶梯状（staircaselike）**结构。位于阶梯中段的粒子周围近邻满足度高，旋转需要破坏较多铁磁键（能量代价大）；唯有位于**台阶两端的拐角粒子**受束缚较弱，容易因一次旋转被激发。
2. **图 7 详述**：
   * 初始构型（顶图）中黄色为 $A$ 相（左下），蓝色为 $B$ 相（右上）。第一步是热激活的较慢旋转（图 7 顶图左/右两处紫色箭头，需要克服一定的 Ising 能垒）：
     * **左列（粒子输运分支）**：位于台阶右端的黄色粒子被顺时针旋转“提”到上一行蓝色区域，随后通过一系列**无能量代价（$\Delta E = 0$）的快速顺时针旋转**沿台阶向左逐格移动，最终并入上一级台阶的末端（最后一步经由二次 CW 旋转将其填补到位）。
     * **右列（空穴输运分支）**：等价地，一个蓝色“空穴”从台阶内部被引入黄色区域，并通过一系列快速的顺时针旋转向相反方向（向右）传播直至台阶右端。
   * **完全等价的终态（底图）**：两条路径到达完全相同的终态——净效果是将一个 $A$ 相粒子从下级台阶末端输运到了上级台阶末端（即沿 $A$ 相边界逆时针前进）。
   * 这一机制在现象学上酷似半导体中的**电子-空穴对**激发与反向传播。

### 3.3 角度依赖边缘流 $j(\theta)$ 的测量与唯象稳定性判据（Appendix C, Fig. 6 & Fig. 2f）
为了定量测量倾斜角 $\theta$ 处的边缘流大小 $j(\theta)$，作者设计了**斜交周期性边界条件（skewed periodic boundary conditions，图 6 & Eq. C1–C2）**：
$$\sigma_{(i+\Delta i, j+L)} = \sigma_{(i, j)}, \quad \tan \theta = \frac{\Delta i}{L}$$
同时在 $i < 0$ 和 $i \ge L$ 固定相反自旋（$\sigma = -1$ 与 $\sigma = +1$），从而强行锁定单一的倾斜界面。
在每次蒙特卡洛扫描 $s$ 中，统计跨越格点 $\mathbf{m}$ 右侧和上方最近邻键的 $A$ 粒子净通量（Eq. C3）：
$$h_{\mathbf{m}}^s = A_\rightarrow - A_\leftarrow, \quad v_{\mathbf{m}}^s = A_\uparrow - A_\downarrow$$
对前 $R = 20$ 次扫描（界面尚未发生失稳变形前）做时间平均得到局域流矢量 $\mathbf{J}^{\mathbf{m}} = (\bar{J}_h^{\mathbf{m}}, \bar{J}_v^{\mathbf{m}})$（Eq. C4–C5）。考虑到界面总长度为 $L/\cos\theta$，单位界面长度的净边缘流大小定义为（Eq. C6）：
$$j(\theta) = \left| \frac{\cos\theta}{L} \sum_{\mathbf{m}} \mathbf{J}^{\mathbf{m}} \right|$$

**图 2(f)** 给出了 $j(\theta)$ 在 $\theta \in [0, \pi/2]$ 上的测量曲线：
* $j(\theta)$ 在 $\theta = 0$ 和 $\pi/2$ 处趋近于零，在 $\theta \approx \pi/4$ 处达到极大值（约 $0.45$）。
* **图 2(f) 插图——界面稳定性的唯象几何解释**：
  观察两个插图（黄色为内部 $A$ 相，白色为外部 $B$ 相，橙色箭头表示沿黄色相边界**向右下方/左下方**即逆时针流动的边缘流）：
  * **左侧插图（$dj/d\theta > 0$，stable）**：当界面向外凸起一个微扰包时，相对于原本的倾斜基准线，凸包**左侧翼**的局部倾角 $\theta$ 变大，而**右侧翼**的倾角变小。由于 $dj/d\theta > 0$，左侧流出的电流（长橙色箭头）**大于**右侧流入的电流（短橙色箭头），导致凸包顶端质量净流出，微扰被抹平（粉色箭头向下），界面**稳定**。
  * **右侧插图（$dj/d\theta < 0$，unstable）**：凸包左侧流出的电流（短箭头）**小于**右侧流入的电流（长箭头），导致质量在凸包处净堆积，微扰被放大（粉色箭头向上），界面**失稳**并重构。

---

## 四、 连续介质理论：手性活性 Model B（Section IV, Appendix D & E）

### 4.1 理论构建与手性边缘流项的几何性质
在粗粒化层面，用守恒标量序参量场 $\phi(\mathbf{r}, t)$ 描述局域密度（$\phi \approx +1$ 代表 $A$ 相，$-1$ 代表 $B$ 相）。被动自由能采用标准 Ginzburg-Landau 泛函（Eq. 4）：
$$F[\phi] = \int d\mathbf{r} \left( \frac{a}{2}\phi^2 + \frac{b}{4}\phi^4 + \frac{K}{2}(\nabla\phi)^2 \right), \quad a < 0,\ b > 0$$
对应平衡化学势（Eq. 5）：
$$\mu = \frac{\delta F}{\delta \phi} = a\phi + b\phi^3 - K\nabla^2\phi$$
在 Model B（Cahn-Hilliard）守恒动力学中加入一个主动手性边缘流 $\mathbf{J}_A$（Eq. 6–9）：
$$\partial_t \phi = -\nabla \cdot \mathbf{J}, \quad \mathbf{J} = -M\nabla\mu + \mathbf{J}_A$$
$$\mathbf{J}_A = j_A(\theta)\,\boldsymbol{\varepsilon} \cdot \nabla\phi, \quad \boldsymbol{\varepsilon} = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$$
其中 $M$ 为有效迁移率，$\boldsymbol{\varepsilon}$ 为二维**顺时针旋转 $\pi/2$** 矩阵（验证：$\boldsymbol{\varepsilon}\cdot(1,0)^T = (0,-1)^T$）。在界面梯度非零处（$|\nabla\phi| \neq 0$），局域界面方向角 $\theta \in [0, 2\pi)$ 定义为（Eq. 9）：
$$(\cos\theta, \sin\theta) = \frac{\boldsymbol{\varepsilon}\cdot\nabla\phi}{|\nabla\phi|}$$
* **几何意义验证**：若凝聚体内部 $\phi \approx +1$、外部 $\phi \approx -1$，则界面处的 $\nabla\phi$ 指向**凝聚体内部**（法向向内）。将向内法向矢量顺时针旋转 $\pi/2$，恰好得到沿凝聚体边界**逆时针方向**的单位切矢量 $\mathbf{t}(s)$（例如在圆的右侧 $(R,0)$ 处，$\nabla\phi \propto (-1,0)^T$，则 $\boldsymbol{\varepsilon}\cdot\nabla\phi \propto (0,1)^T$，指向正上方，即逆时针）。因此 $\mathbf{J}_A$ 严格沿着界面切向流动（**图 3a**）。
* **为何常数 $j_A$ 对密度场演化毫无影响？**
  若 $j_A(\theta) \equiv j_A$ 为与角度无关的常数，由于混合偏导数可交换（Clairaut 定理）：
  $$-\nabla\cdot \mathbf{J}_A = -j_A \left[\partial_x(\partial_y \phi) + \partial_y(-\partial_x \phi)\right] = 0$$
  主动项在 $\partial_t \phi$ 中精确消去！此时虽然界面上仍有手性边缘流循环，但密度场演化与平衡态 Cahn-Hilliard 方程完全相同，稳态仍为圆形。只有当 $j_A(\theta)$ 依赖界面角 $\theta$ 时，才能产生非平衡形状重塑效应。

### 4.2 $n$ 重对称模型与数值模拟（Eq. 10, Appendix D & 图 3）
受格气模型四重对称边缘流启发，作者构造了具有 $n$ 重对称性的活性边缘流（Eq. 10）：
$$j_A(\theta) = \zeta \big(j_0 - \cos(n\theta)\big)$$
其中 $j_0$ 为常数偏置，$\zeta$ 控制活性流的方向和强度。

* **数值离散协议（Appendix D, Eq. D1–D5）**：
  在 $128 \times 128$ 周期性网格（$\Delta x = \Delta y = 1$）上，采用九点各向同性离散 Laplacian（Eq. D2）计算化学势 $\mu_{i,j}$（Eq. D1）；在交错网格的单元边界面上采用有限差分计算流矢量 $J^x_{i+1/2,j}$ 和 $J^y_{i,j+1/2}$（Eq. D3，利用 $\boldsymbol{\varepsilon}\cdot\nabla\phi = (\partial_y\phi, -\partial_x\phi)$）；随后用显式 Euler 法以步长 $\delta t = 10^{-4}$ 积分至 $t = 8000$（参数 $a = -1/4, b = 1/4, K = M = 1, j_0 = 3/2, |\zeta| = 0.1$，平均场 $\bar{\phi} \simeq -0.31$）。
* **图 3(b)–(f) 模拟结果分析**：
  * **图 3(b)**（$n=4, \zeta=0.1$，随机初始条件）：在粗化阶段自发形成具有择优倾角的迷宫状结构，高度复现了格气模型图 2(a) 的宏观特征。
  * **图 3(c) & (d)**（$n=4$，$\zeta=+0.1$ 与 $\zeta=-0.1$，圆形初态）：分别演化为彼此镜像对称的**倾斜圆角正方形**稳态凝聚体，直接印证了手性反转对称性。
  * **图 3(e) & (f)**（$n=3, \zeta=0.1$ 与 $n=5, \zeta=0.1$）：分别演化为圆角**正三角形**（注意其左侧边竖直，对应 $\theta^* = 3\pi/2$）和圆角**正五边形**（右侧边竖直，对应 $\theta^* = \pi/2$），验证了 $n$ 重边缘流产生 $n$ 边形凝聚体的一般规律。

### 4.3 界面轮廓与 Gibbs-Thomson 关系的保留性（Appendix E, 图 8 & 图 9）
尽管动力学非平衡，活性项并不直接进入化学势 $\mu$ 的定义。作者在 **Appendix E** 中测量了不同 $(n, \zeta)$ 参数下稳态界面沿有向法向距离 $\xi(\mathbf{r})$（Eq. E1–E2）的密度分布 $\bar{\phi}(\xi)$ 并拟合双曲正切函数（Eq. E3）：
$$\phi(\xi) = A \tanh\left(\frac{\xi - \xi_0}{w}\right) + \phi_0$$
* **图 8**：所有 $(n, \zeta)$ 组合的界面剖面与平衡态（$n=0, \zeta=0$）几乎完全重合，体相密度 $\pm\sqrt{-a/b} = \pm 1$ 和界面宽度 $w$ 均未受活性边缘流显著影响。
* **图 9**：对于 $n=0$、不同面积分数（$\bar{\phi} = 0.27, 0.30, 0.33$）和不同活性强度（$\zeta = 0, 0.1, 0.2$）的圆形凝聚体，$\phi=0$ 轮廓上的平均化学势差 $\bar{\mu}_\Gamma - \mu_0$ 随平均曲率 $\kappa$ 严格呈线性关系，且斜率一致。这为后续在连续模型和格气模型中采用**平衡态薄界面 Gibbs-Thomson 近似**提供了坚实的数值依据。

---

## 五、 薄界面极限下的有效界面势与凝聚体几何原理（Section V & Appendix G）

这是全篇理论最核心、最优雅的部分：在缺乏自由能泛函极小化原理的非平衡系统中，建立起一个从已知 $j_A(\theta)$ 唯一确定凝聚体稳态形状和刻面倾角的动力学变分/等效力学框架。

### 5.1 几何参数化与薄界面输运方程
考虑远大于界面宽度 $w$ 的宏观凝聚体，在薄界面极限下由平面闭曲线 $\mathbf{r}(s) = (x(s), y(s))$ 描述（**图 4a**）。取逆时针弧长 $s$（此时 $\phi$ 较大的一侧在界面左侧），则单位切矢量和局域曲率分别为（Eq. 11–12）：
$$\mathbf{t}(s) = \frac{d\mathbf{r}}{ds} = (\cos\theta(s), \sin\theta(s)), \quad \kappa(s) = \frac{d\theta}{ds}$$
由 Gibbs-Thomson 关系（Eq. 13），沿界面的局域化学势为：
$$\mu(s) = \mu_0 + \beta \kappa(s)$$
其中 $\mu_0$ 为平直界面化学势，$\beta > 0$ 为有效毛细张力（capillary tension）。

### 5.2 无量纲化（Appendix G）与稳态常流条件
将三维（实为二维体相中的准一维界面）活性边缘流 $\mathbf{J}_A$ 沿界面法向积分并除以密度跳变 $\Delta\phi$，得到量纲形式的 1D 有效切向输运律（Eq. G1）：
$$j(s) = -\mathcal{M} \partial_s \mu + j_A(\theta)$$
其中 $\mathcal{M} > 0$ 为有效界面迁移率（量纲 $[j] = L^2/T$）。引入特征长度 $\ell_r$ 与化学势 $\mu_r$，令 $s = \ell_r \tilde{s}, \mu = \mu_r \tilde{\mu}, j = j_r \tilde{j}$（$j_r = \ell_r^2 / t_r$），代入得（Eq. G2）：
$$\tilde{j} = -\frac{\mathcal{M}\mu_r t_r}{\ell_r^3} \frac{d\tilde{\mu}}{d\tilde{s}} + \frac{j_A(\theta)}{j_r}$$
选取时间单位 $t_r = \ell_r^3 / (\mathcal{M}\mu_r)$ 与电流单位 $j_r = \mathcal{M}\mu_r / \ell_r$（Eq. G3），即可将无量纲迁移率设为 $1$，得到正文的无量纲界面流方程（Eq. 14）：
$$j(s) = -\frac{d\mu}{ds} + j_A(\theta(s))$$
在**非平衡稳态**下，体相通量为零且界面上无质量源/汇，界面质量守恒要求 $\partial_s j(s) = 0$，故切向总电流必为一常数 $j(s) \equiv j$。将 Gibbs-Thomson 关系（Eq. 13）及 $\kappa = d\theta/ds$ 代入（Eq. 14），得到控制界面角度 $\theta(s)$ 的二阶常微分方程（Eq. 15）：
$$j = -\beta \frac{d^2\theta}{ds^2} + j_A(\theta)$$

### 5.3 牛顿力学映射与有效界面势（Eq. 16–21）
引入**活性界面势** $V_A(\theta)$ 定义为（Eq. 16）：
$$j_A(\theta) \equiv -\frac{d V_A}{d\theta}$$
再定义**有效界面势**（Eq. 18）：
$$V_{\mathrm{eff}}(\theta) \equiv \frac{1}{\beta} \big[ V_A(\theta) + j\theta \big]$$
则 Eq. (15) 完美化为一个一维牛顿粒子运动方程（Eq. 17）：
$$\frac{d^2\theta}{ds^2} = -\frac{d}{d\theta} V_{\mathrm{eff}}(\theta)$$
在此精确映射中：
* **弧长 $s \longleftrightarrow$ “时间 $t$”**；
* **切角 $\theta \longleftrightarrow$ “空间位置 $x$”**；
* **曲率 $\kappa = d\theta/ds \longleftrightarrow$ “粒子速度 $v$”**。

方程 (17) 存在第一积分（守恒“有效总能量” $\mathcal{E}$，Eq. 19）：
$$\frac{1}{2}\left(\frac{d\theta}{ds}\right)^2 + V_{\mathrm{eff}}(\theta) = \mathcal{E}$$

### 5.4 闭合条件、临界电流 $j^*$ 与刻面角选择原理
物理上可实现的凝聚体轮廓必须是一条封闭曲线（Eq. 20）：
$$\oint \mathbf{t}(s)\, ds = \mathbf{0}$$
在牛顿力学映射中，这要求粒子位置 $\theta$ 增加 $2\pi$ 后，必须以**完全相同的速度** $d\theta/ds$ 回到相空间中的等价点。由于总能量 $\mathcal{E}$ 守恒，这等价于要求有效界面势必须具有 $2\pi$ 周期性（无整体倾斜）：
$$V_{\mathrm{eff}}(\theta + 2\pi) = V_{\mathrm{eff}}(\theta) \iff V_A(\theta + 2\pi) - V_A(\theta) + 2\pi j = 0$$
利用 Eq. (16)，$V_A(\theta + 2\pi) - V_A(\theta) = -\int_0^{2\pi} j_A(\theta)\, d\theta$，从而唯一锁定稳态电流必须取临界值 $j = j^*$（Eq. 21）：
$$j^* \equiv \frac{1}{2\pi} \int_0^{2\pi} d\theta\, j_A(\theta)$$
即 $j^*$ 正好是主动边缘流在 $[0, 2\pi)$ 上的角度平均值。

* **为何形成刻面多边形及倾角选择机制？**
  当 $j = j^*$ 且 $j_A(\theta)$ 具有 $n$ 重对称性（$n \ge 3$）时，$V_{\mathrm{eff}}(\theta)$ 具有周期 $2\pi/n$，轮廓由 $n$ 段依次旋转 $2\pi/n$ 的全同曲线拼接而成，自动满足闭合条件 $\sum_{k=0}^{n-1} e^{i 2\pi k/n} = 0$。
  由能量方程（Eq. 19），界面曲率为 $\kappa = \frac{d\theta}{ds} = \sqrt{2(\mathcal{E} - V_{\mathrm{eff}}(\theta))}$。当总能量 $\mathcal{E}$ 仅略高于 $V_{\mathrm{eff}}(\theta)$ 的**极大值**时，粒子在经过势垒顶部 $\theta = \theta^*$ 时“速度” $d\theta/ds = \kappa$ 变得极小，因此在这些角度处停留极长的“时间”（弧长 $s$），直接表现为曲率近零的**长平直刻面**，其倾角即为 $\theta^*$；而在势谷处速度大，形成连接刻面的圆角。**因此，$V_{\mathrm{eff}}(\theta)$ 的极大值点决定了刻面角度，$\mathcal{E}$ 则由全局面积分数约束决定，控制凝聚体的尺度与直边/圆角比例。**

### 5.5 解析算例与实验/模拟数据检验（Eq. 22–23 & 图 4）
1. **四重对称解析例（Eq. 22–23，图 4b–d）**：
   取 $j_A(\theta) = \zeta(j_0 - \cos 4\theta)$（参数 $j_0=1, \zeta=0.03, \beta=1$）。由 Eq. (21) 得 $j^* = \zeta j_0 = 0.03$。当 $j = j^*$ 时，有效势为纯周期函数（Eq. 23）：
   $$V_{\mathrm{eff}}(\theta) = \frac{\zeta}{4\beta} \sin(4\theta)$$
   对 $\zeta > 0$，其极大值位于 $\theta^* = \pi/8 + m\pi/2\ (m \in \mathbb{Z})$（即 $22.5^\circ + 90^\circ m$），对应倾斜圆角正方形。
   * **图 4(b)–(d)** 对比了三种 $j$ 取值下的势能、轨迹 $\theta(s)$ 与实空间轮廓：
     * **$j = 0.02 < j^*$（黄色）**：$V_{\mathrm{eff}}$ 向右下方倾斜，随着 $\theta$ 增加“速度”越来越快，曲率无限增大，轮廓向内**螺旋卷曲（inspiral）**，无法闭合。
     * **$j = 0.04 > j^*$（蓝色）**：$V_{\mathrm{eff}}$ 向右上方倾斜，粒子爬坡到达转折点（$V_{\mathrm{eff}} = \mathcal{E}$）后折返，导致 $\theta(s)$ 反转、曲率变号，形成无限延展的**波浪状界面（extended wavy interface）**，亦无法闭合。
     * **$j = j^* = 0.03$（粉色）**：势能严格周期，得到闭合的倾斜正方形。图中对比了两种初始速度 $v_1 < v_2$（即不同的 $\mathcal{E}$）：较小的 $v_1$（实线，能量更接近势垒极大值）在 $\theta^*$ 处有更平坦的长平台，形成大尺度、刻面极其分明的正方形；较大的 $v_2$（虚线）则对应更小、更圆润的正方形。
2. **对晶格模型模拟数据的直接预言（图 4e）**：
   将图 2(f) 在格气模拟中测得的 $j(\theta)$ 依四重对称性延拓（红线），积分得到 $V_A(\theta) = -\int^\theta j_A(\theta') d\theta'$，再通过 Eq. (18) 与 $j = j^*$ 重构出有效界面势 $V_{\mathrm{eff}}(\theta)$（蓝线）。需要注意，$\beta > 0$ 仅作整体缩放，**不改变极大值的位置**。$V_{\mathrm{eff}}(\theta)$ 在 $[0, \pi/2]$ 内的极大值严格位于：
   $$\theta^* \approx 0.384\ \text{rad}$$
   这与 $512\times 512$ 晶格自发相分离测得的稳态倾角 $\theta^* = 0.3854 \pm 0.0007$ 在定量上高度吻合！

---

## 六、 稳态直界面的线性稳定性分析（Appendix F）

为了在连续场论 PDE 层面严格证明为何有效势极大值恰好对应动力学稳定刻面，**Appendix F** 对倾斜角为 $\theta^*$ 的平直界面进行了系统的线性稳定性推导。

### 6.1 坐标系建立与界面运动学方程
建立沿稳态直界面（$y = x\tan\theta^*$）的局部正交坐标系 $(s, n)$（Eq. F1）：
$$s = x\cos\theta^* + y\sin\theta^*, \quad n = -x\sin\theta^* + y\cos\theta^*$$
其中 $+s$ 为切向，$+n$ 为指向凝聚体**内部（$+$相）**的法向（$n > h(s,t)$ 为内部相，$n < h(s,t)$ 为外部相 $-$）。

考虑微小界面高度微扰 $h(s,t)$。在薄界面处取跨越界面的小控制体，由局部质量守恒 $-\Delta\phi\,\partial_t h = -(J_n^+ - J_n^- + \partial_s J_s)$，得到界面法向演化速度（Eq. F2）：
$$\partial_t h(s) = \left. \frac{J_n^+(s, n) - J_n^-(s, n) + \partial_s J_s(s)}{\phi^+(s, n) - \phi^-(s, n)} \right|_{n = h(s)}$$
其中长波极限下的体相法向扩散通量为（Eq. F3）：
$$J_n^\pm(s,n) = -D\partial_n \phi^\pm(s,n)$$
体相有效扩散系数 $D = -2aM > 0$（由化学势 Eq. (5) 在稳态体相密度 $\phi_0^\pm = \pm\sqrt{-a/b}$ 附近线性化 $\delta\mu = (a + 3b(\phi_0^\pm)^2)\delta\phi = -2a\delta\phi$ 并忽略高阶梯度得到）。

### 6.2 体相扩散求解与 Gibbs-Thomson 边界条件
对界面和体相场做波数为 $q$、增长率为 $\sigma$ 的 Fourier 简正模展开（Eq. F4–F5）：
$$h(s,t) = \hat{h} e^{iqs + \sigma t}, \quad \phi^\pm(s,n) = \phi_0^\pm + \hat{\phi}^\pm(n) e^{iqs + \sigma t}$$
代入体相扩散方程 $\partial_t \phi^\pm = D \nabla^2 \phi^\pm$（Eq. F6），由于 $\phi_0^\pm$ 为常数，得常微分方程（Eq. F7）：
$$\sigma \hat{\phi}^\pm = D\left(-q^2 + \frac{\partial^2}{\partial n^2}\right)\hat{\phi}^\pm$$
要求在 $n \to \pm\infty$ 处有界，通解为（Eq. F8）：
$$\hat{\phi}^+(n) = A^+ e^{-\lambda n}, \quad \hat{\phi}^-(n) = A^- e^{\lambda n}, \quad \lambda = \sqrt{q^2 + \frac{\sigma}{D}}$$
利用 Gibbs-Thomson 边界条件（Eq. 13），界面曲率 $\kappa = \partial_s^2 h = -q^2 \hat{h} e^{iqs+\sigma t}$，故界面处化学势偏离为 $\delta\mu|_{n=h} = \beta \kappa = -\beta q^2 \hat{h} e^{iqs+\sigma t}$。结合线性化体相热力学关系 $\delta\mu = -2a \delta\phi$ 及小振幅近似 $1/\lambda \gg h(s)$，在 $n = h \approx 0$ 处定出振幅系数（Eq. F9）：
$$A^+ = A^- = -\nu q^2 \hat{h}, \quad \nu \equiv \frac{\beta}{-2a} > 0$$
从而得到界面两侧的法向密度梯度（Eq. F10）：
$$\left.\partial_n \hat{\phi}^+\right|_{n=h} = \nu q^2 \hat{h} \lambda, \quad \left.\partial_n \hat{\phi}^-\right|_{n=h} = -\nu q^2 \hat{h} \lambda$$
代入 Eq. (F3) 可得法向通量跳变：$J_n^+ - J_n^- = -2 D \nu q^2 \lambda \hat{h} e^{iqs+\sigma t}$。

### 6.3 切向主动边缘流梯度与色散关系
切向总通量的主导贡献来自活性边缘流（被动表面扩散 $-\mathcal{M}\partial_s\mu \propto q^4$ 属于更高阶小量）：
$$J_s = \Delta\phi\, j_A(\theta), \quad \Delta\phi = \phi^+ - \phi^-$$
在微扰下，局部倾角为 $\theta(s) = \theta^* + \partial_s h = \theta^* + iq\hat{h} e^{iqs+\sigma t}$（Eq. F12 在 $t=0$ 形式）。对 $j_A(\theta)$ 做一阶 Taylor 展开（Eq. F13）：
$$j_A(\theta(s)) = j_A(\theta^*) + j'_A(\theta^*) i q \hat{h} e^{iqs+\sigma t} + \mathcal{O}(\hat{h}^2)$$
对切向坐标 $s$ 求导得（Eq. F14）：
$$\partial_s J_s = \Delta\phi\,\partial_s j_A(\theta(s)) = -q^2 \Delta\phi\, j'_A(\theta^*) \hat{h} e^{iqs+\sigma t} + \mathcal{O}(\hat{h}^2)$$

将 $J_n^+ - J_n^-$ 与 $\partial_s J_s$ 代入界面速度方程（Eq. F2），消去 $\hat{h} e^{iqs+\sigma t}$ 即得完整色散关系（Eq. F15）：
$$\sigma = -\frac{2 D \nu q^2}{\Delta\phi}\sqrt{q^2 + \frac{\sigma}{D}} - q^2 j'_A(\theta^*)$$

### 6.4 稳定性判据与物理图像的完美统一
1. **长波极限（$q \to 0$）**：由于 $\sigma \sim \mathcal{O}(q^2)$，第一项正比于 $q^2\sqrt{q^2 + \sigma/D} \sim \mathcal{O}(q^3)$，主导色散关系由切向活性边缘流的 $\mathcal{O}(q^2)$ 项决定（Eq. F16）：
   $$\sigma(q) = -j'_A(\theta^*) q^2 + \mathcal{O}(q^3)$$
   由此得出严格的线性稳定性判据（Eq. F17–F18）：
   $$j'_A(\theta^*) > 0 \implies \sigma(q) < 0\quad (\text{稳定})$$
   $$j'_A(\theta^*) < 0 \implies \sigma(q) > 0\quad (\text{不稳定})$$
2. **与有效界面势的数学统一**：
   在第五节中，有效界面势的极值条件为 $V'_{\mathrm{eff}}(\theta^*) = \frac{1}{\beta}[-j_A(\theta^*) + j^*] = 0$，其二阶导数为：
   $$V''_{\mathrm{eff}}(\theta^*) = -\frac{1}{\beta} j'_A(\theta^*)$$
   因此，**$V_{\mathrm{eff}}(\theta)$ 极大值点（$V''_{\mathrm{eff}}(\theta^*) < 0$）在数学上严格等价于 $j'_A(\theta^*) > 0$（线性稳定）！** 这与图 2(f) 的唯象微扰分析、图 4(e) 的势垒选角原理实现了三者合一的严格自洽。
3. **有限波数与短波极限**：
   当 $j'_A(\theta^*) < 0$ 时，由于 $D, \nu, \Delta\phi > 0$，Eq. (F15) 中的体相扩散项在薄界面极限 $qw \ll 1$ 内起到稳定作用。令 $\sigma = 0$ 解得临界失稳截止波数（Eq. F19）：
   $$q_c = \frac{|\Delta\phi\, j'_A(\theta^*)|}{2 D \nu}$$
   仅 $0 < q < q_c$ 的长波模式增长。而在更短波长 $qw = \mathcal{O}(1)$ 处，完整 Cahn-Hilliard 方程中的平方梯度项提供 $-\mathcal{M} K q^4$ 阻尼，彻底压制高 $q$ 涨落，确保紫外稳定性。

---

## 七、 讨论与物理外延（Section VI）

1. **模型的极小性（Minimality）**：
   作者指出，在二维正方晶格上实现有偏置的局域旋转，$2 \times 2$ 方盒是最小的局域动力学单元；而遍历性的严格成立保证了所有非平衡稳态均可从任意初始条件演化到达，不受拓扑卡死（kinetic trapping）阻碍。
2. **与其它活性相分离场论的关联**：
   本文提出的 $\mathbf{J}_A = j_A(\theta)\boldsymbol{\varepsilon}\cdot\nabla\phi$ 是纯粹的手性非平衡流项，无法表示为任何自由能的泛函导数。将其与包含自驱动效应的 **Active Model B+**（如反转 Ostwald 熟化、气泡相分离等）结合，有望揭示手性与自推进耦合是否能产生“刻面化的气泡相分离（faceted bubbly phase separation）”等新奇物态。
3. **跨领域物理类比**：
   * **半导体物理**：界面处热激活产生的反向传播“粒子-空穴对”（图 7），在微观图像上与半导体中的电子-空穴对激发与输运高度类似。
   * **拓扑边界态与量子系统**：这种局域于边界且单向无背散射的输运特征，与量子霍尔效应（Quantum Hall systems）中的手性边缘态遥相呼应。作者提出，考虑到 Ising 模型的普适性，将该手性活性格气推广至量子体系（探索量子相干性与统计规律对刻面与边缘流的影响）将是一个极具潜力的前沿方向。