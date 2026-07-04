# 📊 Week 1 Assignment: SQL Feature Store for Banking Transactions

## 🎯 Objective
Your goal is to build an automated SQL pipeline that takes raw credit card transaction data and extracts rolling aggregates, statistics, and lag features. This is the exact type of feature engineering required to feed models like XGBoost for Credit Risk and Fraud Detection.

---

## 🧠 Memory Trick: SQL Window Functions
If you ever get confused by window functions (`PARTITION BY`), use this mental image:
*   **`PARTITION BY customer_id`:** Imagine you are a school principal. You gather all students (rows) into different classrooms (partitions) based on their homeroom (customer ID).
*   **`ORDER BY transaction_date`:** Inside each classroom, you line the students up in order of their age (transaction time).
*   **`ROWS BETWEEN 6 PRECEDING AND CURRENT ROW`:** You ask each student to look back at the 6 students behind them in line and calculate their average height (rolling 7-day volume).

---

## 🗄️ Database Schema
We will work with a SQLite database containing a `transactions` table with this schema:

| Column | Type | Description |
| :--- | :--- | :--- |
| `transaction_id` | TEXT (PK) | Unique ID of the transaction |
| `customer_id` | TEXT | ID of the bank customer |
| `transaction_date` | TIMESTAMP | Date and time of transaction |
| `amount` | NUMERIC | Transaction amount in AUD |
| `merchant_category` | TEXT | Category of merchant (e.g., 'Groceries', 'Retail', 'Gambling') |

---

## 🛠️ Tasks
Write a SQL query (or queries) in `features.sql` that extracts the following features for each transaction:
1.  **`customer_7d_avg_amount`**: The rolling 7-day average transaction amount for the customer.
2.  **`customer_cumulative_spend`**: The total cumulative spend of the customer up to the current transaction.
3.  **`time_since_last_txn_seconds`**: The number of seconds elapsed since the customer's previous transaction. *(Hint: Use `LAG` and `strftime` or subtraction).*
4.  **`merchant_category_count_30d`**: How many times this customer shopped at this specific category (e.g. 'Gambling') in the last 30 days.

---

## 🚀 Get Started
1. Run the Python setup script to generate a local SQLite database containing simulated banking transaction data:
   ```bash
   python setup_db.py
   ```
2. Open your database tool or write a python script to run your SQL query against `bank_data.db`.
3. Save your final query in `features.sql`.
