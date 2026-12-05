以下是这两道含时微扰论（Time-Dependent Perturbation Theory）习题的详细求解过程：

---

### **第 1 题：指数衰减均匀电场中的氢原子跃迁**

#### **1. 确定微扰哈密顿量**
题目明确指出 $\mathbf{E}$ 为**电场强度**（而非电势）。当外加空间均匀、随时间变化的电场 $\mathbf{E}(t)$ 沿 $+z$ 方向时：
$$
\mathbf{E}(t) = \begin{cases} 0, & t < 0 \\ E_0 e^{-t/\tau}\hat{\mathbf{z}}, & t > 0 \end{cases}
$$
氢原子核外电子电荷为 $q = -e$（取 $e > 0$）。电子在电场中所受电场力为 $\mathbf{F} = -e\mathbf{E}(t)$，对应的电势能（即含时微扰势能）为：
$$
H'(t) = -\mathbf{d}\cdot\mathbf{E}(t) = e z E_0 e^{-t/\tau} \quad (t > 0)
$$
当 $t < 0$ 时，$H'(t) = 0$。

---

#### **2. 应用一阶含时微扰论**
初态为氢原子基态 $|i\rangle = |1, 0, 0\rangle$，末态为 $2p$ 态 $|f\rangle = |2, 1, m\rangle$（其中 $m = 0, \pm 1$）。
在一阶微扰近似下，从初态 $|i\rangle$ 跃迁到末态 $|f\rangle$（$f \ne i$）的概率幅为：
$$
c_f^{(1)}(t) = -\frac{i}{\hbar}\int_{-\infty}^{t} \langle f | H'(t') | i \rangle e^{i\omega_{fi} t'} dt'
$$
其中跃迁角频率 $\omega_{fi} = \omega_{21} = \frac{E_2 - E_1}{\hbar}$。利用氢原子能级公式 $E_n = -\frac{\hbar^2}{2m_e a_0^2 n^2}$（$a_0$ 为玻尔半径）：
$$
\omega_{21} = \frac{E_2 - E_1}{\hbar} = \frac{\hbar}{2m_e a_0^2}\left(1 - \frac{1}{4}\right) = \frac{3\hbar}{8m_e a_0^2}
$$
由于 $t' < 0$ 时微扰为零，且题目要求计算 $t \gg \tau$ 时的概率（可取积分上限 $t \to +\infty$）：
$$
c_f^{(1)}(\infty) = -\frac{i e E_0}{\hbar} \langle 2, 1, m | z | 1, 0, 0 \rangle \int_0^\infty e^{(i\omega_{21} - 1/\tau)t'} dt'
$$

先计算时间积分部分：
$$
\int_0^\infty e^{(i\omega_{21} - 1/\tau)t'} dt' = \left[ \frac{e^{(i\omega_{21} - 1/\tau)t'}}{i\omega_{21} - 1/\tau} \right]_0^\infty = \frac{1}{\frac{1}{\tau} - i\omega_{21}} = \frac{\tau}{1 - i\omega_{21}\tau}
$$
其模平方为：
$$
\left| \frac{\tau}{1 - i\omega_{21}\tau} \right|^2 = \frac{\tau^2}{1 + \omega_{21}^2 \tau^2}
$$

---

#### **3. 计算跃迁矩阵元 $\langle 2, 1, m | z | 1, 0, 0 \rangle$**
在球坐标系中，$z = r\cos\theta = r\sqrt{\frac{4\pi}{3}} Y_1^0(\theta, \varphi)$。
氢原子能量本征波函数为 $\psi_{n,l,m}(r, \theta, \varphi) = R_{nl}(r)Y_l^m(\theta, \varphi)$，其中相关的径向波函数和球谐函数为：
* $R_{10}(r) = 2 a_0^{-3/2} e^{-r/a_0}$，$Y_0^0 = \frac{1}{\sqrt{4\pi}}$
* $R_{21}(r) = \frac{1}{2\sqrt{6}} a_0^{-3/2} \left(\frac{r}{a_0}\right) e^{-r/(2a_0)}$

将矩阵元分离为径向积分和角向积分：
$$
\langle 2, 1, m | z | 1, 0, 0 \rangle = \underbrace{\left[ \int_0^\infty r^3 R_{21}^*(r) R_{10}(r)\, dr \right]}_{\text{径向积分 } I_r} \cdot \underbrace{\left[ \int d\Omega\, (Y_1^m)^* \left(\sqrt{\frac{4\pi}{3}} Y_1^0\right) Y_0^0 \right]}_{\text{角向积分 } I_\Omega}
$$

1. **计算角向积分 $I_\Omega$**：
   由于 $Y_0^0 = \frac{1}{\sqrt{4\pi}}$ 以及球谐函数的正交归一性 $\int d\Omega\, (Y_l^m)^* Y_{l'}^{m'} = \delta_{ll'}\delta_{mm'}$：
   $$
   I_\Omega = \sqrt{\frac{4\pi}{3}} \cdot \frac{1}{\sqrt{4\pi}} \int d\Omega\, (Y_1^m)^* Y_1^0 = \frac{1}{\sqrt{3}}\delta_{m,0}
   $$
   **选择定则结论**：当 $m = \pm 1$ 时，$I_\Omega = 0$，即矩阵元严格为零（这也是 $[L_z, z] = 0$ 决定的f选择定则 $\Delta m = 0$）。

2. **计算径向积分 $I_r$**（针对 $m = 0$）：
   $$
   I_r = \int_0^\infty r^3 \left(\frac{1}{2\sqrt{6}a_0^{5/2}} r e^{-r/(2a_0)}\right) \left(\frac{2}{a_0^{3/2}} e^{-r/a_0}\right) dr = \frac{1}{\sqrt{6}a_0^4} \int_0^\infty r^4 e^{-\frac{3r}{2a_0}} dr
   $$
   利用积分公式 $\int_0^\infty r^n e^{-\alpha r} dr = \frac{n!}{\alpha^{n+1}}$（这里 $n = 4$，$\alpha = \frac{3}{2a_0}$）：
   $$
   I_r = \frac{1}{\sqrt{6}a_0^4} \cdot \frac{4!}{\left(\frac{3}{2a_0}\right)^5} = \frac{1}{\sqrt{6}a_0^4} \cdot \frac{24 \times 32 a_0^5}{243} = \frac{128\sqrt{6}}{243}a_0
   $$

3. **总矩阵元**：
   $$
   \langle 2, 1, 0 | z | 1, 0, 0 \rangle = I_r \cdot I_\Omega = \frac{128\sqrt{6}}{243}a_0 \cdot \frac{1}{\sqrt{3}} = \frac{128\sqrt{2}}{243}a_0
   $$
   其模平方为：
   $$
   |\langle 2, 1, 0 | z | 1, 0, 0 \rangle|^2 = \frac{2^{15}}{3^{10}}a_0^2 = \frac{32768}{59049}a_0^2
   $$

---

#### **4. 最终跃迁概率结果**
在 $t \gg \tau$ 时，氢原子处于各 $2p$ 态的概率为：

* **对于 $(n, l, m) = (2, 1, +1)$ 和 $(2, 1, -1)$ 态**：
  $$
  P_{100 \to 21,\pm 1} = 0
  $$

* **对于 $(n, l, m) = (2, 1, 0)$ 态**：
  $$
  P_{100 \to 21, 0} = |c_{210}^{(1)}(\infty)|^2 = \frac{2^{15}}{3^{10}} \left(\frac{e E_0 a_0 \tau}{\hbar}\right)^2 \frac{1}{1 + \omega_{21}^2 \tau^2}
  $$
  （其中 $\omega_{21} = \frac{E_2 - E_1}{\hbar} = \frac{3\hbar}{8 m_e a_0^2}$；若采用 $\frac{32768}{59049}$ 表示系数亦等价。一阶微扰成立条件要求 $P_{100 \to 21, 0} \ll 1$。）

---

---

### **第 2 题：一维粒子在行波脉冲势 $V(t) = A\delta(x - ct)$ 下的跃迁**

#### **1. 物理模型与微扰公式**
设系统原本的定态哈密顿量为 $H_0 = \frac{p^2}{2m} + V_0(x)$，满足定态薛定谔方程 $H_0 |n\rangle = E_n |n\rangle$，对应已知的本征函数 $\langle x | n \rangle = u_n(x)$。

外加含时微扰势为向右（或沿 $x$ 轴）传播的 $\delta$ 脉冲：
$$
V(x, t) = A \delta(x - ct)
$$
在 $t = -\infty$ 时，粒子处于基态 $|i\rangle$（对应能量 $E_i$ 和波函数 $u_i(x)$）。根据**一阶含时微扰论**，在 $t = +\infty$ 时粒子跃迁到某个激发态 $|f\rangle$（对应能量 $E_f$ 和波函数 $u_f(x)$，$f \ne i$）的跃迁概率幅为：
$$
c_f^{(1)}(+\infty) = -\frac{i}{\hbar} \int_{-\infty}^{+\infty} \langle f | V(t) | i \rangle e^{i\omega_{fi} t} dt
$$
其中 $\omega_{fi} = \frac{E_f - E_i}{\hbar}$。

---

#### **2. 矩阵元与时间积分计算**
在坐标表象中展开含时微扰矩阵元 $\langle f | V(t) | i \rangle$：
$$
\langle f | V(t) | i \rangle = \int_{-\infty}^{+\infty} \langle f | x \rangle V(x, t) \langle x | i \rangle\, dx = \int_{-\infty}^{+\infty} u_f^*(x)\, A\delta(x - ct)\, u_i(x)\, dx
$$
利用狄拉克 $\delta$ 函数的筛选性质 $\int f(x)\delta(x - x_0)dx = f(x_0)$，直接得到：
$$
\langle f | V(t) | i \rangle = A\, u_f^*(ct)\, u_i(ct)
$$

将其代回一阶跃迁概率幅积分中：
$$
c_f^{(1)}(+\infty) = -\frac{iA}{\hbar} \int_{-\infty}^{+\infty} u_f^*(ct)\, u_i(ct)\, e^{i\omega_{fi} t}\, dt
$$

作变量替换：令 $x = ct$，则 $t = \frac{x}{c}$，$dt = \frac{dx}{c}$（若考虑 $c$ 可正可负，积分限调换后统一等价于引入 $|c|$）：
$$
c_f^{(1)}(+\infty) = -\frac{iA}{\hbar |c|} \int_{-\infty}^{+\infty} u_f^*(x)\, u_i(x)\, e^{i\frac{\omega_{fi}}{c} x}\, dx
$$

注意到这个积分实际上就是算符 $e^{i\frac{\omega_{fi}}{c}\hat{x}}$ 在初末态之间的矩阵元：
$$
\int_{-\infty}^{+\infty} u_f^*(x)\, u_i(x)\, e^{i\frac{\omega_{fi}}{c} x}\, dx = \langle f | e^{i\frac{E_f - E_i}{\hbar c}\hat{x}} | i \rangle
$$

---

#### **3. 最终跃迁概率**
对跃迁概率幅取模平方，在 $t = +\infty$ 时系统处于激发态 $|f\rangle$ 的跃迁概率为：
$$
P_{i \to f} = |c_f^{(1)}(+\infty)|^2 = \frac{A^2}{\hbar^2 c^2} \left| \int_{-\infty}^{+\infty} u_f^*(x) u_i(x) e^{i\frac{E_f - E_i}{\hbar c}x}\, dx \right|^2
$$
或者用狄拉克符号简写为：
$$
P_{i \to f} = \frac{A^2}{\hbar^2 c^2} \left| \langle f | \exp\left(i\frac{E_f - E_i}{\hbar c}\hat{x}\right) | i \rangle \right|^2
$$

#### **物理意义简析**
* 该公式形式上等价于对粒子施加了一个等效动量转移为 $\Delta p = \frac{E_f - E_i}{c}$ 的平面波微扰；
* 量纲检验：$V(t) = A\delta(x-ct)$ 量纲为能量，故 $A$ 的量纲为 $[\text{能量}\cdot\text{长度}]$，$\frac{A}{\hbar c}$ 恰好为**无量纲数**，因此概率 $P_{i \to f}$ 无量纲；
* 极限行为：当脉冲速度极快（$c \to \infty$）时，相位因子 $e^{i\frac{\omega_{fi}}{c}x} \to 1$，由态正交性 $\int u_f^*(x)u_i(x)dx = 0$，并且前置因子 $\frac{A^2}{\hbar^2 c^2} \to 0$，跃迁概率趋于零（因为极快脉冲扫过粒子时，有效冲量 $\int V(t)dt = A/c \to 0$）。