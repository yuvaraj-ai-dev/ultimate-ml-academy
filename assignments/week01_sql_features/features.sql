-- Write your SQL feature engineering query below.
-- The query should select from the 'transactions' table and return:
-- transaction_id, customer_id, transaction_date, amount, merchant_category, and the 4 features:
-- 1. customer_7d_avg_amount (Rolling 7-day average spend of this customer)
-- 2. customer_cumulative_spend (Cumulative spend of this customer over time)
-- 3. time_since_last_txn_seconds (Seconds elapsed since the customer's last transaction)
-- 4. merchant_category_count_30d (Number of transactions this customer has done in this category in the last 30 days)

-- Tip: SQLite doesn't support INTERVAL syntax easily. You can calculate date differences
-- by using the julianday() function or converting timestamps to seconds with strftime('%s', ...).

SELECT 
    transaction_id,
    customer_id,
    transaction_date,
    amount,
    merchant_category,
    
    -- Feature 1: Rolling 7-day average spend
    -- TODO: Write window function here
    NULL AS customer_7d_avg_amount,
    
    -- Feature 2: Cumulative spend over time
    -- TODO: Write window function here
    NULL AS customer_cumulative_spend,
    
    -- Feature 3: Time since last transaction in seconds
    -- TODO: Write LAG and strftime difference calculation here
    NULL AS time_since_last_txn_seconds,
    
    -- Feature 4: 30-day count of transactions in the same category
    -- TODO: Write category-based count window function here
    NULL AS merchant_category_count_30d

FROM transactions
ORDER BY customer_id, transaction_date;
