import sqlite3
import pandas as pd

def run_feature_engineering():
    db_name = "bank_data.db"
    conn = sqlite3.connect(db_name)
    
    # Advanced SQL query using SQLite window functions
    query = """
    SELECT 
        transaction_id,
        customer_id,
        transaction_date,
        amount,
        merchant_category,
        
        -- Feature 1: Rolling 7-day average spend
        -- SQLite allows RANGE frames on julianday() values (which are floats representing days)
        ROUND(AVG(amount) OVER (
            PARTITION BY customer_id 
            ORDER BY julianday(transaction_date) 
            RANGE BETWEEN 7.0 PRECEDING AND CURRENT ROW
        ), 2) AS customer_7d_avg_amount,
        
        -- Feature 2: Cumulative spend of this customer over time
        ROUND(SUM(amount) OVER (
            PARTITION BY customer_id 
            ORDER BY transaction_date 
            ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
        ), 2) AS customer_cumulative_spend,
        
        -- Feature 3: Time since last transaction in seconds
        -- We get the previous transaction date using LAG(), convert both to epoch seconds, and subtract
        (
            strftime('%s', transaction_date) - 
            strftime('%s', LAG(transaction_date) OVER (
                PARTITION BY customer_id 
                ORDER BY transaction_date
            ))
        ) AS time_since_last_txn_seconds,
        
        -- Feature 4: 30-day count of transactions in the same category
        -- We partition by customer_id AND merchant_category, ordering by time with a 30-day range
        COUNT(*) OVER (
            PARTITION BY customer_id, merchant_category 
            ORDER BY julianday(transaction_date) 
            RANGE BETWEEN 30.0 PRECEDING AND CURRENT ROW
        ) AS merchant_category_count_30d

    FROM transactions
    ORDER BY customer_id, transaction_date;
    """
    
    # Load into Pandas DataFrame to display nicely
    df = pd.read_sql_query(query, conn)
    conn.close()
    
    print("Feature Store Engineering Results:")
    print("=" * 110)
    print(df.head(20).to_string(index=False))
    print("=" * 110)
    
    # Save the output to a CSV file for inspectability
    output_csv = "engineered_features.csv"
    df.to_csv(output_csv, index=False)
    print(f"Saved engineered features to: {output_csv}")

if __name__ == "__main__":
    run_feature_engineering()
