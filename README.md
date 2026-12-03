# Industrial Engineering Interactive Lab

A free, bilingual (English and Arabic) browser laboratory for learning core industrial engineering and operations research models. The project is designed for classroom demonstrations and independent exploration: change inputs, observe outputs, and connect the calculations to their assumptions.

## Run it

Open `index.html` in a modern browser. No build step, server, API key, paid service, account, or backend is required. The app is static and can be hosted on GitHub Pages.

## Modules

1. **Linear programming:** Editable two-variable objective and linear `≤` constraints. Enumerates pairwise intersections and non-negativity boundaries, filters feasible corner points, and chooses the best objective value. Includes a graphical view of constraint lines and the selected point.
2. **Transportation:** Editable costs, supplies, and demands for a 2 × 3 model. Balances an unbalanced model with a zero-cost dummy source/destination and computes a feasible starting allocation with the northwest-corner method. Displays total shipping cost.
3. **Inventory / newsvendor:** Finds the normal-demand critical-fractile order quantity and numerically estimates expected profit for a single selling period.
4. **M/M/1 queue:** Computes utilization, queue waiting time, system time, and mean queue length. Shows a clear warning when arrival rate is at least the service rate.
5. **Forecasting:** Compares naïve and moving-average forecasts on editable observations and reports MAE, RMSE, and MAPE over a common evaluation window.

## Assumptions and limitations

- This is an educational calculator, not a solver service. Numerical results should be checked before operational use.
- Linear programming supports two non-negative variables and constraints of the form `a x₁ + b x₂ ≤ c`; it does not detect unboundedness comprehensively or handle integer, equality, or sensitivity-analysis models.
- Transportation uses a northwest-corner feasible allocation, not a minimum-cost optimization algorithm. Its dummy balancing cells have zero cost; model a penalty explicitly when that is more appropriate.
- Newsvendor assumes normally distributed demand, a single selling period, no fixed order costs, and price greater than unit cost and salvage value. Expected profit is approximated numerically.
- M/M/1 assumes one server, Poisson arrivals, exponential service, and steady state. Waiting-time outputs use the same time unit as the input rates.
- Forecasting is univariate. MAPE is undefined for zero actual observations; use strictly positive observations for meaningful MAPE comparisons.

## Accessibility and language

Use the language control to switch between English and Arabic. Arabic uses right-to-left layout. Controls have labels, results announce updates, charts have accessible descriptions, keyboard focus is visible, and the interface adapts to narrow screens. A theme control switches between light and dark palettes.

## License

Released under the MIT License. See [LICENSE](LICENSE).

