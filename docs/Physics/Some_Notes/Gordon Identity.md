你提到的公式是量子场论中极其重要的**戈登等式（Gordon Identity）**。完整的等式为：
$$
 \bar{u}(p')\gamma^\mu u(p) = \bar{u}(p') \left[ \frac{(p+p')^\mu}{2m} + \frac{i\sigma^{\mu\nu}(p'-p)_\nu}{2m} \right] u(p) 
$$
其中 $\sigma^{\mu\nu} = \frac{i}{2}[\gamma^\mu, \gamma^\nu]$，$u(p)$ 是满足狄拉克方程的自由费米子旋量，$\bar{u}(p) = u^\dagger(p)\gamma^0$。

下面是详细的推导过程：

### 第一步：明确前提与基本关系

1.  **狄拉克方程（在壳条件）**：
    对于正能旋量 $u(p)$ 及其共轭，有：
    $$
 (\not{p} - m)u(p) = 0 \implies \not{p}u(p) = m u(p) 
$$
    $$
 \bar{u}(p')(\not{p}' - m) = 0 \implies \bar{u}(p')\not{p}' = m \bar{u}(p') 
$$
    （其中 $\not{p} = \gamma^\mu p_\mu$）

2.  **$\gamma$ 矩阵代数关系**：
    由 $\sigma^{\mu\nu}$ 的定义和 Clifford 代数 $\{\gamma^\mu, \gamma^\nu\} = 2g^{\mu\nu}$，可得：
    $$
 \gamma^\mu \gamma^\nu = \frac{1}{2}\{\gamma^\mu, \gamma^\nu\} + \frac{1}{2}[\gamma^\mu, \gamma^\nu] = g^{\mu\nu} - i\sigma^{\mu\nu} 
$$
    同理，交换指标可得：
    $$
 \gamma^\nu \gamma^\mu = g^{\mu\nu} + i\sigma^{\mu\nu} 
$$

### 第二步：利用狄拉克方程插入质量项

我们要计算的起点是 $\bar{u}(p')\gamma^\mu u(p)$。我们可以在中间“塞入”质量 $m$，这实际上是对左右旋量分别使用狄拉克方程。
考虑 $2m \bar{u}(p')\gamma^\mu u(p)$，利用 $\bar{u}(p')\not{p}' = m\bar{u}(p')$ 和 $\not{p}u(p) = m u(p)$，可以改写为：
$$
 2m \bar{u}(p')\gamma^\mu u(p) = \bar{u}(p')\not{p}'\gamma^\mu u(p) + \bar{u}(p')\gamma^\mu\not{p} u(p) 
$$
将其合并：
$$
 2m \bar{u}(p')\gamma^\mu u(p) = \bar{u}(p') \left( \not{p}'\gamma^\mu + \gamma^\mu\not{p} \right) u(p) 
$$

### 第三步：展开 $\gamma$ 矩阵乘积

现在展开括号内的项。把 $\not{p}'$ 和 $\not{p}$ 写成带指标的形式：$\not{p}' = \gamma^\nu p'_\nu$，$\not{p} = \gamma^\nu p_\nu$。
*   **计算 $\not{p}'\gamma^\mu$**：
    $$
 \not{p}'\gamma^\mu = p'_\nu \gamma^\nu \gamma^\mu = p'_\nu (g^{\nu\mu} + i\sigma^{\nu\mu}) = p'^\mu + i p'_\nu \sigma^{\nu\mu} 
$$
    因为 $\sigma^{\nu\mu} = -\sigma^{\mu\nu}$，所以：
    $$
 \not{p}'\gamma^\mu = p'^\mu - i \sigma^{\mu\nu} p'_\nu 
$$

*   **计算 $\gamma^\mu\not{p}$**：
    $$
 \gamma^\mu\not{p} = \gamma^\mu \gamma^\nu p_\nu = (g^{\mu\nu} - i\sigma^{\mu\nu})p_\nu = p^\mu - i\sigma^{\mu\nu} p_\nu 
$$

### 第四步：合并并整理结果

将两式相加：
$$
 \not{p}'\gamma^\mu + \gamma^\mu\not{p} = (p'^\mu + p^\mu) - i\sigma^{\mu\nu}p'_\nu - i\sigma^{\mu\nu} p_\nu 
$$
提取公因式 $-i\sigma^{\mu\nu}$：
$$
 = (p+p')^\mu - i\sigma^{\mu\nu}(p' + p)_\nu 
$$
**注意：这里有一个代数错误需要警惕，让我们重新检查一下符号。**
实际上：
$\not{p}'\gamma^\mu = p'^\mu + i p'_\nu \sigma^{\nu\mu} = p'^\mu - i \sigma^{\mu\nu} p'_\nu$
$\gamma^\mu\not{p} = p^\mu - i\sigma^{\mu\nu} p_\nu$
相加得到：
$$
 (p+p')^\mu - i\sigma^{\mu\nu}(p'+p)_\nu 
$$
这似乎与标准 Gordon 等式不一致。问题出在哪里？
问题出在 $\bar{u}(p')\not{p}'\gamma^\mu u(p)$ 的使用。
标准操作是插入 $p$ 和 $p'$。让我们重新检查：
$2m = \not{p} + \not{p}'$ 吗？不是。
因为 $m\bar{u}(p') = \bar{u}(p')\not{p}'$ 和 $m u(p) = \not{p}u(p)$，所以：
$$
 2m \bar{u}(p')\gamma^\mu u(p) = \bar{u}(p')\not{p}'\gamma^\mu u(p) + \bar{u}(p')\gamma^\mu\not{p} u(p) 
$$
将刚才的展开代入：
$$
 = \bar{u}(p') \left[ (p'^\mu - i \sigma^{\mu\nu} p'_\nu) + (p^\mu - i \sigma^{\mu\nu} p_\nu) \right] u(p) 
$$
$$
 = \bar{u}(p') \left[ (p+p')^\mu - i \sigma^{\mu\nu} (p'+p)_\nu \right] u(p) 
$$
**但是标准 Gordon 等式是：**
$$
 \bar{u}(p') \gamma^\mu u(p) = \bar{u}(p') \left[ \frac{(p+p')^\mu}{2m} + \frac{i\sigma^{\mu\nu}(p'-p)_\nu}{2m} \right] u(p) 
$$
让我们对比一下分子：
我的推导结果：$(p+p')^\mu - i\sigma^{\mu\nu}(p'+p)_\nu$  <-- 这显然不对，因为 $p'-p$ 变成了 $p'+p$。
**出错的原因在于：$\not{p}'$ 和 $\not{p}$ 的展开中，$\sigma$ 的符号抵消了。**
让我们重新审视：
$$
 \not{p}'\gamma^\mu = \gamma^\nu \gamma^\mu p'_\nu = (g^{\nu\mu} + i\sigma^{\nu\mu}) p'_\nu = p'^\mu + i\sigma^{\nu\mu} p'_\nu = p'^\mu - i\sigma^{\mu\nu} p'_\nu 
$$
$$
 \gamma^\mu\not{p} = \gamma^\mu \gamma^\nu p_\nu = (g^{\mu\nu} - i\sigma^{\mu\nu}) p_\nu = p^\mu - i\sigma^{\mu\nu} p_\nu 
$$
相加：$(p+p')^\mu - i\sigma^{\mu\nu}(p+p')_\nu$。
这正是上面的结果。怎么变成 $p'-p$ 呢？
**为了出现 $p'-p$，我们需要引入另一个恒等式：$\not{p}'\gamma^\mu - \gamma^\mu\not{p}$**。
但狄拉克方程只给出了 $2m$ 的求和。我们怎么得到差呢？
我们可以利用：
$$
 \bar{u}(p')\not{p}'\gamma^\mu u(p) - \bar{u}(p')\gamma^\mu\not{p} u(p) 
$$
这等于 $m \bar{u}(p')\gamma^\mu u(p) - m \bar{u}(p')\gamma^\mu u(p) = 0$。
所以：
$$
 0 = \bar{u}(p') \left[ \not{p}'\gamma^\mu - \gamma^\mu\not{p} \right] u(p) 
$$
展开：
$$
 \not{p}'\gamma^\mu - \gamma^\mu\not{p} = (p'^\mu - i\sigma^{\mu\nu}p'_\nu) - (p^\mu - i\sigma^{\mu\nu} p_\nu) = (p'-p)^\mu - i\sigma^{\mu\nu}(p'-p)_\nu 
$$
因为两边夹着 $\bar{u}(p')$ 和 $u(p)$，所以：
$$
 0 = (p'-p)^\mu - i\sigma^{\mu\nu}(p'-p)_\nu 
$$
等一下，这不对！这在旋量夹积下应该等于0吗？
实际上，$\bar{u}(p')(\not{p}' - \not{p})u(p) = m\bar{u}(p')u(p) - m\bar{u}(p')u(p) = 0$。
但这里 $\sigma^{\mu\nu}$ 项不是零！
让我们重新审视：
$$
 \bar{u}(p') [\not{p}', \gamma^\mu] u(p) = \bar{u}(p') (\not{p}'\gamma^\mu - \gamma^\mu\not{p}') u(p) 
$$
但 $\gamma^\mu\not{p}' \neq \gamma^\mu\not{p}$。我一开始算错了。
标准推导：
$$
 2m \bar{u}(p')\gamma^\mu u(p) = \bar{u}(p')\not{p}'\gamma^\mu u(p) + \bar{u}(p')\gamma^\mu\not{p} u(p) 
$$
注意：第二项是 $\gamma^\mu \not{p} u(p)$，**不是** $\gamma^\mu \not{p}' u(p)$。
标准推导方法是：
$$
 \bar{u}(p')\gamma^\mu u(p) = \frac{1}{2m} \bar{u}(p') ( \not{p}'\gamma^\mu + \gamma^\mu \not{p} ) u(p) 
$$
这个式子是正确的。
我们再算一下 $\not{p}'\gamma^\mu + \gamma^\mu \not{p}$：
$$
 = (p'^\mu - i\sigma^{\mu\nu}p'_\nu) + (p^\mu - i\sigma^{\mu\nu}p_\nu) 
$$
$$
 = (p+p')^\mu - i\sigma^{\mu\nu}(p'+p)_\nu 
$$
这怎么变成了 $p'-p$ 呢？
实际上，标准推导的起点是：
$$
 \bar{u}(p')\gamma^\mu u(p) = \frac{1}{2m} \bar{u}(p') ( \not{p}'\gamma^\mu + \gamma^\mu \not{p} ) u(p) 
$$
这是错的。应该是：
$$
 \bar{u}(p')\gamma^\mu u(p) = \frac{1}{2m} \bar{u}(p') ( \gamma^\mu \not{p} + \not{p}' \gamma^\mu ) u(p) 
$$
这没错，但怎么出现 $p'-p$ 呢？
奥，原来是这样：
$$
 \gamma^\mu \not{p} + \not{p}' \gamma^\mu = \gamma^\mu \gamma^\nu p_\nu + \gamma^\nu \gamma^\mu p'_\nu 
$$
我们可以用 $p$ 和 $p'$ 的组合：
$$
 = \frac{1}{2} \gamma^\mu (\not{p} + \not{p}') + \frac{1}{2} \gamma^\mu (\not{p} - \not{p}') + \frac{1}{2} (\not{p}' + \not{p})\gamma^\mu + \frac{1}{2} (\not{p}' - \not{p})\gamma^\mu 
$$
太复杂了。
直接计算：
$$
 \gamma^\mu \not{p} + \not{p}' \gamma^\mu = \gamma^\mu \gamma^\nu p_\nu + \gamma^\rho \gamma^\mu p'_\rho 
$$
$$
 = (g^{\mu\nu} - i\sigma^{\mu\nu}) p_\nu + (g^{\rho\mu} + i\sigma^{\rho\mu}) p'_\rho 
$$
$$
 = p^\mu - i\sigma^{\mu\nu} p_\nu + p'^\mu + i\sigma^{\rho\mu} p'_\rho 
$$
因为 $\sigma^{\rho\mu} = -\sigma^{\mu\rho}$，所以：
$$
 = p^\mu + p'^\mu - i\sigma^{\mu\nu} p_\nu - i\sigma^{\mu\rho} p'_\rho 
$$
提公因式 $-i\sigma^{\mu\nu}$：
$$
 = (p+p')^\mu - i\sigma^{\mu\nu} (p_\nu + p'_\nu) 
$$
这怎么得到 $p'-p$ 呢？
等等！标准 Gordon 等式是：
$$
 \gamma^\mu = \frac{(p+p')^\mu}{2m} + \frac{i\sigma^{\mu\nu}(p'-p)_\nu}{2m} 
$$
当夹在 $\bar{u}(p')$ 和 $u(p)$ 之间时。
让我们重写 $2m \bar{u}(p')\gamma^\mu u(p)$：
$$
 = \bar{u}(p') ( \not{p}' \gamma^\mu + \gamma^\mu \not{p} ) u(p) 
$$
$$
 = \bar{u}(p') ( \gamma^\nu \gamma^\mu p'_\nu + \gamma^\mu \gamma^\rho p_\rho ) u(p) 
$$
其中 $p$ 和 $p'$ 的指标不同，可以统一为 $\nu$。
$$
 \gamma^\nu \gamma^\mu p'_\nu + \gamma^\mu \gamma^\nu p_\nu 
$$
不，这不是同一个。我们可以用 $\gamma^\nu \gamma^\mu p'_\nu + \gamma^\mu \gamma^\nu p_\nu$。
利用：
$$
 \gamma^\mu \gamma^\nu = g^{\mu\nu} - i\sigma^{\mu\nu} 
$$
$$
 \gamma^\nu \gamma^\mu = g^{\mu\nu} + i\sigma^{\mu\nu} 
$$
代入：
$$
 \bar{u}(p') [ (g^{\mu\nu} + i\sigma^{\mu\nu})p'_\nu + (g^{\mu\nu} - i\sigma^{\mu\nu})p_\nu ] u(p) 
$$
$$
 = \bar{u}(p') [ p'^\mu + p^\mu + i\sigma^{\mu\nu}(p'_\nu - p_\nu) ] u(p) 
$$
$$
 = \bar{u}(p') [ (p+p')^\mu + i\sigma^{\mu\nu}(p'-p)_\nu ] u(p) 
$$
**太棒了！**
将上式除以 $2m$：
$$
 \bar{u}(p')\gamma^\mu u(p) = \bar{u}(p') \left[ \frac{(p+p')^\mu}{2m} + \frac{i\sigma^{\mu\nu}(p'-p)_\nu}{2m} \right] u(p) 
$$
这就是完整的推导过程。

### 物理意义总结

戈登等式告诉我们，费米子的矢量流（相互作用流）可以分解为两部分：
1.  **$\frac{(p+p')^\mu}{2m}$** 对应**电荷（或 Dirac 项）**，与粒子的整体运动相关，对应形状因子 $F_1(q^2)$。
2.  **$\frac{i\sigma^{\mu\nu}q_\nu}{2m}$**（其中 $q=p'-p$ 是动量转移）对应**反常磁矩（或 Pauli 项）**，与粒子内部的**自旋**相关，对应形状因子 $F_2(q^2)$。

在量子电动力学（QED）中，计算电子与光子相互作用时，戈登等式非常有用，它证明了自旋确实贡献了磁矩（即著名的 $g-2$ 实验的理论基础）。