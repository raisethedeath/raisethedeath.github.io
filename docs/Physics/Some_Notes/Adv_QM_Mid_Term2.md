以下是这份《高等量子力学》期中考试（2025年12月11日）全部五道题目的详细完整解答：

---

### **第 1 题：对称性（宇称、空间转动、时间反演）**

#### **a) 薛定谔方程描述的氢原子是否具有宇称不变性？**
**回答：是的，具有宇称不变性。**
**理由**：
氢原子的哈密顿量为：
$$
\hat{H} = \frac{\hat{\mathbf{p}}^2}{2m} - \frac{e^2}{4\pi\epsilon_0 |\hat{\mathbf{r}}|}
$$
在空间反演（宇称变换 $\hat{\Pi}$）下，位置矢量与动量矢量均反号：
$$
\hat{\Pi}\hat{\mathbf{r}}\hat{\Pi}^\dagger = -\hat{\mathbf{r}}, \quad \hat{\Pi}\hat{\mathbf{p}}\hat{\Pi}^\dagger = -\hat{\mathbf{p}}
$$
因此，径矢模长 $r = |\hat{\mathbf{r}}|$ 与动量平方 $\hat{\mathbf{p}}^2$ 在宇称变换下均保持不变：
$$
\hat{\Pi} r \hat{\Pi}^\dagger = |-\hat{\mathbf{r}}| = r, \quad \hat{\Pi}\hat{\mathbf{p}}^2\hat{\Pi}^\dagger = (-\hat{\mathbf{p}})^2 = \hat{\mathbf{p}}^2
$$
于是有 $\hat{\Pi}\hat{H}\hat{\Pi}^\dagger = \hat{H}$（即 $[\hat{H}, \hat{\Pi}] = 0$），故氢原子体系具有严格的宇称不变性。

---

#### **b) 哈密顿量 $\hat{H} = \alpha\hat{p} + \beta\hat{x}^2$（$\alpha, \beta > 0$ 且为实数）是否具有宇称不变性？**
**回答：不是，不具有宇称不变性。**
**理由**：
在一维宇称变换 $\hat{\Pi}$ 下，位置与动量算符分别满足：
$$
\hat{\Pi}\hat{x}\hat{\Pi}^\dagger = -\hat{x}, \quad \hat{\Pi}\hat{p}\hat{\Pi}^\dagger = -\hat{p}
$$
对哈密顿量施行宇称变换：
$$
\hat{\Pi}\hat{H}\hat{\Pi}^\dagger = \alpha(\hat{\Pi}\hat{p}\hat{\Pi}^\dagger) + \beta(\hat{\Pi}\hat{x}\hat{\Pi}^\dagger)^2 = -\alpha\hat{p} + \beta\hat{x}^2
$$
由于 $\alpha > 0$，显然有 $\hat{\Pi}\hat{H}\hat{\Pi}^\dagger \ne \hat{H}$（即 $[\hat{H}, \hat{\Pi}] \ne 0$）。因为动量算符 $\hat{p}$ 是宇称奇算符，而 $\hat{x}^2$ 是宇称偶算符，线性项破坏了空间反演对称性。

---

#### **c) 写出对三维波函数执行空间转动变换的幺正算符**
在三维空间中，将波函数绕单位方向矢量 $\hat{\mathbf{n}}$ 转动角度 $\phi$（主动转动）的幺正算符为：
$$
\hat{U}_R(\hat{\mathbf{n}}, \phi) = \exp\left(-\frac{i}{\hbar}\phi\,\hat{\mathbf{n}}\cdot\hat{\mathbf{L}}\right)
$$
其中 $\hat{\mathbf{L}} = \hat{\mathbf{r}} \times \hat{\mathbf{p}}$ 为三维轨道角动量算符（它是空间转动的生成元）。
* **幺正性验证**：由于角动量算符是厄米算符（$\hat{\mathbf{L}}^\dagger = \hat{\mathbf{L}}$），且转动角 $\phi \in \mathbb{R}$，故：
  $$
  \hat{U}_R^\dagger = \exp\left(\frac{i}{\hbar}\phi\,\hat{\mathbf{n}}\cdot\hat{\mathbf{L}}\right) = \hat{U}_R^{-1}
  $$
* *(注：若波函数包含自旋自由度，即旋量波函数，则生成元需推广为总角动量 $\hat{\mathbf{J}} = \hat{\mathbf{L}} + \hat{\mathbf{S}}$，转动算符为 $\hat{U}_R = \exp\left(-\frac{i}{\hbar}\phi\,\hat{\mathbf{n}}\cdot\hat{\mathbf{J}}\right)$。)*

---

#### **d) 哈密顿量 $\hat{H} = \alpha\hat{p}$（$\alpha \in \mathbb{R}$）是否具有时间反演不变性？**
**回答：不是（当 $\alpha \ne 0$ 时），不具有时间反演不变性。**
**理由**：
时间反演算符 $\hat{\Theta}$ 是**反幺正算符**（anti-unitary operator），在无自旋坐标表象中表现为复共轭算符 $\hat{\Theta} = \hat{K}$。在其作用下：
* 对实常数 $\alpha \in \mathbb{R}$：$\hat{\Theta}\alpha\hat{\Theta}^{-1} = \alpha^* = \alpha$；
* 对动量算符 $\hat{p} = -i\hbar\frac{d}{dx}$：$\hat{\Theta}\hat{p}\hat{\Theta}^{-1} = -\hat{p}$。

因此，哈密顿量在时间反演下变换为：
$$
\hat{\Theta}\hat{H}\hat{\Theta}^{-1} = \hat{\Theta}(\alpha\hat{p})\hat{\Theta}^{-1} = -\alpha\hat{p} = -\hat{H} \ne \hat{H} \quad (\alpha \ne 0)
$$
因此该哈密顿量不具有时间反演不变性（仅当平庸情况 $\alpha = 0$ 时不变）。

---

### **第 2 题：$\delta$ 势阱强度变化（突变近似与绝热近似）**

#### **初态与末态势阱的基态波函数**
对于吸引 $\delta$ 势 $V(x) = -\alpha\delta(x)$（$\alpha > 0$），其存在唯一的束缚态（基态），能量和归一化波函数为：
$$
E_0 = -\frac{m\alpha^2}{2\hbar^2}, \quad \psi_\alpha(x) = \sqrt{\kappa}e^{-\kappa|x|} \quad \left(\kappa = \frac{m\alpha}{\hbar^2}\right)
$$
当势阱强度变为 $\tilde{\alpha} > 0$ 时，新势阱 $\tilde{V}(x) = -\tilde{\alpha}\delta(x)$ 的基态能量和归一化波函数为：
$$
\tilde{E}_0 = -\frac{m\tilde{\alpha}^2}{2\hbar^2}, \quad \tilde{\psi}_{\tilde{\alpha}}(x) = \sqrt{\tilde{\kappa}}e^{-\tilde{\kappa}|x|} \quad \left(\tilde{\kappa} = \frac{m\tilde{\alpha}}{\hbar^2}\right)
$$

---

#### **a) 突变过程（$\alpha \to \tilde{\alpha}$ 瞬间完成）**
根据量子力学的**突变近似（Sudden Approximation）**，在极短的时间内（$t_f \to 0$），体系波函数来不及发生演化，仍保持在变化前的初始波函数 $\psi_\alpha(x)$。
此时测量系统处于新哈密顿量基态 $\tilde{\psi}_{\tilde{\alpha}}(x)$ 的概率幅为两波函数的交叠积分：
$$
c = \langle \tilde{\psi}_{\tilde{\alpha}} | \psi_\alpha \rangle = \int_{-\infty}^{+\infty} \sqrt{\tilde{\kappa}}e^{-\tilde{\kappa}|x|}\cdot \sqrt{\kappa}e^{-\kappa|x|}\,dx = 2\sqrt{\kappa\tilde{\kappa}}\int_0^\infty e^{-(\kappa + \tilde{\kappa})x}\,dx = \frac{2\sqrt{\kappa\tilde{\kappa}}}{\kappa + \tilde{\kappa}}
$$
将 $\kappa = \frac{m\alpha}{\hbar^2}$ 和 $\tilde{\kappa} = \frac{m\tilde{\alpha}}{\hbar^2}$ 代入，消去公因子 $\frac{m}{\hbar^2}$：
$$
c = \frac{2\sqrt{\alpha\tilde{\alpha}}}{\alpha + \tilde{\alpha}}
$$
故粒子仍留在新基态的概率为：
$$
P_{\text{sudden}} = |c|^2 = \frac{4\alpha\tilde{\alpha}}{(\alpha + \tilde{\alpha})^2}
$$

---

#### **b) 极缓慢变化过程（绝热近似）**
**回答：概率为 $P_{\text{adiabatic}} = 1$。**
**理由**：
根据量子力学的**绝热定理（Adiabatic Theorem）**：若哈密顿量 $\hat{H}(t)$ 随时间的变化非常缓慢，即演化时间 $t_f$ 远大于体系的特征跃迁时间 $\tau \sim \frac{\hbar}{\Delta E}$（其中 $\Delta E$ 是基态与激发态之间的能隙），且在演化过程中基态始终保持非简并、不与其他能级发生交叉（level crossing），则最初处于瞬时基态的系统将在整个演化过程中始终停留在瞬时基态上。

在本题中：
* 当参数从 $\alpha > 0$ 连续缓慢变化到 $\tilde{\alpha} > 0$ 时，只要保持 $\alpha(t) > 0$，体系就始终存在一个唯一的、非简并的束缚基态 $E_0(t) = -\frac{m\alpha(t)^2}{2\hbar^2} < 0$；
* 该基态与连续谱激发态（$E \ge 0$）之间始终存在有限的能量间隙 $\Delta E(t) = |E_0(t)| > 0$，不发生能级简并或交叉。

因此，在极缓慢变化的绝热极限下，粒子保持在新势阱基态的概率为 $1$。

---

### **第 3 题：受 $\alpha m\omega^2 xy$ 微扰的二维谐振子基态能量**

未微扰哈密顿量为二维各向同性谐振子：
$$
\hat{H}_0 = \frac{\hat{p}_x^2 + \hat{p}_y^2}{2m} + \frac{1}{2}m\omega^2(\hat{x}^2 + \hat{y}^2)
$$
微扰势为：
$$
\hat{H}' = \alpha m\omega^2 \hat{x}\hat{y} \quad (\alpha \ll 1)
$$

1. **未微扰基态及其能量**：
   基态 $|0, 0\rangle = |0\rangle_x \otimes |0\rangle_y$ 是**非简并**的，其未微扰能量为：
   $$
   E_{0,0}^{(0)} = \frac{1}{2}\hbar\omega + \frac{1}{2}\hbar\omega = \hbar\omega
   $$

2. **一阶微扰修正**：
   根据非简并定态微扰论，能量的 $\alpha$ 一阶修正为：
   $$
   E_{0,0}^{(1)} = \langle 0, 0 | \hat{H}' | 0, 0 \rangle = \alpha m\omega^2 \langle 0 | \hat{x} | 0 \rangle_x \langle 0 | \hat{y} | 0 \rangle_y
   $$
   由于一维谐振子基态波函数 $\psi_0(x)$ 是偶函数，而位置算符 $\hat{x}$ 是奇函数（也可直接由产生湮灭算符 $\hat{x} \propto \hat{a}_x + \hat{a}_x^\dagger$ 看出），有：
   $$
   \langle 0 | \hat{x} | 0 \rangle_x = 0, \quad \langle 0 | \hat{y} | 0 \rangle_y = 0
   $$
   因此一阶修正严格为零：
   $$
   E_{0,0}^{(1)} = 0
   $$

**结论**：精确到 $\alpha$ 的一阶项，组合体系 $(\hat{H} + \hat{H}')$ 的基态能量为：
$$
E_0 = \hbar\omega + \mathcal{O}(\alpha^2) \approx \hbar\omega
$$
*(注：通过旋转坐标 $u = \frac{x+y}{\sqrt{2}}, v = \frac{x-y}{\sqrt{2}}$ 可求得该体系的精确基态能量为 $E_0^{\text{exact}} = \frac{1}{2}\hbar\omega(\sqrt{1+\alpha} + \sqrt{1-\alpha}) = \hbar\omega - \frac{1}{8}\alpha^2\hbar\omega + \dots$，确实不含 $\alpha$ 的一次项，验证了微扰论的正确性。)*

---

### **第 4 题：氢原子的相对论微扰修正与 $n=2$ 能级的自旋-轨道耦合劈裂**

#### **1. 列举精细结构的全部相对论微扰修正项**
由狄拉克方程作非相对论极限展开（Foldy-Wouthuysen 变换至 $\mathcal{O}(v^2/c^2)$ 阶），氢原子的精细结构由以下**三项**相对论修正共同产生：
1. **相对论动能修正项**：
   $$
   \hat{H}'_{\text{kin}} = -\frac{\hat{\mathbf{p}}^4}{8m^3 c^2}
   $$
2. **自旋-轨道耦合项（Spin-Orbit Coupling）**：
   $$
   \hat{H}'_{\text{SO}} = \frac{1}{2m^2 c^2}\frac{1}{r}\frac{dV}{dr}\,\hat{\mathbf{L}}\cdot\hat{\mathbf{S}} = \frac{1}{2m^2 c^2}\frac{e^2}{4\pi\epsilon r^3}\,\hat{\mathbf{L}}\cdot\hat{\mathbf{S}}
   $$
3. **达尔文项（Darwin Term）**（来源于电子的相对论颤动 Zitterbewegung）：
   $$
   \hat{H}'_{\text{D}} = \frac{\hbar^2}{8m^2 c^2}\nabla^2 V(r) = \frac{\hbar^2 e^2}{8m^2 c^2 \epsilon}\delta^{(3)}(\mathbf{r})
   $$

---

#### **2. 显式计算 $\hat{H}' = \frac{1}{2m^2 c^2}\frac{e^2}{4\pi\epsilon r^3}\hat{\mathbf{L}}\cdot\hat{\mathbf{S}}$ 对 $n=2$ 能级造成的劈裂**

对于 $n = 2$ 能级，轨道角动量可取 $l = 0$（$2s$ 态）和 $l = 1$（$2p$ 态），电子自旋 $s = \frac{1}{2}$。
引入总角动量算符 $\hat{\mathbf{J}} = \hat{\mathbf{L}} + \hat{\mathbf{S}}$，则：
$$
\hat{\mathbf{L}}\cdot\hat{\mathbf{S}} = \frac{1}{2}\left(\hat{\mathbf{J}}^2 - \hat{\mathbf{L}}^2 - \hat{\mathbf{S}}^2\right)
$$
在耦合表象 $|n, l, s; j, m_j\rangle$ 中，$\hat{H}'$ 是完全对角的，简并微扰能量修正直接由期望值给出：
$$
\Delta E_{\text{SO}} = \frac{e^2}{8\pi\epsilon m^2 c^2} \langle r^{-3} \rangle_{n,l} \cdot \frac{\hbar^2}{2}\left[ j(j+1) - l(l+1) - \frac{3}{4} \right]
$$

分两种 $l$ 取值计算：

1. **对于 $2s$ 态（$l = 0, j = \frac{1}{2}$）**：
   因为 $l = 0$ 时轨道角动量本征值为零（$\hat{\mathbf{L}}|l=0\rangle = 0$），自旋-轨道耦合能移严格为零：
   $$
   \Delta E_{\text{SO}}(2s_{1/2}) = 0
   $$

2. **对于 $2p$ 态（$l = 1$）**：
   总角动量量子数可取 $j = \frac{3}{2}$ 和 $j = \frac{1}{2}$。
   首先计算 $2p$ 态的 $\langle r^{-3} \rangle_{2,1}$。利用氢原子径向波函数 $R_{21}(r) = \frac{1}{2\sqrt{6}a_0^{3/2}}\left(\frac{r}{a_0}\right)e^{-r/(2a_0)}$（其中玻尔半径 $a_0 = \frac{4\pi\epsilon\hbar^2}{me^2}$）：
   $$
   \langle r^{-3} \rangle_{2,1} = \int_0^\infty r^2 \cdot r^{-3} |R_{21}(r)|^2 dr = \frac{1}{24a_0^5}\int_0^\infty r e^{-r/a_0} dr = \frac{1}{24a_0^5}(a_0^2) = \frac{1}{24a_0^3}
   $$
   分别计算两个 $j$ 态的 $\langle \hat{\mathbf{L}}\cdot\hat{\mathbf{S}} \rangle$：
   * **$2p_{3/2}$ 态（$j = \frac{3}{2}$）**：
     $$
     \langle \hat{\mathbf{L}}\cdot\hat{\mathbf{S}} \rangle_{3/2} = \frac{\hbar^2}{2}\left(\frac{3}{2}\cdot\frac{5}{2} - 1\cdot 2 - \frac{3}{4}\right) = +\frac{\hbar^2}{2}
     $$
     代入能量移动公式：
     $$
     \Delta E_{\text{SO}}(2p_{3/2}) = \frac{e^2}{8\pi\epsilon m^2 c^2}\cdot \frac{1}{24a_0^3} \cdot \frac{\hbar^2}{2} = \frac{e^2 \hbar^2}{384\pi\epsilon m^2 c^2 a_0^3}
     $$
   * **$2p_{1/2}$ 态（$j = \frac{1}{2}$）**：
     $$
     \langle \hat{\mathbf{L}}\cdot\hat{\mathbf{S}} \rangle_{1/2} = \frac{\hbar^2}{2}\left(\frac{1}{2}\cdot\frac{3}{2} - 1\cdot 2 - \frac{3}{4}\right) = -\hbar^2
     $$
     代入能量移动公式：
     $$
     \Delta E_{\text{SO}}(2p_{1/2}) = \frac{e^2}{8\pi\epsilon m^2 c^2}\cdot \frac{1}{24a_0^3} \cdot (-\hbar^2) = -\frac{e^2 \hbar^2}{192\pi\epsilon m^2 c^2 a_0^3}
     $$

   利用精细结构常数 $\alpha_{\text{fs}} = \frac{e^2}{4\pi\epsilon\hbar c}$ 及关系 $\frac{\hbar}{mca_0} = \alpha_{\text{fs}}$、$E_2 = -\frac{1}{8}mc^2\alpha_{\text{fs}}^2$，上述结果可简洁地表示为：
   * $\Delta E_{\text{SO}}(2p_{3/2}) = +\dfrac{1}{96} m c^2 \alpha_{\text{fs}}^4 = \dfrac{1}{12}|E_2|\alpha_{\text{fs}}^2$
   * $\Delta E_{\text{SO}}(2p_{1/2}) = -\dfrac{1}{48} m c^2 \alpha_{\text{fs}}^4 = -\dfrac{1}{6}|E_2|\alpha_{\text{fs}}^2$
   * $\Delta E_{\text{SO}}(2s_{1/2}) = 0$

   因此，自旋-轨道耦合使 $2p$ 能级劈裂为两支（$2p_{3/2}$ 向上，$2p_{1/2}$ 向下），其**能级劈裂间距**为：
   $$
   \delta E = \Delta E_{\text{SO}}(2p_{3/2}) - \Delta E_{\text{SO}}(2p_{1/2}) = \frac{e^2\hbar^2}{128\pi\epsilon m^2 c^2 a_0^3} = \frac{1}{32} m c^2 \alpha_{\text{fs}}^4 = \frac{1}{4}|E_2|\alpha_{\text{fs}}^2
   $$

---

### **第 5 题：受 $\frac{1}{2}m\omega^2 a \hat{x}^4$ 微扰的一维谐振子能级**

一维谐振子的未微扰哈密顿量为 $\hat{H}_0$，本征态 $|n\rangle$ 为非简并态，未微扰本征值为：
$$
E_n^{(0)} = \hbar\omega\left(n + \frac{1}{2}\right), \quad n \in \mathbb{N} = \{0, 1, 2, \dots\}
$$
微扰算符为：
$$
\hat{H}_{\text{pert}} = \frac{1}{2}m\omega^2 a \hat{x}^4 \quad (a > 0)
$$

1. **用产生、湮灭算符计算 $\langle n | \hat{x}^4 | n \rangle$**：
   位置算符 $\hat{x} = \sqrt{\frac{\hbar}{2m\omega}}(\hat{a} + \hat{a}^\dagger)$，故：
   $$
   \hat{x}^2 = \frac{\hbar}{2m\omega}\left(\hat{a}^2 + \hat{a}\hat{a}^\dagger + \hat{a}^\dagger\hat{a} + (\hat{a}^\dagger)^2\right)
   $$
   将 $\hat{x}^2$ 作用在态 $|n\rangle$ 上：
   $$
   \hat{x}^2 |n\rangle = \frac{\hbar}{2m\omega}\left[ \sqrt{n(n-1)}|n-2\rangle + (2n + 1)|n\rangle + \sqrt{(n+1)(n+2)}|n+2\rangle \right]
   $$
   由于 $|n-2\rangle$、$|n\rangle$、$|n+2\rangle$ 彼此正交归一，直接计算 $\langle n|\hat{x}^4|n\rangle = \|\hat{x}^2|n\rangle\|^2$：
   $$
   \begin{aligned}
   \langle n | \hat{x}^4 | n \rangle &= \left(\frac{\hbar}{2m\omega}\right)^2 \left[ n(n-1) + (2n + 1)^2 + (n+1)(n+2) \right] \\
   &= \frac{\hbar^2}{4m^2\omega^2}\left[ (n^2 - n) + (4n^2 + 4n + 1) + (n^2 + 3n + 2) \right] \\
   &= \frac{\hbar^2}{4m^2\omega^2}(6n^2 + 6n + 3) = \frac{3\hbar^2}{4m^2\omega^2}(2n^2 + 2n + 1)
   \end{aligned}
   $$

2. **计算一阶微扰修正 $E_n^{(1)}$**：
   $$
   E_n^{(1)} = \langle n | \hat{H}_{\text{pert}} | n \rangle = \frac{1}{2}m\omega^2 a \cdot \frac{3\hbar^2}{4m^2\omega^2}(2n^2 + 2n + 1) = \frac{3a\hbar^2}{8m}(2n^2 + 2n + 1)
   $$
   *(注：系数 $a$ 的量纲为 $[\text{长度}]^{-2}$，因此 $\frac{a\hbar^2}{m}$ 恰好具有能量量纲，且一阶能量修正与 $\omega$ 无关。)*

3. **总能级本征值（一阶定态微扰近似）**：
   $$
   E_n = E_n^{(0)} + E_n^{(1)} = \hbar\omega\left(n + \frac{1}{2}\right) + \frac{3a\hbar^2}{8m}(2n^2 + 2n + 1), \quad n \in \mathbb{N}
   $$
   *(或写成等效对称形式 $E_n = \hbar\omega\left(n + \frac{1}{2}\right) + \frac{3a\hbar^2}{4m}\left[\left(n+\frac{1}{2}\right)^2 + \frac{1}{4}\right]$。)*