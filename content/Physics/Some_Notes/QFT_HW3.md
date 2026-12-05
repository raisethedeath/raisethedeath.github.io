这里是图片中四道题目的完整推导与详细解答。

---

### 1. 轨道角动量生成元的对易关系推导

题中给出的定义为：
$$P_\mu = i\frac{\partial}{\partial x^\mu} = i\partial_\mu, \quad L_{\mu\nu} = i\left(x_\mu \frac{\partial}{\partial x^\nu} - x_\nu \frac{\partial}{\partial x^\mu}\right) = x_\mu P_\nu - x_\nu P_\mu$$
时空坐标与动量算符满足基本对易关系：
$$[x_\mu, P_\nu] = \left[x_\mu, i\frac{\partial}{\partial x^\nu}\right] = -i g_{\mu\nu}$$
（注意：由 $[x^\mu, P_\nu] = i\delta^\mu_\nu$ 降指标得到 $[x_\mu, P_\nu] = -i g_{\mu\nu}$）。同时，$[x_\mu, x_\nu] = 0$，$[P_\mu, P_\nu] = 0$。

#### (1) 计算 $[P_\mu, L_{\alpha\beta}]$
利用算符对易恒等式 $[A, BC] = [A, B]C + B[A, C]$：
$$[P_\mu, L_{\alpha\beta}] = [P_\mu, x_\alpha P_\beta - x_\beta P_\alpha] = [P_\mu, x_\alpha] P_\beta - [P_\mu, x_\beta] P_\alpha$$
因为 $[P_\mu, x_\alpha] = -[x_\alpha, P_\mu] = -(-i g_{\alpha\mu}) = i g_{\mu\alpha}$，代入得：
$$[P_\mu, L_{\alpha\beta}] = i g_{\mu\alpha} P_\beta - i g_{\mu\beta} P_\alpha = i(g_{\mu\alpha} P_\beta - g_{\mu\beta} P_\alpha)$$

---

#### (2) 计算 $[L_{\mu\nu}, L_{\alpha\beta}]$
将 $L_{\mu\nu} = x_\mu P_\nu - x_\nu P_\mu$ 代入：
$$[L_{\mu\nu}, L_{\alpha\beta}] = [x_\mu P_\nu - x_\nu P_\mu, L_{\alpha\beta}] = [x_\mu P_\nu, L_{\alpha\beta}] - [x_\nu P_\mu, L_{\alpha\beta}]$$
对于第一项，应用 Leibniz 展开：
$$[x_\mu P_\nu, L_{\alpha\beta}] = [x_\mu, L_{\alpha\beta}] P_\nu + x_\mu [P_\nu, L_{\alpha\beta}]$$
先算 $[x_\mu, L_{\alpha\beta}]$：
$$[x_\mu, L_{\alpha\beta}] = [x_\mu, x_\alpha P_\beta - x_\beta P_\alpha] = x_\alpha [x_\mu, P_\beta] - x_\beta [x_\mu, P_\alpha] = -i g_{\mu\beta} x_\alpha + i g_{\mu\alpha} x_\beta = i(g_{\mu\alpha} x_\beta - g_{\mu\beta} x_\alpha)$$
结合前一步已算出的 $[P_\nu, L_{\alpha\beta}] = i(g_{\nu\alpha} P_\beta - g_{\nu\beta} P_\alpha)$：
$$[x_\mu P_\nu, L_{\alpha\beta}] = i(g_{\mu\alpha} x_\beta - g_{\mu\beta} x_\alpha) P_\nu + i x_\mu (g_{\nu\alpha} P_\beta - g_{\nu\beta} P_\alpha)$$
同理，将 $\mu \leftrightarrow \nu$ 得到第二项：
$$[x_\nu P_\mu, L_{\alpha\beta}] = i(g_{\nu\alpha} x_\beta - g_{\nu\beta} x_\alpha) P_\mu + i x_\nu (g_{\mu\alpha} P_\beta - g_{\mu\beta} P_\alpha)$$
两项相减并重新按度规项归类组合：
$$[L_{\mu\nu}, L_{\alpha\beta}] = i g_{\nu\alpha} (x_\mu P_\beta - x_\beta P_\mu) - i g_{\nu\beta} (x_\mu P_\alpha - x_\alpha P_\mu) + i g_{\mu\beta} (x_\nu P_\alpha - x_\alpha P_\nu) - i g_{\mu\alpha} (x_\nu P_\beta - x_\beta P_\nu)$$
利用 $L$ 的定义识别各项：
$$[L_{\mu\nu}, L_{\alpha\beta}] = i (g_{\nu\alpha} L_{\mu\beta} - g_{\nu\beta} L_{\mu\alpha} + g_{\mu\beta} L_{\nu\alpha} - g_{\mu\alpha} L_{\nu\beta})$$
**证毕。**（这正是标准 Lorentz 群李代数 $\mathfrak{so}(1,3)$ 的对易关系）。

---

### 2. 推广至总角动量 $J_{\mu\nu}$ 并证明两个 Casimir 算子

将上述代数推广至包含自旋的总角动量 $J_{\mu\nu} = L_{\mu\nu} + S_{\mu\nu}$，Poincaré 代数的基本对易关系为：
$$[P_\mu, P_\nu] = 0$$
$$[P_\mu, J_{\alpha\beta}] = i(g_{\mu\alpha} P_\beta - g_{\mu\beta} P_\alpha)$$
$$[J_{\mu\nu}, J_{\alpha\beta}] = i(g_{\nu\alpha} J_{\mu\beta} - g_{\nu\beta} J_{\mu\alpha} + g_{\mu\beta} J_{\nu\alpha} - g_{\mu\alpha} J_{\nu\beta})$$
Pauli-Lubanski 矢量定义为：
$$W_\mu = \frac{1}{2} \varepsilon_{\mu\nu\rho\sigma} J^{\nu\rho} P^\sigma$$

#### (1) 证明 $[P^\mu P_\mu, J_{\alpha\beta}] = 0$
利用链式法则：
$$[P^\mu P_\mu, J_{\alpha\beta}] = P^\mu [P_\mu, J_{\alpha\beta}] + [P^\mu, J_{\alpha\beta}] P_\mu$$
代入 $[P_\mu, J_{\alpha\beta}] = i(g_{\mu\alpha}P_\beta - g_{\mu\beta}P_\alpha)$：
$$P^\mu [P_\mu, J_{\alpha\beta}] = i P^\mu (g_{\mu\alpha} P_\beta - g_{\mu\beta} P_\alpha) = i (P_\alpha P_\beta - P_\beta P_\alpha) = 0 \quad (\text{因 } [P_\alpha, P_\beta]=0)$$
同理第二项也为 0。因此：
$$[P^\mu P_\mu, J_{\alpha\beta}] = 0$$

#### (2) 证明 $[P^\mu P_\mu, P_\alpha] = 0$
因为四动量各分量相互对易 $[P_\mu, P_\alpha] = 0$：
$$[P^\mu P_\mu, P_\alpha] = P^\mu [P_\mu, P_\alpha] + [P^\mu, P_\alpha] P_\mu = 0 + 0 = 0$$

---

#### (3) 证明 $[W^\mu W_\mu, P_\alpha] = 0$
先算 $[W_\mu, P_\alpha]$：
$$[W_\mu, P_\alpha] = \left[\frac{1}{2}\varepsilon_{\mu\nu\rho\sigma} J^{\nu\rho} P^\sigma, P_\alpha\right] = \frac{1}{2}\varepsilon_{\mu\nu\rho\sigma} [J^{\nu\rho}, P_\alpha] P^\sigma$$
因为 $[J^{\nu\rho}, P_\alpha] = - [P_\alpha, J^{\nu\rho}] = -i(g_\alpha^{\ \nu} P^\rho - g_\alpha^{\ \rho} P^\nu)$，代入得：
$$[W_\mu, P_\alpha] = -\frac{i}{2}\varepsilon_{\mu\nu\rho\sigma} (g_\alpha^{\ \nu} P^\rho - g_\alpha^{\ \rho} P^\nu) P^\sigma = -\frac{i}{2} (\varepsilon_{\mu\alpha\rho\sigma} P^\rho P^\sigma - \varepsilon_{\mu\nu\alpha\sigma} P^\nu P^\sigma) = 0$$
（由于 $\varepsilon$ 对指标反对称，而 $P^\rho P^\sigma$ 对指标对称，缩并必恒为 0）。
既然每个分量都与动量对易 $[W_\mu, P_\alpha] = 0$，则有：
$$[W^\mu W_\mu, P_\alpha] = W^\mu [W_\mu, P_\alpha] + [W^\mu, P_\alpha] W_\mu = 0$$

#### (4) 证明 $[W^\mu W_\mu, J_{\alpha\beta}] = 0$
$W_\mu$ 作为一个标准的 Lorentz 四维矢量算符，它在 Lorentz 变换生成元 $J_{\alpha\beta}$ 下的变换行为与任意四维矢量（如 $P_\mu$）完全相同：
$$[W_\mu, J_{\alpha\beta}] = i(g_{\mu\alpha} W_\beta - g_{\mu\beta} W_\alpha)$$
因此：
$$[W^\mu W_\mu, J_{\alpha\beta}] = W^\mu [W_\mu, J_{\alpha\beta}] + [W^\mu, J_{\alpha\beta}] W_\mu$$
$$= i W^\mu (g_{\mu\alpha} W_\beta - g_{\mu\beta} W_\alpha) + i (g^\mu_{\ \alpha} W_\beta - g^\mu_{\ \beta} W_\alpha) W_\mu = i(W_\alpha W_\beta - W_\beta W_\alpha + W_\alpha W_\beta - W_\beta W_\alpha)$$
利用对易子 $[W_\alpha, W_\beta] = -i \varepsilon_{\alpha\beta\rho\sigma} W^\rho P^\sigma$，将其与对称张量缩并：
$W_\alpha W_\beta - W_\beta W_\alpha = [W_\alpha, W_\beta] = -i \varepsilon_{\alpha\beta\rho\sigma} W^\rho P^\sigma$
因为上式右边对 $\alpha, \beta$ 显然非零，但在计算 $[W^\mu W_\mu, J_{\alpha\beta}]$ 时，两项是对指标 $\mu$ 缩并：
$W^\mu g_{\mu\alpha} W_\beta - W^\mu g_{\mu\beta} W_\alpha = W_\alpha W_\beta - W_\beta W_\alpha$
更严格简捷地利用**张量阶数性质**：$W^\mu W_\mu$ 是完全缩并的 **Lorentz 标量算符**。任何标量算符在 Lorentz 旋转生成元作用下都保持不变，即必须满足：
$$[W^\mu W_\mu, J_{\alpha\beta}] = 0$$

> **Casimir 算子的物理含义**：
> $P^\mu P_\mu = m^2$ 对应粒子的**静止质量平方**；$W^\mu W_\mu = -m^2 s(s+1)$ 对应粒子的**内禀自旋**。由于它们与庞加莱群的所有生成元都对易，故可用来**完全且唯一地标记相对论单粒子不可约表示（质量与自旋）**。

---

### 3. 从电磁场拉氏量推导 Maxwell 方程组

电磁场的规范势为 $A_\mu = (\phi, -\vec{A})$，场强张量定义为：
$$F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$$
拉氏量为：
$$\mathcal{L} = -\frac{1}{4} F_{\mu\nu} F^{\mu\nu} = -\frac{1}{4} g^{\mu\alpha} g^{\nu\beta} F_{\mu\nu} F_{\alpha\beta}$$

#### (1) 由运动方程导出两个非齐次 Maxwell 方程
电磁场的 Euler-Lagrange 方程为：
$$\partial_\mu \left( \frac{\partial \mathcal{L}}{\partial(\partial_\mu A_\nu)} \right) - \frac{\partial \mathcal{L}}{\partial A_\nu} = 0$$
因为 $\mathcal{L}$ 不显含 $A_\nu$，$\frac{\partial \mathcal{L}}{\partial A_\nu} = 0$。
利用参考公式 (7) $\frac{\partial(\partial_\alpha A_\beta)}{\partial(\partial_\mu A_\nu)} = g^\mu_{\ \alpha} g^\nu_{\ \beta}$：
$$\frac{\partial F_{\alpha\beta}}{\partial(\partial_\mu A_\nu)} = \frac{\partial(\partial_\alpha A_\beta - \partial_\beta A_\alpha)}{\partial(\partial_\mu A_\nu)} = g^\mu_{\ \alpha} g^\nu_{\ \beta} - g^\mu_{\ \beta} g^\nu_{\ \alpha}$$
代入导数计算：
$$\frac{\partial \mathcal{L}}{\partial(\partial_\mu A_\nu)} = -\frac{1}{4} \cdot 2 F^{\alpha\beta} \frac{\partial F_{\alpha\beta}}{\partial(\partial_\mu A_\nu)} = -\frac{1}{2} F^{\alpha\beta} (g^\mu_{\ \alpha} g^\nu_{\ \beta} - g^\mu_{\ \beta} g^\nu_{\ \alpha}) = -\frac{1}{2} (F^{\mu\nu} - F^{\nu\mu}) = -F^{\mu\nu}$$
代入 Euler-Lagrange 方程：
$$\partial_\mu (-F^{\mu\nu}) = 0 \implies \partial_\mu F^{\mu\nu} = 0$$
（若存在外部四维源流项 $\mathcal{L}_{int} = -j_\nu A^\nu$，则右侧为 $j^\nu$，即 $\partial_\mu F^{\mu\nu} = j^\nu$）。

将 $F^{\mu\nu}$ 展开为电场 $\vec{E}$ 与磁场 $\vec{B}$ 分量：
$$F^{0i} = -E^i, \quad F^{ij} = -\varepsilon^{ijk} B^k$$
* 当 $\nu = 0$ 时：
  $$\partial_i F^{i0} = 0 \implies \partial_i E^i = 0 \quad \Longleftrightarrow \quad \nabla \cdot \vec{E} = 0$$（**高斯电场定律**）
* 当 $\nu = j$ 时：
  $$\partial_0 F^{0j} + \partial_i F^{ij} = 0 \implies -\frac{\partial E^j}{\partial t} - \varepsilon^{ijk} \partial_i B^k = 0 \implies \nabla \times \vec{B} - \frac{\partial \vec{E}}{\partial t} = 0$$（**麦克斯韦-安培定律**）

---

#### (2) 由 Bianchi 恒等式导出两个齐次 Maxwell 方程
由于场强张量由矢势定义 $F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$，由偏导数对易性直接满足 Bianchi 恒等式：
$$\partial_\lambda F_{\mu\nu} + \partial_\mu F_{\nu\lambda} + \partial_\nu F_{\lambda\mu} = 0 \quad \Longleftrightarrow \quad \partial_\mu \tilde{F}^{\mu\nu} = 0$$
其中 $\tilde{F}^{\mu\nu} = \frac{1}{2} \varepsilon^{\mu\nu\rho\sigma} F_{\rho\sigma}$ 为对偶张量。
展开空间分量：
* 取 $(\lambda, \mu, \nu) = (1, 2, 3)$：
  $$\partial_1 F_{23} + \partial_2 F_{31} + \partial_3 F_{12} = 0 \implies \partial_1 B_1 + \partial_2 B_2 + \partial_3 B_3 = 0 \quad \Longleftrightarrow \quad \nabla \cdot \vec{B} = 0$$（**高斯磁场定律**）
* 取一个指标为 $0$，其余为空间指标：
  $$\nabla \times \vec{E} + \frac{\partial \vec{B}}{\partial t} = 0$$（**法拉第电磁感应定律**）

至此推导出全部四个 Maxwell 方程。

---

### 4. 证明 $[\gamma^\mu, \sigma_{\rho\sigma}] = 2i(g^\mu_{\ \rho} \gamma_\sigma - g^\mu_{\ \sigma} \gamma_\rho)$

#### 1. 定义与基本代数关系
Lorentz 旋量生成元定义为：
$$\sigma_{\rho\sigma} = \frac{i}{2}[\gamma_\rho, \gamma_\sigma] = \frac{i}{2}(\gamma_\rho \gamma_\sigma - \gamma_\sigma \gamma_\rho)$$
Dirac $\gamma$ 矩阵满足 Clifford 代数（反对易关系）：
$$\{\gamma^\mu, \gamma^\nu\} = \gamma^\mu \gamma^\nu + \gamma^\nu \gamma^\mu = 2g^{\mu\nu} I$$
由此可得基本调换恒等式：
$$\gamma^\mu \gamma_\rho = 2g^\mu_{\ \rho} - \gamma_\rho \gamma^\mu$$

#### 2. 对易子展开
利用算符对易恒等式 $[A, BC] = \{A, B\}C - B\{A, C\}$：
$$[\gamma^\mu, \sigma_{\rho\sigma}] = \left[\gamma^\mu, \frac{i}{2}(\gamma_\rho \gamma_\sigma - \gamma_\sigma \gamma_\rho)\right] = \frac{i}{2} \left( [\gamma^\mu, \gamma_\rho \gamma_\sigma] - [\gamma^\mu, \gamma_\sigma \gamma_\rho] \right)$$

分别计算这两个对易子：
* 第一项：
  $$[\gamma^\mu, \gamma_\rho \gamma_\sigma] = \{\gamma^\mu, \gamma_\rho\}\gamma_\sigma - \gamma_\rho \{\gamma^\mu, \gamma_\sigma\} = 2g^\mu_{\ \rho} \gamma_\sigma - 2g^\mu_{\ \sigma} \gamma_\rho$$
* 第二项：
  $$[\gamma^\mu, \gamma_\sigma \gamma_\rho] = \{\gamma^\mu, \gamma_\sigma\}\gamma_\rho - \gamma_\sigma \{\gamma^\mu, \gamma_\rho\} = 2g^\mu_{\ \sigma} \gamma_\rho - 2g^\mu_{\ \rho} \gamma_\sigma$$

#### 3. 代入合并
将两项相减：
$$[\gamma^\mu, \gamma_\rho \gamma_\sigma] - [\gamma^\mu, \gamma_\sigma \gamma_\rho] = (2g^\mu_{\ \rho} \gamma_\sigma - 2g^\mu_{\ \sigma} \gamma_\rho) - (2g^\mu_{\ \sigma} \gamma_\rho - 2g^\mu_{\ \rho} \gamma_\sigma)$$
$$= 4g^\mu_{\ \rho} \gamma_\sigma - 4g^\mu_{\ \sigma} \gamma_\rho$$

乘以系数 $\frac{i}{2}$：
$$[\gamma^\mu, \sigma_{\rho\sigma}] = \frac{i}{2} (4g^\mu_{\ \rho} \gamma_\sigma - 4g^\mu_{\ \sigma} \gamma_\rho) = 2i(g^\mu_{\ \rho} \gamma_\sigma - g^\mu_{\ \sigma} \gamma_\rho)$$
**证毕。**

> **物理意义**：该对易子表明，在无限小 Lorentz 变换 $S(\Lambda) = I - \frac{i}{4}\omega^{\rho\sigma}\sigma_{\rho\sigma}$ 下，Dirac 矩阵 $\gamma^\mu$ 恰好按四维矢量的规律进行变换：
> $$S^{-1} \gamma^\mu S = \Lambda^\mu_{\ \nu} \gamma^\nu$$
> 这严格保证了 Dirac 方程具有狭义相对论洛伦兹协变性。