-- ============================================================
-- CALIE Session 9 : Build the shop-floor analysis database
-- Run this only if you want to rebuild shopfloor.db from the CSVs.
-- In the SQLite CLI:   .mode csv
--                      .import S9_products.csv products   (etc.)
-- ============================================================

DROP TABLE IF EXISTS production_runs;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS machines;
DROP TABLE IF EXISTS operators;

CREATE TABLE products (
    product_id     INTEGER PRIMARY KEY,
    product_name   TEXT,
    standard_cost  REAL,
    category       TEXT
);

CREATE TABLE machines (
    machine_id     INTEGER PRIMARY KEY,
    machine_name   TEXT,
    line           TEXT,
    purchase_year  INTEGER
);

CREATE TABLE operators (
    operator_id    INTEGER PRIMARY KEY,
    operator_name  TEXT,
    shift          TEXT,
    hire_year      INTEGER
);

CREATE TABLE production_runs (
    run_id          INTEGER PRIMARY KEY,
    run_date        TEXT,
    product_id      INTEGER,
    machine_id      INTEGER,
    operator_id     INTEGER,
    units_produced  INTEGER,
    defects         INTEGER,
    avg_cycle_s     REAL
);

-- After creating tables, import each CSV into its table
-- (see the manual for the .import commands or use DB Browser for SQLite).
