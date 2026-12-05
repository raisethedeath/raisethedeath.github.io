这里是第七次作业中四道大题的逐题详细解析与严格证明。

---

# 1. Feynman 传播子的动量空间表示

### (1) 标量场 Feynman 传播子：
$$\langle 0|T[\phi(x)\phi(y)]|0\rangle = \int \frac{\mathrm{d}^4k}{(2\pi)^4} \frac{i}{k^2 - m^2 + i\epsilon} e^{-ik\cdot(x-y)}$$

**证明**：
时间编序算符定义为：
$$\langle 0|T[\phi(x)\phi(y)]|0\rangle = \theta(x^0 - y^0)\langle 0|\phi(x)\phi(y)|0\rangle + \theta(y^0 - x^0)\langle 0|\phi(y)\phi(x)|0\rangle$$
利用标量场的平面波展开，两点关联函数为：
$$\langle 0|\phi(x)\phi(y)|0\rangle = \int \frac{\mathrm{d}^3k}{(2\pi)^3 2\omega_{\boldsymbol{k}}} e^{-ik\cdot(x-y)} \quad (k^0 = \omega_{\boldsymbol{k}} = \sqrt{|\boldsymbol{k}|^2+m^2})$$
$$\langle 0|\phi(y)\phi(x)|0\rangle = \int \frac{\mathrm{d}^3k}{(2\pi)^3 2\omega_{\boldsymbol{k}}} e^{ik\cdot(x-y)} \xrightarrow{\boldsymbol{k}\to -\boldsymbol{k}} \int \frac{\mathrm{d}^3k}{(2\pi)^3 2\omega_{\boldsymbol{k}}} e^{i\omega_{\boldsymbol{k}}(x^0-y^0) - i\boldsymbol{k}\cdot(\boldsymbol{x}-\boldsymbol{y})}$$

考虑四维复围道积分：
$$I \equiv \int \frac{\mathrm{d}^4k}{(2\pi)^4} \frac{i}{k^2 - m^2 + i\epsilon} e^{-ik\cdot(x-y)} = \int \frac{\mathrm{d}^3k}{(2\pi)^3} e^{i\boldsymbol{k}\cdot(\boldsymbol{x}-\boldsymbol{y})} \int_{-\infty}^{\infty} \frac{\mathrm{d}k^0}{2\pi} \frac{i}{(k^0)^2 - \omega_{\boldsymbol{k}}^2 + i\epsilon} e^{-ik^0(x^0-y^0)}$$
分母因式分解（由于 $\epsilon > 0$ 为无穷小量）：
$$(k^0)^2 - (\omega_{\boldsymbol{k}}^2 - i\epsilon) = (k^0 - \omega_{\boldsymbol{k}} + i\epsilon)(k^0 + \omega_{\boldsymbol{k}} - i\epsilon)$$
极点位于：
$$k^0 = +\omega_{\boldsymbol{k}} - i\epsilon \quad (\text{下半复平面}), \qquad k^0 = -\omega_{\boldsymbol{k}} + i\epsilon \quad (\text{上半复平面})$$

* **当 $x^0 > y^0$ 时**：$e^{-ik^0(x^0-y^0)}$ 在下半平面按指数衰减，必须在**下半平面闭合围道**（顺时针方向，绕入极点 $k^0 = \omega_{\boldsymbol{k}} - i\epsilon$）。由留数定理：
  $$\int_{-\infty}^{\infty} \frac{\mathrm{d}k^0}{2\pi} \frac{i}{(k^0 - \omega_{\boldsymbol{k}} + i\epsilon)(k^0 + \omega_{\boldsymbol{k}} - i\epsilon)} e^{-ik^0(x^0-y^0)} = -2\pi i \cdot \frac{1}{2\pi} \left. \frac{i e^{-ik^0(x^0-y^0)}}{k^0 + \omega_{\boldsymbol{k}}} \right|_{k^0 = \omega_{\boldsymbol{k}}} = \frac{e^{-i\omega_{\boldsymbol{k}}(x^0-y^0)}}{2\omega_{\boldsymbol{k}}}$$
* **当 $x^0 < y^0$ 时**：$e^{-ik^0(x^0-y^0)}$ 在上半平面衰减，在**上半平面闭合围道**（逆时针方向，绕入极点 $k^0 = -\omega_{\boldsymbol{k}} + i\epsilon$）：
  $$\int_{-\infty}^{\infty} \frac{\mathrm{d}k^0}{2\pi} \frac{i e^{-ik^0(x^0-y^0)}}{(k^0 - \omega_{\boldsymbol{k}})(k^0 + \omega_{\boldsymbol{k}} - i\epsilon)} = 2\pi i \cdot \frac{1}{2\pi} \left. \frac{i e^{-ik^0(x^0-y^0)}}{k^0 - \omega_{\boldsymbol{k}}} \right|_{k^0 = -\omega_{\boldsymbol{k}}} = \frac{e^{i\omega_{\boldsymbol{k}}(x^0-y^0)}}{2\omega_{\boldsymbol{k}}}$$

合并上述两式，与 $T$ 编序的定义完全吻合。**证毕。**

---

### (2) Dirac 场 Feynman 传播子：
$$\langle 0|T[\psi(x)\bar{\psi}(y)]|0\rangle = \int \frac{\mathrm{d}^4k}{(2\pi)^4} \frac{i(\displaystyle{\not}k + m)}{k^2 - m^2 + i\epsilon} e^{-ik\cdot(x-y)}$$

**证明**：
费米场时间编序算符定义（含费米负号）：
$$\langle 0|T[\psi(x)\bar{\psi}(y)]|0\rangle = \theta(x^0 - y^0)\langle 0|\psi(x)\bar{\psi}(y)|0\rangle - \theta(y^0 - x^0)\langle 0|\bar{\psi}(y)\psi(x)|0\rangle$$
因为场算符满足 Dirac 方程 $(i\displaystyle{\not}\partial_x - m)\psi(x) = 0$ 和 $(i\displaystyle{\not}\partial_x + m)(i\displaystyle{\not}\partial_x - m) = -(\partial^2 + m^2)$，所以 Dirac 传播子与标量场传播子满足算符关系：
$$\langle 0|T[\psi(x)\bar{\psi}(y)]|0\rangle = (i\displaystyle{\not}\partial_x + m) \langle 0|T[\phi(x)\phi(y)]|0\rangle$$
（注：时间求导作用在 $\theta(x^0-y^0)$ 上产生的 $\delta$ 接触项利用等时反对易关系计算得到，矩阵结构保持一致）。
直接将标量传播子的动量积分代入，导数算符进入积分内部：
$$(i\displaystyle{\not}\partial_x + m) e^{-ik\cdot(x-y)} = (i \gamma^\mu (-i k_\mu) + m) e^{-ik\cdot(x-y)} = (\displaystyle{\not}k + m) e^{-ik\cdot(x-y)}$$
立即得到：
$$\langle 0|T[\psi(x)\bar{\psi}(y)]|0\rangle = \int \frac{\mathrm{d}^4k}{(2\pi)^4} \frac{i(\displaystyle{\not}k + m)}{k^2 - m^2 + i\epsilon} e^{-ik\cdot(x-y)}$$
**证毕。**

---

# 2. 交换子与各类传播子的围道积分表示

统一记洛伦兹不变积分测度为：$\widetilde{\mathrm{d}k} \equiv \frac{\mathrm{d}^3k}{(2\pi)^3 2\omega_{\boldsymbol{k}}}$，其中 $k^0 = \omega_{\boldsymbol{k}} = \sqrt{|\boldsymbol{k}|^2+m^2}$。

### ① 证明式 (4.2.35) 与 (4.4.1)：
$$[\phi(x), \phi(y)] = \int \widetilde{\mathrm{d}k} \left[ e^{-ik\cdot(x-y)} - e^{ik\cdot(x-y)} \right] \equiv i\Delta(x-y)$$
$$\Delta(x) = \frac{1}{i}\int \frac{\mathrm{d}^4k}{(2\pi)^3} \delta(k^2 - m^2) \epsilon(k^0) e^{-ik\cdot x}$$

**证明**：
利用四维 $\delta$ 函数性质 $\delta(k^2 - m^2) = \delta((k^0)^2 - \omega_{\boldsymbol{k}}^2) = \frac{1}{2\omega_{\boldsymbol{k}}} [\delta(k^0 - \omega_{\boldsymbol{k}}) + \delta(k^0 + \omega_{\boldsymbol{k}})]$：
$$\int \mathrm{d}k^0 \delta(k^2 - m^2) \epsilon(k^0) e^{-ik^0 x^0} = \frac{1}{2\omega_{\boldsymbol{k}}} \left[ (+1) e^{-i\omega_{\boldsymbol{k}}x^0} + (-1) e^{i\omega_{\boldsymbol{k}}x^0} \right] = \frac{1}{2\omega_{\boldsymbol{k}}} (e^{-i\omega_{\boldsymbol{k}}x^0} - e^{i\omega_{\boldsymbol{k}}x^0})$$
积分写为：
$$\Delta(x) = \frac{1}{i} \int \frac{\mathrm{d}^3k}{(2\pi)^3 2\omega_{\boldsymbol{k}}} \left[ e^{-i\omega_{\boldsymbol{k}}x^0 + i\boldsymbol{k}\cdot\boldsymbol{x}} - e^{i\omega_{\boldsymbol{k}}x^0 + i\boldsymbol{k}\cdot\boldsymbol{x}} \right]$$
在第二项中作变量替换 $\boldsymbol{k}\to -\boldsymbol{k}$，即得到：
$$i\Delta(x) = \int \widetilde{\mathrm{d}k} \left[ e^{-ik\cdot x} - e^{ik\cdot x} \right] = [\phi(x), \phi(0)]$$
**式 (4.2.35) 与 (4.4.1) 证毕。**

---

### ② 证明式 (4.4.17) 与 (4.4.18)：等时极限性质
由上述式子可知：
$$\Delta(x) = -\int \frac{\mathrm{d}^3k}{(2\pi)^3 \omega_{\boldsymbol{k}}} \sin(\omega_{\boldsymbol{k}}x^0) e^{i\boldsymbol{k}\cdot\boldsymbol{x}}$$

* **证明 (4.4.17)**：对 $x^0$ 求偏导：
  $$\frac{\partial \Delta(x)}{\partial x^0} = -\int \frac{\mathrm{d}^3k}{(2\pi)^3} \cos(\omega_{\boldsymbol{k}}x^0) e^{i\boldsymbol{k}\cdot\boldsymbol{x}}$$
  令 $x^0 = 0$：
  $$\left. \frac{\partial \Delta(x)}{\partial x^0} \right|_{x^0=0} = -\int \frac{\mathrm{d}^3k}{(2\pi)^3} e^{i\boldsymbol{k}\cdot\boldsymbol{x}} = -\delta^3(\boldsymbol{x})$$
* **证明 (4.4.18)**：对空间坐标 $x_i$ 求偏导：
  $$\left. \frac{\partial \Delta(x)}{\partial x_i} \right|_{x^0=0} = \left. -\int \frac{\mathrm{d}^3k}{(2\pi)^3 \omega_{\boldsymbol{k}}} (ik_i) \sin(\omega_{\boldsymbol{k}}x^0) e^{i\boldsymbol{k}\cdot\boldsymbol{x}} \right|_{x^0=0} = 0 \quad (\text{因 } \sin 0 = 0)$$
**式 (4.4.17) 与 (4.4.18) 证毕。**

---
$$
C(r,t)=\sum_{r_i\le r} r_i v_{t,i}
$$
### ③ 证明式 (4.4.27), (4.4.28), (4.4.29)：复围道积分表示
被积函数在复 $k^0$ 平面上有两个一阶极点：$k^0 = \pm\omega_{\boldsymbol{k}}$。
式中利用恒等式 $\frac{1}{m^2 - k^2} = -\frac{1}{(k^0)^2 - \omega_{\boldsymbol{k}}^2} = -\frac{1}{2\omega_{\boldsymbol{k}}} \left[ \frac{1}{k^0 - \omega_{\boldsymbol{k}}} - \frac{1}{k^0 + \omega_{\boldsymbol{k}}} \right]$：

* **式 (4.4.27) $\Delta(x)$ 的围道 $C$**：
  围道 $C$ 是同时在逆时针方向包围两个极点 $+\omega_{\boldsymbol{k}}$ 和 $-\omega_{\boldsymbol{k}}$ 的**闭合围道**
  由留数定理：
  $$\oint_C \frac{\mathrm{d}k^0}{2\pi} \frac{e^{-ik^0 x^0}}{m^2 - k^2} = -\frac{2\pi i}{2\pi} \left[ \frac{e^{-i\omega_{\boldsymbol{k}}x^0}}{2\omega_{\boldsymbol{k}}} + \frac{e^{i\omega_{\boldsymbol{k}}x^0}}{-2\omega_{\boldsymbol{k}}} \right] = -i \frac{\sin(\omega_{\boldsymbol{k}}x^0)}{\omega_{\boldsymbol{k}}}$$
  代入空间积分后恰好精确等于 $\Delta(x)$。
* **式 (4.4.28) $\Delta_R(x)$ 的围道 $C_R$**：
  围道 $C_R$ 沿着实轴上方运行，即极点位于实轴下方（等价于 $k^0 \to k^0 + i\epsilon$）。
  当 $x^0 < 0$ 时，在上半平面闭合，围道内无极点，积分为 $0$；
  当 $x^0 > 0$ 时，在下半平面闭合，包围两个极点，给出 $-\Delta(x)$。满足推迟条件 $\Delta_R(x) = -\theta(x^0)\Delta(x)$。
* **式 (4.4.29) $\Delta_A(x)$ 的围道 $C_A$**：
  围道 $C_A$ 沿着实轴下方运行，极点均在实轴上方（等价于 $k^0 \to k^0 - i\epsilon$）。
  当 $x^0 > 0$ 时，在下半平面闭合，积分为 $0$；当 $x^0 < 0$ 时在上半平面闭合，满足超前条件 $\Delta_A(x) = \theta(-x^0)\Delta(x)$。
**证毕。**

---

### ④ 证明式 (4.4.36)：Feynman 传播子分拆式
$$\Delta_F(x' - x) = -i \int \widetilde{\mathrm{d}k} \left[ \theta(t' - t) e^{-ik\cdot(x'-x)} + \theta(t - t') e^{ik\cdot(x'-x)} \right]$$
**证明**：
根据 Feynman 传播子在配分定义下的算符真空期望值定义：
$$\Delta_F(x'-x) \equiv -i \langle 0|T[\phi(x')\phi(x)]|0\rangle$$
代入第 1 题已证明的展开式：
$$\langle 0|T[\phi(x')\phi(x)]|0\rangle = \theta(t'-t) \int \widetilde{\mathrm{d}k} e^{-ik\cdot(x'-x)} + \theta(t-t') \int \widetilde{\mathrm{d}k} e^{ik\cdot(x'-x)}$$
两边同乘 $-i$，直接得到：
$$\Delta_F(x'-x) = -i \int \widetilde{\mathrm{d}k} \left[ \theta(t'-t) e^{-ik\cdot(x'-x)} + \theta(t-t') e^{ik\cdot(x'-x)} \right]$$
**证毕。**

---

# 3. Dirac 旋量的正交归一性与投影算符

Dirac 旋量标准形式为：
$$u_\lambda(p) = \frac{\displaystyle{\not}p + m}{\sqrt{p^0 + m}} \begin{pmatrix} \chi_\lambda \\ 0 \end{pmatrix}, \quad v_\lambda(p) = \frac{-\displaystyle{\not}p + m}{\sqrt{p^0 + m}} \begin{pmatrix} 0 \\ \xi_\lambda \end{pmatrix}$$
伴随旋量为：
$$\bar{u}_\lambda(p) = \begin{pmatrix} \chi_\lambda^\dagger & 0 \end{pmatrix} \frac{\displaystyle{\not}p + m}{\sqrt{p^0 + m}}, \quad \bar{v}_\lambda(p) = \begin{pmatrix} 0 & \xi_\lambda^\dagger \end{pmatrix} \frac{-\displaystyle{\not}p + m}{\sqrt{p^0 + m}}$$
两分量基底满足正交归一化：$\chi_\lambda^\dagger \chi_{\lambda'} = \delta_{\lambda\lambda'}, \quad \xi_\lambda^\dagger \xi_{\lambda'} = \delta_{\lambda\lambda'}$。

### (1) 证明式 (3.4.34) 的四组正交归一关系
利用代数恒等式 $(\displaystyle{\not}p \pm m)^2 = \displaystyle{\not}p^2 \pm 2m\displaystyle{\not}p + m^2 = 2m^2 \pm 2m\displaystyle{\not}p = \pm 2m(\displaystyle{\not}p \pm m)$（因质壳条件 $\displaystyle{\not}p^2 = p^2 = m^2$）：

1. **计算 $\bar{u}_\lambda(p) u_{\lambda'}(p)$**：
   $$\bar{u}_\lambda(p) u_{\lambda'}(p) = \begin{pmatrix} \chi_\lambda^\dagger & 0 \end{pmatrix} \frac{(\displaystyle{\not}p + m)^2}{p^0 + m} \begin{pmatrix} \chi_{\lambda'} \\ 0 \end{pmatrix} = \frac{2m}{p^0 + m} \begin{pmatrix} \chi_\lambda^\dagger & 0 \end{pmatrix} (\displaystyle{\not}p + m) \begin{pmatrix} \chi_{\lambda'} \\ 0 \end{pmatrix}$$
   代入 $\displaystyle{\not}p + m = \begin{pmatrix} (p^0+m)I & -\boldsymbol{\sigma}\cdot\boldsymbol{p} \\ \boldsymbol{\sigma}\cdot\boldsymbol{p} & -(p^0-m)I \end{pmatrix}$：
   $$\bar{u}_\lambda(p) u_{\lambda'}(p) = \frac{2m}{p^0 + m} \chi_\lambda^\dagger (p^0 + m) \chi_{\lambda'} = 2m \chi_\lambda^\dagger \chi_{\lambda'} = 2m \delta_{\lambda\lambda'}$$

2. **计算 $\bar{v}_\lambda(p) v_{\lambda'}(p)$**：
   因为 $(-\displaystyle{\not}p + m)^2 = -2m(-\displaystyle{\not}p + m)$：
   $$\bar{v}_\lambda(p) v_{\lambda'}(p) = \frac{-2m}{p^0 + m} \begin{pmatrix} 0 & \xi_\lambda^\dagger \end{pmatrix} (-\displaystyle{\not}p + m) \begin{pmatrix} 0 \\ \xi_{\lambda'} \end{pmatrix} = \frac{-2m}{p^0 + m} \xi_\lambda^\dagger (p^0 + m) \xi_{\lambda'} = -2m \delta_{\lambda\lambda'}$$

3. **计算交叉项 $\bar{u}_\lambda(p) v_{\lambda'}(p)$ 与 $\bar{v}_\lambda(p) u_{\lambda'}(p)$**：
   $$(\displaystyle{\not}p + m)(-\displaystyle{\not}p + m) = m^2 - \displaystyle{\not}p^2 = m^2 - p^2 = 0$$
   因此：
   $$\bar{u}_\lambda(p) v_{\lambda'}(p) \propto \begin{pmatrix} \chi_\lambda^\dagger & 0 \end{pmatrix} (\displaystyle{\not}p + m)(-\displaystyle{\not}p + m) \begin{pmatrix} 0 \\ \xi_{\lambda'} \end{pmatrix} = 0$$
   同理 $\bar{v}_\lambda(p) u_{\lambda'}(p) = 0$。
**式 (3.4.34) 证毕。**

---

### (2) 证明式 (3.4.36) 与 (3.4.37)：正负能量投影算符
利用两分量完备性 $\sum_{\lambda=1,2} \chi_\lambda \chi_\lambda^\dagger = I_{2\times 2}$：
$$\sum_{\lambda=1,2} \begin{pmatrix} \chi_\lambda \\ 0 \end{pmatrix} \begin{pmatrix} \chi_\lambda^\dagger & 0 \end{pmatrix} = \begin{pmatrix} I & 0 \\ 0 & 0 \end{pmatrix} = \frac{I + \gamma^0}{2}$$
代入正能量自旋求和：
$$\sum_{\lambda=1,2} u_\lambda(p) \bar{u}_\lambda(p) = \frac{\displaystyle{\not}p + m}{\sqrt{p^0 + m}} \left(\frac{I + \gamma^0}{2}\right) \frac{\displaystyle{\not}p + m}{\sqrt{p^0 + m}} = \frac{1}{2(p^0 + m)} (\displaystyle{\not}p + m)(I + \gamma^0)(\displaystyle{\not}p + m)$$
展开中间项并利用代数关系 $(\displaystyle{\not}p + m)\gamma^0(\displaystyle{\not}p + m) = 2p^0(\displaystyle{\not}p + m)$：
$$(\displaystyle{\not}p + m)(I + \gamma^0)(\displaystyle{\not}p + m) = 2m(\displaystyle{\not}p + m) + 2p^0(\displaystyle{\not}p + m) = 2(p^0 + m)(\displaystyle{\not}p + m)$$
因此：
$$\sum_{\lambda=1,2} u_\lambda(p) \bar{u}_\lambda(p) = \displaystyle{\not}p + m \implies \Lambda_+(p) \equiv \frac{1}{2m} \sum_{\lambda=1,2} u_\lambda(p)\bar{u}_\lambda(p) = \frac{\displaystyle{\not}p + m}{2m}$$
**式 (3.4.36) 证毕。**

同理，对于负能部分，中间外积为 $\sum_\lambda \begin{pmatrix} 0 \\ \xi_\lambda \end{pmatrix} \begin{pmatrix} 0 & \xi_\lambda^\dagger \end{pmatrix} = \frac{I - \gamma^0}{2}$：
$$\sum_{\lambda=1,2} v_\lambda(p) \bar{v}_\lambda(p) = \frac{-\displaystyle{\not}p + m}{\sqrt{p^0 + m}} \left(\frac{I - \gamma^0}{2}\right) \frac{-\displaystyle{\not}p + m}{\sqrt{p^0 + m}} = \displaystyle{\not}p - m$$
两边同除以 $-2m$：
$$\Lambda_-(p) \equiv -\frac{1}{2m}\sum_{\lambda=1,2} v_\lambda(p)\bar{v}_\lambda(p) = \frac{-\displaystyle{\not}p + m}{2m}$$
**式 (3.4.37) 证毕。**

---

# 4. 模方正交性与旋量分量完备性关系

### (1) 证明式 (5.1.9)
注意 $\bar{u}\gamma^0 = u^\dagger (\gamma^0)^2 = u^\dagger$。

1. **计算 $\bar{u}_\lambda(p) \gamma^0 u_{\lambda'}(p) = u_\lambda^\dagger(p) u_{\lambda'}(p)$**：
   $$u_\lambda^\dagger(p) u_{\lambda'}(p) = \frac{1}{p^0 + m} \begin{pmatrix} \chi_\lambda^\dagger & 0 \end{pmatrix} (\displaystyle{\not}p + m)^\dagger (\displaystyle{\not}p + m) \begin{pmatrix} \chi_{\lambda'} \\ 0 \end{pmatrix}$$
   因为 $(\displaystyle{\not}p)^\dagger = \gamma^0 \displaystyle{\not}p \gamma^0$，所以：
   $$(\displaystyle{\not}p + m)^\dagger (\displaystyle{\not}p + m) = \gamma^0 (\displaystyle{\not}p + m)\gamma^0 (\displaystyle{\not}p + m) = 2p^0 (\displaystyle{\not}p + m)$$
   因此：
   $$\bar{u}_\lambda(p) \gamma^0 u_{\lambda'}(p) = \frac{2p^0}{p^0 + m} \chi_\lambda^\dagger (p^0 + m) \chi_{\lambda'} = 2p^0 \chi_\lambda^\dagger \chi_{\lambda'} = 2p^0 \delta_{\lambda\lambda'}$$

2. **计算 $\bar{v}_\lambda(p) \gamma^0 v_{\lambda'}(p) = v_\lambda^\dagger(p) v_{\lambda'}(p)$**：
   同理，$(-\displaystyle{\not}p + m)^\dagger (-\displaystyle{\not}p + m) = 2p^0 (-\displaystyle{\not}p + m)$：
   $$\bar{v}_\lambda(p) \gamma^0 v_{\lambda'}(p) = \frac{2p^0}{p^0 + m} \xi_\lambda^\dagger (p^0 + m) \xi_{\lambda'} = 2p^0 \delta_{\lambda\lambda'}$$

3. **证明动量反号交叉项为零：$\bar{u}_\lambda(p)\gamma^0 v_{\lambda'}(-p) = u_\lambda^\dagger(p) v_{\lambda'}(-p) = 0$**：
   记四动量为 $p = (p^0, \boldsymbol{p})$，则动量反号的四动量记为 $\tilde{p} = (p^0, -\boldsymbol{p})$。
   写出显式分量：
   $$u_{\lambda}(p) = \begin{pmatrix} \sqrt{p^0+m} \, \chi_\lambda \\ \frac{\boldsymbol{\sigma}\cdot\boldsymbol{p}}{\sqrt{p^0+m}} \chi_\lambda \end{pmatrix}, \qquad v_{\lambda'}(-p) = \begin{pmatrix} \frac{\boldsymbol{\sigma}\cdot(-\boldsymbol{p})}{\sqrt{p^0+m}} \xi_{\lambda'} \\ \sqrt{p^0+m} \, \xi_{\lambda'} \end{pmatrix} = \begin{pmatrix} -\frac{\boldsymbol{\sigma}\cdot\boldsymbol{p}}{\sqrt{p^0+m}} \xi_{\lambda'} \\ \sqrt{p^0+m} \, \xi_{\lambda'} \end{pmatrix}$$
   计算内积：
   $$u_\lambda^\dagger(p) v_{\lambda'}(-p) = \left( \sqrt{p^0+m} \, \chi_\lambda^\dagger \right) \left( -\frac{\boldsymbol{\sigma}\cdot\boldsymbol{p}}{\sqrt{p^0+m}} \xi_{\lambda'} \right) + \left( \chi_\lambda^\dagger \frac{\boldsymbol{\sigma}\cdot\boldsymbol{p}}{\sqrt{p^0+m}} \right) \left( \sqrt{p^0+m} \, \xi_{\lambda'} \right)$$
   $$= -\chi_\lambda^\dagger (\boldsymbol{\sigma}\cdot\boldsymbol{p}) \xi_{\lambda'} + \chi_\lambda^\dagger (\boldsymbol{\sigma}\cdot\boldsymbol{p}) \xi_{\lambda'} = 0$$
   同理有 $\bar{v}_\lambda(-p)\gamma^0 u_{\lambda'}(p) = v_\lambda^\dagger(-p) u_{\lambda'}(p) = 0$。
**式 (5.1.9) 证毕。**

---

### (2) 证明旋量完备性公式：
$$\sum_{\lambda=1}^2 \left[ u_{\lambda,\rho}^*(p) u_{\lambda,\sigma}(p) + v_{\lambda,\rho}^*(-p) v_{\lambda,\sigma}(-p) \right] = 2p^0 \delta_{\rho\sigma}$$

**证明**：
该式是矩阵外积等式 $\sum_{\lambda=1}^2 \left[ u_\lambda(p) u_\lambda^\dagger(p) + v_\lambda(-p) v_\lambda^\dagger(-p) \right] = 2p^0 I_{4\times 4}$ 的矩阵元表述（$\rho, \sigma$ 为旋量指标）。

根据第 3 题结论，利用 $u_\lambda^\dagger(p) = \bar{u}_\lambda(p)\gamma^0$：
$$M_1 \equiv \sum_{\lambda=1}^2 u_\lambda(p) u_\lambda^\dagger(p) = \left( \sum_{\lambda=1}^2 u_\lambda(p) \bar{u}_\lambda(p) \right) \gamma^0 = (\displaystyle{\not}p + m) \gamma^0 = (p^0\gamma^0 - \boldsymbol{\gamma}\cdot\boldsymbol{p} + m)\gamma^0$$
利用 $(\gamma^0)^2 = I$ 和 $\boldsymbol{\gamma}\gamma^0 = -\gamma^0\boldsymbol{\gamma}$：
$$M_1 = p^0 I + \boldsymbol{\gamma}\gamma^0 \cdot \boldsymbol{p} + m\gamma^0$$

对于第二项，将 $v_\lambda(-p)$ 中的动量 $\boldsymbol{p}$ 替换为 $-\boldsymbol{p}$，对应的 Feynman 斜线算符变为 $\displaystyle{\not}\tilde{p} = p^0\gamma^0 - \boldsymbol{\gamma}\cdot(-\boldsymbol{p}) = p^0\gamma^0 + \boldsymbol{\gamma}\cdot\boldsymbol{p}$：
$$M_2 \equiv \sum_{\lambda=1}^2 v_\lambda(-p) v_\lambda^\dagger(-p) = \left( \sum_{\lambda=1}^2 v_\lambda(-p) \bar{v}_\lambda(-p) \right) \gamma^0 = (\displaystyle{\not}\tilde{p} - m) \gamma^0 = (p^0\gamma^0 + \boldsymbol{\gamma}\cdot\boldsymbol{p} - m)\gamma^0$$
$$M_2 = p^0 I - \boldsymbol{\gamma}\gamma^0 \cdot \boldsymbol{p} - m\gamma^0$$

将两式直接相加：
$$M_1 + M_2 = \left( p^0 I + \boldsymbol{\gamma}\gamma^0 \cdot \boldsymbol{p} + m\gamma^0 \right) + \left( p^0 I - \boldsymbol{\gamma}\gamma^0 \cdot \boldsymbol{p} - m\gamma^0 \right) = 2p^0 I_{4\times 4}$$
写出矩阵元形式：
$$\sum_{\lambda=1}^2 \left[ u_{\lambda,\rho}^*(p) u_{\lambda,\sigma}(p) + v_{\lambda,\rho}^*(-p) v_{\lambda,\sigma}(-p) \right] = 2p^0 \delta_{\rho\sigma}$$
**证毕。**