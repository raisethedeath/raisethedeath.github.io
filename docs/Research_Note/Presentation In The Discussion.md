### **Presentation Script**

#### **[Slide 1 - Title]**
"Hello, everyone. It's an honor here to present my undergraduate research program collaborating with Prof. Zhenwei Yao before entering this group. Since most of this program was done during my grade two period, there might be some aspects that require further refinement, and I would highly appreciate your constructive feedback and suggestions. 

The title of my talk is: **Wave Propagation and Dislocation Dynamics in a 2D Annular Triangular Lattice Upon Expansion Boundary Condition**."

---

#### **[Slide 2 - Outline]**
"Here is the outline of my presentation. I will begin with an introduction to topological defects and our annular lattice model. Next, I will detail the model setup and simulation methods. In the third section, I will discuss shock wave propagation, our non-linear analytical model, and the symmetry evolution of the velocity field. Finally, we will analyze dislocation dynamics under different compression regimes, including nucleation, migration, and the formation of boundary structures."

---

#### **[Slide 3 - Topological Defect]**
"Let us begin with the theoretical background.  Our theoretical background is to investigate our annular triangular system under the perspective of TD.  By definition, TDs are stable localized structures that cannot be eliminated through continuous deformation.  Here the concept of the deformation is not from elasticity theory but from geometry and topology.  The topological defects were introduced  in the KTHNY theory to eplain the two dimensional melting problem and the two-step melting process is coupled with the unbinding of dislocation pairs and disclination pairs.

As shown on the slide, the elastic energy of an isolated disclination of charge $s$ scales quadratically with the system size $R$, whereas the elastic energy of an isolated dislocation of Burgers vector $\vec{b}$ scales logarithmically. The table summarizes the ranges of positional and orientational correlations across the solid, hexatic, and liquid phases."

---

#### **[Slide 4 - Focus of This Work]**
Despite the defects is first used in 2D X-Y spin models, the similarity of spin directions in x-y plane and the displacement field for 2D lattice define the 2D disclinations. The typical 5 coordination disclination has +1 charge while 7 coordination one has -1 charge. The 5-7 coordination pair compose a dislocation with Burgers vector can be determined by RHFS circurts. 
Our research is not to theoretically analyze these defects, but we can use these concepts in triangular lattice system to see what happens in a deformed state.

---

#### **[Slide 5 - Model & Methods Outline]**

#### **[Slide 6 - Model Setup & Methods]**
"We model a 2D triangular lattice within an annulus defined by $r_i(t) \le r \le r_o$. The particles interact via a standard Lennard-Jones potential $\Phi_{LJ}(r_{\alpha\beta})$. The system is driven by expanding the inner boundary $r_i(t)$ at a constant radial speed $v_e$. To confine the particles, we implement piecewise harmonic potentials $V_h(\mathbf{r}_\alpha, t)$ at the inner and outer boundaries. 

The simulation begins with a steepest descent relaxation to obtain a equilibrium configuration, we reduce the forces between each particles below ten to the minimus 5 ($10^{-5}$). And then use a symplectic Verlet integration scheme. Our units of length, velocity, and time are normalized using the L-J potential parameters $\sigma_0$ and $\epsilon_0$, and the particle mass $m_0$." Specially we choose the unit length as the equibilirium length between two L-J particles.

Based on our simulation phenomena, our study focuses on the following aspects like: 
1. The shock wave propagation especially its direction dependence.
2. The symmetry evolution of the velocity field, quantified by a custom-defined six-fold $C_6$ order parameter.
3. Third part is the resulting dislocation dynamics across different compression regimes in our annular geometry

---

#### **[Slide 8 - Analytical Description: Elastic Waves]**
The first part is to establish an analytical baseline, we take the continuum limit of a perfect 2D triangular lattice. And this can be treated as an isotropic elastic medium since its sixfold symmetry. 
Using the tequniques found in Landau's Elasticity theory, we do variation on the elastic stretching energy to get the familiar stress tensor expression and we can get the Navier-Chauchy equation connecting the acceleration and displacement fields. This formula is a quadratic form on the right hand side, thus we can decouple the displacement into longitudinal and transverse components.
The lame coeffecients can be expressed by our simulation parameters or so-called L-J units. Then we can get the longitudinal and transverse wave velocity expressed by the unit velocity.  

---

#### **[Slide 10 - Shock Wave Propagation]**
Then back to our simulation results, when driving the system by the expansion of our inner boundary, we find shock wave propagate from the inner radius and then propagate outwards. As exansion rate rises from zero point one to ten, the shock wave front undergo a transition from isotropic to anisotropic. Since isotropic wave is consistent with the longtidinal wave propagation in triangular lattice, the rising anisotropy can be attibuted to the rising nonlinear contributions of the L-J potential.  

We first focus on the quasi-isotropy shock wave when expansion rates are set to be 0.1v_0. It show a distinguished feature in the propagation process. Behind the wave front, very close to the inner boundary, the velocity distributions fit well with inverse $r$, which is a feature of mass conservation and the density in this region didn't change dramatically. However, the deviations come close to the wave front, the velocity distribution undergo a jump and this distinguished featrure remains in the whole process of wave propagations. 

Due to the Rankine-Hugoint jump condition, a lot of quantities such as temperature, pressure and velocities of particles may undergo a large jump near the wave front which is also found in our lattice model. We will come back to this latter to analyze how the compression influence the shock wave propagations.

We record the wave front position over time and shock wave velocity over expansion rates in (c) and (d). This provides a quantitative dependence of shock wave velocity on different directions and the expansion rates.

---

#### **[Slide 11 - Nonlinear Shock Theory & Rankine-Hugoniot EOS]**
"To explain the high-compression nonlinearity and anisotropy, we develop a third-order nonlinear shock theory. By expanding the energy density $U_\alpha$ under compressive strain $\eta$, we obtain a third-order elastic term modulated by $\cos 6\phi$, where $\phi$ is the angle relative to a specified lattice orientation. This term activates under high strain, breaking the isotropic symmetry of the wave. 

We check the shock wave velocity in a quasi-1D simulations. For quasi 1D case, we can focus on a specified an direction and neglect the complex interaction on different direction as the case in annulus region. And our simulation datas fit well with the theoretical results at least for expansion rates not too high.

---

#### **[Slide 12 - Velocity Symmetry Evolution]**
The direction dependence here implies a symmetry. At least in the first period of inner boundary expansion, the velocity field has six-fold symmetry. This symmetry is consistent with the inner symmetry of triangular lattice. However, longer simulation implies the symmetry will spontanuouly break and transition into a disorder state. 
In this part we want to capture how the symmetry broken happens. We record the accumulated $v_r$ differences on different directions, and we find these differences will drop to a valley at $t=6\tau_0$.  After that moment, the standard deviations become large and the C_6 symmetry has lost. To capture this transition, we define an order parameter. This order parameter will calculate the covarience between different directions. The higher the covarience, higher the six-fold symmetry. By taking this order parameter, we record the critical time when the symmetry broken for different expansion rates. And it decrease with the increasing expansion in line with our intuitions.

I want to further emphasize is that the symmetry broken is highly coupled with the Nucleation and movements of dislocations. Since I record the velocity fields when dislocations emerges and find the movement of dislocations destroy the velocity fields. Since the motion of dislocation are combined with the vortices structures. The shear deformation happened in the dislocations sites will disturb the original symmetry fields.

---

#### **[Slide 13 - Bessel Modes]**
Since the dislocation will disturb the fields, I also want to test whether the symmetry will maintain when no dislocation emerges. The red line in figure (a) is the case where \delta r_i equals 0.2 unit length and since no dislocation emerges, the six-fold symmetry is well preserved in the long time evolution. However, when some dislocations generate near the inner boundary, the velocity field is destroyed such as the result of blue line. The further record of how the kinetic energy and total potential changes also demonstrate this result. The Fourier spectrum of the kinetic energy shows the spectrum consistent with the Bessel mode which is the standing frequency modes of the annular geometry.

---

#### **[Slide 14 - Dislocation Dynamics Outline]**
"In this final section, I will focus on the nucleation, migration, and collective behavior of dislocations."

---

#### **[Slide 15 - Dislocation Dynamics In Different Compression Regions]**
"We begin with the quasi-static expansion regime. Assuming purely radial displacement, $\mathbf{u} = u_r(r)\hat{\mathbf{e}}_r$, the static Navier-Cauchy equation simplifies to a second-order differential equation. 

By applying boundary conditions where the inner radius undergoes displacement $h$ and the outer boundary is fixed, we solve for the radial displacement field $u_r(r)$. From this, we analytically derive the radial and tangential stress tensors, $\sigma_{rr}$ and $\sigma_{\phi\phi}$, which describe the background stress field experienced by any nucleated defects."

---

#### **[Slide 16 - Peach-Koehler Force & Sector Division]**
"For a dislocation in this stress field with Burgers vector $\mathbf{b} = b_r\hat{\mathbf{e}}_r + b_\phi\hat{\mathbf{e}}_\phi$, the Peach-Koehler force $f_b$ and the corresponding equipotential energy $\mathcal{U}$ are calculated as shown. The sign of $b_\phi \cdot b_r$ determines the glide direction: a positive sign (red) drives the dislocation outward, while a negative sign (blue) traps it near the inner boundary, aligning with the local minima of the equipotential energy. 

To systematically predict glide trajectories, we divide the annulus into 12 sectors and map the favorable slip paths for different Burgers vector orientations."

---

#### **[Slide 17 - Dislocation Nucleation, Migration & Merging]**
The dynamical simulations are shown here. We both calculate the Falk-Langer non-affine displacement and the peak values of non-affine displacement are where the disloations emerge and move. We find that those dislocations firstly appeared near the inner boundary due to the mismatch of circular and triangular geometry. Further the glide of dislocations are coupled with the vortices structures in displacement fields. 

We can also compare these results with our phase diagram of dislocation motions. We can see five dislocations are in the regime where they can easily glide outwards while the one in the right bottom pannel is stuck since the P-K force can not push the dislocation on the direction of Burgers vector.

We also observe the attraction of two dislocation. The addition of Burgers vectors follows the laws of vector addition. When we focused on the post attraction event of two dislocations, we also find some transient dislocations where the dislocation vectors become disorder around it.

---

#### **[Slide 18 - Non-Affine Displacement ($D_{min}^2$) Formulation]**
"For completeness, this slide outlines the calculation of the Falk-Langer non-affine displacement parameter $D_{min}^2$. For each particle $i$ and its neighbors $j$ in the reference state, we define relative position vectors $\mathbf{X}_j$ and $\mathbf{x}_j$. 

We then compute the local deformation gradient tensor $\mathbf{J}$ that minimizes the difference between the actual relative positions and the affine-transformed ones. By defining $\mathbf{F} = \mathbf{J} - \mathbf{I}$ and formulating the normal equations, we can solve for $\mathbf{F}$ using least squares. normal equations. This matrix expression of deformation tensor can be calculated by the left multiplication function in MATLAB. And the corresponding residual sum of squares gives the non-affine displacement.

---

#### **[Slide 19 - Grain Boundaries & Lattice Reversal]**
"In the late stages of compression, nucleated dislocations assemble into radial grain boundaries near the outer boundary, as seen in panel (a). We can see mismatch of lattice orientation on both sides of the grain boundary. How to understand this result? Since for a geometry, the topological charges will mostly concentrate on the corner of boundaries. When the boundaries are flattened, the topological charge will be switched to the inner area.

As compression continues, these grain boundaries migrate towards the boundaries, and defects of opposite signs annihilate. This is shown by the decrease in the defect count $N_q$ at later times in panel (d). 

It is noteable that the lattice will not melt even though we have not introduce any dissipation effects. The rising of the kinetic energy will be suppressed by the rising of potential. We also record the distribution of non-affine displacements. And we find the distribution will converge to a stationary distribution in the latter period of expansion. This result indicate that the lattice will not melt in the final stage. 

To test whether the highly compressed lattice will melt if we halt the expansion, we apply the Lindemann criterion. We estimate the Einstein frequency $\omega_E$ by taking the second derivative of the L-J potential, and compute the critical kinetic energy threshold $E_k^m$. As shown in panel (g), the actual kinetic energy $E_k$ stays below the melting threshold $E_k^m$, demonstrating that the crystal remains stable in a solid phase."

---

#### **[Slide 20 - Thanks]**
"That concludes my presentation. Thank you very much for your time and attention. I would be glad to take any questions or hear your suggestions."