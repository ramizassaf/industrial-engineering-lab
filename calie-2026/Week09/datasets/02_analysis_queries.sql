-- ============================================================
-- CALIE Session 9 : IE Data-Analysis Queries (analysis, not admin)
-- Database: shopfloor.db
-- ============================================================

-- Q1. How many runs and total units do we have? (SELECT, aggregate)
SELECT COUNT(*) AS total_runs,
       SUM(units_produced) AS total_units,
       SUM(defects) AS total_defects
FROM production_runs;

-- Q2. Output and defect rate by product (JOIN + GROUP BY)
SELECT p.product_name,
       SUM(r.units_produced)                      AS units,
       SUM(r.defects)                             AS defects,
       ROUND(100.0*SUM(r.defects)/SUM(r.units_produced), 2) AS defect_rate_pct
FROM production_runs r
JOIN products p ON r.product_id = p.product_id
GROUP BY p.product_name
ORDER BY units DESC;

-- Q3. Which line has the highest defect rate? (JOIN through machines)
SELECT m.line,
       SUM(r.units_produced) AS units,
       ROUND(100.0*SUM(r.defects)/SUM(r.units_produced), 2) AS defect_rate_pct
FROM production_runs r
JOIN machines m ON r.machine_id = m.machine_id
GROUP BY m.line
ORDER BY defect_rate_pct DESC;

-- Q4. Day vs Night shift performance (JOIN through operators)
SELECT o.shift,
       COUNT(*)                AS runs,
       AVG(r.avg_cycle_s)      AS avg_cycle_s,
       SUM(r.units_produced)   AS units
FROM production_runs r
JOIN operators o ON r.operator_id = o.operator_id
GROUP BY o.shift;

-- Q5. Top 5 operators by output (ORDER BY + LIMIT)
SELECT o.operator_name,
       SUM(r.units_produced) AS units
FROM production_runs r
JOIN operators o ON r.operator_id = o.operator_id
GROUP BY o.operator_name
ORDER BY units DESC
LIMIT 5;

-- Q6. Only the runs that breached a 4% defect target (WHERE on a computed ratio)
SELECT run_id, run_date, units_produced, defects,
       ROUND(100.0*defects/units_produced, 1) AS defect_pct
FROM production_runs
WHERE units_produced > 0
  AND 1.0*defects/units_produced > 0.04
ORDER BY defect_pct DESC
LIMIT 10;

-- Q7. Monthly output trend (string functions on the date text)
SELECT substr(run_date, 1, 7) AS month,
       SUM(units_produced)     AS units,
       SUM(defects)            AS defects
FROM production_runs
GROUP BY month
ORDER BY month;

-- Q8. Pareto of defects by product with a running total (window function)
SELECT product_name, defects,
       SUM(defects) OVER (ORDER BY defects DESC) AS cumulative_defects,
       ROUND(100.0 * SUM(defects) OVER (ORDER BY defects DESC)
             / SUM(defects) OVER (), 1)          AS cumulative_pct
FROM (
    SELECT p.product_name, SUM(r.defects) AS defects
    FROM production_runs r
    JOIN products p ON r.product_id = p.product_id
    GROUP BY p.product_name
)
ORDER BY defects DESC;

-- Q9. Average cycle time per machine, flag the slow ones (CASE)
SELECT m.machine_name,
       ROUND(AVG(r.avg_cycle_s), 1) AS avg_cycle_s,
       CASE WHEN AVG(r.avg_cycle_s) > 25 THEN 'Slow' ELSE 'OK' END AS status
FROM production_runs r
JOIN machines m ON r.machine_id = m.machine_id
GROUP BY m.machine_name
ORDER BY avg_cycle_s DESC;

-- Q10. Cost of scrap by category (multi-join + arithmetic)
SELECT p.category,
       SUM(r.defects) AS defect_units,
       ROUND(SUM(r.defects * p.standard_cost), 2) AS scrap_cost_usd
FROM production_runs r
JOIN products p ON r.product_id = p.product_id
GROUP BY p.category
ORDER BY scrap_cost_usd DESC;
