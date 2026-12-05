$$
q=\operatorname{round}(Q_{\rm loop})
$$

$$
\theta_{\rm cm}(t)=\frac1N\sum_i \theta_i(t),
\qquad
\theta_i=\operatorname{atan2}(y_i-y0,x_i-x0)
$$
I make three movies recording how the rotation polarization as I defined to distinguish CCW and CW changes over time. The first two videos are R=250mm and the last one is R=125mm. It shows some features but I'm still not sure how to analyze the modes reflecting in these movies. Has anything similar already been done in the literatures? 

$$
\theta_{\rm circ}
=\operatorname{atan2}\left(
\left\langle\sin\theta_i\right\rangle,
\left\langle\cos\theta_i\right\rangle
\right)
$$
10862

$$
\bar P(t)=\frac{2}{N(N-1)}
\sum_{i<j}m_i(t)m_j(t),
$$
$$
C_m(r)=\langle m_i m_j\rangle_{|r_i-r_j|\approx r},
$$


@所有人 已确定课题的，可以抽空让导师上网（https://bysj.sjtu.edu.cn/）发布题目，并下达任务书了。
（1）教师所在部门必须填化学化工学院，导师是校内其他学院，也是写“化学化工学院”；因为你们的学籍在化工学院，所以必须选到我们学院；千万不要选到其他学院，其他学院没人管理的。
（2）导师反馈无法选化学化工学院的，应该是在我们学院还没有开通账户。把导师姓名，工号，邮箱和手机号码发给我，来申请开通。
（3）选题方式：跟导师商量好，直接选指定学生，填入你本人姓名和学号等信息。如果是你自己要选了毕业设计网上公布的课题。请先跟发布的导师联系，确定他能接收你。确定他能接收你。确定他能接收你。
（4）专业负责人。选我的名字(董朝青)。
（5）导师是其他学院的，请确保你导师有空帮你处理毕设网上信息审核

张老师，我们毕设应该可以在https://bysj.sjtu.edu.cn/系统上进行选题操作了。这个是负责我们毕设的老师发的通知，需要老师您选择所在的学院是化学化工学院，如果无法选的话我会去找负责的老师申请开通。我的学号是523110910017，如果还需要什么信息的话，老师您可以跟我说一下，我把相关资料传给您

$$
C(r,t)\to \langle s\rangle^2=M(t)^2
\quad (r\to\infty).
$$

实现内容
1. 时空网格与自旋场
对满足
$$
v_i>3\ \mathrm{mm/s}
$$
的样本，先用 gauge tangent 计算：
$$
m_i(t)=\hat{\mathbf t}_\psi(\mathbf r_i)\cdot\hat{\mathbf v}_i.
$$
按默认参数：
空间 bin = 5 mm
时间 bin = 300 s
每格最少 5 只蚂蚁
delta_m = 0.05
构建粗粒化场：
$$
m(\mathbf x,t)=\langle m_i(t)\rangle_{\mathbf x},
$$
$$
s(\mathbf x,t)=\operatorname{sgn}\!\left(m(\mathbf x,t)-\delta_m\right).
$$
无数据或样本数不足的网格在自旋场中为 NaN。
2. 关联函数
对每个时间切片计算：
$$
C(r,t)=\langle s(\mathbf x,t)s(\mathbf x+\mathbf r,t)\rangle,
$$
使用 FFT 做所有位移的 pair counting，再按 \(|r|\) 做径向平均。
同时输出：
- connected correlation  
$$
C_c(r,t)=C(r,t)-\langle s\rangle^2
$$
用于提取关联长度；
- raw correlation  
保留在 CSV 中。
3. 结构因子
对每个时间切片做二维 FFT：
$$
S(\mathbf k,t)=
\frac{|\mathrm{FFT}s(\mathbf x,t)-\langle s\rangle|^2}{N},
$$
再按 \(|\mathbf k|\) 做径向平均，得到 \(S(k,t)\)。
4. 关联长度
对 connected \(C_c(r,t)\) 做指数拟合：
$$
C_c(r,t)\sim e^{-r/\xi(t)},
$$
输出 \(\xi(t)\)。拟合范围默认 \(r\le 0.7\,r_{\max}\)，且 \(\xi\) 大于探测范围一半时判为未分辨。
5. 输出文件
默认输出：
chiral_ising_Cr_heatmap_<tag>.png
chiral_ising_Sk_heatmap_<tag>.png
chiral_ising_xi_t_<tag>.png
chiral_ising_Cr_collapse_<tag>.png
chiral_ising_order_parameters_<tag>.png
chiral_ising_spin_<tag>_t<time>s.png
chiral_ising_Cr_<tag>.csv
chiral_ising_Sk_<tag>.csv
chiral_ising_order_parameters_<tag>.csv
其中：
- Cr_heatmap：\(C_c(r,t)\) 的 \(r\)-\(t\) 热图；
- Sk_heatmap：\(\log_{10}S(k,t)\) 的 \(k\)-\(t\) 热图；
- Cr_collapse：不同时间的 \(C_c(r,t)/C_c(0,t)\) 对 \(r/\xi(t)\) 的坍缩；
- order_parameters：全局、边界、体相 \(M(t)\)；
- spin：若干时刻的 \(s(\mathbf x,t)\) 快照。
6. 全局/边界/体相序参量
对每个时间 bin：
$$
M_{\rm global}(t)=\langle s(\mathbf x,t)\rangle_{\rm all},
$$

$$
M_{\rm boundary}(t)=\langle s(\mathbf x,t)\rangle_{d\le 50\ \mathrm{mm}},
$$
$$
M_{\rm bulk}(t)=\langle s(\mathbf x,t)\rangle_{d>50\ \mathrm{mm}}.
$$
边界/体相划分使用修正后的到外壁距离。
运行示例
conda run -n Ant_Gear_Tracker python Single_Ant_Analysis/chiral_ising_field.py \
  --data-dir output/3circles_R75_20261014 \
  --start-sec 0 --end-sec 86407 \
  --min-life-s 20 \
  --grid-bin-mm 5 \
  --time-bin-s 300 \
  --outdir figure_chiral_ising
验证结果
已在 3circles_R75_20261014 全长数据上测试：
有效 m_i 样本：1,038,603 / 1,215,664 = 85.4%
网格：84 x 77
时间 bin：289
每个时间切片有效格子中位数：188
成功拟合 xi 的时间 bin：205 / 289
xi 中位数：约 20.5 mm
另外在 4circles_R64_20261013 小窗口上也能正常运行。
主要注意点：
- \(C_c(r,t)\) 用于 \(\xi(t)\) 和坍缩；
- \(C(r,t)\) 的 raw 版本也在 CSV 中；
- 默认空间 bin 从 10 mm 改成 5 mm，否则离散格点导致径向 pair count 太少，\(\xi\) 很难分辨；
- 无数据的时间/空间格子目前在 \(C\)、\(S\)、自旋场中保留为空缺，不做 0 填充；只有壁面对齐热图按你的要求用 0。

$$
v_\parallel(s,t_b)=
\left\langle
\hat{\mathbf t}(s)\cdot \hat{\mathbf v}i(t)
\right\rangle{i\in \mathrm{bin}(s),\,t\in t_b}.
$$
1. 先把“向 bulk 延伸”变成可检验的传播前沿
不要只看 $\langle|m|\rangle(d,t)$ 的颜色，而要提取：
1.1 对齐 profile 和前沿位置
对每个时间 bin 定义：
$$
A_\parallel(d,t)
=\max\left
\frac{2}{\pi-2}
\left(
\frac{\pi}{2}\langle|m|\rangle(d,t)-1
\right),0
\right.
$$
然后定义前沿 $d_*(t)$，例如：
- $A_\parallel(d_*,t)=\frac12 A_\parallel(0,t)$；
- 或对 profile 做指数拟合
$$
A_\parallel(d,t)\simeq A0(t)e^{-d/\xi\parallel(t)}.
$$
重点不是“看起来延伸”，而是检验：
$$
d_*(t)\sim t^{1/2}\quad\text{(扩散)},
$$
$$
d_*(t)\sim t\quad\text{(弹道传播)},
$$
还是趋于饱和。
这一步可以区分：
- 真正的边界→bulk 传播前沿；
- 只是边界层整体变宽；
- 或者只是不同时间采样到了更多体相蚂蚁。
1.2 固定 cohort，排除采样组成变化
当前热图按 frame–ant 样本平均，长时间窗口内蚂蚁数、寿命和边界占用都会变。建议：
- 固定同一批蚂蚁、同一时间长度；
- 每个距离 bin 先按蚂蚁平均，再平均蚂蚁；
- 用 block bootstrap 给 $d_*(t)$、$\xi_\parallel(t)$ 和 $A_\parallel$ 的置信区间；
- 与 heading-shuffle、position-shuffle 零模型比较。
如果去掉这些控制后传播前沿消失，就不能说“边界对齐向 bulk 延伸”。
1.3 事件对齐：检验边界是否真的领先 bulk
这是最关键的一步。
以边界手性符号翻转时刻 $t_{\rm flip}$ 为零点，计算：
$$
\langle m(d,\tau)\rangle,\qquad \tau=t-t_{\rm flip}.
$$
如果边界先翻转、体相在延迟 $\tau>0$ 后跟随，说明存在边界→bulk 的传播。
同时计算：
$$
C_{b,\rm bulk}(\tau)
=
\langle
\delta M_{\rm boundary}(t)\,
\delta M_{\rm bulk}(t+\tau)
\rangle.
$$
- 若峰值在 $\tau>0$，边界领先；
- 若峰值在 $\tau<0$，体相领先；
- 若只有零滞后，说明是全局同步，不是传播。
这比单张时间平均热图更有因果含义。
2. 明确定义 Ising 变量，而不是只用 $|m|$
$A_\parallel$ 是对齐强度，不是 Ising spin。要验证 Ising picture，需要定义局部 $\mathbb Z_2$ 变量。
2.1 局部自旋场
例如，在时空网格上定义：
$$


$$
其中 $m(\mathbf x,t)$ 是局部粗粒化手性，$\delta$ 是小死区。
或者对每只蚂蚁的慢变量：
$$
s_i(t)=\operatorname{sgn}\!\left(\bar m_i(t)\right),
$$
其中 $\bar m_i$ 是在一个时间窗口内平滑后的手性。
关键是要区分：
- 局部自旋 $s(\mathbf x,t)$；
- 全局序参量
$$
M(t)=\langle s(\mathbf x,t)\rangle;
$$
- 边界/体相序参量 $M_{\rm boundary}$、$M_{\rm bulk}$。
2.2 Ising-like 的必要检验
至少应报告：
- $P(M)$ 的双峰性；
- 状态占据率和 dwell time；
- 边界与体相的联合分布；
- 空间关联函数
$$
C(r,t)=\langle s(\mathbf x,t)s(\mathbf x+\mathbf r,t)\rangle;
$$
- 结构因子 $S(k,t)$ 和关联长度 $\xi(t)$；
- 畴壁密度、最大同向 domain 尺寸。
如果 $P(M)$ 双峰、$C(r)$ 有明确关联长度、畴壁稀疏且可移动，才更像 Ising-like。
3. 用动态标度检验“Ising 型粗化”
如果边界对齐层随时间向体相扩展，可以把它当作一种 domain growth / front propagation 来检验。
3.1 动态标度
尝试把不同时间的关联函数坍缩：
$$
C(r,t)=f\!\left(\frac{r}{\xi(t)}\right),
$$
并检验
$$
\xi(t)\sim t^{1/z}.
$$
二维 Ising 模型 A 的粗化指数约为 $z\simeq2.17$。如果实验得到接近的值，可以作为 Ising-like 的支持；如果明显不同，也不一定否定，因为系统是驱动非平衡的。
3.2 畴壁和 domain
对 $s(\mathbf x,t)$ 做粗粒化后：
- 计算相邻格点反号的边界，得到畴壁密度；
- 追踪最大同向 domain 的面积；
- 看 domain 是否从边界成核并向内生长；
- 检查翻转是全局同时发生，还是局部成核后传播。
如果翻转总是从边界某处成核、再向内扩展，这比“整体 $M(t)$ 双峰”更支持边界驱动的 Ising-like 图像。
4. 检验边界作为有效外场
Ising picture 最自然的形式是：
$$
H=-J\sum_{\langle ij\rangle}s_i s_j
-h_b\sum_{i\in\rm boundary}s_i.
$$
边界几何提供一个有效表面场 $h_b$。可以检验：
- $M_{\rm boundary}$ 与 $M_{\rm bulk}$ 的耦合强度；
- 边界层厚度 $\xi_b$ 是否随边界曲率、neck 宽度变化；
- 边界条件改变时，bulk 的 $P(M)$ 是否移动；
- 尖角、neck 是否像 pinning center 一样改变畴壁。
对现有数据，可以先做：
$$
P(M_{\rm bulk}\mid M_{\rm boundary}>0)
\quad\text{vs}\quad
P(M_{\rm bulk}\mid M_{\rm boundary}<0).
$$
如果边界状态能预测体相状态，并且存在正滞后，说明边界确实像外场/边界条件一样驱动 bulk。
5. 有限尺寸分析：Ising  claim 的关键
如果要说“Ising 相变”，仅有双峰不够，需要有限尺寸标度。
需要计算
$$
\chi=N\left(\langle M^2\rangle-\langle M\rangle^2\right),
$$
$$
U=1-\frac{\langle M^4\rangle}{3\langle M^2\rangle^2}.$$
然后看：
- $U$ 是否随系统尺寸 $N$ 或 arena size 出现交叉；
- $\chi_{\max}$ 是否按幂律增长；
- $M$ 的分布是否随 $N$ 变尖。
但当前数据不够
目前每个 arena 基本只有一个蚂蚁数/尺寸，不能做受控有限尺寸扫描。因此目前更稳妥的说法是：
Ising-like bistable collective variable
而不是热力学 Ising 相变。
要真正验证 Ising criticality，需要新实验：
- 固定 arena 几何，改变蚂蚁数/密度；
- 固定密度，改变 arena 尺寸；
- 固定 $N$，改变 neck 宽度/角度；
- 多组独立重复。
6. 用 agent-based model 做机制对照
仅有 Ising 现象学还不够，建议建立一个最小个体模型：
$$
\dot\theta_i=
\omega_i
+\kappa_w\sin(\phi_w-\theta_i)
+\kappa_n\sum_j\sin(\theta_j-\theta_i)
+\eta_i.
$$
其中：
- $\omega_i$：个体手性偏置；
- $\kappa_w$：壁面排列；
- $\kappa_n$：邻居排列；
- $\eta_i$：噪声。
然后比较：
- 有/无 $\kappa_w$；
- 有/无 $\kappa_n$；
- 有/无个体 $\omega_i$；
- 不同边界几何。
看模型是否能同时复现：
- 近壁 $A_\parallel(d,t)$；
- 边界→bulk 前沿 $d_*(t)$；
- $P(M)$ 双峰和 dwell time；
- 边界-体相滞后相关；
- 畴壁/domain 结构。
如果模型能复现，Ising picture 就可以作为有效粗粒化描述；如果不能，说明 Ising 只是组织数据的语言，而不是机制。
7. 建议的优先级
现有数据就能做
8. 从热图提取 $A_\parallel(d,t)$、$d_*(t)$、$\xi_\parallel(t)$；
9. 事件对齐边界翻转，检验 bulk 是否滞后；
10. 定义局部 $s(\mathbf x,t)$，计算 $C(r,t)$、$S(k,t)$、畴壁密度；
11. 固定 cohort，做 heading-shuffle 零模型；
12. 比较边界条件 $M_{\rm boundary}$ 对 $M_{\rm bulk}$ 的预测能力。
需要新实验
13. 受控改变蚂蚁数/密度、arena size、neck 几何；
14. 做有限尺寸 Binder cumulant / susceptibility 扫描；
15. 更直接的边界扰动或局部淬火实验。
结论
当前热图可以支持：
边界附近存在手性对齐层，并且这种对齐在统计上向体相扩展。
但要验证 Ising picture，下一步不应只继续画更多热图，而应：
16. 把“向 bulk 延伸”量化为前沿 $d_*(t)$ 和关联长度 $\xi(t)$；
17. 用事件对齐和边界-体相滞后相关检验传播方向；
18. 定义局部 $\mathbb Z_2$ 自旋场，计算 $C(r,t)$、畴壁和 domain；
19. 用有限尺寸 Binder/$\chi$ 判断是否真的是 Ising criticality；
20. 用 agent-based model 区分壁面排列、个体手性和邻居对齐三种机制。
在没有有限尺寸扫描之前，最严谨的表述仍是 Ising-like bistable / boundary-driven \(\mathbb Z_2\) field，而不是已确认的 Ising 相变。

$$
s(\mathbf x,t)=
\operatorname{sgn}\!\left(m(\mathbf x,t)-\delta\right),
$$
=
\max\left
\frac{2}{\pi-2}
\left(
\frac{\pi}{2}\langle|m|\rangle(d,t)-1
\right),0
\right.

$$
C_\parallel(\Delta s)=
\frac{
\left\langle
\delta v_\parallel(s,t_b)\,
\delta v_\parallel(s+\Delta s,t_b)
\right\rangle_{s,t_b}
}{
\left\langle
\delta v_\parallel(s,t_b)^2
\right\rangle
$$

$\delta v_\parallel=v_\parallel-\langle v_\parallel\rangle$

可以改进，而且有必要补充机制分析。目前这部分的实验现象很清楚，但论述上仍有几个容易过度解释的地方：把“双稳态/符号选择”说成 Ising 相变、把“边界流”说成拓扑缺陷、把“涡旋对”仅凭粗粒化涡度图确认。下面按“论述严谨性”和“机理分析”分开说。
1. 论述上最需要改的地方
1.1 把“Ising-like”降级为类比，而不是模型
目前最稳妥的定位是：
$M(t)$ 是一个连续、非平衡、双稳态的集体变量，不是 Ising 自旋，也没有证明存在热力学相变。
建议明确写清：
- $m_i\in[-1,1]$ 是连续的，不是 $\pm1$ 自旋；
- $M$ 是粗粒化序参量，不是磁化强度；
- 双峰分布只说明双稳态，不说明 Ising 临界性；
- 没有 Binder cumulant、没有有限尺寸标度、没有 $N$ 扫描，就不能声称 Ising 相变；
- 系统是驱动的，不满足细致平衡，不存在真正的自由能。
建议把“ferromagnetic-like / paramagnetic-like”改成更中性的：
- “bimodal / two-state”
- “unimodal, zero-mean”
- “coarse-grained $\mathbb{Z}_2$-symmetric bistable mode”
如果保留 Ising 类比，最好只出现一次，并明确：
The Ising language is used only as a coarse-grained analogy for a bistable collective variable; it is not a claim of a thermodynamic phase transition.
1.2 “chiral symmetry breaking”应说清楚破的是什么对称性
这里破缺的其实是镜像对称性，不是粒子物理意义上的 chiral symmetry。建议使用：
spontaneous mirror-symmetry breaking of a chiral edge current
或
spontaneous sign selection of the chiral order parameter
并说明：
- 圆形/椭圆形边界在几何上具有镜像对称；
- $M\to -M$ 对应镜像变换；
- 两个符号的占据率在误差内是否相等，是“弱偏置”是否存在的直接判据；
- 由于系统是有限、驱动、非平稳的，“symmetry breaking”应理解为统计/动力学意义上的符号选择，而不是热力学相变。
1.3 明确区分“边界诱导”与“自发”
目前“spontaneous”用得偏强。边界本身已经显式破缺了平移/旋转对称性，而且 $m_i$ 的定义依赖边界切向规范。更严谨的说法是：
the sign is selected spontaneously within a boundary-induced bistable mode
而不是无条件地说“自发手性对称破缺”。
1.4 把“拓扑缺陷”改成“几何缺陷”，除非真的算了绕数
尖角目前只是几何角点，还没有证明它是拓扑缺陷。建议改成：
- “corner-induced geometric defects”
- “flow-separation corners”
- “boundary-layer disruption at sharp junctions”
只有计算了速度场的绕数
$$
W=\frac{1}{2\pi}\oint d\arg \mathbf v
$$
并确认其量子化，才适合说“topological defect”。
1.5 “vortex–antivortex”需要绕数/环量证据
目前从粗粒化涡度图看到两个叶瓣涡度反号，只能说是“consistent with”。更严谨的写法：
The opposite vorticity layers are consistent with a vortex–antivortex pair; a direct circulation/winding measurement is required to confirm it.
并补上：
$$
\Gamma_l=\oint_{\partial A_l}\mathbf v\cdot d\boldsymbol\ell,
\qquad
W_l=\frac{1}{2\pi}\oint_{\partial A_l}d\arg \mathbf v .
$$
如果 $\Gamma_l$ 反号但 $W_l$ 不是 $\pm1$，就应说“counter-rotating lobes”，而不是“vortex–antivortex”。
2. 现有数据上应补的严谨性分析
这些分析大多不需要新实验，能显著提高可信度。
2.1 双峰性的零模型检验
目前 $P(M_{\rm boundary})$ 双峰，但需要排除：
- 有限采样；
- 非平稳性；
- 少数异常个体；
- 边界定义人为性；
- 时间平滑造成的人工双峰。
建议做：
1. 符号随机化 surrogate  
保持每只蚂蚁 $|\bar m_i|$ 不变，随机翻转其符号，重建 $M(t)$。比较真实 $P(M)$ 与 surrogate 的双峰性。
2. heading shuffle surrogate  
在每个时间帧内随机打乱蚂蚁的朝向，保留速度分布，破坏集体对齐，重建 $M(t)$。
3. block bootstrap  
按蚂蚁和时间块重采样，给双峰性系数、状态占据率、dwell time 置信区间。
4. 双峰性指标  
Hartigan dip test、Gaussian mixture BIC、bimodality coefficient；不要只看 PDF 形状。
5. 镜像对称性检验  
比较 $P(M)$ 与 $P(-M)$：偏度、KS 检验、两状态占据率差异。若明显不对称，应说“weak explicit bias”，而不是“nearly degenerate”。
2.2 边界宽度敏感性
目前 bulk/boundary 以 50 mm 划分。建议：
- 扫描边界宽度 $w=10,20,\dots,80$ mm；
- 画 $M_{\rm boundary}$ 的双峰性、方差、状态占据率随 $w$ 的变化；
- 用速度/手性 profile 定义边界层，而不是固定 50 mm；
- 证明结论不依赖于这个人为 cutoff。
2.3 用两状态模型替代模糊的“Ising-like”
把 $s(t)=\mathrm{sgn}(M_{\rm boundary}(t))$ 作为离散状态，拟合：
- 两状态 Markov 模型；
- 转移矩阵、dwell-time 分布、转移速率；
- 状态占据率；
- 用 AIC/BIC 比较两状态与单状态/扩散模型。
这样可以把“switches between two states”变成可检验的陈述，而不是只凭时间序列外观。
2.4 有效势与势垒
可以定义
$$
V_{\rm eff}(M)=-\ln P(M),
$$
画出双井有效势，报告井位、势垒高度、曲率。但必须强调：
- 这不是热力学自由能；
- 没有温度，不能把势垒直接换成 Kramers rate；
- 只能作为有效动力学景观的描述。
2.5 边界流相干性定量化
目前说“coherent over large arcs”，建议计算沿边界的速度关联：
$$
C_\parallel(\Delta s)=
\left\langle
\hat{\mathbf v}(s)\cdot\hat{\mathbf v}(s+\Delta s)
\right\rangle,
$$
提取相干长度 $\xi_\parallel$；比较圆形、椭圆、多瓣、尖角。这样“coherent”有数量级，不是视觉判断。
2.6 用方差比定义 bulk–boundary inversion
目前 inversion 主要靠 PDF 形状。建议定义：
$$
R=\frac{\operatorname{Var}(M_{\rm boundary})}
{\operatorname{Var}(M_{\rm bulk})},
$$
或边界/体相对总手性方差的贡献比例。尖角样品应显示 $R$ 的系统性下降，同时 bulk 方差上升。这样“inversion”是定量趋势，而不是看图说话。
3. 机理分析：目前最缺的部分
目前论文给出了一个很合理的图像：
边界流是个体手性活动在边界处的“凝聚”；尖角破坏边界通道后，相干运动被赶到体相。
但这仍主要是现象学/几何关联，还不能区分几种机制：
4. 壁面跟随：蚂蚁只是沿墙走；
5. 个体内在手性：每只蚂蚁有偏好转向；
6. 集体对齐：邻居间朝向耦合产生全局手性；
7. 边界几何选择：边界形状筛选出某个模式；
8. 密度/有限尺寸效应。
3.1 建议的个体朝向动力学分解
只蚂蚁的朝向拟合：
$$
\dot\theta_i=
\omega_i
+\kappa_w\sin(\phi_w-\theta_i)
+\kappa_n\sum_j\sin(\theta_j-\theta_i)
+\eta_i,
$$
其中：
- $\omega_i$：个体内在转向偏置；
- $\phi_w$：边界切向；
- $\kappa_w$：壁面排列强度；
- $\kappa_n$：邻居排列强度；
- $\eta_i$：噪声。
然后比较：
- 边界层内 vs 体相；
- 不同 arena；
- 是否 $\kappa_w$ 主导（壁面跟随），还是 $\omega_i$ 主导（个体手性），还是 $\kappa_n$ 主导（集体对齐）。
这能直接回答“edge current 是边界诱导还是个体手性凝聚”。
3.2 开关的空间机制
目前只说“noise-driven transitions”。建议检查：
- 符号翻转是全局同时发生，还是从某个边界位置成核再传播？
- 做 $M(x,t)$ 的时空图，找 domain wall / sign front；
- 计算翻转前后的空间手性场；
- 如果是局部成核，就不是简单单变量双井噪声，而是有空间扩展的模式。
这决定“two-state”是全局集体变量，还是空间模式竞争。
3.3 多瓣的 hub–lobe 符号变化需要几何解耦
目前 $N=3,4,5,6$ 同时改变了：
- 瓣数；
- 颈部宽度/角度；
- 边界长度；
- 中心区域面积；
- 蚂蚁数/密度。
所以“neck turning angle 导致 hub return flow”仍是 hypothesis。要证明它，需要：
- 固定 $N$，只改变 neck width / neck angle；
- 固定面积和边界长度，改变 lobe 数量；
- 固定密度，改变总蚂蚁数；
- 比较 $\langle r_{C,A}\rangle$、每瓣环量、相位锁定。
没有这些控制，建议正文明确写“geometry is confounded”，不要把它说成已确立的机制。
3.4 尖角机制
建议对每个角点计算：
- 局部流线；
- 环量 $\Gamma$；
- 绕数 $W$；
- 角点附近的速度散度/剪切；
- 角点角度 $\alpha$ 与涡旋强度的关系。
如果 $\Gamma$ 随 $\alpha$ 系统变化，才能说“corner angle is the control parameter”。目前只有 smooth vs sharp 的对比，还不足以建立定量律。
3.5 边界流与体相涡旋是否同一机制
“same chiral active fluid”是一个很强的统一说法。建议用：
- 单粒子转向偏置在边界和体相的分布；
- 边界层移除后的体相涡旋统计；
- 局部手性与局部密度的关系；
来检验两者是否真的连续过渡。否则应写成“two limiting organizations of the same individual chiral activity”，而不是“same fluid”。
4. 建议的文稿修改优先级
必须改
5. 把 “Ising-like” 明确限定为类比，删去任何暗示热力学相变的措辞。
6. 把 “chiral symmetry breaking” 改为 “spontaneous mirror-symmetry breaking / sign selection”。
7. 把 “topological defect” 改为 “geometric corner defect”，除非补绕数。
8. 把 “vortex–antivortex” 改为 “consistent with”，并补环量/绕数或明确列为 future work。
9. 把 “paramagnetic-like / ferromagnetic-like” 改成 “unimodal / bimodal”。
10. 明确 bulk/boundary 的 50 mm 是操作定义，并给敏感性分析。
11. 明确多瓣结果中 $N$ 与 neck geometry 混杂，hub return flow 是 hypothesis。
建议补的分析
12. 双峰性的 surrogate/null test。
13. 两状态 Markov/HMM + dwell-time 统计。
14. 边界宽度扫描。
15. 边界相干长度。
16. 环量/绕数。
17. 个体朝向的 wall/intrinsic/alignment 分解。
18. 翻转时空图，判断全局切换还是局部成核。
需要新实验才能做的
19. 固定 $N$、改变 neck angle 的几何扫描。
20. 固定几何、改变密度/蚂蚁数的有限尺寸扫描。
21. 个体手性测定（单蚁自由运动转向偏置）与群体行为关联。
22. 若真要做 Ising 临界性：多尺寸 Binder cumulant / susceptibility 标度。
结论
- 论述上：应把 Ising 语言降为粗粒化类比，把“手性对称破缺”限定为镜像对称下的双稳态符号选择，把“拓扑缺陷/涡旋对”改成有定量判据的表述。
- 机理上：目前的数据支持“边界诱导的双稳态边缘流”这一图像，但还不足以区分壁面跟随、个体手性和邻居对齐。建议至少补：null model、两状态 Markov、边界宽度敏感性、环量/绕数、朝向动力学分解。
- 是否需要进一步分析？ 需要。现有数据可以完成大部分严谨性检验；而“neck angle 控制 hub–lobe 符号”“尖角角度控制涡旋强度”这类因果机理，需要新的几何扫描实验才能真正确立。

$P(M_{\rm boundary})$
$|\bar m_i|$
 $s(t)=\mathrm{sgn}(M_{\rm boundary}(t))$

$$
C_\parallel(\Delta s)=
\left\langle
\hat{\mathbf v}(s)\cdot\hat{\mathbf v}(s+\Delta s)
\right\rangle,
$$

$$

R=\frac{\operatorname{Var}(M_{\rm boundary})}
{\operatorname{Var}(M_{\rm bulk})},
$$

$$
\gamma^0=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad \gamma^i=\begin{pmatrix}0&\sigma^i\\-\sigma^i&0\end{pmatrix}, \qquad \slashed p\equiv p_\mu\gamma^\mu
$$
$\not{p}$
对于glassy_dynamics.py,structure_factor.py,static_structure_factor.py,在进行计算时如果在原地冻结时间超过600s的就不要计入进行计算
$\ell l$
$$
\rho_w(\mathbf r)=\rho(\mathbf r)W(\mathbf r),
$$
$$
\tilde\rho_w(\mathbf q)=\tilde\rho(\mathbf q)*\tilde W(\mathbf q).
$$

$$
\langle |M|\rangle,\quad \langle M^2\rangle,\quad \langle M^4\rangle
$$

$$
M_l(t)=\frac{1}{N_l(t)}\sum_{i\in l}m_i(t)
$$

$$
\delta M_C(t)=M_C(t)-\langle M_C\rangle,\qquad
\delta M_l(t)=M_l(t)-\langle M_l\rangle,
$$
零延迟 Pearson 相关系数：
$$
r_{Cl}=
\frac{\sum_t w_t\,\delta M_C(t)\,\delta M_l(t)}
{\sqrt{\sum_t w_t\,\delta M_C^2(t)\,
       \sum_t w_t\,\delta M_l^2(t)}}.
$$

Hi all, I have finished a manuscript containing most of my experiments, discussion and analysis. This may help.

