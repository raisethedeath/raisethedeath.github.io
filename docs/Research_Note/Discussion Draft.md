$$
\mathbf{d}_i=\sqrt{\delta}\,\varepsilon\;
\frac{\sum_{j\in\mathcal{N}(i)}\hat{\mathbf{u}}_{ij}}{\bigl|\sum_{j\in\mathcal{N}(i)}\hat{\mathbf{u}}_{ij}\bigr|}
\;+\;\text{随机项},\qquad \hat{\mathbf{u}}_{ij}=\frac{\mathbf{r}_i-\mathbf{r}_j}{|\mathbf{r}_i-\mathbf{r}_j|}
$$

Here is a detailed, professional English presentation script based on the biophysics ppt. I have structured it logically so you can use it directly as a talk track, while also providing clear markers for when to transition between slides. 

I have divided the script into logical sections, highlighting the physical and biological significance of the data to facilitate your future discussions.

---

# Presentation Script: Biophysical Dynamics of Ants with and without Polymer-Like Objects

## Opening & Introduction (Slide 1)
**Speaker:**
"Hello everyone, and thank you for joining this discussion. Today, I will be presenting our recent biophysical analysis of ant collective behavior. Specifically, we designed an experiment to observe how ants explore an arena and interact with a flexible, polymer-like object. We will look at this from both a macroscopic, statistical mechanics perspective and a microscopic, individual-trajectory perspective. We will also compare this to a control experiment without the object to understand how environmental features alter their collective dynamics."

---

## Part 1: The Polymer-Like Object Experiment
### Macroscopic Dynamics (Slides 2 - 6)
**Speaker:**
*(Slide 2 & 3)* "Let's first look at the macroscopic picture. In the early stages—up to 1800 seconds—we mapped the spatial occupancy and trajectories of the ants. You can see a rapid expansion as ants leave the nest at the center and begin exploring the circular arena, gradually pushing towards the boundaries."

*(Slide 4 & 5)* "As time progresses from 1 hour to 4 hours (up to 14,400s), the heatmaps of occupancy time and mean dwell time show distinct clustering. The ants don't just diffuse randomly; their density becomes highly localized, strongly interacting with the central nest and the polymer object."

*(Slide 6)* "To quantify this structural compaction, we calculated the **Radius of Gyration ($R_g$)**. As you can see on the plot, $R_g$ stays relatively high initially but exhibits sharp drops around 5,000s and 10,000s. This indicates a physical contraction or clustering of the active ant population, likely corresponding to collective aggregation around the object or nest."

### Microscopic Dynamics (Slides 7 - 16)
**Speaker:**
*(Slide 7 & 8)* "Moving to the microscopic picture, we analyzed individual ant trajectories over the first 3 hours. We found that the ants' instantaneous speed follows a bimodal distribution, clearly separating into 'Wait' and 'Run' phases."

*(Slides 9 & 10)* "If we look closer at the velocity distribution, the tail follows a power-law characterized by an exponent $\beta$. We also tracked the peak speed ($v_0$) and critical speed ($v_c$) over time, noting how the distribution shifts as the ants transition from initial exploration to steady-state behavior."

*(Slides 11 & 12)* "The durations of the 'Run' and 'Wait' states are particularly interesting. The Run duration follows a truncated power-law ($\tau^{-\delta} e^{-t/\tau_r}$), while the Wait duration follows a standard power-law characterized by exponent $\gamma$. This heavy-tailed waiting time is a classic signature of anomalous diffusion."

*(Slides 13 & 14)* "Looking at the Mean Squared Displacement (MSD), we observe a clear transition from ballistic motion ($\sim \tau^2$) at short time lags to diffusive motion ($\sim \tau$) at longer time lags. By fitting this to our model, we extracted the effective diffusion coefficient ($D_{eff}$) and persistence time ($\tau_p$). Notably, the collective transport speed ($v_1$) is lower than the instantaneous peak speed ($v_0$), confirming that collective constraints slow down individual fast behaviors—a result consistent with recent literature."

*(Slide 15 & 16)* "Finally, the turn angle distribution is well-described by a von Mises distribution. The concentration parameter $\kappa$ increases over time, indicating that as the experiment goes on, ants exhibit higher forward persistence and turn less randomly."

---

## Part 2: The No-Object Control Experiment (Slides 17 - 23)
**Speaker:**
*(Slide 17)* "To understand the specific effect of the polymer, we ran a control experiment with no objects in the arena. Interestingly, we immediately noticed a significantly lower number of ants crawling out of the tube. While the biological reason is unclear, this lower density fundamentally changed the statistical patterns."

*(Slides 18 & 19)* "Macroscopically, looking at the 'never-visited area fraction,' the exploration trend has a similar shape to the polymer case, but the overall ability to explore the entire arena dramatically decreased due to the smaller active population."

*(Slides 20 - 23)* "When we compare the microscopic metrics—Velocity, Wait/Run tails, and Effective Diffusion—side by side (Slides 22-23), we see qualitative similarities but quantitative differences. For instance, the velocity tail parameter $\beta$ fluctuates differently, and the effective diffusion coefficient ($D_{eff}$) curves show different transient behaviors, suggesting the polymer object acts as a catalyst for maintaining higher activity and distinct kinetic states."

---

## Part 3: Spatial Polarization and Collective Modes (Slides 24 - 38)
**Speaker:**
*(Slides 24 & 25)* "Next, we investigated a striking visual phenomenon: in the absence of objects, ants tended to walk in circles along the boundary. To quantify this, we utilized the analytical framework for local polarization $M(t)$ proposed by Echeverría-Huarte et al. (Nat. Commun. 2026), taking the cross product of the position and velocity vectors."

*(Slides 26 - 28)* "Comparing the local polarization heatmaps, we see that the boundary absolutely dominates the total currents. The probability density functions (PDFs) of $M(t)$ at the boundary show a strong skew. Over a 48-hour period, these edge currents were predominantly clockwise, showing strong chiral symmetry breaking at the borders."

*(Slides 29 - 31)* "Because the boundary dominates, it is crucial to separate the arena into three zones: near the nest, the bulk, and the boundary. As shown in the broken-down metrics, boundary ants have significantly higher persistence, longer run durations, and higher effective velocity compared to ants in the bulk or near the nest. The boundary acts almost like a 'highway' for them."

*(Slides 32 & 33)* "To understand the density fluctuations on a theoretical level, we calculated the dynamic structure factor $F_s(q, \Delta t)$ and $S_s(q, \omega)$. The decay profiles show that the dynamics are non-Brownian. In frequency space, the behavior scales differently than a standard Lorentzian, indicating anomalous, persistent collective motion."

*(Slide 38)* "Finally, looking at the static structure factor over incredibly long timescales (up to 108,000 seconds), we identified distinct spatial frequencies. Specifically, a peak at $\delta q \approx 0.47 \, mm^{-1}$ translates to a characteristic length scale of $\delta x \approx 13.33 \, mm$. This suggests a subtle, underlying spatial periodicity or clustering distance that the ants naturally maintain during their collective steady state."

---

## Conclusion & Discussion
**Speaker:**
"To summarize, our analysis reveals three key findings:
1. **The presence of the polymer object** fundamentally alters the macroscopic clustering (as seen in the Radius of Gyration) and maintains a higher active foraging population.
2. **Microscopically**, ant motion is a complex mix of ballistic and diffusive regimes, governed by heavy-tailed 'Wait' and 'Run' distributions.
3. **Spatially**, the system is highly heterogeneous. Boundaries induce strong, persistent chiral edge currents, while the bulk exhibits anomalous density fluctuations with a characteristic spatial periodicity of about 1.3 cm.

This framework gives us a robust physical model of collective insect behavior. I would now like to open the floor for discussion. We can delve deeper into the biological implications of the boundary currents, or discuss the statistical mechanics of the dynamic structure factor."

---

### 💡 Tips for your actual meeting:
*   **For Biologists:** Emphasize the "No Object vs. Object" behavior (why did fewer ants come out? Is the polymer a stimulus?) and the "Wait vs. Run" distributions.
*   **For Physicists:** Spend more time on **Slides 14 (MSD/Deff), 25 (Polarization $M(t)$), and 32/38 (Structure Factor)**. The transition from $\sim \tau^2$ to $\sim \tau$ and the non-Lorentzian $\omega^{-2}$ scaling are classic soft-matter/active-matter physics topics.