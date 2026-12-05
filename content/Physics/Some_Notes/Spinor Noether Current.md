下面取度规  
$$
\eta^{\mu\nu}=\mathrm{diag}(1,-1,-1,-1),
\qquad
\{\gamma^\mu,\gamma^\nu\}=2\eta^{\mu\nu},
$$
自由 Dirac 场拉氏量取
$$
\mathcal L_D=\bar\psi(i\gamma^\mu\partial_\mu-m)\psi
=\bar\psi(i\not\partial-m)\psi,
\qquad
\bar\psi=\psi^\dagger\gamma^0.
$$
定义
$$
\sigma^{\mu\nu}=\frac{i}{2}[\gamma^\mu,\gamma^\nu],
\qquad
\Sigma^{\mu\nu}=\frac{i}{4}[\gamma^\mu,\gamma^\nu]
=\frac12\sigma^{\mu\nu}.
$$
场展开为
$$
\psi(x)=
\int_p\sum_{s=1,2}
\left[
b_s(\mathbf p)u_s(\mathbf p)e^{-ip\cdot x}
+d_s^\dagger(\mathbf p)v_s(\mathbf p)e^{ip\cdot x}
\right],
$$
$$
\bar\psi(x)=
\int_p\sum_{s=1,2}
\left[
b_s^\dagger(\mathbf p)\bar u_s(\mathbf p)e^{ip\cdot x}
+d_s(\mathbf p)\bar v_s(\mathbf p)e^{-ip\cdot x}
\right],
$$
其中
$$
\int_p\equiv\int\frac{d^3p}{(2\pi)^3\sqrt{2E_{\mathbf p}}},
\qquad
E_{\mathbf p}=\sqrt{\mathbf p^2+m^2},
\qquad
p^\mu=(E_{\mathbf p},\mathbf p).
$$
旋量归一化取
$$
u_s^\dagger(\mathbf p)u_r(\mathbf p)
=v_s^\dagger(\mathbf p)v_r(\mathbf p)
=2E_{\mathbf p}\delta_{sr},
$$
$$
u_s^\dagger(\mathbf p)v_r(-\mathbf p)
=v_s^\dagger(\mathbf p)u_r(-\mathbf p)=0.
$$
升降算符反对易关系为
$$
\{b_s(\mathbf p),b_r^\dagger(\mathbf q)\}
=\{d_s(\mathbf p),d_r^\dagger(\mathbf q)\}
=(2\pi)^3\delta^3(\mathbf p-\mathbf q)\delta_{sr},
$$
其余为零。以下所有算符表达式均取正常序，真空期望为零。

---

# 1. Noether 定理的一般形式

对整体对称变换
$$
x^\mu\to x^\mu+\delta x^\mu,
\qquad
\Phi_\alpha\to\Phi_\alpha+\delta\Phi_\alpha,
$$
Noether 流为
$$
j^\mu
=
\frac{\partial\mathcal L}{\partial(\partial_\mu\Phi_\alpha)}
\delta\Phi_\alpha
-K^\mu,
\qquad
\delta\mathcal L=\partial_\mu K^\mu.
$$
若变换参数为 $\epsilon^A$，写
$$
\delta\Phi_\alpha=\epsilon^A\Delta_A\Phi_\alpha,
$$
则
$$
j^\mu_A=
\frac{\partial\mathcal L}{\partial(\partial_\mu\Phi_\alpha)}
\Delta_A\Phi_\alpha
-K_A^\mu,
\qquad
\partial_\mu j^\mu_A=0.
$$
对应的守恒荷为
$$
Q_A=\int d^3x\,j^0_A.
$$

---

# 2. 平移对称性：能量动量张量 $T^{\mu\nu}$

## 2.1 正则 Noether 张量

平移变换为
$$
x^\mu\to x^\mu+a^\mu,
\qquad
\delta\psi=-a^\nu\partial_\nu\psi,
\qquad
\delta\bar\psi=-a^\nu\partial_\nu\bar\psi.
$$
由 Noether 公式，
$$
T_c^{\mu\nu}
=
\frac{\partial\mathcal L_D}{\partial(\partial_\mu\psi)}
\partial^\nu\psi
-\eta^{\mu\nu}\mathcal L_D.
$$
因为
$$
\frac{\partial\mathcal L_D}{\partial(\partial_\mu\psi)}
=i\bar\psi\gamma^\mu,
$$
所以
$$
\boxed{
T_c^{\mu\nu}
=
i\bar\psi\gamma^\mu\partial^\nu\psi
-\eta^{\mu\nu}\mathcal L_D.
}
$$
在壳时 $\mathcal L_D=0$，故
$$
T_c^{\mu\nu}\simeq i\bar\psi\gamma^\mu\partial^\nu\psi.
$$
守恒律为
$$
\boxed{
\partial_\mu T_c^{\mu\nu}=0.
}
$$

注意 $T_c^{\mu\nu}$ 一般不对称：
$$
T_c^{\mu\nu}\neq T_c^{\nu\mu}.
$$
原因正是 Dirac 场带有内禀自旋。

## 2.2 Belinfante 对称化张量

通常定义对称的 Belinfante 张量
$$
\boxed{
T_B^{\mu\nu}
=
\frac{i}{4}\bar\psi
\left(
\gamma^\mu\overleftrightarrow{\partial}^\nu
+
\gamma^\nu\overleftrightarrow{\partial}^\mu
\right)\psi,
}
$$
其中
$$
\bar\psi\gamma^\mu\overleftrightarrow{\partial}^\nu\psi
\equiv
\bar\psi\gamma^\mu(\partial^\nu\psi)
-(\partial^\nu\bar\psi)\gamma^\mu\psi.
$$
在壳上 $T_B$ 与 $T_c$ 等价，并且
$$
\boxed{
T_B^{\mu\nu}=T_B^{\nu\mu},
\qquad
\partial_\mu T_B^{\mu\nu}=0.
}
$$
能量动量四矢量荷为
$$
P^\nu=\int d^3x\,T^{0\nu}.
$$

## 2.3 用升降算符表示 $P^\mu$

由场展开和正常序，直接计算得到
$$
\boxed{
P^\mu
=
\int d^3x\,:T^{0\mu}:
=
\int\frac{d^3p}{(2\pi)^3}
\sum_{s=1,2}
p^\mu
\left[
b_s^\dagger(\mathbf p)b_s(\mathbf p)
+
d_s^\dagger(\mathbf p)d_s(\mathbf p)
\right].
}
$$
其中 $p^0=E_{\mathbf p}$。因此粒子和反粒子对能量的贡献都为正。特别地，
$$
P^0=H
=
\int\frac{d^3p}{(2\pi)^3}
\sum_s
E_{\mathbf p}
\left(
b_s^\dagger b_s+d_s^\dagger d_s
\right),
$$
$$
\mathbf P
=
\int\frac{d^3p}{(2\pi)^3}
\sum_s
\mathbf p
\left(
b_s^\dagger b_s+d_s^\dagger d_s
\right).
$$

---

# 3. 洛伦兹对称性：角动量张量 $J^{\mu\nu\rho}$

## 3.1 经典 Noether 流

洛伦兹变换为
$$
x^\mu\to x^\mu+\omega^\mu{}_\nu x^\nu,
\qquad
\omega_{\mu\nu}=-\omega_{\nu\mu},
$$
旋量场变换为
$$
\delta\psi
=
-\frac12\omega_{\nu\rho}\Sigma^{\nu\rho}\psi,
\qquad
\Sigma^{\nu\rho}=\frac{i}{4}[\gamma^\nu,\gamma^\rho]
=\frac12\sigma^{\nu\rho}.
$$
Noether 定理给出总角动量张量
$$
\boxed{
J^{\mu\nu\rho}
=
x^\nu T_c^{\mu\rho}
-
x^\rho T_c^{\mu\nu}
+
S^{\mu\nu\rho},
}
$$
其中
$$
\boxed{
S^{\mu\nu\rho}
=
\frac12\bar\psi\gamma^\mu\sigma^{\nu\rho}\psi
=
\bar\psi\gamma^\mu\Sigma^{\nu\rho}\psi
}
$$
是内禀自旋流。它满足
$$
J^{\mu\nu\rho}=-J^{\mu\rho\nu},
\qquad
\partial_\mu J^{\mu\nu\rho}=0.
$$
如果使用对称的 $T_B^{\mu\nu}$，则自旋项已被吸收，可写成
$$
J_B^{\mu\nu\rho}
=
x^\nu T_B^{\mu\rho}
-
x^\rho T_B^{\mu\nu}.
$$
两种写法给出的总角动量荷相同。

## 3.2 总角动量荷

总角动量荷定义为
$$
J^{\mu\nu}
=
\int d^3x\,J^{0\mu\nu}.
$$
用正则形式，
$$
\boxed{
J^{\mu\nu}
=
L^{\mu\nu}+S^{\mu\nu},
}
$$
其中轨道部分为
$$
L^{\mu\nu}
=
\int d^3x
\left(
x^\mu T_c^{0\nu}
-
x^\nu T_c^{0\mu}
\right),
$$
自旋部分为
$$
\boxed{
S^{\mu\nu}
=
\int d^3x\,
\frac12\psi^\dagger\sigma^{\mu\nu}\psi.
}
$$
特别地，空间角动量为
$$
J^{ij}
=
\int d^3x
\left[
x^i T^{0j}-x^jT^{0i}
+
\frac12\psi^\dagger\sigma^{ij}\psi
\right].
$$

## 3.3 空间角动量的升降算符表示

将场展开代入
$$
L^{ij}
=
\int d^3x
\left(
x^iT^{0j}-x^jT^{0i}
\right),
$$
得到轨道部分
$$
\boxed{
L^{ij}
=
\int\frac{d^3p}{(2\pi)^3}
\sum_{s=1,2}
\left[
b_s^\dagger(\mathbf p)
\left(
-i p^{[i}\partial_{p_j]}
\right)
b_s(\mathbf p)
+
d_s^\dagger(\mathbf p)
\left(
-i p^{[i}\partial_{p_j]}
\right)
d_s(\mathbf p)
\right],
}
$$
其中
$$
p^{[i}\partial_{p_j]}
\equiv
p^i\frac{\partial}{\partial p_j}
-
p^j\frac{\partial}{\partial p_i},
$$
且 $\partial_{p_j}$ 作用在其右侧的算符上。这对应动量表象中的轨道角动量
$$
\mathbf L=-i\,\mathbf p\times\nabla_{\mathbf p}.
$$

自旋部分为
$$
S^{ij}
=
\int d^3x\,
\frac12\psi^\dagger\sigma^{ij}\psi.
$$
代入展开并正常序，得到
$$
\boxed{
S^{ij}
=
\int\frac{d^3p}{(2\pi)^3}
\frac{1}{2E_{\mathbf p}}
\sum_{s,r=1,2}
\left[
b_s^\dagger(\mathbf p)b_r(\mathbf p)
\left(
u_s^\dagger(\mathbf p)\frac12\sigma^{ij}u_r(\mathbf p)
\right)
+
d_s^\dagger(\mathbf p)d_r(\mathbf p)
\left(
v_r^\dagger(\mathbf p)\frac12\sigma^{ij}v_s(\mathbf p)
\right)
\right].
}
$$
因此
$$
\boxed{
J^{ij}=L^{ij}+S^{ij}.
}
$$
在静止系，$\frac12\sigma^{ij}$ 给出通常的 Dirac 自旋矩阵；反粒子项由于 $v$ 旋量的自旋标记约定，最终给出与粒子同号的自旋贡献。

对 boost 部分 $J^{0i}$，同样有
$$
J^{0i}
=
\int d^3x
\left[
x^0T^{0i}-x^iT^{00}
+
\frac12\psi^\dagger\sigma^{0i}\psi
\right],
$$
其自旋项的模式表示只需把上式中的 $\sigma^{ij}$ 换成 $\sigma^{0i}$。轨道 boost 的模式表达式较冗长，但结构相同。

---

# 4. 整体 $U(1)$ 相位对称性：守恒荷 $Q$

拉氏量在整体相位变换
$$
\psi\to e^{i\alpha}\psi,
\qquad
\bar\psi\to e^{-i\alpha}\bar\psi
$$
下不变。Noether 流为
$$
\boxed{
j^\mu
=
\bar\psi\gamma^\mu\psi,
\qquad
\partial_\mu j^\mu=0.
}
$$
守恒荷为
$$
Q=\int d^3x\,j^0
=
\int d^3x\,\bar\psi\gamma^0\psi
=
\int d^3x\,\psi^\dagger\psi.
$$
代入场展开并正常序，得到
$$
\boxed{
Q
=
\int d^3x\,:\psi^\dagger\psi:
=
\int\frac{d^3p}{(2\pi)^3}
\sum_{s=1,2}
\left[
b_s^\dagger(\mathbf p)b_s(\mathbf p)
-
d_s^\dagger(\mathbf p)d_s(\mathbf p)
\right].
}
$$
即
$$
\boxed{
Q=N_b-N_d,
}
$$
其中
$$
N_b=\int\frac{d^3p}{(2\pi)^3}\sum_s b_s^\dagger b_s,
\qquad
N_d=\int\frac{d^3p}{(2\pi)^3}\sum_s d_s^\dagger d_s.
$$
每个粒子贡献 $+1$，每个反粒子贡献 $-1$。对应的对易关系为
$$
[Q,b_s(\mathbf p)]=-b_s(\mathbf p),
\qquad
[Q,b_s^\dagger(\mathbf p)]=b_s^\dagger(\mathbf p),
$$
$$
[Q,d_s(\mathbf p)]=d_s(\mathbf p),
\qquad
[Q,d_s^\dagger(\mathbf p)]=-d_s^\dagger(\mathbf p).
$$
真空满足
$$
Q|0\rangle=0.
$$

---

# 5. 结果汇总

自由 Dirac 场的 Noether 流与荷为：

$$
\boxed{
T_c^{\mu\nu}
=
i\bar\psi\gamma^\mu\partial^\nu\psi
-\eta^{\mu\nu}\mathcal L_D,
\qquad
\partial_\mu T_c^{\mu\nu}=0.
}
$$

对称化后：
$$
\boxed{
T_B^{\mu\nu}
=
\frac{i}{4}\bar\psi
\left(
\gamma^\mu\overleftrightarrow{\partial}^\nu
+
\gamma^\nu\overleftrightarrow{\partial}^\mu
\right)\psi,
\qquad
T_B^{\mu\nu}=T_B^{\nu\mu}.
}
$$

能量动量荷：
$$
\boxed{
P^\mu
=
\int\frac{d^3p}{(2\pi)^3}
\sum_s
p^\mu
\left(
b_s^\dagger b_s+d_s^\dagger d_s
\right).
}
$$

角动量张量：
$$
\boxed{
J^{\mu\nu\rho}
=
x^\nu T_c^{\mu\rho}
-
x^\rho T_c^{\mu\nu}
+
\frac12\bar\psi\gamma^\mu\sigma^{\nu\rho}\psi,
\qquad
\partial_\mu J^{\mu\nu\rho}=0.
}
$$

总角动量：
$$
\boxed{
J^{\mu\nu}
=
L^{\mu\nu}+S^{\mu\nu},
}
$$
$$
\boxed{
S^{\mu\nu}
=
\int d^3x\,\frac12\psi^\dagger\sigma^{\mu\nu}\psi.
}
$$

空间角动量模式表示：
$$
\boxed{
L^{ij}
=
\int\frac{d^3p}{(2\pi)^3}
\sum_s
\left[
b_s^\dagger
\left(-i p^{[i}\partial_{p_j]}\right)b_s
+
d_s^\dagger
\left(-i p^{[i}\partial_{p_j]}\right)d_s
\right],
}
$$
$$
\boxed{
S^{ij}
=
\int\frac{d^3p}{(2\pi)^3}
\frac{1}{2E_{\mathbf p}}
\sum_{s,r}
\left[
b_s^\dagger b_r\,
u_s^\dagger\frac12\sigma^{ij}u_r
+
d_s^\dagger d_r\,
v_r^\dagger\frac12\sigma^{ij}v_s
\right].
}
$$

相位荷：
$$
\boxed{
j^\mu=\bar\psi\gamma^\mu\psi,
\qquad
Q=\int d^3x\,\psi^\dagger\psi
=
\int\frac{d^3p}{(2\pi)^3}
\sum_s
\left(
b_s^\dagger b_s-d_s^\dagger d_s
\right).
}
$$

---

# 6. 关键物理点

1. **$T_c^{\mu\nu}$ 不对称**是因为 Dirac 场有内禀自旋；Belinfante 改进后 $T_B^{\mu\nu}$ 对称。  
2. **角动量张量包含自旋项**：
   $$
   S^{\mu\nu\rho}=\frac12\bar\psi\gamma^\mu\sigma^{\nu\rho}\psi,
   $$
   对标量场没有这一项。  
3. **总角动量**分为轨道和自旋：
   $$
   J^{\mu\nu}=L^{\mu\nu}+S^{\mu\nu}.
   $$
4. **相位荷 $Q$** 是粒子数减反粒子数：
   $$
   Q=N_b-N_d.
   $$
5. 所有二次型算符均取正常序，以去掉真空无穷大并保证 $P^\mu|0\rangle=Q|0\rangle=J^{\mu\nu}|0\rangle=0$。