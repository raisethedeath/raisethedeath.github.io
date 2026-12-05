以下是这三道量子力学综合习题的详细解答：

---

### **第 1 题：斯塔克效应中的量子隧穿（Griffiths 9.18）**

#### **(a) 势阱基态能量（从阱底算起）**
考虑一个宽为 $2a$（位于 $[-a, a]$）、深为 $V_0$ 的有限深方势阱（对应教材 Section 2.6）：
$$
V_0(x) = \begin{cases} -V_0, & |x| < a \\ 0, & |x| > a \end{cases}
$$
当势阱非常深（$V_0 \gg \frac{\hbar^2}{ma^2}$）时，低激发态波函数几乎被完全束缚在 $[-a, a]$ 内部，在边界 $x = \pm a$ 处趋近于零，近似等价于宽为 $2a$ 的**无限深方势阱**。
从阱底（$-V_0$）算起的基态能量为：
$$
E_1 \equiv E - (-V_0) \approx \frac{\pi^2 \hbar^2}{2m (2a)^2} = \frac{\pi^2 \hbar^2}{8ma^2}
$$
（此时粒子总能量为 $E = -V_0 + E_1 \approx -V_0$。）

---

#### **(b) 总势能与隧穿示意图**
加入弱匀强电场微扰 $H' = -\alpha x$（对于电荷为 $-e$ 的电子，处于电场 $\mathbf{E} = -E_{\text{ext}}\hat{\mathbf{i}}$ 中时，$\alpha = e E_{\text{ext}} > 0$）。总势能为：
$$
V_{\text{tot}}(x) = \begin{cases} -V_0 - \alpha x, & |x| < a \\ -\alpha x, & |x| > a \end{cases}
$$
由于微扰很弱（$\alpha a \ll \frac{\hbar^2}{ma^2} \ll V_0$），势阱内部底部几乎保持平坦。**势能草图特征如下：**
```text
V_tot(x)
   ^
   |     \
   |      \        0
---+-------a-------o-------> x
   |   -a  |       | \  x_2 = V_0/α
   |       |       |  \ (粒子向右隧穿)
   |   -V_0|_______|   \
   |       |///////|    \
   |             E ≈ -V_0 \
```
* **物理图像**：在 $x < -a$ 区域，势能 $-\alpha x > 0 > E$，形成无限高势垒；在 $x > a$ 区域，势能 $V_{\text{tot}}(x) = -\alpha x$ 随 $x$ 线性下降，最终在转折点 $x_2 \approx \frac{V_0}{\alpha}$ 处重新低于粒子能量 $E \approx -V_0$。因此，在 $[a, V_0/\alpha]$ 之间形成一个三角形有限厚势垒，粒子可以沿 **$+x$ 方向**发生量子隧穿而逃逸（即发生场致电离）。

---

#### **(c) 隧穿因子 $\gamma$ 与逃逸特征时间 $\tau$**
1. **计算 WKB 隧穿因子 $\gamma$**：
   在势垒区 $[x_1, x_2]$（其中 $x_1 = a$，$x_2 \approx \frac{V_0}{\alpha}$）内，总能量 $E \approx -V_0$，势能 $V_{\text{tot}}(x) = -\alpha x$。根据 WKB 积分公式（Eq. 9.23）：
   $$
   \gamma = \frac{1}{\hbar}\int_{x_1}^{x_2} \sqrt{2m\left[V_{\text{tot}}(x) - E\right]}\, dx \approx \frac{\sqrt{2m}}{\hbar}\int_{a}^{V_0/\alpha} \sqrt{V_0 - \alpha x}\, dx
   $$
   计算定积分：
   $$
   \gamma = \frac{\sqrt{2m}}{\hbar} \left[ -\frac{2}{3\alpha}(V_0 - \alpha x)^{3/2} \right]_{a}^{V_0/\alpha} = \frac{2\sqrt{2m}}{3\alpha\hbar}(V_0 - \alpha a)^{3/2}
   $$
   利用弱场条件 $\alpha a \ll V_0$，有 $V_0 - \alpha a \approx V_0$，故：
   $$
   \gamma \approx \frac{2\sqrt{2m}}{3\alpha\hbar} V_0^{3/2} = \frac{\sqrt{8m V_0^3}}{3\alpha\hbar}
   $$

2. **估计逃逸寿命 $\tau$**：
   粒子在势阱内的经典动能约为 $E_1 = \frac{\pi^2\hbar^2}{8ma^2}$，经典运动速率为：
   $$
   v = \sqrt{\frac{2E_1}{m}} = \sqrt{\frac{2}{m} \cdot \frac{\pi^2\hbar^2}{8ma^2}} = \frac{\pi\hbar}{2ma}
   $$
   注意：势阱宽为 $2a$，且**粒子只能通过右侧势垒（$+x$ 方向）逃逸**，因此粒子在势阱内往返一个来回（路程为 $4a$）才撞击右侧势垒一次！撞击势垒的时间间隔（周期）为：
   $$
   \Delta t = \frac{4a}{v} = \frac{4a}{\pi\hbar / (2ma)} = \frac{8ma^2}{\pi\hbar}
   $$
   单次撞击的 WKB 透射概率约为 $T \approx e^{-2\gamma}$，因此平均逃逸时间（Eq. 9.29）为：
   $$
   \tau \approx \frac{\Delta t}{T} = \left(\frac{8ma^2}{\pi\hbar}\right) e^{2\gamma}
   $$

---

#### **(d) 数值估算与宇宙年龄的比较**
代入所给数据：
* $V_0 = 20\text{ eV} = 20 \times 1.602 \times 10^{-19}\text{ J} = 3.204 \times 10^{-18}\text{ J}$
* $a = 10^{-10}\text{ m}$
* $\alpha = e E_{\text{ext}} = 1.602 \times 10^{-19}\text{ C} \times 7 \times 10^6\text{ V/m} = 1.121 \times 10^{-12}\text{ N}$
* $m = 9.109 \times 10^{-31}\text{ kg}$，$\hbar = 1.055 \times 10^{-34}\text{ J}\cdot\text{s}$

*(检验前提：$\frac{\hbar^2}{ma^2} \approx 7.6\text{ eV}$，$\alpha a = 7\times 10^{-4}\text{ eV} \ll \frac{\hbar^2}{ma^2}$，弱场近似极好地成立。)*

1. **计算 $\gamma$**：
   $$
   \gamma = \frac{\sqrt{8 \times (9.109\times 10^{-31}) \times (3.204\times 10^{-18})^3}}{3 \times (1.121\times 10^{-12}) \times (1.055\times 10^{-34})} \approx \frac{1.548 \times 10^{-41}}{3.548 \times 10^{-46}} \approx 4.36 \times 10^4
   $$
2. **计算指前因子**：
   $$
   \frac{8ma^2}{\pi\hbar} = \frac{8 \times (9.109\times 10^{-31}) \times (10^{-10})^2}{\pi \times 1.055\times 10^{-34}} \approx 2.20 \times 10^{-16}\text{ s}
   $$
3. **计算 $\tau$**：
   $$
   2\gamma \approx 8.73 \times 10^4 \implies e^{2\gamma} \approx e^{87290} \approx 10^{37910}
   $$
   $$
   \tau \approx 2.20 \times 10^{-16} \times 10^{37910}\text{ s} \approx 10^{37894}\text{ s}
   $$
* **与宇宙年龄对比**：
  宇宙年龄约为 $t_{\text{univ}} \approx 1.38 \times 10^{10}\text{ 年} \approx 4.35 \times 10^{17}\text{ s}$。
  逃逸时间 $\tau$ 比宇宙年龄大出约 $3.8\times 10^4$ 个数量级！这说明**在常规实验室强电场下的斯塔克效应实验中，电子发生隧穿电离的概率完全可以忽略不计**。

---

---

### **第 2 题：氢原子基态的二次塞曼效应与抗磁磁化率 $\chi$**

#### **1. 确定微扰项（高斯单位制 CGS）**
题目给出的二次项为：
$$
\hat{H}_{\text{quad}} = \frac{e^2 \mathbf{A}^2}{2m_e c^2}
$$
在匀强磁场 $\mathbf{B} = B\hat{\mathbf{z}}$ 中，选取对称（库仑）规范：
$$
\mathbf{A} = \frac{1}{2}(\mathbf{B} \times \mathbf{r}) = \frac{B}{2}(-y\hat{\mathbf{x}} + x\hat{\mathbf{y}})
$$
则有：
$$
\mathbf{A}^2 = \frac{B^2}{4}(x^2 + y^2) = \frac{\mathbf{B}^2}{4} r^2 \sin^2\theta
$$
微扰哈密顿量为：
$$
\hat{H}_{\text{quad}} = \frac{e^2 \mathbf{B}^2}{8m_e c^2}(x^2 + y^2)
$$

---

#### **2. 计算一阶能量移动 $\Delta$**
氢原子基态 $|1,0,0\rangle$ 的归一化波函数为：
$$
\psi_{100}(r, \theta, \varphi) = \frac{1}{\sqrt{\pi a_0^3}} e^{-r/a_0}
$$
由于基态波函数具有严格的**球对称性**，三个坐标方向均方差相等：
$$
\langle x^2 \rangle = \langle y^2 \rangle = \langle z^2 \rangle = \frac{1}{3}\langle r^2 \rangle \implies \langle x^2 + y^2 \rangle = \frac{2}{3}\langle r^2 \rangle
$$
计算基态下的 $\langle r^2 \rangle$：
$$
\langle r^2 \rangle = \int_0^\infty r^2 \cdot r^2 |R_{10}(r)|^2 dr = \frac{4}{a_0^3}\int_0^\infty r^4 e^{-2r/a_0} dr = \frac{4}{a_0^3} \cdot \frac{4!}{(2/a_0)^5} = \frac{96}{32}a_0^2 = 3a_0^2
$$
因此：
$$
\langle x^2 + y^2 \rangle = \frac{2}{3}(3a_0^2) = 2a_0^2
$$
一阶微扰引起的能量移动为：
$$
\Delta = \langle 1,0,0 | \hat{H}_{\text{quad}} | 1,0,0 \rangle = \frac{e^2 \mathbf{B}^2}{8m_e c^2}(2a_0^2) = \frac{e^2 a_0^2}{4m_e c^2}\mathbf{B}^2
$$

---

#### **3. 求出抗磁磁化率 $\chi$**
将能量移动写成 $\Delta = -\frac{1}{2}\chi \mathbf{B}^2$ 的形式，对比系数得：
$$
-\frac{1}{2}\chi = \frac{e^2 a_0^2}{4m_e c^2} \implies \chi = -\frac{e^2 a_0^2}{2m_e c^2}
$$
*(若代入高斯制玻尔半径 $a_0 = \frac{\hbar^2}{m_e e^2}$，也可等效表示为 $\chi = -\frac{\hbar^4}{2m_e^3 e^2 c^2}$；注意 $\chi < 0$ 正体现出基态氢原子的**抗磁性**。)*

---

---

### **第 3 题：类氢原子波函数分析**

已知波函数（其中 $r$ 以玻尔半径 $a_0$ 为单位）：
$$
\psi(r, \theta) = \frac{1}{81}\sqrt{\frac{2}{\pi}} Z^{3/2} (6 - Zr) Zr e^{-Zr/3} \cos\theta
$$

#### **(a) 确定量子数 $n$、$l$ 和 $m$**
1. **主量子数 $n$**：
   类氢原子径向波函数的指数衰减部分固定为 $\exp\left(-\frac{Zr}{n a_0}\right)$。比较给定形式 $e^{-Zr/3}$，立刻得到：
   $$
   n = 3
   $$
2. **角量子数 $l$ 与磁量子数 $m$**：
   波函数的角度部分仅为 $\cos\theta$（不含方位角 $\varphi$），对应球谐函数 $Y_1^0(\theta, \varphi) = \sqrt{\frac{3}{4\pi}}\cos\theta$。因此：
   $$
   l = 1, \quad m = 0
   $$
*(核对：径向节点数为 $n - l - 1 = 3 - 1 - 1 = 1$，恰好对应 $6 - Zr = 0$ 的单一节点，且在原点附近按 $r^l = r^1$ 趋于零。)*

---

#### **(b) 构造具有相同 $n, l$ 但磁量子数为 $m + 1$ 的波函数**
即构造 $(n, l, m+1) = (3, 1, 1)$ 态的波函数。利用角动量升算符 $\hat{L}_+$ 的性质：
$$
\hat{L}_+ |l, m\rangle = \hbar\sqrt{l(l+1) - m(m+1)} |l, m+1\rangle
$$
对于 $l = 1, m = 0$：
$$
\hat{L}_+ \psi_{3,1,0} = \sqrt{2}\hbar \, \psi_{3,1,1} \implies \psi_{3,1,1} = \frac{1}{\sqrt{2}\hbar}\hat{L}_+\psi_{3,1,0}
$$
在球坐标系中，升算符的微分形式为：
$$
\hat{L}_+ = \hbar e^{i\varphi}\left(\frac{\partial}{\partial\theta} + i\cot\theta\frac{\partial}{\partial\varphi}\right)
$$
由于 $\psi(r,\theta)$ 不含 $\varphi$，故 $\frac{\partial\psi}{\partial\varphi} = 0$，作用在角度因子 $\cos\theta$ 上得：
$$
\frac{1}{\sqrt{2}\hbar}\hat{L}_+ \cos\theta = \frac{1}{\sqrt{2}}e^{i\varphi}\frac{\partial(\cos\theta)}{\partial\theta} = -\frac{1}{\sqrt{2}}\sin\theta\, e^{i\varphi}
$$
将其替换原波函数中的 $\cos\theta$，得到归一化的 $(3, 1, 1)$ 态波函数（满足 Condon-Shortley 相位约定）：
$$
\psi_{3,1,1}(r, \theta, \varphi) = -\frac{1}{81\sqrt{\pi}} Z^{3/2} (6 - Zr) Zr e^{-Zr/3} \sin\theta\, e^{i\varphi}
$$

---

#### **(c) 计算 $Z = 1$ 时电子最概然半径 $r_{\text{mp}}$**
取 $Z = 1$（$r$ 仍以 $a_0$ 为单位）。在球壳 $[r, r+dr]$ 内找到电子的**径向概率密度**为：
$$
P(r) = \int_0^\pi \int_0^{2\pi} |\psi(r, \theta)|^2 r^2 \sin\theta\, d\theta\, d\varphi = r^2 |R_{31}(r)|^2 \propto r^4 (6 - r)^2 e^{-2r/3}
$$
为寻找 $P(r)$ 的极大值，对其求导并令导数为零（等价于对 $\ln P(r)$ 求导）：
$$
\frac{d}{dr}\ln P(r) = \frac{4}{r} - \frac{2}{6 - r} - \frac{2}{3} = 0
$$
通分整理（$r \ne 0, 6$）：
$$
12(6 - r) - 6r - 2r(6 - r) = 0 \implies 2r^2 - 30r + 72 = 0 \implies r^2 - 15r + 36 = 0
$$
因式分解：
$$
(r - 3)(r - 12) = 0 \implies r = 3 \quad \text{或} \quad r = 12
$$
注意到 $P(0) = 0$，$P(6) = 0$，$P(\infty) = 0$，所以 $r = 3$ 和 $r = 12$ 分别是内、外两个径向概率峰的极大值点。需要比较两处概率密度的绝对大小：
* 在 $r = 3$ 处：
  $$
  P(3) \propto 3^4 (6 - 3)^2 e^{-2} = 81 \times 9 \times e^{-2} = 729 e^{-2} \approx 98.66
  $$
* 在 $r = 12$ 处：
  $$
  P(12) \propto 12^4 (6 - 12)^2 e^{-8} = 20736 \times 36 \times e^{-8} = 746496 e^{-8} \approx 250.42
  $$
两者之比为：
$$
\frac{P(12)}{P(3)} = \frac{1024}{e^6} \approx 2.54 > 1
$$
因此，全局最大值位于 $r = 12$，故电子的**最概然半径**为：
$$
r_{\text{mp}} = 12 a_0
$$