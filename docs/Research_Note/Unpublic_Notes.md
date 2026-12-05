这个感觉搞到最后感觉要进入ssy的问题了，

1. 进一步增加parameter_timeseries.py, structure_factor.py(分别画出不同q对应下的曲线)的combine模式
2. 修复坐标轴的相关问题，combine目前绘图时有时会出现数据不在figure数据范围内的问题


$$
I = P_0 L_x,\qquad
\Delta \mathbf r_i^{b} = -\,I\, w_i\, \hat{\mathbf n}_i,\qquad
\sum_{i\in\text{layer}} w_i = 1
$$

$$
\Delta \mathbf r_i = \underbrace{\Delta \mathbf r_i^{\rm BRO}}_{\text{active 时}} + \underbrace{\Delta \mathbf r_i^{b}}_{\text{边界层内}}
$$

你的两点修正都很关键：不改粒子相互作用，只改 BRO 映射；边界判据要平滑稳定。基于这个前提，方案可以设计得相当自洽。
一、核心思路：把"恒压"编码成 BRO 映射的边界冲量项
恒压在无热离散映射里的自然对应物不是力，而是每周期固定注入的冲量。BRO 本来就是"每周期给活性粒子一个位移"，边界项用同一种语言：
$$
I = P_0 L_x,\qquad
\Delta \mathbf r_i^{b} = -\,I\, w_i\, \hat{\mathbf n}_i,\qquad
\sum_{i\in\text{layer}} w_i = 1
$$
- $P_0$：目标压力（自然单位，周期时间=1）；
- $w_i\ge 0$：边界层内的平滑权重（按到表面的距离），保证总冲量固定，不随表层粒子数涨落；
- $\hat{\mathbf n}_i \approx +\hat y$（上表面向内为 $-\hat y$），上下表面施加等大反向冲量；
- 该位移无条件施加（与是否 active 无关），否则吸收态下无 kick、永不加压；同时它不计入 active 统计——活性仍只由最大应变处的重叠定义。
于是单周期总位移：
$$
\Delta \mathbf r_i = \underbrace{\Delta \mathbf r_i^{\rm BRO}}_{\text{active 时}} + \underbrace{\Delta \mathbf r_i^{b}}_{\text{边界层内}}
$$
稳态时，边界向内注入的冲量与被 BRO 踢动/剪切造成的向外膨胀相平衡，滑移高度 $H$ 与 $\phi_{\rm bulk}$ 成为输出，$P_0$ 是输入。这与"只踢活性粒子"的规则完全兼容，不引入任何软势。
二、稳定的边界判据（替代 Delaunay 凸包）
推荐密度包络 + 分位数，比 Delaunay 稳定得多，且 O(N)：
1. 把 x 方向分成宽度约 $2R_{\rm large}$ 的 bins（x 周期，bins 也周期）；
2. 每个 bin 内取 y 的 90–95 分位数作为上包络（下包络取 5–10 分位数）——分位数天然忽略单个突出粒子，比 max 稳；
3. 对包络沿 x 做周期滑动平均（3–5 个 bin）；
4. 边界层 = 到包络距离 $d_i < \ell$（建议 $\ell = 1.5\text{–}2R_{\rm large}$）的粒子；
5. 权重 $w_i = \max(0, 1-d_i/\ell)$ 再归一化。
这个判据每周期只在"平滑后的表面"附近变化，粒子进出边界层不会造成冲量跳变。备选方案：粗网格局部密度场取等值线（更平滑但多两个参数）、Voronoi 无界单元（仍会随邻域闪烁）。不推荐用邻域缺失角判定（噪声大）。
三、与吸收态、细致平衡的关系（重要）
- 边界项每周期做功，系统整体是驱动 NESS；*"吸收态"只应作为体相概念*：体相无重叠、无反应，而边界层可能持续活跃。
- 这正是必须做体相/边界分离的原因：分析时剔除距平滑表面 2–3 个直径的区域，否则 Σ 会混入边界驱动的假活性。
- 体相判据：$\phi(y)$、$Z(y)$、$\langle k\rangle(y)$、$f_a(y)$ 剖面在体相应为平台。
四、必须同步修改的部分
模块	改动
particles.py	min_image 仅 x 周期；overlap_stats 仅 x 最小镜像；新增 boundary_impulse()
cells.py	Delaunay 改为"x 周期 + y 自由"：只保留落在板内的三角形，丢弃与外部连通的分量（自由表面孔元是开口的）；Euler 检查只对体相闭合孔元做
events.py	追踪/聚类改为 x-only 最小镜像
simulate.py	每周期计算包络与边界层、施加冲量；记录 H(t)、phi_bulk、边界层 active 比例
analysis/	输出 phi_bulk(P)、H(P)、体相剖面；S(q) 用体相加窗（y 非周期）
params.py	BOUNDARY_MODE=slab、P_TARGET、BOUNDARY_LAYER、BOUNDARY_PERCENTILE、BOUNDARY_SMOOTH
五、验证与标定
1. 冲量平衡：统计边界层每周期实际位移总和，应等于 $P_0L_x$；同时记录体相反力（可由边界粒子被 BRO 踢动的累积冲量估计），检查时间平均平衡。
2. 物态方程：扫 $P_0 \in$ 几个值，得到单调的 $H(P_0)$、$\phi_{\rm bulk}(P_0)$；同一 $P_0$ 换种子结果一致。
3. 协议依赖性检查：固定 $P_0$、改变 $(\varepsilon,\delta)$，若 $\phi_{\rm bulk}$ 漂移明显，说明"压力"只是协议内的有效量（无热 NESS 的正常现象），需在论文中说明。
4. 边界层厚度收敛：改变 $\ell$ 与分位数，体相统计应不变。
六、可进一步改进的空间
5. 冲量按层平滑分配（2–3 层）而不是只压最外层，可减少边界层化/结晶。
6. 单向活塞：只在表面向外膨胀时施加向内的固定冲量（类似单向阀），避免对已回缩的表面过度压缩；实现上仍是固定冲量项，只是增加一个"表面外移"的触发判据。
7. 局部法向：用平滑密度梯度的负方向代替 $\pm\hat y$，可自然处理倾斜/粗糙表面（剪切在 γ=0 已恢复水平，收益有限）。
8. 各向异性盒子恒压（更省事的替代）：保持 y 周期、只让 $L_y$ 涨落（Metropolis 移步，$\Delta E + P_0L_x\Delta L_y$）。没有自由表面、孔元闭合、统计均匀，代价是失去"开放边界"的物理图像。若核心目标是体相反应网络，这个方案在统计上明显更干净。
9. 双向版本：若想要各向同性压力，x 也可压缩（盒面积恒压），但会改变 Lx。
结论
- 你的方案可行，且比"软壁"更符合 BRO 的映射哲学：边界项 = 每周期固定总冲量、按平滑权重分配到表层粒子；
- 关键配套是稳定的密度包络判据 + 体相-only 分析 + 开口孔元的显式处理；
- 若目标是体相拓扑/细致平衡，建议同时保留"各向异性盒恒压"作为对照，两者给出的 $\phi_{\rm bulk}(P)$ 与 Σ 趋势可互相验证。
确认这个设计后，我可以按"先实现边界冲量 + 稳定包络，再实现 slab 版孔元提取（丢弃外部面）"的顺序落地。

我有一个想法，待会儿跟师兄交流一下，看看行不行

核心原则
不要跨"N 不同"的窗口做平均或拼接——那正是我们之前看到的平台/回升/γ 混淆的根源。正确做法是：把每个近似恒定的 N 窗口当作一次独立的"平稳实验"，先窗口内分析，再跨窗口做 N（密度）标度。多窗口恰恰是做尺寸/密度标度研究最理想的情形（它天然给出不同 N 的独立点）。
第 1 步：分段出"准平稳窗口" W_j
- 由 N(t)（逐帧或逐 bin 的蚂蚁数）做分段，要求每段内
- 相对波动小：std(N)/mean(N) ≲ 10–20%；
- 时长够：T_j ≳ 5–10 · τ_α（否则慢模测不到，χ₄ 不会有峰）；
- 蚂蚁数够：N_j ≥ N_min，且独立 origin 数足够；
- 无大 gap。
- 得到一组窗口 {W_j}，每个带一个 N_j 和低方差。N 不同的窗口分开，N 相同的可合并。
第 2 步：窗口内——"定 N 平稳分析"
在每个 W_j 内只用该窗口内的 origin/轨迹（gap-aware 连续段；最好只保留全程存活的固定人口，这样 N 严格恒定且身份不变）计算：
- Q_j(t)、χ₄_j(t)（取峰 χ₄_max,j、峰位 τ_α,j）；
- F_s,j(q,t)：拟合两段式 KWW (1−f_c)e^{−(t/τ_f)^β_f}+f_c e^{−(t/τ_α)^β_α}，得 f_c,j(q)、τ_α,j；
- 停顿时间分布、静止分数 f_sit,j；
- 不老化检验：比较不同等待时间 t_w（窗口内前/后段）的 Q、F_s 是否重合（γ>2 应重合）。
因为窗口内 N 恒定，χ₄、F_s 不再被 N 漂移污染，β、f_c、τ_α 才干净。
第 3 步：跨窗口——N/密度标度（判别集体 vs 单粒子）
用每个窗口的 (N_j, τ_α,j, χ₄_max,j, f_c,j(q)) 作图：
- χ₄_max/N_j vs N_j：增长 ⇒ 集体玻璃（临界涨落）；平/降 ⇒ 单粒子陷阱（我们实测就是下降：0.21→0.03）。
- τ_α,j vs N_j（或 ρ_j=N_j/Area）：集体玻璃随密度增长/发散；行为性停顿 ⇒ 基本无关。
- f_c,j(q) vs q，且看它随 N_j 是否变化：真笼的 f_c(q) 随 q 减小（给出笼尺寸 ξ）；冻结分数与 q 无关。
- 可合成主曲线：横轴用密度 ρ，纵轴 τ_α、χ₄/ρ 等，把不同窗口的点叠在一起看标度。
第 4 步：注意的坑
- 身份变化：即使 N 恒定，蚂蚁身份可能进出；χ₄ 的 N·Var(Q) 定义假设人口固定——尽量用闭环人口（全程存活）窗口。
- N↔行为的混淆：N 也可能与时段/活跃度相关；检查不同 N 窗口是否也对应不同速度分布，否则是混淆而非密度效应。
- 窗口长度：T_j < τ_α 的窗口不可用于 τ_α，只能作短时统计。
- 冻结分数单列：先报 f_sit,j；F_s 的平台、Q 的长时残留都要扣掉它，或用 mobile 子群重算。
- aging：窗口若显示 t_w 依赖，说明非平稳 → 再细分或改用二维 F_s(q,t,t_w)。
与现有实现的关系
目前 glassy_dynamics.chi4_n_dependence 是按时间等分6 段（不是按 N 平台），只是 N 变化的粗略代理。建议升级为：
1. 先做 N(t) 平台检测，取满足上述判据的窗口；
2. 每个窗口算 χ₄_max、τ_α；
3. 输出 χ₄_max/N vs N、τ_α vs N 以及每窗口的 N/时长/f_c/f_sit 表。
一句话总结
- 窗口内：当作独立平稳实验，算 τ_α、χ₄、f_c(q)、停顿分布（先把冻结分数分出）。
- 窗口间：用 N/密度做标度（χ₄/N vs N、τ_α vs N、f_c(q) vs N）来判别"集体玻璃"还是"单粒子行为性笼化"。
- 绝不把不同 N 的窗口混在一起平均。
需要的话，我把"按 N 平台自动分段 + 逐窗口统计 + 跨窗口标度"这套流程实现到 glassy_dynamics.py（替换现有的等分版本）

- session
- window
- 
![[Pasted image 20261016212735.png]]
$\Lambda$
![[Pasted image 20261016212825.png]]
OK, I'll read. One problem is that I don’t know exactly what common characteristics different species of ants share. In particular, I am unsure to what extent pheromones played a role in our experiment.  Whether they are the primary cause of the experimental phenomena or merely accompanying phenomena is, I feel, very difficult to quantify.

I think that as ants move along a circular boundary, because they are constantly turning in one direction, they continue to favour that particular rotational pattern even after briefly straying beyond the boundary; consequently, in addition to rotating around the entire boundary of the system, they generate their own vortices within their respective circles.

And I guess 

In another boundary experiment, the vortex strucuture is different. Two vortices are coupled. I think it is an evidence of memory effect and I need to further test this pattern in many other boundaries.

raisedeath3302041019
yolo,detr

一、相同点（我们已经在做，等价）
- 面内场来自标量流函数：$\vec A_{\rm in}=\nabla^\perp\psi=(-\partial_y\psi,\partial_x\psi)$，$\hat t=\vec A_{\rm in}/|\vec A_{\rm in}|$。
- 泊松 + Dirichlet：$\nabla^2\psi=\text{const},\ \psi|_{\partial\Omega}=0$；圆盘退化为 $\hat t=\hat e_\theta$。
- 法向 $\hat n_{\rm in}=\hat z\times\hat t\propto-\nabla\psi$（内向）。
- 边界处奇异性：由 Poincaré–Hopf 定理，$\chi(\Omega)=1$ 的单连通盘上"与边界平行"的连续切向场必须有指数和 = +1 的零点——即中心涡旋是拓扑必然，不是数值错误。
符号核对：Dialog9 用 $\nabla^2\psi=+\omega_0$、$\psi\le0$（"碗"）；我们用 $\nabla^2\psi=-B_0$、$\psi\ge0$（"丘"）。取 $\psi_{\rm ours}=-\psi_{\rm D9}$，则
$$\hat t_{\rm ours}=\frac{(\partial_y\psi_{\rm ours},-\partial_x\psi_{\rm ours})}{|\nabla\psi_{\rm ours}|}=\frac{(-\partial_y\psi_{\rm D9},\partial_x\psi_{\rm D9})}{|\nabla\psi_{\rm D9}|}=\hat A_{\rm in}^{\rm D9}$$
方向完全相同（圆盘都是 CCW 的 $\hat e_\theta$）。所以 Dialog9 只是换了个 ψ 的符号/forcing 符号，场本身和我们的实现一致。


在rotation_polarization.py计算的同时画出gauge tangent t_hat的场


我觉得首先还是根据尸体占据的像素可以算它们的均方回转半径，接着可以识别出那些和尸体产生紧密联系的像素面接变大的蚂蚁，区分出正在搬尸体的蚂蚁和没有搬尸体的蚂蚁

$$
\begin{cases}  
\nabla^2 \psi(\vec{r}) = -B_0, & \vec{r} \in \Omega \  
\psi(\vec{r}) = 0, & \vec{r} \in \partial \Omega  
\end{cases}
$$

This article uses a Inertial Spin Model (ISM) to describe the zigzag motion of ants along the direction of gradient of phenomena field. The zigzag motion is very inspiring;  it is as if ants, like electrons, possess an internal degree of freedom like spin. I think the circular movements of ants maybe an edge current induced by the curvature of the boundary since along the edge, their turning in one direction is inhibited.



可以，而且相当贴切：我们的 Glauber 手性动力学本质上就是一个铁磁性（Ising/Vicsek 型）取向相互作用，只不过"自旋"是手性 $\sigma_i\in\{-1,+1\}$、且自旋排布在动态的邻近图上。
1. 铁磁性是怎么体现的
局部场取邻居手性的平均：
$$h_i=\frac{1}{N_R}\sum_{j:\,r_{ij}<R_{\rm int}}\sigma_j,$$
翻转速率
$$W(\sigma_i\to-\sigma_i)=\omega_0\,e^{-\sigma_i h_i/K}.$$
所以：
- 若 $\sigma_i$ 与邻居同向（$\sigma_i h_i>0$）⇒ 指数为负 ⇒ $W<\omega_0$，难以翻转（维持一致）；
- 若反向（$\sigma_i h_i<0$）⇒ $W>\omega_0$，容易被拉回。
这正是"邻居同向更稳定、异向被纠正"的铁磁对齐规则，它会驱动 $\sigma$ 局部一致，进而可能出现全局一致。
2. 与 Ising 模型的对应
取能量 $E=-J\sum_{\langle ij\rangle}\sigma_i\sigma_j$（$J>0$，铁磁），单自旋翻转 $\Delta E=2\sigma_i h_i$。Glauber 速率
$$W=\frac{1}{1+e^{\beta\Delta E}}\ \xrightarrow{\beta\Delta E\gg1}\ e^{-2\beta\sigma_i h_i},$$
与我们的 $W=\omega_0 e^{-\sigma_i h_i/K}$ 同形式，对应
$$\text{耦合}J>0,\qquad \text{等效温度}\ \propto K=\texttt{K\_ALIGN},\qquad \text{序参量}\ M(t)=\frac{1}{N}\sum_i\sigma_i.$$
- $K$ 小（耦合强/温度低）⇒ 有序，$M\to\pm1$（全 CCW 或全 CW）；
- $K$ 大 ⇒ 无序，$M$ 在 0 附近涨落；
- 临界 $K_c$ 附近 ⇒ 涨落无标度（长时相关）。
对绕圈的蚂蚁，同手性 = 同转动方向 = 切向速度方向一致，所以这也是 Vicsek 式的铁磁速度对齐。宏观上表现为自发手性对称破缺：系统整体在 $M\approx+1$ 与 $M\approx-1$ 两个态间跳跃（"蚂蚁漩涡/ant mill"），即实验里 $M(t)$ 的双稳电报噪声——这正是模型的设计目标。
3. 与标准铁磁体的差别（需要注意）
4. 动态近邻图：耦合对象是"距离 $<R_{\rm int}$ 的邻居"，蚂蚁在动，图随时间变 ⇒ 是动态网络上的 Ising/Vicsek 铁磁体，不是固定晶格。
5. 局域平均场：$h_i$ 取邻居均值，$N_R$ 小时耦合稀疏、涨落大。
6. 只作用在手性上：耦合对象是 $\sigma$（Z2），不是完整速度方向；对"纯切向绕圈"等价于速度方向对齐，但若蚂蚁有径向运动，二者不等价。
7. 有限尺寸：$N$ 有限时，$M=\pm1$ 之间的驻留时间是指数型（亚稳 Kramers 逃逸），只有逼近 $K_c$ 才可能出现幂律尾——这与我们之前讨论的"集体掉头时间"一致。
8. 没有显式反铁磁项；任何"反向偏好"都只能来自几何（例如相反手性的蚂蚁相撞被推开），而非能量。
9. 结论
- 是的：Glauber 手性更新 $\equiv$ 一个铁磁（Ising/Vicsek 型）对齐相互作用，$J>0$、温度 $\propto K$、序参量为集体极化 $M(t)$；
- 它带来自发手性对称破缺与 $M(t)$ 双稳/电报翻转，是可类比的"手性铁磁体"；
- 但它是动态近邻图上的局域平均场版，且只耦合手性（对绕圈运动等价于速度对齐），有限 $N$ 下驻留时间为指数而非幂律。
如果你希望更"标准"的铁磁体行为（例如固定 $J$ 的显式能量、或引入反铁磁/竞争耦合制造阻挫），可以把 $h_i=\frac1{N_R}\sum\sigma_j$ 换成带耦合强度的 $h_i=J\sum_{j}\sigma_j$（即把 $1/N_R$ 换成 $J$），这样 $K$ 与耦合强度就能分离。要我加这个开关吗？

$$\dot v=\underbrace{-k_{\rm run}\max(v-v_0,0)^3}_{\text{四次软壁}}-\underbrace{k_{\rm contact}f_{\rm resist}}_{\text{排队阻力}}+\eta(t).$$
即在 $0<v<v_0$ 上漂移为 0（平底），只在 $v>v_0$ 有回复

run→wait 判据：v < v_c（速度首达）或几何退相干计时器 deco_timer ≤ 0（$\tau_r=T_{\rm orbit}$）→ 置 phase=0，并抽一个 wait 时长：
$$\tau=\tau_0\,u^{-k_BT_{\rm eff}/E_0}\quad(\gamma=1+k_BT_{\rm eff}/E_0).$$

$$\frac{d\vec{r}_i}{dt} = v_i(t) \cdot \hat{n}_i(t) + \vec{F}_{\text{wall}} + \sum \vec{F}_{\text{rep}}$$

$$\frac{d\theta_{\text{dir}}}{dt} = \frac{v_i(t)}{R_{\text{arena}}} \sigma_i(t) + \sqrt{2 D_r} \xi_\theta(t)$$

即 $\tau=\tau_0 u^{-1/(k_BT_{\rm eff}/E_0)}$，$P(\tau)\sim\tau^{-\gamma}$，$\gamma=1+k_BT_{\rm eff}/E_0$。这一步与 $v$ 无关，纯外生。

$$\dot v = -k_{\rm wait}\,v + \eta(t),\qquad \eta=\text{OU}(\tau_\eta,D_V).$$

- 主动推进 $\vec v_{\rm act}=v(\sigma\cos\alpha\,\hat e_\theta+\sin\alpha\,\hat e_r)\to0$（因为 $v\approx0$），所以空间上只剩 D_T 扩散 + 壁/核/排斥（L243+）；蚂蚁"停着但轻微扩散"。
- 航向偏角 $\alpha$ 仍按 OU 演化（L184–186）。
- 手性 $\sigma$ 仍按 Glauber 翻转。
- 这些都不影响 wait 时长。


$$p_{\rm QSD}(v)\propto\sin\!\frac{\pi(v-v_c)}{2(v_0-v_c)},$$


$$\vec v_{\rm act}=v_i\big(\underbrace{\cos\alpha_i}_{\text{切向}}\;\sigma_i\hat e_\theta+\underbrace{\sin\alpha_i}_{\text{径向}}\;\hat e_r\big).$$

$$d\alpha_i=-k_{\rm align}\,\alpha_i\,dt+\sqrt{2D_{\rm rot}}\,dW.$$

$$\sigma_\alpha^2=\frac{D_{\rm rot}}{k_{\rm align}},\qquad \tau_\alpha=\frac{1}{k_{\rm align}}.$$



$$v=v_0\,e^{-E_v/k_BT_{\rm eff}},\qquad E_v\sim\mathrm{Exp}(E_0),$$
于是 $P(v)\sim v^{-\beta},\ \beta=1+k_BT_{\rm eff}/E_0=\gamma$

$E\sim\mathrm{Exp}(E_0)$，$\tau=\tau_0 e^{E/k_BT_{\rm eff}}$。所以
$$P(\tau_{\rm wait})\sim\tau^{-\gamma},\quad P(\tau_{\rm run})\sim\tau^{-\gamma},\qquad \gamma=1+k_BT_{\rm eff}/E_0,$$


The outline of this ppt:
- Slide 1-16: The object experiments and some basic analyses such as run/wait duration, MSD, turn angle distribution ...
- Slide 25-30: Collective polarization of all ants
- Slide 31-37: 48h no object experiment combined with the comparision of static structure factor
- Slide 38-42: Some evidence of glassy dynamics
- Slide 43-50: Some attempts to extract information on interactions between ants, and a simulation of one such attempt


Hi all, I have finish some basic analysis to give some evidence of glassy dynamics in our system. I think the phenomena that are currently difficult to explain include the pattern of 2D static structure
factor, the reason of glassy dynamics and the choice of clockwise and counterclockwise. To answer these, I attempt a simulation based on the behaviors of a single ant and I'm also trying to change the light condition (wave length) to see if it can influence ants' behaviors and may reduce or increase the degree of glassiness? 


1. 求解Eq
2. Go to the Network model.



$$
\mathbf{d}_i=\sqrt{\delta}\,\varepsilon\;
\frac{\sum_{j\in\mathcal{N}(i)}\hat{\mathbf{u}}_{ij}}{\bigl|\sum_{j\in\mathcal{N}(i)}\hat{\mathbf{u}}_{ij}\bigr|}
\;+\;\text{随机项},\qquad \hat{\mathbf{u}}_{ij}=\frac{\mathbf{r}_i-\mathbf{r}_j}{|\mathbf{r}_i-\mathbf{r}_j|}
$$
I have checked the meaning of M(t) and it's not the same as what I explained in the morning. This quantity M(t) is the collective polarization of all the ants in a specific area at time t. And I also introduce $\overline{m}_i$ which is the time average of m_i (t) (focused on ant i). In my opinion, $\overline{m}_i$ is like probability of an ant to choose clockwise or counterclockwise. It seems that the ants in the bulk region are like Ising spins in the absence of (or weak) an external field while the ants near the boundary may be polarized by some fields.

I will update and upload the entire ppt once I have completed the remaining analysis of the glassy dynamics. 


大三学年我在认真学习专业课之外系统学习了物理系四大力学和固体物理等理论物理专业课，相关课程都获得满绩；我参加了李所、中国物理学会和致远学院联合举办的首届“天问”全国物理与天文优秀本科生论坛，获得优秀口头报告三等奖和优秀墙报奖。学生工作方面，我担任青志队部长团成员，获得优秀部长称号；同时我还从一名预备党员光荣地转正为了一名正式党员，在党组织的领导下继续前进。

- 
- 在画静态结构因子的脚本中增加功能可以选择画出特定取向（E.g $\theta=0,\pm\pi/4$）上$S(\vec{q})$的变化

我现在的想法是将BRO的规则用在剪切过程中颗粒位置的更新上，还是抛开粒子这个层次就只看元胞的更新规则呢？

在识别追踪中，如果出现大量类似蚂蚁的杂质和灰点，虽然长时间没有发生移动但是依然没有删除ID，得到了保留，先从程序出发为我分析造成这种现象的原因

non-reciporal interactions in many forms

1. 在region_analysis.py中对于Near nest, bulk, boundary三部分除了各自独立的图之外，增加将其画在同一幅图中的对比分析
2. 创建parameter_timeseries_region.py文件，将parameter_timeseries.py的分析应用于三块区域，得到三块区域中各种拟合参数随时间变化的序列，将三块区域得到的相同参数画在同一幅图中作为对比
3. structure factor.py中增加纵坐标线性、横坐标对数的图；减小关于波矢q的图例大小；结合Dialog6.md的分析完成进一步的分析



张老师，我把之前的结果又检查了一下：
- 前几天我做了一个在Arena里面不放物体的实验，对比了一下拟合的参数wait duration tail和run duration tail的两个power law指数比较接近，其他和速度和时间有关的指数有些变化；
- 我补充了对热图中空白区域（Never-visited area）的分析，两个实验中空白区域都接近指数衰减；
- 最后，有一个比较有意思的现象是我用了Nat. Commun. 17, 73713 (2026)中分析人群绕圈偏向性的方法，似乎发现没有物体的Arena中蚂蚁会产生逆时针顺时针交替的环流，而引入物体的实验中这种环流被抑制了，这种环流的方向似乎还会随时间变化
您有空的时候可以看看

这是一篇将**非平衡态统计物理**与**行为生物学（偏侧化/对称性破缺）**结合的重磅文章（*Nature Communications, 2026*）。文章最震撼的结论是：**人群在无指令漫游时表现出的逆时针（CCW, Counterclockwise）集体旋转漩涡，并不是复杂的社会交互或碰撞规避涌现出来的，而是纯粹由每一个个体自身的内在神经/运动偏好（Individual Locomotor Bias）线性叠加而成的。**

将这套优雅的分析框架迁移到你的**蚂蚁实验系统**（尤其是带有中央洞口的圆形玻璃皿）中，不仅完全契合，而且在学术上具有极高的前沿价值（因为昆虫的**脑偏侧化与旋转手性**是当前动物行为学和活性物质物理的热门课题）。

下面为你制定一份**将该论文方法完全迁移至蚂蚁系统的全套分析与实验指南**。

---

# 蚂蚁运动手性与集体旋转偏好分析指南

---

## 一、 核心数学物理指标与定义

在圆形活动场地中，设定中央软管洞口为原点坐标系中心 $(x_c, y_c) = (0, 0)$。

```
                     +y
                      ▲   v_i (速度向量)
                      │  /
                      │ / 
           e_phi (切向)│/
               ▲      ● (蚂蚁 i)
                \    /
                 \  /  r_i (位置向量)
                  \/
         ─────────┼──────────► +x
               (0,0) 原点
```

### 1. 个体瞬时旋转极化参数 $m_i(t)$（Individual Polarization）
度量单只蚂蚁 $i$ 在 $t$ 时刻是顺时针（CW）还是逆时针（CCW）旋转：
$$m_i(t) = \hat{v}_i(t) \cdot \hat{e}_i^\varphi(t) = \hat{r}_i(t) \times \hat{v}_i(t) \Big|_z$$

*   $\hat{v}_i(t) = \frac{\vec{v}_i(t)}{\|\vec{v}_i(t)\|}$：蚂蚁瞬时运动方向的**单位速度向量**；
*   $\hat{r}_i(t) = \frac{\vec{r}_i(t) - \vec{r}_{\text{center}}}{\|\vec{r}_i(t) - \vec{r}_{\text{center}}\|}$：从中心指向蚂蚁的**单位径向位置向量**；
*   $\hat{e}_i^\varphi(t)$：**单位方位角（切向）向量**，由 $\hat{r}_i(t)$ 逆时针旋转 90° 得到（$\hat{e}_i^\varphi = R_{90^\circ} \hat{r}_i$）。

#### 物理数值含义：
*   **$m_i(t) = +1$：** 严格沿逆时针（CCW）做圆
* 
* 周切向切圆运动；
*   **$m_i(t) = -1$：** 严格沿顺时针（CW）做圆周切向切圆运动；
*   **$m_i(t) = 0$：** 纯径向运动（垂直朝向中心洞口走或背离洞口向外走）。

---

### 2. 个体时间平均极化率 $\overline{m}_i$
度量单只蚂蚁长期的“内在偏侧化手性”：
$$\overline{m}_i = \frac{1}{T_i} \int_0^{T_i} m_i(t) \, dt$$
*   $\overline{m}_i \approx +1$：这只蚂蚁是“坚定”的逆时针拥护者；
*   $\overline{m}_i \approx -1$：这只蚂蚁是顺时针拥护者；
*   $\overline{m}_i \approx 0$：无特定手性偏好，或正反向频繁掉头。

---

### 3. 群体集体极化参数 $M(t)$ 与时间平均 $\overline{M}$（Collective Polarization）
度量整个场地内所有蚂蚁形成的宏观涡旋强度：
$$M(t) = \frac{1}{N(t)} \sum_{i=1}^{N(t)} m_i(t), \qquad \overline{M} = \frac{1}{T} \int_0^T M(t) \, dt$$
*   $N(t)$ 是 $t$ 时刻场地内的活跃蚂蚁总数；
*   **如果 $\overline{M} > 0$ 且经统计检验显著：** 证明蚁群整体自发形成了**逆时针宏观涡旋**！

---

## 二、 实验对比设计方案（解耦生物机制）

论文通过精妙的实验设计排除了“社会规范、碰撞规则、视力不对称”等干扰。在蚂蚁实验中，你需要设计以下 **4 组实验对比**：

| 实验组别 | 实验设计目的 | 操作方法 |
| :--- | :--- | :--- |
| **组别 1：单蚁独行实验**<br>(Single Ant Trial) | **核心检验：** 验证旋转不对称是否源自蚂蚁个体的内在神经/生物力学本能（对应论文 Fig. 8） | 每次只放 **1 只蚂蚁** 在场地内，连续记录 10~20 分钟，累计测试 30~50 只个体。计算每只蚂蚁的 $\overline{m}_i$。 |
| **组别 2：多蚁群体实验**<br>(Crowd Dynamics) | 验证多蚁密度增加是否会强化旋转相干性（对应论文 Fig. 2） | 引入 10~50 只蚂蚁自由活动，计算群体的 $M(t)$ 及其概率密度分布 PDF($M$)。 |
| **组别 3：单触角切断/遮挡实验**<br>(Sensory Asymmetry) | 探究偏侧化的解剖学起源（类似论文对右眼戴眼罩） | 对比正常蚂蚁 vs. 剪除左触角 vs. 剪除右触角的蚂蚁，测试其 $\overline{m}_i$ 是否发生手性反转。 |
| **组别 4：体相 vs. 边界分离**<br>(Bulk vs. Boundary) | 排除是“贴墙走（趋壁性）”强加的旋转，还是自由运动也有偏向 | 划分边界区（距外壁 $<2\text{cm}$）与体相区，分别计算两区的极化参数。 |

---

## 三、 论文中的核心分析方法与复现步骤

### 方法 1：极化度概率密度函数（PDF 分析）
*   **做法：** 对所有单蚁的 $\overline{m}_i$ 和群体的 $M(t)$ 绘制直方图核密度估计（KDE）。
*   **判据：**
    *   如果分布以 $0$ 为中心严格对称 $\implies$ **无手性偏侧**；
    *   如果峰值明显右偏（例如峰值落在 $0.2 \sim 0.3$）$\implies$ **存在内在的 CCW 运动偏好**。

---

### 方法 2：合成系综检验（Synthetic Bootstrap Test —— 论文的最强证据！）
**这是论文最核心的数学物理手段，用来彻底证明“宏观涡旋只是个体的独立线性叠加，而非群体交互涌现”。**

#### 算法流程（见论文 Fig. 8d）：
1. 从你采集的**“单只蚂蚁实验（组别 1）”**数据池中，提取大量孤立单蚁的瞬时极化值库 $\{m^{\text{single}}\}$。
2. 假设你想模拟一个规模为 $N$ 只蚂蚁的群体：
   * 随机从单蚁库中无放回（或有放回）地抽取 $N$ 个独立的 $m$ 值；
   * 计算这 $N$ 个值的虚拟群体平均：$\widetilde{M} = \frac{1}{N} \sum_{k=1}^N m_k$；
   * 重复上述过程 **1000 次**，生成合成的虚拟极化度分布 $\text{PDF}(\widetilde{M})$。
3. **将合成的 $\text{PDF}(\widetilde{M})$ 与真实多蚁群体的真实 $\text{PDF}(M)$ 进行重叠对比：**
   * **如果两者峰值位置与曲线宽度完美吻合：** 恭喜你！你可以得出和 *Nature Communications* 同样的结论——**蚁群的宏观漩涡完全源自个体的内在偏侧化，群体碰撞对旋转没有决定性贡献！**

---

### 方法 3：2D 空间连续场映射（Spatial Fields Mapping）
将场地划分成网格（如 $50 \times 50$ 格子），将长时间的轨迹在空间上网格化平均，生成三张物理热力图（对应论文 Fig. 3）：

1.  **局部密度场 $\rho(x, y)$：** 每个网格内蚂蚁出现的频次（揭示趋壁性和聚集区）。
2.  **局部速度矢量场 $\vec{v}(x, y)$：** 每个网格内速度矢量的平均值，用**二维箭头图（Quiver Plot）**展示。如果全场箭头呈现逆时针旋转漩涡，直观性极强。
3.  **局部极化场 $M(x, y)$：** 每个网格内的平均 $m$ 值热力图（蓝色代表 CCW，红色代表 CW）。

---

### 方法 4：非参数统计显著性检验（Statistical Rigor）
要向审稿人证明这不是统计随机涨落，必须使用严格的统计检验（对应论文第 7 页）：
1.  **单样本 Wilcoxon 符号秩检验（One-sample Wilcoxon signed-rank test）：**
    *   检验假设：全体单蚁的平均极化度序列 $\{\overline{m}_1, \overline{m}_2, \dots, \overline{m}_n\}$ 的中位数是否显著偏离 $0$。
    *   若 $P < 0.001$，且中位数 $> 0$，无可辩驳地证明存在 CCW 偏侧性。
2.  **自助抽样法（Bootstrap 95% Confidence Interval）：**
    *   计算中位数的 95% 置信区间，证明置信区间下限依然严格大于 $0$。

---

## 四、 Python 即用型核心分析代码实现

你可以直接将该脚本接入你之前导出的 `ant_trajectories.csv`，运行即可生成极化度数据与统计图表：

```python
import math
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from scipy import stats


def compute_ant_polarization(df, center_x=0.0, center_y=0.0):
    """Computes instantaneous polarization m_i(t) and collective polarization M(t).

    df columns required: ['Frame_ID', 'Timestamp_sec', 'Ant_ID', 'X_mm',
    'Y_mm']
    """
    df = df.sort_values(by=["Ant_ID", "Frame_ID"]).copy()

    # 1. Compute displacement vector and velocity for each ant
    df["dx"] = df.groupby("Ant_ID")["X_mm"].diff()
    df["dy"] = df.groupby("Ant_ID")["Y_mm"].diff()
    df["dt"] = df.groupby("Ant_ID")["Timestamp_sec"].diff()

    # Filter out stationary points or invalid frame gaps
    df = df.dropna(subset=["dx", "dy", "dt"])
    speed = np.hypot(df["dx"], df["dy"])
    valid_mask = speed > 0.1  # Min speed threshold (mm)

    df = df[valid_mask].copy()

    # 2. Normalized Velocity Unit Vector (\hat{v})
    v_mag = np.hypot(df["dx"], df["dy"])
    vx_hat = df["dx"] / v_mag
    vy_hat = df["dy"] / v_mag

    # 3. Normalized Radial Vector relative to Center (\hat{r})
    rx = df["X_mm"] - center_x
    ry = df["Y_mm"] - center_y
    r_mag = np.hypot(rx, ry)
    rx_hat = rx / r_mag
    ry_hat = ry / r_mag

    # 4. Azimuthal CCW Unit Vector (\hat{e}_phi = R_90 * \hat{r})
    # Rotation matrix 90 deg CCW: [0, -1; 1, 0] -> e_phi = (-ry_hat, rx_hat)
    e_phi_x = -ry_hat
    e_phi_y = rx_hat

    # 5. Instantaneous Individual Polarization: m_i = \hat{v} \cdot \hat{e}_phi
    df["m_i"] = vx_hat * e_phi_x + vy_hat * e_phi_y

    # 6. Compute Time-averaged polarization per ant (\bar{m}_i)
    indiv_m = df.groupby("Ant_ID")["m_i"].mean().reset_index()
    indiv_m.rename(columns={"m_i": "mean_m_i"}, inplace=True)

    # 7. Compute Collective Polarization per frame M(t)
    collective_M = (
        df.groupby("Frame_ID")
        .agg({"m_i": "mean", "Timestamp_sec": "first"})
        .reset_index()
    )
    collective_M.rename(columns={"m_i": "M_t"}, inplace=True)

    return df, indiv_m, collective_M


def synthetic_bootstrap_test(single_ant_m_pool, crowd_size=15, n_iter=1000):
    """Generates synthetic collective polarization PDF from single-ant data (Fig.

    8d).
    """
    synthetic_M = []
    for _ in range(n_iter):
        sample = np.random.choice(single_ant_m_pool, size=crowd_size)
        synthetic_M.append(np.mean(sample))
    return np.array(synthetic_M)


# =====================================================================
# Pipeline Example
# =====================================================================
if __name__ == "__main__":
    # Load your experimental CSV file
    df_raw = pd.read_csv("output/ant_trajectories.csv")

    # Assuming arena center is at (x=0, y=0) in mm
    df_proc, indiv_m, collective_M = compute_ant_polarization(
        df_raw, center_x=0.0, center_y=0.0
    )

    # Perform Wilcoxon Signed-Rank Test against 0
    w_stat, p_val = stats.wilcoxon(indiv_m["mean_m_i"])
    median_val = indiv_m["mean_m_i"].median()

    print(f"--- Analysis Results ---")
    print(f"Individual Median Polarization: {median_val:.3f}")
    print(f"Wilcoxon test p-value: {p_val:.5e}")
    if p_val < 0.05 and median_val > 0:
        print("[CONCLUSION] Strong statistically significant CCW bias detected!")

    # Plot Probability Density Functions
    plt.figure(figsize=(10, 4))

    plt.subplot(1, 2, 1)
    plt.hist(
        indiv_m["mean_m_i"],
        bins=20,
        range=(-1, 1),
        density=True,
        alpha=0.7,
        color="teal",
    )
    plt.axvline(0, color="gray", linestyle="--")
    plt.title("PDF of Individual Mean Polarization (m_i)")
    plt.xlabel("m_i (CCW > 0, CW < 0)")

    plt.subplot(1, 2, 2)
    plt.hist(
        collective_M["M_t"],
        bins=30,
        range=(-1, 1),
        density=True,
        alpha=0.7,
        color="crimson",
    )
    plt.axvline(0, color="gray", linestyle="--")
    plt.title("PDF of Collective Polarization M(t)")
    plt.xlabel("M(t)")

    plt.tight_layout()
    plt.show()
```

---

## 五、 预期发现与高水平科学价值

将该范式应用于蚂蚁，你可以探索以下几个**极具论文杀伤力**的科学问题：

1. **昆虫界的旋转手性确认：**
   论文在讨论中提到：“*Temnothorax* 蚂蚁在探索未知巢穴时表现出偏左转倾向（Hunt et al., 2014）”。如果你的收获蚁在没有任何外力引导下，自发表现出 $\overline{M} > 0$（逆时针集体偏好），这将是**蚂蚁自由巡游具有内在手性偏侧化的全新物理实证**！
2. **手性与弹簧齿轮晶格的耦合：**
   如果蚂蚁整体偏好逆时针（CCW）运动，它们在拉拽你的弹簧齿轮时，会给晶格注入一个**宏观的净角动量（Net Torque）**！这不仅解释了为何晶格可能会自发旋转，更为我们前几轮讨论的**“时间反演对称性破缺（Broken Time-Reversal Symmetry）”和“拓扑力学边缘态”**提供了最完美的生物学驱动源解释！

2026-09-14
1. 在算parameter_timeseries.py时将得到的时间序列数据以及errorbar完全记录下来，另外可以写一个脚本将不同数据集的数据画在同一幅图中进行统一调用

2026-09-13
- Levy walk，即searching process的角度
- Topological Active Matter的角度

1. 将ballistic段的特征速度记为v_1,增加一幅图将v_0和v_1的时间序列画在一幅图中
2. 分别画出D_{eff,0}=\frac{1}{2}v_0^2\tau_p和D_{eff,1}=\frac{1}{2}v_0^2\tau_p的时间序列，另外增加一副将两种扩散系数画在同一幅图中，3幅图
3. 在object_gyration.py中进一步画出物体系统的质心距离原点的距离的时间序列
4. 在一个新的脚本中记录所有蚂蚁绕系统旋转的规律，分别记录所有蚂蚁相对原点的总角速度\omega的时间序列以及蚂蚁系统总角动量$L=r\times v$的时间序列 
5. 在single_ant_motion.py的转角分布Instantaneous \Delta theta的PDF统计分成bulk,bulk+boundary,boundary三个系列，对bulk使用von Mises分布拟合，三个系列分成双线性、纵坐标对数横坐标线性和双对数三幅图

2026-09-12
1. 对MSD的ballistic段拟合得到特征$v^2$，并在parameter_timeseries.py中画出v随时间的变化
2. 更改mean dwell time per visiting ant的heatmap的colorbar范围，让不同cell的颜色跨度更大突出差异
3. 在一个新的脚本中画出occupany time热图中没有蚂蚁经过的白色区域占整个系统比例随时间的变化，同时画出双线性、横坐标对数纵坐标线性、纵坐标对数横坐标线性和双对数图

Threshold for clusters
percolate --> 跳过空洞， spacetem
动力学异质性\chi_4的计算
destroy something to test the validation of the rules

1. 在single_ant_motion.py另外画出Average spatial occupation map，其中热图表示蚂蚁在不同cell中待的平均时间
2. 在parameter_timeseries.py中发现v_c的选择会影响到\beta,\tau_r时间序列，因此我们从分析时段的速度分布中直接提取v_c，选取v_c为0到v_0之间的第一个valley，画出v_c的时间序列，进一步根据v_c确定\beta,\tau_r时间序列
3. 在parameter_timeseries.py中进一步画出有效扩散系数$D_{eff}=\frac{1}{2}v_0^2\tau_p$的时间序列
4. 用von Mises分布拟合instantaneous $\Delta\theta$

在分析动物运动时，如何定义“转向”以及如何用数学语言描述“转弯角度的随机性”，是非平衡态统计物理与动物行为学交叉的关键。

针对你的问题，以下对文章中**转角（Turn Angle, $\Delta\theta$）的严格物理定义、提取算法**，以及核心数学工具 **von Mises（冯·米塞斯）分布** 进行深度拆解。

---

### 一、 文中的“转角”（Turn Angle, $\Delta\theta$）是如何定义的？

#### 1. 物理与几何定义
在二维平面上，蚂蚁的运动轨迹被切分成一段段相对笔直的“跑动段（Run segments）”。
*   假设第 $i$ 段直线跑动的平均运动方向角为 $\theta_i$；
*   翻转（Tumble）发生后，第 $i+1$ 段直线跑动的平均运动方向角为 $\theta_{i+1}$；
*   **转角 $\Delta\theta_i$ 的定义就是前后两段跑动方向的夹角差**：
    $$\Delta\theta_i = \theta_{i+1} - \theta_i, \quad \Delta\theta_i \in [-\pi, \pi] \text{ 或 } [-180^\circ, 180^\circ]$$

*   **物理方向含义：**
    *   $\Delta\theta = 0^\circ$：保持原方向继续向前冲（不偏航）；
    *   $\Delta\theta > 0$（正角）：**向左转**（逆时针偏转）；
    *   $\Delta\theta < 0$（负角）：**向右转**（顺时针偏转）；
    *   $\Delta\theta = \pm 180^\circ$：**掉头反向运动（U-turn）**。

---

#### 2. 算法层面的具体提取方法：“累加器离散化算法”（Accumulator Method）
现实中蚂蚁并不是“走绝对直线然后瞬间折线转弯”，它的轨迹带有微小抖动。为了避免把“身体微小的左右晃动”误判为“转向”，作者采用了一套**滑动平均累加器算法**（见论文第 8 页与 Fig 2）：

1.  **方向累加与监控：** 算法实时维护当前跑动段的**滑动平均方向向量 $\vec{u}_{\text{avg}}$**。
2.  **阈值触发切分：** 当下一个采样时刻蚂蚁的瞬时位移方向与累加的平均方向 $\vec{u}_{\text{avg}}$ 之间的夹角**超过临界转角 $\theta_c$（文章主要取 $\theta_c = 45^\circ$）**时，算法判定此处发生了一次明确的翻转事件（Tumble Event）。
3.  **计算角度跳变：** 此时截断当前 Run，将转向前后的主方向矢量做点乘与叉乘，计算出这次转向的净转角 $\Delta\theta$。

---

#### 3. 空间位置对转角分布的巨大影响（体相 vs. 边界）
论文在 **Fig 5（左图）** 中展示了一个极具物理意义的现象：
*   **在边界（容器四壁）：** 蚂蚁受到墙壁的力矩限制，转角呈现 **“皇冠状（Crown-shaped）多峰分布”**——峰值集中在 $0^\circ$（贴墙直行）、$\pm 90^\circ$（撞墙折角拐弯）、$\pm 180^\circ$（沿墙折返）。
*   **在体相（中央区域，裁剪掉离墙 $1.5\text{cm}$ 范围）：** 边界外力矩 $F_r = 0$，转角分布退化为一个完美的**单峰对称分布**（完全集中在 $0^\circ$ 附近）。作者正是用 **von Mises 分布** 对中央体相的数据进行了精确拟合。

---

### 二、 详细解释：von Mises 分布（环形正态分布）

#### 1. 为什么不能用普通的高斯正态分布（Gaussian Distribution）？
在传统物理学中，我们习惯用一维高斯分布来描述随机变量。但角度是一个**具有周期性拓扑（$S^1$ 圆环）的变量**：
$$-180^\circ \equiv +180^\circ \quad \text{且} \quad 370^\circ \equiv 10^\circ$$
普通的高斯分布定义域是 $(-\infty, +\infty)$，如果在圆环上直接使用高斯分布，会导致概率密度在 $\pm \pi$ 处不连续，破坏圆周对称性。

为了解决这个问题，数学家理查德·冯·米塞斯（Richard von Mises）提出了**在圆周上的等价正态分布——von Mises 分布（又称环形正态分布，Circular Normal Distribution）**。

---

#### 2. 数学表达式（文中公式 1）
以 $\Delta\theta \in [-\pi, \pi]$ 为随机变量，其概率密度函数（PDF）写作：

$$K(\Delta\theta) = \frac{1}{2\pi I_0(\sigma)} e^{\sigma \cos(\Delta\theta - \mu)}$$

在本文的中央体相中，由于左右转向是对称的，平均转向角 $\mu = 0$，公式简化为：

$$K(\Delta\theta) = \frac{1}{2\pi I_0(\sigma)} e^{\sigma \cos(\Delta\theta)}$$

各个参数的物理与数学意义如下：

##### ① 均值方向 $\mu$（Mean Direction）
*   决定了分布的中心对称轴。
*   文中 $\mu = 0$，物理上代表**蚂蚁有极强的向前直行倾向（Forward Persistence）**，不存在天生的“左撇子”或“右撇子”偏好。

##### ② 集中度参数 $\sigma$（Concentration Parameter，常记为 $\kappa$）
*   它扮演着相当于传统高斯分布中**“方差的倒数（$1/\sigma_{\text{gauss}}^2$）”**的角色：
    *   **当 $\sigma \to 0$ 时：** $e^0 = 1$，$K(\Delta\theta) \to \frac{1}{2\pi}$。分布退化为**完全均匀分布（Uniform Distribution）**。这意味着蚂蚁完全随机乱转，四面八方概率相同。
    *   **当 $\sigma > 0$ 时：** 分布在 $\Delta\theta = 0^\circ$ 处鼓起一个峰，角度偏离越大，概率按指数规律急剧衰减。
    *   **当 $\sigma \to \infty$ 时：** 蚂蚁完全不转弯，分布坍缩为狄拉克 $\delta$ 函数；在 $\sigma$ 较大时，von Mises 分布严格趋近于方差为 $1/\sigma$ 的标准高斯分布。
*   **文中的实验拟合结果：** 蚂蚁的集中度参数拟合值为 **$\sigma \approx 1.01$（范围在 $0.6 \sim 1.3$）**。这个数值表明：蚂蚁既不是完全乱转（$\sigma=0$），也没有被死死锁在正前方，而是具有中等强度的前向惯性。

##### ③ 归一化常数与第一类零阶修正贝塞尔函数 $I_0(\sigma)$
为了保证全圆周概率积分等于 1（即 $\int_{-\pi}^{\pi} K(\Delta\theta) d(\Delta\theta) = 1$），分母必须除以该积分值：
$$\int_{-\pi}^{\pi} e^{\sigma \cos\theta} d\theta = 2\pi I_0(\sigma)$$
其中 $I_0(\sigma)$ 就是著名的**第一类零阶修正贝塞尔函数（Modified Bessel function of the first kind of order 0）**。它在公式中纯粹是作为一个保证总概率为 100% 的数学归一化因子。

---

### 三、 为什么福克-普朗克推导中会出现 $I_1(\sigma)/I_0(\sigma)$？

在论文的第 6 页（式 8）以及附录推导中，作者推导出的特征相干时间 $\tau_p$ 公式为：
$$\tau_p = \frac{1}{D_r + \tau^{-1} \left( 1 - \frac{I_1(\sigma)}{I_0(\sigma)} \right)}$$

这里为什么会突然冒出一个**一阶贝塞尔函数 $I_1(\sigma)$** 呢？这是 von Mises 分布最迷人的统计物理性质之一：

在计算方向自相关时，我们需要求转角的余弦平均值 $\langle \cos\Delta\theta \rangle$：
$$\langle \cos\Delta\theta \rangle = \int_{-\pi}^{\pi} \cos(\Delta\theta) \cdot \frac{e^{\sigma \cos(\Delta\theta)}}{2\pi I_0(\sigma)} d(\Delta\theta) = \frac{I_1(\sigma)}{I_0(\sigma)}$$

*   **物理含义（方向保留因子）：** 
    商值 $\frac{I_1(\sigma)}{I_0(\sigma)}$ 的取值范围正好在 **$[0, 1)$** 之间，它直接度量了**蚂蚁每次转向后，还保留了多少前向记忆**：
    *   如果 $\sigma = 0$（乱转），$I_1(0)/I_0(0) = 0$。方向完全丢失，退相干速率达到最大值 $\tau^{-1}$。
    *   如果 $\sigma \to \infty$（不转），$I_1(\infty)/I_0(\infty) = 1$。括号内 $(1 - 1) = 0$，转向不再引起方向衰减，系统只剩下微弱的连续旋转扩散 $D_r$。

通过引入 von Mises 分布，作者以极简的形式（仅用一个参数 $\sigma$），就完美统一了随机行走的连续与离散退相干过程！


确定洞口的圆心以及外边界的圆
Instantaneous speed和Wait duration的P

Rg​=N1​i=1∑N​∣ri​−rcm​∣2​


1. MSD是否采取了MSAD一样的处理，防止不断消失和重新加入的蚂蚁使MSD失去了其本身的物理意义？
2. 类似.txt画出$\alpha=\angle(\delta r, \hat{n})$
3. 类似.txt画出速度方向和orientation随Lag time的关联$C_v(\tau),C_n(\tau)$
4. 对所有pdf同时画出双对数和双线性两个版本，并将这条规则写入全局设置
5. 画出系统中蚂蚁数量随时间的演化
6. 画出obj随时间的热图轨迹

- 空间关联函数，静态结构常数（or 动态）
- $\psi_6$ correlation

阅读文章的思考
1. 文章的物理背景以及根本物理原理成立的原因（分析全部的假设以及做定性与半定量推导）
2. 文章的实验技术

这篇文章是南科大马老师的一篇用胶体组成的晶格来模拟Ising模型这样的自旋网络的工作。这个系统应该是他们的看家本领了，因为我们之后可以看到要实现这个实验的全部细节其实都基于马老师之前的一篇文章。

这篇文章研究的是自旋网络系统中过剩熵标度律。因此我们首先要介绍一下这篇文章的背景过剩熵标度律，过剩熵标度律主要针对的是无序系统中微观结构如何影响其宏观性质的问题。

比较早的时候有人就发现液体的宏观输运常数比如粘度正比于e指数上过剩熵的一个标度。过剩熵的定义是液体和与它等温等体积的理想气体的熵差。如何理解这个标度关系呢，可以先从活化能的图像上进行理解，我们知道液体的扩散是它从自己当前的平衡位置跳到其邻居的平衡位置，在这个过程中粒子需要克服一定的能垒，我们把它先称为\delta G,对于理想气体，没有任何相互作用，而液体中是有相互作用的，因此将它2写成这个形式，这样就将过剩熵和输运常数联系了起来。

过剩熵标度律在大量的系统中都被发现，然而我们注意到的是这些系统都是粒子系统，粒子系统的特点是具有连续分布的位置和动量。类似于量子力学中既存在连续的问题又存在一些离散的问题，这篇文章构造了一个自旋网络的实验体系，并且也在其中发现了过剩熵标度律。

我们知道自旋网络是无序系统的一个有效模型，它有着比较粗糙的能量景观并存在玻璃态动力学，但是这里有一个问题是我们之前提到的无论是液体还是聚合物，都可以定义出一个等效的理想气体状态，并计算过剩熵，然而自旋网络中很难定义出一个等价的理想气体熵。文中作者尝试了两种熵的定义，基于这两种熵发现了标度律





张老师，最近我用绳子、橡皮筋和细弹簧都做了一下

Dataset	Diameter	v₀ (mm/s)	τ_center	D_θ (rad²/s)	β	$\xi$=v₀/D_θ (mm)
a2.6	12	8.19	8	0.122	0.912	67.1
b0	12	13.55	32	0.128	0.768	105.7
f_80 2.2g	15	9.97	20	0.378	1.228	26.4
f_80 2.4g	15	11.64	17	0.387	1.179	30.1
f_80 2.6g	15	13.65	14	0.562	1.200	24.3
f_80 2.8g	15	14.35	12	0.633	1.202	22.7
nb0	12	12.81	27	0.159	0.872	80.6
v2	15	9.53	12	0.497	1.305	19.2
v3_a2.6	15	26.24	6	1.168	1.615	22.5
v3_a_2.6_2	15	24.33	10	0.457	1.338	53.2
v5	15	20.50	12	0.325	1.094	63.1
2026805	12	1.30	9	0.036	0.221	36.4

| 数据集                              | 时长 (s) | 帧数    | 帧率 (fps) | 轨迹数  | D_theta short (rad²/s) | D_theta local (rad²/s) | β     | v0 (px/s) | v0 (px/frame) | <cos(α)> | <α> (rad) | l_short (px) | l_local (px) |
| -------------------------------- | ------ | ----- | -------- | ---- | ---------------------- | ---------------------- | ----- | --------- | ------------- | -------- | --------- | ------------ | ------------ |
| `f_80_a_2.2g_0.0s_to_720.0s`     | 720.0  | 7201  | 10.0     | 19   | 0.4450                 | 0.5356                 | 1.467 | 21.48     | 2.15          | 0.394    | 0.1564    | 48           | 40           |
| `f_80_a_2.4g_0.0s_to_720.0s`     | 720.0  | 7201  | 10.0     | 19   | 0.4326                 | 0.5419                 | 1.428 | 21.33     | 2.13          | 0.404    | 0.1606    | 49           | 39           |
| `f_80_a_2.6g_2_0.0s_to_720.0s`   | 720.0  | 7201  | 10.0     | 19   | 0.6371                 | 0.7498                 | 1.283 | 45.25     | 4.53          | 0.440    | 0.1874    | 71           | 60           |
| `f_80_a_2.8g_0.0s_to_720.0s`     | 720.0  | 7201  | 10.0     | 19   | 0.7182                 | 0.8908                 | 1.228 | 47.43     | 4.74          | 0.453    | 0.1856    | 66           | 53           |
| `v2_a_2.6_2_0.0s_to_720.0s`      | 720.0  | 7201  | 10.0     | 20   | 0.6921                 | 1.1244                 | 1.761 | 45.28     | 4.53          | 0.390    | -0.0769   | 65           | 40           |
| `2026805high fv_0.0s_to_3600.0s` | 3600.0 | 36001 | 10.0     | 1294 | 0.0535                 | 0.0896                 | 1.415 | 21.10     | 2.11          | 0.157    | -0.0145   | 395          | 236          |
| `nb0_0.0s_to_120.0s`             | 120.0  | 1201  | 10.0     | 50   | 0.1757                 | 0.1966                 | 0.698 | 45.77     | 4.58          | 0.501    | -0.0725   | 261          | 233          |
| `nb0_0.0s_to_600.0s`             | 600.0  | 6001  | 10.0     | 50   | 0.1699                 | 0.1926                 | 0.899 | 46.90     | 4.69          | 0.501    | -0.0901   | 276          | 244          |


| Dataset                          | Duration (s) | Frames | Frame rate (fps) | Tracks | D_theta short (rad²/s) | D_theta local (rad²/s) | β     | v0 (px/s) | v0 (px/frame) | ⟨cos(α)⟩ | ⟨α⟩ (rad) | l_short (px) | l_local (px) |
| -------------------------------- | ------------ | ------ | ---------------- | ------ | ---------------------- | ---------------------- | ----- | --------- | ------------- | -------- | --------- | ------------ | ------------ |
| `f_80_a_2.2g_0.0s_to_720.0s`     | 720.0        | 7201   | 10.0             | 19     | 0.4450                 | 0.5356                 | 1.273 | 10.96     | 1.10          | 0.499    | 0.2105    | 25           | 20           |
| `f_80_a_2.4g_0.0s_to_720.0s`     | 720.0        | 7201   | 10.0             | 19     | 0.4326                 | 0.5419                 | 1.204 | 23.09     | 2.31          | 0.508    | 0.2074    | 53           | 43           |
| `f_80_a_2.6g_2_0.0s_to_720.0s`   | 720.0        | 7201   | 10.0             | 19     | 0.6371                 | 0.7498                 | 1.217 | 22.38     | 2.24          | 0.553    | 0.2473    | 35           | 30           |
| `f_80_a_2.8g_0.0s_to_720.0s`     | 720.0        | 7201   | 10.0             | 19     | 0.7182                 | 0.8908                 | 1.219 | 31.74     | 3.17          | 0.563    | 0.2364    | 44           | 36           |
| `v2_a_2.6_2_0.0s_to_720.0s`      | 720.0        | 7201   | 10.0             | 20     | 0.6921                 | 1.1244                 | 1.415 | 31.86     | 3.19          | 0.516    | -0.1178   | 46           | 28           |
| `nb0_0.0s_to_600.0s`             | 600.0        | 6001   | 10.0             | 50     | 0.1699                 | 0.1926                 | 0.928 | 24.04     | 2.40          | 0.599    | -0.1093   | 142          | 125          |
| `2026805high fv_0.0s_to_3600.0s` | 3600.0       | 36001  | 10.0             | 1294   | 0.0535                 | 0.0896                 | 0.379 | 10.62     | 1.06          | 0.184    | -0.0206   | 199          | 119          |
lag 0.2s

| Dataset                          | Duration (s) | Frames | Frame rate (fps) | Tracks | D_theta short (rad²/s) | D_theta local (rad²/s) | β     | v0 (px/s) | v0 (px/frame) | ⟨cos(α)⟩ | ⟨α⟩ (rad) | l_short (px) | l_local (px) |
| -------------------------------- | ------------ | ------ | ---------------- | ------ | ---------------------- | ---------------------- | ----- | --------- | ------------- | -------- | --------- | ------------ | ------------ |
| `f_80_a_2.2g_0.0s_to_720.0s`     | 720.0        | 7201   | 10.0             | 19     | 0.4450                 | 0.5356                 | 1.273 | 21.48     | 2.15          | 0.394    | 0.1564    | 48           | 40           |
| `f_80_a_2.4g_0.0s_to_720.0s`     | 720.0        | 7201   | 10.0             | 19     | 0.4326                 | 0.5419                 | 1.204 | 21.33     | 2.13          | 0.404    | 0.1606    | 49           | 39           |
| `f_80_a_2.6g_2_0.0s_to_720.0s`   | 720.0        | 7201   | 10.0             | 19     | 0.6371                 | 0.7498                 | 1.217 | 45.25     | 4.53          | 0.440    | 0.1874    | 71           | 60           |
| `f_80_a_2.8g_0.0s_to_720.0s`     | 720.0        | 7201   | 10.0             | 19     | 0.7182                 | 0.8908                 | 1.219 | 47.43     | 4.74          | 0.453    | 0.1856    | 66           | 53           |
| `v2_a_2.6_2_0.0s_to_720.0s`      | 720.0        | 7201   | 10.0             | 20     | 0.6921                 | 1.1244                 | 1.415 | 45.28     | 4.53          | 0.390    | -0.0769   | 65           | 40           |
| `nb0_0.0s_to_600.0s`             | 600.0        | 6001   | 10.0             | 50     | 0.1699                 | 0.1926                 | 0.928 | 46.90     | 4.69          | 0.501    | -0.0901   | 276          | 244          |
| `2026805high fv_0.0s_to_3600.0s` | 3600.0       | 36001  | 10.0             | 1294   | 0.0535                 | 0.0896                 | 0.379 | 21.10     | 2.11          | 0.157    | -0.0145   | 395          | 236          |

lag 0.1s

**备注：**

- `D_theta short`：短时拟合（1–10 帧）得到的旋转扩散系数。  
- `D_theta local`：约 1 s 处局部斜率（τ 5–15 帧）得到的旋转扩散系数。  
- `β`：MSAD 标度指数；β = 1 为扩散，β > 1 为超扩散（持续转向），β < 1 为亚扩散。  
- `l_short = v0 / D_theta_short`，`l_local = v0 / D_theta_local`。  
- 所有数据集帧率均为 10.0 fps，时长由 `(帧数 - 1) / fps` 计算。

It's an honor here to present my undergraduate research program corborateing with Prof. Zhenwei Yao before entering this group. Since most of this program is done in my grade two period, there might some mistakes and  

张老师，我们今天放了一些蚂蚁试了试，没连窝的情况下蚂蚁好像不怎么搬食物。我之后打算做一个盖子，上面打出三角晶格排列的孔，之后往里面插针或者杆子，最上面连上可以滚动的小球

衍生中归纳现象

这篇文章的背景是一个大家可能比较熟悉的问题，也就是以细菌为代表的活性流体的扩散行为。很多细菌，比如E.colli大肠杆菌的运动的有效模型是run-and-tumble model，也就是RT粒子。RT粒子在自由空间中的运动是一种Levy flight,在一定时间内保持直线运动，在某一时刻以一定概率随机转向。在有障碍物的空间，RT粒子的特点是容易在障碍物组成的陷阱中卡住，由于流体力学相互作用贴壁游动，这种行为导致了细菌表现出了反常扩散现象，平均自由程越长，扩散系数不一定增加。

细菌在无序空间中的扩散主要受细菌自身的行为模式以及环境结构的影响，由于在这两个因素上信息的缺失，使得我们对细菌扩散行为的描述往往并不准确

张老师好，
我是23级化学强基的徐辰，我在https://ga.sjtu.edu.cn/zsgl/ytmgl/填写物天院的转段志愿确认时看到申请材料上传界面的内容没有显示完整，在类别名称、模板下载这一行下面没有对应的上传提交按钮，请问申请材料上传这一行我们是否需要填写？

我的科研兴趣在软物质与生物物理领域，物理学的前沿研究既有探索宇宙演化的大尺度也有研究微观世界、基本粒子的小尺度，在“极大”和“极小”之间软物质物理研究位于“中间”尺度介观世界丰富而有趣的规律与现象。在未来的科研中我希望通过实验设计和理论计算尝试弄明白宏观世界的规律是如何从微观结构中涌现，微观细节与大尺度的物理现象都会存在哪些统一性等基本的问题。对这些基本问题、自然规律本身的好奇一直是我在科研的道路上勇毅前行的重要动力。


我本科的科研经历主要包括第46期PRP项目《多主元合金的形状记忆效应和弹性行为机理研究》以及第二期“强基计划“科创项目《二维晶格系统中力学失稳与拓扑缺陷交互作用的研究》，在科研学习的道路中我始终秉持着对探索自然规律的好奇，而随着知识的积累我的兴趣也随之转移，我的研究也逐渐从化学转向材料进而转向物理。在强基计划科创项目中我学习了如何自己搭建分子动力学模拟的平台，通过数值实验的手段结合弹性、几何、拓扑理解晶格中粒子在约束条件下的集体动力学行为，在科研实践中我既可以自己动手设计实验验证心中的一些想法，同时也促使我去学习背后的物理知识，看看别人是如何处理这些有趣的物理问题，这让我获得了许多成长。在社会实践方面，我是化院青志队部长团的成员，作为部长工作的这段时间里我组织了许多志愿活动，包括校园监督小能手、”交大人节“志愿活动等，在志愿活动中我可以不断感受到帮助他人的快乐。同时我积极向党组织靠拢，在大三很荣幸成长为一名正式的中国共产党员。心怀梦想同时脚踏实地，我也将继续紧紧跟随党组织的步伐努力成长为一名”有理想、敢担当“的新时代好青年。

远程操作码：D8nBqo
我讲的这篇文章是关于脆性材料断裂和裂缝前沿的问题，首先我们知道弹性理论对断裂问题的处理一般基于的是二维平面的模型，其中的重要假设是planer symmetry也就是平面偏向对称性。怎么理解平面偏向对称性呢？弹性理论处理断裂一般假设为平面形变或薄板的纵向形变，这两种形变对上下表面的边界条件有不同的处理方式
韧带的存在使得裂缝的发展不能简单的用弹性理论解决，要想知道裂纹的发展必须掌握裂纹附近形变的微观3D结构

回过头看化学的东西感觉确实大有问题，我们处理一件事正常的逻辑应该是从一些底层的东西出发对事物建立一些定性和半定量的理解，在这个方面估算、量纲分析、微扰技术有比较大的作用，通过数值比较建立的理解虽然不深刻但却是最直观的。然而我们的化学教育似乎走了一条完全错误的道路，从化学的通识教育出发，我认为化学的认识逻辑是完全错误的，从高中的化竞到大一的无机、有机甚至之后的一些自以为严谨的课，对问题的认识过程完全是本末倒置的。比如一些读过化竞的选手也许以自己能写出准确无误的“有机机理”而感到自豪，他们大谈所谓的HOMO，LUMO，大谈所谓的原子轨道的能级不匹配导致这个分子在那个位点发生了亲核进攻，然而你如果真的问他们基于非常不精确的变分原理，你们所谓的轨道能量是多少电子伏特时我相信这些人都会哑口无言。化学教育从一开始，就将认识的根基放在了感性认识上，也就是所谓的电子云图，所谓的波函数概率密度，这种认识确实是小儿科级别的，因为你让一个看过云摸过雾的小朋友大概也可以产生这样的图像，但这种图像在定性上就已经完全错误了，更深入的学习只会让这些低级的图像成为你进一步理解的障碍，有时候甚至阻碍你去挑战一些固有的认识，很多题目也是这样的模棱两可。
从这个角度上说化学确实是一种“低级”的学科，“低级”是因为它无法结出原创的果实。当量子力学发展时，有些人把半吊子的理解搬在了对化学问题的理解上，发展出化学家自嗨的量子化学；当AI发展时，这些人又把AI引进了化学...然而有什么是化学自己的语言自己的创造呢，我想是有的，那就是有机，有机绝对是化学家自己的狂欢，这种狂欢甚至成为了化学之下的很多仆从学科的一项重要的工具。

## 强基科创项目过程
我的强基科创项目研究的是二维晶格系统中的力学失稳和拓扑缺陷的相关研究，我在大二下学期参加了这项研究，研究的主要是编写分子动力学模拟的代码并观察和理解实验中的现象。最开始姚老师先让我研究了一维弹簧链一端固定，另一端做简谐运动的问题，这个问题应该算是固体物理里最简单的toy model，甚至可以写出解析解，在这个问题中我学习了Verlet方法做分子动力学模拟的思想，后来在分析力学课上我知道Verlet算法因为是一种保辛算法，因此特别适合研究保守系统中质点的运动方程。在完成了一维问题的探究后，我开始研究真正的二维系统，从数据分析、可视化，到通过简单的弹性理论对缺陷的运动进行分析，所有问题我都是边学边用，同时尽可能的使用自己学到的知识来分析在数值实验中观察到的现象
## PRP项目过程
我的prp项目是在材料学院研究高熵合金，我们知道不同合金的原子通过接近等比的混合并形成固溶体会使得晶格格点上的原子种类具有极大的不确定性，这就是构型熵的来源，相比传统合金主要通过组分间相互作用降低自由能，高熵合金的热力学稳定性主要受构型熵影响。

我当时主要研究了高熵效应对NiTi合金马氏体相变的可能影响。我们知道马氏体相变是晶格在单斜相和立方相之间的相变，相变的本质是晶格对称性的破缺，晶格本身没有规定其发生塌陷的方向，然而施加的外界应力却决定了晶格滑移的方向。在这个项目中我主要研究了加入其它不同元素导致合金在构型熵的效应和组分间相互作用的效应之间产生的竞争，根据实验结果得出了一些结论，比如通过加入不同元素调控相变温度，就可以看到相变温度和合金工作温度之间的关系如何影响合金表现出线弹性还是非线性的弹性。

## 自我介绍
各位老师大家好，我是来自强基化学的徐辰，很荣幸能参加物天院的转段面试，我的自我介绍主要包括专业学习和科研探索两方面。

在化学专业课的学习中，我始终脚踏实地，重视对基础的掌握，我的核心课程学积分专业第三，全部课程学积分专业第二，我还曾获得过2024年的本科生国家奖学金。然而我并不满足专业课程的学习，在三年的学习科研中我对物理的兴趣不断增长，大一大二我主要抽出时间选修数学类课程，不断夯实自己的数理基础，到大三随着专业课的减少，我有机会转向物理专业基础课的学习，大三上我的分析力学和量子力学课达到满绩，大三学年结束我就可以完成一轮四大力学和固体物理的学习，为之后进一步夯实物理基础做铺垫。

在科研方面，我在姚老师的指导下完成了我的强基科创项目。我的项目研究的是二维晶格系统中的力学失稳和拓扑缺陷的交互作用，在姚老师的指导下我独立探索如何设计程序完成分子动力学模拟的数值实验。在项目推进过程中我不仅可以更有针对性的学习相关物理知识，还学习了如何通过模拟和实验验证自己的想法，探索物理规律。我们通过拓扑缺陷的独特视角看到了圆环约束下的三角晶格随着内边界不断膨胀，涌现出的丰富物理现象。这次科研实践也让我获得了许多成长，我在李政道研究所举办的首届天问全国物理与天文优秀本科生论坛上做口头报告，并获得了优秀口头报告的三等奖，同时我的项目还在中期答辩中被评为了优秀项目。

希望三年来的学习、思考和努力能够为未来的科研探索筑牢根基，今后的我也将继续不忘初心，怀揣热爱，沿着心中的道路勇毅前行。我的自我介绍到此结束，谢谢各位老师。

## 化学和物理的区别
我对化学和物理的区别的认识是两者最大的区别是研究方法上的不同，化学和物理都是基础学科，两者有很多共同关心的问题，但是至少我认为化学研究相比物理缺少探索底层规律和微观机理的热情，无论是课程教学还是研究范式上都过于繁琐并且很多情况下没有抓住本质。在经过很多尝试和探索后，我更喜欢刨根问底，希望学习和研究更本质的东西，因此我后来将更多的精力放在了物理上。


这门课程主要根据南大fuxiancai的物理化学展开，在课程考察方面虽然涉及很多的内容，但是

$$
K=(\frac 1 c \frac{d\epsilon}{d\tau},\frac{dp}{d\tau})=(\frac \gamma c \frac{d\epsilon}{dt},\gamma \frac{dp}{dt})=(\gamma f\cdot \frac v c,\gamma f)
$$
## 科研问题记录
### The Model Of Ants
蚂蚁具有沿着最外圈圆弧轨道行走的特性，那么在圆形容器中放入三角晶格的意义以及如何调控
- 触角的丈量
- 搬运尸体的习惯
- 将尸体堆积的位置和游走的方式满足所谓的反应-扩散方程

#### 对工作流程的思考
先根据数据画简单草图（物理关系），接着使用大模型将草图优化整理使其具有更好的形式
### Active Shear Model


