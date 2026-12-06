-- ============================================================
-- CALIE Session 9 : Exercise starter queries (write your own answers)
-- Database: shopfloor.db
-- ============================================================

-- EX9.1  List every product with its standard cost, most expensive first.
-- TODO: SELECT ... FROM products ORDER BY ...;

-- EX9.2  Total units produced per machine. Which machine made the most?
-- TODO: JOIN production_runs to machines, GROUP BY machine.

-- EX9.3  Defect rate per operator. Who needs coaching?
-- TODO: JOIN to operators, compute 100.0*defects/units.

-- EX9.4  Monthly defect rate trend for Line A only.
-- TODO: filter to Line A (via machines), GROUP BY substr(run_date,1,7).

-- EX9.5  Build a Pareto of scrap cost by product using a window function.
-- TODO: adapt Q8 + Q10 to rank products by defects*standard_cost.
