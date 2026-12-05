这篇文章由法国巴黎法兰西公学院（Collège de France）、居里研究所（Institut Curie）及 CytoMorpho 实验室的 Sudipta Pattanayak、Alfredo Sciortino、Laurent Blanchoin、Manuel Théry 和 Jean-François Joanny 合作发表于 *Physical Review Letters* **137**, 218302 (2026)（入选 *Editors' Suggestion*），题为《*Phase Separation by Polar Active Transport*》（《极性主动输运诱导的相分离》），并配有 **11 页补充材料（SM Secs. I–IV, Tables I–II, Fig. S1, Eqs. S1–S36）**。

本文将全面解析正文与补充材料中的**物理背景、有效自由能构建、微观输运系数的第一性原理推导、线性稳定性分析、非线性相分离动力学以及全部图表细节**。

---

## 一、 物理背景与核心机制：ATP 驱动的“麦克斯韦妖”

### 1. 从麦克斯韦妖到活性相分离的新范式
1871 年麦克斯韦提出著名思想实验：若存在一个能分辨分子微观状态并做微尺度筛选的“妖”，似乎能在无外功下降低系统熵。在热平衡下这违背热力学第二定律；但在非平衡活性物质中，系统通过持续消耗环境能量（如 ATP 水解）打破细致平衡，便能实现热力学平衡态下被禁止的空间自组织与分选 [1–4]。

与以往活性相分离模型（如基于标量推进速率密度依赖的 MIPS 或 **Active Model B** [14,15]）不同，本文揭示了一种**全新的相分离驱动机制**：
* **无直接排斥/吸引作用**：待分离的两个组分（两类分子马达 $c_+, c_-$）之间**没有任何直接的 Flory–Huggins 相互作用能**（相互作用参数 $\chi_{\text{FH}} = 0$），在热平衡下它们只会均匀混合。
* **第三方极性组分的主动双向分选**：分离完全由第三种极性组分——**细胞骨架微管（microtubules, $\phi, \mathbf{p}$）**——充当 ATP 驱动的微观“泵”来实现。微管具有内在结构极性（正端 $+$ 与负端 $-$），能将两类朝相反方向行走的驱动蛋白马达（plus-end directed 与 minus-end directed kinesins）沿其极性矢量 $\mathbf{p}$ 向相反方向输运，从而在空间上将其分选到不同区域。

### 2. 实验原型与 Fig. 1（正文第 2 页）详析
该理论直接受作者团队此前发表的体外重构实验（Utzschneider 等人, *PNAS* 2024 [28]）启发。**Fig. 1** 清晰勾勒了整个物理过程：
* **Fig. 1(a) 实验装置**：两类方向相反的分子马达——正端定向马达（蓝色）与负端定向马达（黄色）——锚定在二维流体脂质双分子膜上并自由扩散，稳定的极性微管（紫色）悬浮其上并与马达结合。
* **Fig. 1(b) 力学与输运耦合**：马达沿微管极性方向（紫色箭头）向相反两端行走（蓝色与黄色实线箭头），同时根据牛顿第三定律对微管施加**反方向**的推进力（蓝色与黄色虚线箭头）。当两类马达同时在微管上行走时，它们对微管的作用力矢量叠加（实则相互拮抗）。
* **Fig. 1(c) 自发失稳与界面形成**：从无序均匀态出发，马达在微管上向两端行走并产生空间分离，使微管两侧出现局域马达浓度差；由此造成的净受力不平衡驱动微管本身发生滑行（gliding），直至微管滑行到两侧马达浓度相等、净受力为零的位置。最终形成富含某一类马达的独立畴区（domains），畴区之间由极性排列的微管界面层隔开。
* **Fig. 1(d) 非平衡稳态平衡**：在形成稳定图样后，微管像**活性表面活性剂（active surfactant）**一样富集在两相界面处，其指向畴区内部的定向“主动泵浦”流（底部实线箭头）与跨界面的“被动扩散”流（顶部虚线箭头）精确抵消，系统达到流为零（或稳恒）的非平衡稳态。

---

## 二、 活性 Cahn–Hilliard 理论框架与控制方程（Main Eqs. 1–7, SM Eqs. S1–S10）

### 1. 粗粒化场变量与有效自由能（Main Eqs. 1–4, SM Eqs. S1–S2）
体系包含**三个守恒标量浓度场**：两类马达的表面浓度 $c_+(\mathbf{r},t), c_-(\mathbf{r},t)$ 以及微管表面浓度 $\phi(\mathbf{r},t)$；以及**一个非守恒极性矢量序参量**：微管局域平均取向 $\mathbf{p}(\mathbf{r},t)$。

几何近似：将马达视为半径 $d$ 的圆盘（参考密度 $\rho_0 = 1/(\pi d^2)$），将微管视为长 $L$、宽 $2d$（$2d \ll L$）的矩形棒。定义无量纲面积分数：
$$\hat{c}_\pm = \frac{c_\pm}{\rho_0}, \qquad \psi = 2Ld\phi, \qquad \hat{c}_{\text{tot}} = \hat{c}_+ + \hat{c}_- + \psi < 1$$
其中第 4 组分（流体脂质膜）作为不可压缩溶剂存在，保证总面积分数小于 1（等价于体积排斥效应）。

系统的有效自由能泛函 $F = \int \mathrm{d}\mathbf{r} \left[ f_{\text{mix}} + f_p + f_c + \frac{k_B T}{2}\zeta(|\nabla c_+|^2 + |\nabla c_-|^2) \right]$（**Main Eq. 4 / SM Eq. S1**）由四部分组成：
1. **Flory–Huggins 混合熵（Main Eq. 1 / SM Eq. S2）**：
   $$\frac{f_{\text{mix}}}{k_B T \rho_0} = \hat{c}_+ \log \hat{c}_+ + \hat{c}_- \log \hat{c}_- + \frac{\pi d}{2L} \psi \log \psi + (1 - \hat{c}_{\text{tot}})\log(1 - \hat{c}_{\text{tot}})$$
   *细节说明*：$\psi\log\psi$ 前的因子 $\frac{\pi d}{2L}$ 源于马达占据面积（$\pi d^2$）与微管占据面积（$2Ld$）之比，因为每根微管的数密度为 $\phi = \psi/(2Ld) = \rho_0 \frac{\pi d}{2L}\psi$。公式中**完全不含任何两马达间的 $\hat{c}_+\hat{c}_-$ 相互作用项**。
2. **微管极化 Landau–Frank 自由能（Main Eq. 2 / SM Eq. S1）**：
   $$f_p = \frac{k_B T}{2} \left( \beta \phi |\mathbf{p}|^2 \left(1 + \frac{\alpha}{2}|\mathbf{p}|^2\right) + \kappa (\phi \nabla \cdot \mathbf{p})^2 \right)$$
   *物理含义*：微管平均密度较低，体相中自发保持各向同性随机取向（$\beta > 0$）；四阶饱和系数 $\alpha > 0$ 确保在极性排列的界面处 $|\mathbf{p}| < 1$（模拟中取强饱和极限 $\alpha = 10 \sim 1000$ 以聚焦取向驱动的图样演化）；$\kappa > 0$ 为单常数近似下的 Frank 展曲弹性常数（因子 $\phi^2$ 反映弹性源于微管间相互作用）。
3. **主动“表面活性剂”力矩耦合项（Main Eq. 3）**：
   $$f_c = -k_B T \nu \phi \mathbf{p} \cdot \nabla(c_+ - c_-)$$
   *物理本质*：该项虽写入有效自由能中以保持形式简洁，但作者明确指出其**本质上是纯粹的非平衡活性项**（当马达速度 $v_0 = 0$ 时 $\nu \to 0$，参见后文微观推导）。它描述了马达浓度梯度对微管极性 $\mathbf{p}$ 施加的主动力矩，驱使 $\mathbf{p}$ 沿 $\nabla(c_+ - c_-)$ 方向排列（即从 $c_-$ 富集区指向 $c_+$ 富集区）。作者亦检验了将 $\nu$ 仅保留在极性方程 (7) 而从浓度守恒流中去掉（$\nu=0$）的情况，发现定性结果完全一致（Main p. 4）。
4. **马达梯度界面张力项**：$\frac{k_B T}{2}\zeta(|\nabla c_+|^2 + |\nabla c_-|^2)$，用于在相分离时提供两类马达相界面的线张力并稳定短波涨落。

### 2. 被动流、主动流与完整动力学方程（Main Eqs. 5–7, SM Eqs. S3–S10）
* **被动化学势扩散流（Model B, SM Eq. S3）**：
  由化学势 $\mu_i = \delta F / \delta c_i$ 驱动（忽略非对角交叉迁移率）：$\mathbf{j}_i^{\text{pass}} = -c_i A_i \nabla \mu_i$，其中稀释极限扩散系数满足 $D_\pm = k_B T A_\pm = D$（假设两类马达除运动方向外完全相同）及 $D_{\text{mt}} = k_B T A_{\text{mt}}$。展开后包含由逆压缩率矩阵 $\chi_{ij} = \frac{1}{k_B T}\frac{\delta^2 F_{\text{mix}}}{\delta c_i \delta c_j}$ 决定的热力学有效扩散与交叉扩散项（线性稳定性分析取稀溶液极限 $c_i \chi_{ii}=1$，但非线性数值模拟保留全部不可压缩项，因为界面处 $\psi$ 可接近 $1$，见 **SM Eqs. S8a–d**）。
* **主动马达流与微管流（Main Eqs. 5–6, SM Eqs. S5–S7）**：
  马达以速度 $\pm v_0 \mathbf{p}$ 沿微管行走，同时微管本身以速度 $v_{\text{mt}}\mathbf{p}$ 反向运动并对结合的马达产生对流输运，因此：
  $$\mathbf{j}_\pm^{\text{act}} = (\pm v_0 + v_{\text{mt}})\phi n_\pm \mathbf{p} = \frac{(\pm v_0 + v_{\text{mt}})\psi c_\pm}{\mathfrak{R}}\mathbf{p} \tag{5}$$
  $$\mathbf{j}_{\text{mt}}^{\text{act}} = v_{\text{mt}}\phi\mathbf{p} = -v_0 \frac{c_+ - c_-}{c_+ + c_-}\phi\mathbf{p} \tag{6}$$
  其中 $n_\pm$ 为单根微管上结合的马达数，$\mathfrak{R} = \frac{2\hat{c}_\pm L}{\pi n_\pm d} = \frac{\pi d v_0}{D\log(L/d)}$ 为马达的有效占空比（effective duty ratio）。
* **守恒律与极性场演化（Model A, Main Eq. 7, SM Eqs. S4, S8f）**：
  浓度场满足 $\partial_t c_i + \nabla\cdot(\mathbf{j}_i^{\text{pass}} + \mathbf{j}_i^{\text{act}}) = 0$；非守恒极性场 $\mathbf{p}$ 随微管对流并弛豫至共轭取向场 $\mathbf{h} = -\delta F/\delta\mathbf{p}$：
  $$\frac{\partial \mathbf{p}}{\partial t} + v_{\text{mt}}(\mathbf{p}\cdot\nabla)\mathbf{p} = -\frac{1}{\Gamma\phi}\frac{\delta F}{\delta\mathbf{p}} \tag{7}$$
  其中 $\Gamma$ 为微管转动摩擦系数，与转动扩散系数满足 $D_r = k_B T\beta / \Gamma$。

---

## 三、 微观动力学参数的第一性原理推导（SM Secs. I.5–I.7 & II, Tables I–II）

补充材料第 5–9 页通过建立精巧的微观模型，首次从物理上显式算出了 $n_\pm$、$v_{\text{mt}}$ 与耦合系数 $\nu$，而非将其作为自由拟合参数。

### 1. 单根微管结合马达数 $n_\pm$（SM Sec. I.5, Eqs. S19–S31）
考虑固定在 $y=0, x\in[0,L]$ 上的微管与单一马达（如 $+$ 型，无穷远处浓度 $c_0$，吸附速率常数 $k_{\text{on}}$，忽略解离 $k_{\text{off}} \ll v_0/L$）。
* **体相二维稳态扩散方程（Eq. S19）**：
  $$D\left(\frac{\partial^2 c}{\partial x^2} + \frac{\partial^2 c}{\partial y^2}\right) = -\rho(L)v_0\delta(y)\delta(x-L) + 2k_{\text{on}}c_m(x)\delta(y)H(x)$$
  右端第一项为微管正端释放马达进入体相的通量，第二项为微管沿线对自由马达的吸附汇（$c_m(x) = c(x,0)$，$H(x)$ 为 $[0,L]$ 特征函数）。
* **沿线一维守恒律（Eq. S21）**：$v_0\frac{\partial\rho}{\partial x} = 2k_{\text{on}}c_m(x)$，边界 $\rho(0)=0$。
* **傅里叶变换与奇异微扰求解（Eqs. S22–S28）**：
  利用 $x$ 方向一维傅里叶变换得 $\delta\bar{c}(q,y)=\delta\bar{c}(q,0)e^{-|q||y|}$，反演得到积分方程（**Eq. S26**）。在实验典型的高结合率极限 $\tilde{\epsilon} = \frac{k_{\text{on}}L}{D} \gg 1$ 下，按 $1/\tilde{\epsilon}$ 做微扰展开（零阶 $\delta c = -c_0 H(x)$），反演傅里叶变换得到丝表面马达接触浓度（**Eq. S28**）：
  $$H(x)c_m(x) = \frac{c_0 D L}{\pi k_{\text{on}} x(L-x)} + \frac{v_0}{2k_{\text{on}}}\rho(L)\delta(x-L)$$
  引入端头微观截断 $d$ 并积分 $\rho(x)$（**Eq. S29**），最终求得单根微管上的结合马达总数（**Eq. S30**）：
  $$n = \frac{2Dc_0 L}{\pi v_0}\log(L/d)$$
  （若为弱吸附极限 $\tilde{\epsilon} \ll 1$，则 $c_m \approx c_0 \implies n = \frac{k_{\text{on}}c_0 L^2}{v_0}$ **Eq. S31**。主文用因子 $\epsilon = \frac{\pi\tilde{\epsilon}}{2\log(L/d)} \,(\tilde{\epsilon}<1)$ 与 $\epsilon = 1\,(\tilde{\epsilon}>1)$ 将两者统一写为 $n = \epsilon\frac{k_{\text{on}}\rho_0\hat{c}_0 L^2}{v_0}$）。

### 2. 微管主动滑行速度 $v_{\text{mt}}$（SM Sec. I.6, Eqs. S32–S33）
在过阻尼极限下，微管受力平衡 $f_M + f_{\text{mt}} = 0$，其中结合马达合力 $f_M = -\xi[n_+(v_0 - v_{\text{mt}}) + n_-(-v_0 - v_{\text{mt}})]\mathbf{p}$，微管外部阻力 $f_{\text{mt}} = -\xi_{\text{mt}} v_{\text{mt}}\mathbf{p}$，解得（**Eq. S32**）：
$$v_{\text{mt}} = -v_0 \frac{(n_+ - n_-)\xi}{\xi_{\text{mt}} + (n_+ + n_-)\xi}\mathbf{p} \xrightarrow{\xi_{\text{mt}} \ll (n_++n_-)\xi} -v_0 \frac{n_+ - n_-}{n_+ + n_-}\mathbf{p}$$
即当 $n_+ > n_-$ 时，向正端行走的马达占优，推动微管向 $-\mathbf{p}$ 方向滑行（**Main Eq. 6**）。

### 3. 浓度梯度诱导的主动微管力矩 $\nu$（SM Sec. I.7, Eqs. S34–S36）
将微管建模为间距 $2a \approx 2d$ 的两条平行细丝（位于 $y=\pm d$），置于横向马达浓度梯度 $c(x,y) = -my + c_0 + \delta c$ 中。在高 $k_{\text{on}}$ 下两丝间隙无马达，上下丝吸附马达数差为 $\Delta n = \frac{2DmdL}{\pi v_0}\log(L/d)$（**Eq. S34**）。每个结合马达对固定微管施力 $f = \xi v_0$，产生净力矩（**Eqs. S35–S36**）：
$$\tau = d\xi v_0 (n_u - n_d) = m L d^2 \xi D \frac{2\log(L/d)}{\pi}$$
结合有限吸附率 $\epsilon$ 并对比宏观项 $\tau \sim k_B T \nu m$，得出**活性力矩系数解析表达式**：
$$\nu = \epsilon \frac{2 L d^2 \log(L/d)}{\pi}$$

> **【重要物理局限与被动极限 $v_0 \to 0$ 的自洽性分析】**
> 注意到在上述公式中 $n \propto 1/v_0$，导致 $v_0$ 在力矩 $\tau$ 中意外消去，似乎表明 $\nu$ 与 $v_0$ 无关。作者在 **Main p. 3, p. 5** 与 **SM p. 7** 严谨地指出了这一高占空比近似的适用边界：当 $v_0$ 极小时，微管尖端结合密度 $\rho(L)$ 会超过最大线堆砌密度 $\rho_{\max} \sim \mathcal{A}/d$（对应理论要求有效占空比满足 $\mathfrak{R} > \mathfrak{R}_{\min} \sim \hat{c}_0/\mathcal{A}$）。在真正的极低速被动极限 $v_0 \to 0$ 下，必须计入结合饱和与解离率 $k_{\text{off}}$，此时主动运输与主动扭矩 $\nu$ 均归零，体系完全不发生相分离。

### 4. 实验参数估计（SM Sec. II, Tables I & II）
根据体外微管-马达实验（$L \approx 5\,\mu\text{m}$，$d \approx 0.02\,\mu\text{m}$，$D \approx 1.0\,\mu\text{m}^2/\text{s}$，$v_0 \approx 0.25\,\mu\text{m/s}$，$D_{\text{mt}} \approx 0.1\,\mu\text{m}^2/\text{s}$，$D_r \approx 0.1/\text{s}$，$\phi \approx 1.0/\mu\text{m}^2$，$c_\pm \sim 1\text{--}150/\mu\text{m}^2$），得到模拟用的典型无量纲参数：**$\tilde{D} = 0.4$，$\tilde{v}_0 = 0.5$，$\psi = 0.2$，$\hat{c}_0^\pm \in [0.0065, 0.15]$，$\mathfrak{R} = 0.0028$，$\bar{b} = d^2/L^2 = 1.6\times 10^{-5}$，$\tilde{\nu} = 0.55$，$\tilde{\kappa} = 10^{-5}$**，并系统扫描界面梯度系数 $\tilde{\zeta} \in [0.9, 2800]$ 与活性参数 $\bar{a} \in [1\pm\delta, 29.52]$。

---

## 四、 线性稳定性分析与相图拓扑（Main Eq. 8, Main Fig. 2, SM Eqs. S11–S18）

以微管长度 $L$ 和反向转动扩散时间 $D_r^{-1}$ 无量纲化，在均匀各向同性初态（$\hat{c}_\pm = \hat{c}_\pm^0, \psi = \psi_0, \mathbf{p}=0$）施加波矢 $\tilde{\mathbf{q}} = \mathbf{q}L$ 的周期微扰 $\delta\mathbf{x} = \delta\mathbf{x}_0 e^{-i\tilde{\mathbf{q}}\cdot\mathbf{r}^*}$（五分量向量 $(\delta\hat{c}_+, \delta\hat{c}_-, \delta\psi, \delta p_x, \delta p_y)$），得到线性化演化方程 $\partial_t\delta\mathbf{x} = \mathbf{M}\delta\mathbf{x}$（**Main Eq. 8 / SM Eq. S11**）。

在对称浓度情形（$\hat{c}_+^0 = \hat{c}_-^0 = \hat{c}_0$）下，$\bar{v}_{\text{mt}}(\hat{c}_0, \hat{c}_0) = 0$，微管密度涨落 $\delta\psi$ 与极性旋度模态完全解耦并纯扩散衰减，仅“马达浓度差 $\delta(\hat{c}_+ - \hat{c}_-)$”与“极性散度 $\nabla\cdot\delta\mathbf{p}$”耦合，产生唯一可能失稳的本征值 $\omega(\tilde{q})$（**SM Eq. S12**）。系统的稳定性完全由以下两个核心无量纲组合及标度参数 $\bar{\zeta} = \tilde{\zeta}/\bar{b}, \bar{\kappa} = \tilde{\kappa}/\bar{b}$ 控制：
* **活性参数 $\bar{a}$**：$\bar{a} = \frac{2\epsilon^2\nu v_0\hat{c}_0\psi_0\rho_0}{\beta\mathfrak{R}D} \left[= \frac{4\epsilon^2\log^2(L/d)\hat{c}_0\psi_0 L}{\beta\pi^3 d}\right]$（代表主动泵浦分选强度，促使失稳）；
* **极性-梯度耦合 $\bar{b}$**：$\bar{b} = \frac{\pi D d \rho_0 \nu \mathfrak{R}}{2v_0 L^3} = \frac{d^2}{L^2}$；
* **稳定化参数**：有效界面张力 $\bar{\zeta} = \tilde{\zeta}/\bar{b}$ 与有效弯曲模量 $\bar{\kappa} = \tilde{\kappa}/\bar{b}$。

令 $\omega(\tilde{q}) = 0$，导出普适的**边缘稳定性代数方程（SM Eq. S15）**：
$$\tilde{\kappa}\tilde{\zeta}\tilde{q}^4 + (\tilde{\zeta} + \tilde{\kappa} - \bar{a}\bar{b})\tilde{q}^2 + (1 - \bar{a}) = 0 \quad \Longleftrightarrow \quad \bar{\kappa}\bar{\zeta}(\bar{b}\tilde{q}^2)^2 + (\bar{\zeta} + \bar{\kappa} - \bar{a})(\bar{b}\tilde{q}^2) + (1 - \bar{a}) = 0$$
由此得出两类截然不同的模式形成拓扑（Cross & Greenside 分类 [32]）：
1. **情形 A：$\bar{\kappa} \ge 1$（仅存在 Type I 失稳）**：
   * 若 $\bar{a} \le 1$，所有波矢均稳定（均匀混合相）；
   * 若 $\bar{a} > 1$，在长波极限 $q \approx 0$ 处失稳，增长率 $\omega(q)$ 在某有限波矢 $q^*$ 处取极大值（近阈值 $\bar{a} \gtrsim 1$ 时由 **Eq. S18** 给出 $\tilde{q}^{*2} = \frac{\bar{a}-1}{\tilde{\zeta} + \bar{b}[\tilde{\kappa}-\bar{b}+(\bar{a}-1)\tilde{D}]}$），对应**宏观相分离（Type I）**。
2. **情形 B：$\bar{\kappa} < 1$（同时存在 Type I 与 Type II 失稳，Main Fig. 2）**：
   * **Main Fig. 2(a)**（正文第 4 页，取 $\bar{\kappa} = 0.56$）：在 $(\bar{\zeta}, \bar{a})$ 平面上展示相稳定性区域：
     * $\bar{a} > 1$：Type I 宏观失稳区（棕色/米色区域，含宏观粗化黑方点与介观受阻粗化棕圆点）；
     * $\bar{a} < 1$ 且 $\bar{\zeta}$ 较小时：只要满足判别式非负且对称轴为正，即
       $$(\bar{\zeta} - \bar{a} + \bar{\kappa})^2 \ge 4\bar{\zeta}\bar{\kappa}(1 - \bar{a}), \qquad \bar{\zeta} < \bar{a} - \bar{\kappa} \quad (\text{SM Eqs. S16–S17})$$
       系统在有限波矢 $\tilde{q}^{**2} = \frac{-\tilde{\zeta}-\tilde{\kappa}+\bar{a}\bar{b}}{2\tilde{\kappa}\tilde{\zeta}}$ 附近发生 **Type II 有限波矢失稳**（粉色区域，在 $\bar{\zeta}=0$ 轴起自 $\bar{a}=\bar{\kappa}$，在 $\bar{a}=1$ 线交于 $\bar{\zeta}=1-\bar{\kappa}$），对应**自发受阻的微相分离（Microphase）**；
     * 其余低 $\bar{a}$ 或高 $\bar{\zeta}$ 区域为均匀混合相（灰色区域）。
   * **Main Fig. 2(b)**：绘制了 Fig. 2(a) 中三个标记点对应的归一化增长率 $\omega(q)$ 随 $qL$ 的变化曲线：
     * 粉色三角（Type II，实线）：在 $qL=0$ 附近 $\omega(q)<0$，仅在有限窄波段内 $\omega(q)>0$（纯短波微相失稳）；
     * 棕色圆点（Type I Meso，橙色虚线）与黑色方点（Type I Macro，绿色虚线）：均从 $qL \to 0^+$ 起即有 $\omega(q)>0$，但前者最不稳定波矢显著偏大（对应更小的初始波长）。

---

## 五、 非线性数值模拟与丰富集体相态（Main Fig. 3, SM Fig. S1）

由于线性稳定性分析无法预测长时非线性演化结局，作者采用有限差分法（网格步长确保包含最快增长波长至少 10 个格点）在周期边界条件（正方形格子 $\mathcal{L}\times\mathcal{L}$）下数值求解完整的无量纲方程 **Eq. S10**，并利用结构因子 $S(q,t)$ 的一阶矩定义特征畴区尺寸：
$$\ell(t) = \frac{2\pi}{\langle q \rangle_t}, \qquad \langle q \rangle_t = \frac{\int q S(q,t)\,\mathrm{d}q}{\int S(q,t)\,\mathrm{d}q}, \qquad \ell(t) \sim t^\xi$$
用生长指数 $\xi$ 来严格区分宏观粗化与受阻相分离。

### 1. Type I 区域中的粗化 vs. 活性受阻介观相（Main Fig. 3，正文第 5 页）
* **Main Fig. 3(a) 演化快照（$D_r t = 64, 8000, 28000$，蓝为 $c_+$，黄为 $c_-$，箭头为极性 $\mathbf{p}$，比例尺均为 $10L$）**：
  * **上排（宏观相分离，$\bar{\zeta}=2800, \bar{a}=1.5$）**：畴区随时间不断合并长大，界面处的极性箭头 $\mathbf{p}$ 垂直界面从黄色指向蓝色，最终演化为宏观尺度两相。
  * **下排（受阻粗化/介观相分离，$\bar{\zeta}=1.87, \bar{a}=29.52$）**：注意下排的 $10L$ 比例尺几乎横跨整个图像（绝对尺寸小得多）。从 $D_r t = 8000$ 到 $28000$，无序双连续的介观迷宫畴区尺寸完全停止生长，锁定在有限的介观尺度！
* **Main Fig. 3(b) 生长指数 $\xi$ 热图**：在 $(\bar{\zeta}, \bar{a})$ 平面（Type I 失稳区 $\bar{a}>1$）内插值了大量模拟点（星号）。在高界面张力 $\bar{\zeta}$ 区（红色），$\xi \approx 1/3$，服从经典被动相分离的 **Lifshitz–Slyozov 粗化标度律**；但在**高活性 $\bar{a}$ 且低 $\bar{\zeta}$ 区域（蓝色，包括白色区）**，尽管线性稳定性分析预测其为 Type I 宏观失稳，非线性活性输运却使 $\xi$ 降至 $\approx 0$，诱导了**活性受阻粗化（arrested coarsening）**！
* **Main Fig. 3(c) 与 3(d) 畴区尺寸 $\ell/L$ 随时间 $t D_r$ 演化曲线**：
  * **Fig. 3(c)（固定 $\bar{\zeta} = 3.00$，改变活性 $\bar{a} = 4.92, 14.75, 24.60, 29.52$）**：活性 $\bar{a}$ 越大，曲线越早弯折并趋于水平平台（斜率 $\xi \to 0$），证明**高活性驱动系统从宏观粗化转向介观受阻态**；
  * **Fig. 3(d)（固定活性 $\bar{a} = 29.52$，改变界面张力 $\bar{\zeta} = 1.87, 3.88, 90.00, 750.00$）**：$\bar{\zeta}$ 越高，系统越能克服活性阻滞，重新恢复接近 $t^{1/3}$（黑色虚线）的宏观粗化生长。
  > *【严谨阅读提示】*：正文 Fig. 3 图注文字对 (c) 与 (d) 的描述顺序写反了（图注称“at fixed activity (c)... and at varying activity with fixed $\bar{\zeta}$ (d)”），而实际图像标题明确为 **(c) $\bar{\zeta}=3.00$（固定界面张力，变 $\bar{a}$）** 与 **(d) $\bar{a}=29.52$（固定活性，变 $\bar{\zeta}$）**，图注后半句关于物理趋势的结论与图像完全相符。

### 2. 更多特殊相态：液滴、微相、带状稳态与滑行相（SM Fig. S1，SM 第 11 页）
* **SM Fig. S1(a) 非对称马达浓度与液滴相（$t D_r = 2048$）**：
  * 当两类马达平均浓度相等（$c_+/c_- = 1.00$，左图）时，形成双连续迷宫网络；
  * 当浓度不对称时（$c_+/c_- = 0.26$，右图），少数相（蓝色 $c_+$）在多数相（黄色 $c_-$）的连续基质中形成独立的**液滴相（droplet phase）**，液滴表面由极化微管单层稳定（如细胞内星状体 aster 结构）。若浓度比进一步悬殊，系统不再相分离，微管在主导马达驱动下整体做宏观定向**滑行（gliding phase）**，与实验 [28] 观测一致。
* **SM Fig. S1(b) 极微相分离（Micro-phase，$t D_r = 100$）**：
  对应 Fig. 2(a) 中的 Type II 失稳区（$\bar{a}=0.98 < 1, \bar{\zeta}=0.125$，$dx=0.0025$）。注意底部的比例尺 $L$ 跨越了整个视野宽度！这说明此时的周期性微畴特征尺寸**甚至小于单根微管的长度 $L$**。在此区域，相分离主要由马达施加的**主动微管力矩 $\nu$** 主导，而非长程主动输运。
* **SM Fig. S1(c) 非对称比例对粗化的抑制**：固定 $\bar{\zeta}=1500$，改变 $c_-/c_+ = 0.10, 0.26, 0.33, 1.00$。随着浓度不对称度加剧，生长曲线斜率从 $1/3$ 明显向 $0$ 压低，说明**浓度不对称会抑制粗化并促进空间稳定的星状液滴态**。
* **SM Fig. S1(d) 高弯曲刚度下的带状稳态（Steady-state bands）**：在对称浓度下，取大活性 $\bar{a}=29.52$、极小界面梯度系数 $\bar{\zeta}=0.03$ 与极高弯曲模量 $\bar{\kappa}=1250$ 时，系统自组织为整齐交替的平直条带稳态（比例尺 $= L$）。

---

## 六、 总结、生物学意义与展望

1. **核心理论突破**：本文构建了“第三方极性主动输运诱导两无相互作用组分相分离”的活性 Cahn–Hilliard 理论，证明无需引入组分间的直接吸引或排斥，仅凭反向行走的分子马达与极化微管之间的力-流耦合与活性表面活性剂力矩，即可实现热力学禁止的时空分选，并产生包括**均匀态、整体滑行态、宏观相分离（$\xi \approx 1/3$）、受阻介观双连续相（$\xi \approx 0$）、微相（尺寸 $< L$）、带状稳态及非对称液滴相**在内的丰富相图。
2. **细胞生物学意义**：这一“主动泵浦相分离”机制不依赖细胞质蛋白间的特异性直接结合，仅通过细胞骨架极性与双向马达输运即可在微米/亚微米尺度上建立并维持无膜细胞器（organelles）的区室化与细胞极性（cell polarity）。
3. **未来检验与深化方向**：
   * 实验上可通过改变微管长度 $L$、调节两类马达相对浓度与滑行速度 $v_0$ 来系统验证相边界移动；
   * 理论上目前仍属于平均场连续介质理论，且以固定微管浓度 $\psi_0$ 的二维投影为主，未来需引入热噪声与活性涨落、在完整的三维组分空间中寻找均匀相-宏观相-微相交汇的多临界点（multicritical points），并在低速区补全有限解离率与结合饱和效应。