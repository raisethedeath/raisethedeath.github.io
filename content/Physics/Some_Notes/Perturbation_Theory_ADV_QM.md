以下是这两道量子力学近似方法（变分法与微扰论）习题的详细求解过程：

---

### **第 1 题：利用变分法求解四次势 $V(x) = \lambda x^4$ 的基态能量**

#### **1. 选取试探波函数**
体系哈密顿量为：
$$
\hat{H} = -\frac{\hbar^2}{2m}\frac{d^2}{dx^2} + \lambda x^4 \quad (\lambda > 0)
$$
由于势能 $V(x) = \lambda x^4$ 是偶函数且为单势阱，基态波函数应是无节点、在无穷远处指数衰减的偶函数。我们选取高斯型试探波函数（以 $\alpha > 0$ 为变分参数）：
$$
\psi_\alpha(x) = \left(\frac{\alpha}{\pi}\right)^{1/4} e^{-\frac{\alpha}{2}x^2}
$$
验证归一化：
$$
\int_{-\infty}^{+\infty} |\psi_\alpha(x)|^2 dx = \sqrt{\frac{\alpha}{\pi}} \int_{-\infty}^{+\infty} e^{-\alpha x^2} dx = \sqrt{\frac{\alpha}{\pi}} \cdot \sqrt{\frac{\pi}{\alpha}} = 1
$$

---

#### **2. 计算能量期望值 $E(\alpha) = \langle \psi_\alpha | \hat{H} | \psi_\alpha \rangle$**

1. **动能期望值 $\langle T \rangle$**：
   对试探波函数求二阶导数：
   $$
   \psi_\alpha''(x) = \left(\alpha^2 x^2 - \alpha\right)\psi_\alpha(x)
   $$
   利用高斯积分 $\langle x^2 \rangle = \sqrt{\frac{\alpha}{\pi}}\int_{-\infty}^{+\infty} x^2 e^{-\alpha x^2} dx = \frac{1}{2\alpha}$：
   $$
   \langle T \rangle = -\frac{\hbar^2}{2m}\int_{-\infty}^{+\infty} \psi_\alpha^*(x)\psi_\alpha''(x)dx = \frac{\hbar^2}{2m}\left(\alpha - \alpha^2\langle x^2 \rangle\right) = \frac{\hbar^2}{2m}\left(\alpha - \frac{\alpha}{2}\right) = \frac{\hbar^2 \alpha}{4m}
   $$

2. **势能期望值 $\langle V \rangle$**：
   利用四阶高斯矩 $\int_{-\infty}^{+\infty} x^4 e^{-\alpha x^2} dx = \frac{3\sqrt{\pi}}{4\alpha^{5/2}}$：
   $$
   \langle V \rangle = \lambda \langle x^4 \rangle = \lambda \sqrt{\frac{\alpha}{\pi}} \cdot \frac{3\sqrt{\pi}}{4\alpha^{5/2}} = \frac{3\lambda}{4\alpha^2}
   $$

3. **总变分能量泛函**：
   $$
   E(\alpha) = \frac{\hbar^2 \alpha}{4m} + \frac{3\lambda}{4\alpha^2}
   $$

---

#### **3. 变分极值求解**
对参数 $\alpha$ 求导并令其为零：
$$
\frac{dE(\alpha)}{d\alpha} = \frac{\hbar^2}{4m} - \frac{3\lambda}{2\alpha^3} = 0 \implies \alpha_0^3 = \frac{6m\lambda}{\hbar^2}
$$
由题设定义 $k = \frac{2m\lambda}{\hbar^2}$，故：
$$
\alpha_0^3 = 3k \implies \alpha_0 = (3k)^{1/3}
$$
二阶导数 $\frac{d^2E}{d\alpha^2} = \frac{9\lambda}{2\alpha^4} > 0$，确认为极小值。

将 $\alpha_0 = (3k)^{1/3}$ 及 $\lambda = \frac{\hbar^2 k}{2m}$ 代回能量表达式：
$$
E_{\min} = E(\alpha_0) = \frac{\hbar^2}{4m}(3k)^{1/3} + \frac{3}{4}\left(\frac{\hbar^2 k}{2m}\right)(3k)^{-2/3}
$$
整理提取公因子 $\frac{\hbar^2}{2m}k^{1/3}$：
$$
E_{\min} = \frac{\hbar^2}{2m}k^{1/3}\left(\frac{3^{1/3}}{2} + \frac{3}{4\cdot 3^{2/3}}\right) = \frac{\hbar^2}{2m}k^{1/3}\left(\frac{3^{1/3}}{2} + \frac{3^{1/3}}{4}\right) = \frac{3^{4/3}}{4}\frac{\hbar^2}{2m}k^{1/3}
$$

---

#### **4. 误差检验**
计算系数数值：
$$
\frac{3^{4/3}}{4} = \frac{3 \times 3^{1/3}}{4} \approx \frac{3 \times 1.44225}{4} \approx 1.0817
$$
即变分所得基态能量近似值为：
$$
E_{\text{var}} \approx 1.082 \frac{\hbar^2}{2m}k^{1/3}
$$
与精确值 $E_0 \approx 1.06 \frac{\hbar^2}{2m}k^{1/3}$ 比较，相对偏差为：
$$
\frac{E_{\text{var}} - E_0}{E_0} \approx \frac{1.0817 - 1.06}{1.06} \approx 2.05\% < 5\%
$$
**结论**：高斯试探波函数得到的能量满足偏差不超过 $5\%$ 的要求。

---

---

### **第 2 题：一维吸引 $\delta$ 势阱中的无自旋电子在弱电场下的基态变化及适用条件**

#### **1. 无微扰体系的基态**
未加电场时，一维吸引 $\delta$ 势阱的哈密顿量为：
$$
\hat{H}_0 = -\frac{\hbar^2}{2m}\frac{d^2}{dx^2} - \alpha\delta(x) \quad (\alpha > 0)
$$
该势阱仅存在**唯一一个束缚态**（即基态），其能级和归一化波函数为：
$$
E_0 = -\frac{m\alpha^2}{2\hbar^2} = -\frac{\hbar^2 \kappa^2}{2m}, \quad \psi_0(x) = \sqrt{\kappa} e^{-\kappa |x|} \quad \left(\text{其中 } \kappa = \frac{m\alpha}{\hbar^2}\right)
$$
其余所有本征态均为能量 $E_k = \frac{\hbar^2 k^2}{2m} > 0$ 的连续散射态。

---

#### **2. 微扰哈密顿量与一阶近似**
电子电荷为 $q = -e$（$e > 0$），在匀强弱电场 $E > 0$ 下的电势能（微扰势）为：
$$
\hat{H}' = -qEx = eEx
$$
* **能量的一阶修正**：
  由于 $\psi_0(x)$ 是偶函数，而 $\hat{H}' = eEx$ 是奇函数：
  $$
  E_0^{(1)} = \langle \psi_0 | \hat{H}' | \psi_0 \rangle = eE \int_{-\infty}^{+\infty} x |\psi_0(x)|^2 dx = 0
  $$
  因此，**能量的第一个非平庸（non-trivial）修正出现在二阶**（二次斯塔克效应）；而**波函数的第一个非平庸修正出现在一阶**。下面分别求出一阶波函数修正 $\psi_0^{(1)}(x)$ 与二阶能量修正 $E_0^{(2)}$。

---

#### **3. 求解基态波函数的一阶修正 $\psi_0^{(1)}(x)$（Dalgarno-Lewis 方法）**
根据一阶定态微扰方程：
$$
(\hat{H}_0 - E_0)\psi_0^{(1)}(x) = -(\hat{H}' - E_0^{(1)})\psi_0(x) = -eEx\psi_0(x)
$$
代入 $\hat{H}_0$ 和 $E_0$：
$$
\left(-\frac{\hbar^2}{2m}\frac{d^2}{dx^2} - \alpha\delta(x) + \frac{\hbar^2\kappa^2}{2m}\right)\psi_0^{(1)}(x) = -eEx\sqrt{\kappa}e^{-\kappa|x|}
$$
由于右端项 $-eEx\psi_0(x)$ 是奇函数，而 $\hat{H}_0 - E_0$ 保持宇称不变，因此 $\psi_0^{(1)}(x)$ 必为**奇函数**。
奇函数且在原点连续要求：
$$
\psi_0^{(1)}(0) = 0
$$
这就意味着 $\delta(x)\psi_0^{(1)}(x) = 0$，原点处的 $\delta$ 势对一阶波函数不产生影响，且一阶导数在 $x=0$ 处连续。

在 $x > 0$ 区域，方程简化为：
$$
\left(\frac{d^2}{dx^2} - \kappa^2\right)\psi_0^{(1)}(x) = \frac{2meE}{\hbar^2}\sqrt{\kappa}x e^{-\kappa x}
$$
设满足 $\psi_0^{(1)}(0) = 0$ 的特解形式为 $\psi_0^{(1)}(x) = (Ax^2 + Bx)e^{-\kappa x}$（$x > 0$）。代入左边得：
$$
\left(\frac{d^2}{dx^2} - \kappa^2\right)\left[(Ax^2 + Bx)e^{-\kappa x}\right] = \left[-4\kappa Ax + (2A - 2\kappa B)\right]e^{-\kappa x}
$$
对比等式两边 $x e^{-\kappa x}$ 和 $e^{-\kappa x}$ 的系数：
$$
\begin{cases}
-4\kappa A = \dfrac{2meE}{\hbar^2}\sqrt{\kappa} \implies A = -\dfrac{meE}{2\hbar^2\sqrt{\kappa}} \\[8pt]
2A - 2\kappa B = 0 \implies B = \dfrac{A}{\kappa} = -\dfrac{meE}{2\hbar^2\kappa^{3/2}}
\end{cases}
$$
利用奇函数性质将解延拓到全空间 $x \in \mathbb{R}$（注意此时自动满足正交条件 $\langle \psi_0 | \psi_0^{(1)} \rangle = 0$），得到**基态波函数的一阶变化**：
$$
\psi_0^{(1)}(x) = -\frac{meE}{2\hbar^2\kappa^{3/2}} \, x(1 + \kappa|x|) e^{-\kappa|x|}
$$
（将 $\kappa = \frac{m\alpha}{\hbar^2}$ 代入，前系数也可写为 $-\frac{eE\hbar}{2\sqrt{m}\alpha^{3/2}}$。）

---

#### **4. 求解基态能量的二阶修正 $E_0^{(2)}$**
利用一阶修正波函数，基态能量的二阶微扰修正（即首个非平庸能量变化）为：
$$
E_0^{(2)} = \langle \psi_0 | \hat{H}' | \psi_0^{(1)} \rangle = \int_{-\infty}^{+\infty} \psi_0^*(x) (eEx) \psi_0^{(1)}(x) dx
$$
利用被积函数的偶对称性：
$$
E_0^{(2)} = 2\int_0^\infty \left(\sqrt{\kappa}e^{-\kappa x}\right) (eEx) \left[-\frac{meE}{2\hbar^2\kappa^{3/2}}x(1 + \kappa x)e^{-\kappa x}\right] dx = -\frac{me^2 E^2}{\hbar^2\kappa}\int_0^\infty \left(x^2 + \kappa x^3\right)e^{-2\kappa x}dx
$$
使用积分公式 $\int_0^\infty x^n e^{-2\kappa x} dx = \frac{n!}{(2\kappa)^{n+1}}$：
$$
\int_0^\infty x^2 e^{-2\kappa x} dx = \frac{2}{8\kappa^3} = \frac{1}{4\kappa^3}, \quad \int_0^\infty \kappa x^3 e^{-2\kappa x} dx = \kappa \cdot \frac{6}{16\kappa^4} = \frac{3}{8\kappa^3}
$$
相加得 $\frac{1}{4\kappa^3} + \frac{3}{8\kappa^3} = \frac{5}{8\kappa^3}$，故：
$$
\Delta E_0 \approx E_0^{(2)} = -\frac{5}{8}\frac{me^2 E^2}{\hbar^2 \kappa^4} = -\frac{5}{8}\frac{e^2 E^2 \hbar^6}{m^3 \alpha^4}
$$
*(注：此结果亦可直接通过对连续谱奇宇称散射态 $\psi_k(x) = \frac{1}{\sqrt{\pi}}\sin(kx)$ 做二阶微扰积分 $\int_0^\infty \frac{|\langle \psi_k|eEx|\psi_0\rangle|^2}{E_0 - E_k}dk$ 严格得到，结果完全一致。)*

---

#### **5. 微扰计算的有效电场范围（$E$ 的上限估计）**
外加电场使总势能 $V(x) = -\alpha\delta(x) + eEx$ 在 $x \to -\infty$ 处趋向 $-\infty$，严格来说不存在真正的束缚态，而是存在通过势垒的量子隧穿（场致电离）。微扰计算有效的核心条件是**微扰足够弱、势垒足够宽以至于粒子在束缚尺度内来不及电离**，从以下三个等价角度均可给出相同的数量级上限：

1. **能量修正判据**：要求二阶能量修正远小于未扰基态结合能 $|E_0|$：
   $$
   |E_0^{(2)}| \ll |E_0| \implies \frac{5}{8}\frac{e^2 E^2 \hbar^6}{m^3 \alpha^4} \ll \frac{m\alpha^2}{2\hbar^2} \implies E \ll \sqrt{\frac{4}{5}}\frac{m^2 \alpha^3}{e\hbar^4}
   $$
2. **波函数修正判据**：要求一阶修正波函数的模平方远小于 $1$：
   $$
   \|\psi_0^{(1)}\|^2 = \int_{-\infty}^{+\infty} |\psi_0^{(1)}(x)|^2 dx = \frac{7}{8}\frac{m^2 e^2 E^2}{\hbar^4 \kappa^6} \ll 1 \implies E \ll \sqrt{\frac{8}{7}}\frac{m^2 \alpha^3}{e\hbar^4}
   $$
3. **物理图像（隧穿势垒尺度判据）**：
   基态波函数的特征扩展宽度为 $a \sim \frac{1}{\kappa} = \frac{\hbar^2}{m\alpha}$。电场在特征宽度 $a$ 上产生的电势能降落 $eEa$ 必须远小于束缚能 $|E_0|$（等价于 WKB 隧穿指数因子 $\frac{2\hbar^2\kappa^3}{3meE} \gg 1$）：
   $$
   eE \cdot \frac{1}{\kappa} \ll |E_0| \implies E \ll \frac{\kappa |E_0|}{e} = \frac{m^2 \alpha^3}{2e\hbar^4}
   $$

**总结有效范围**：微扰计算大致适用于电场强度满足以下范围时：
$$
E \ll \frac{m^2 \alpha^3}{e\hbar^4} \quad \left(\text{或写成 } E \lesssim \frac{m^2 \alpha^3}{2e\hbar^4}\right)
$$