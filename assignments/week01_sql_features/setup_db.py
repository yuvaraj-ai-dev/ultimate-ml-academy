import sqlite3
import random
from datetime import datetime, timedelta

def create_mock_bank_data():
    db_name = "bank_data.db"
    conn = sqlite3.connect(db_name)
    cursor = conn.cursor()

    # Create table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS transactions (
        transaction_id TEXT PRIMARY KEY,
        customer_id TEXT,
        transaction_date TEXT,
        amount REAL,
        merchant_category TEXT
    )
    """)

    customers = [f"CUST{i:04d}" for i in range(1, 11)] # 10 customers
    categories = ["Groceries", "Retail", "Gambling", "Dining", "Entertainment", "Utility"]
    
    # Start date 90 days ago
    start_date = datetime.now() - timedelta(days=90)
    
    transactions = []
    txn_counter = 1
    
    for customer in customers:
        # Generate random number of transactions per customer (50 to 150)
        num_txns = random.randint(50, 150)
        current_time = start_date
        
        for _ in range(num_txns):
            # Advance time by a random amount (between 1 hour and 3 days)
            hours_to_add = random.uniform(1, 72)
            current_time += timedelta(hours=hours_to_add)
            
            if current_time > datetime.now():
                break
                
            txn_id = f"TXN{txn_counter:06d}"
            amount = round(random.uniform(5, 500), 2)
            # High amount gambling transactions sometimes
            category = random.choice(categories)
            if category == "Gambling" and random.random() < 0.1:
                amount = round(random.uniform(1000, 5000), 2)
                
            transactions.append((
                txn_id,
                customer,
                current_time.strftime("%Y-%m-%d %H:%M:%S"),
                amount,
                category
            ))
            txn_counter += 1

    # Insert into database
    cursor.executemany("""
    INSERT OR REPLACE INTO transactions (transaction_id, customer_id, transaction_date, amount, merchant_category)
    VALUES (?, ?, ?, ?, ?)
    """, transactions)

    conn.commit()
    print(f"Database successfully created: {db_name}")
    print(f"Total Transactions generated: {len(transactions)} across {len(customers)} unique customers.")
    
    # Print sample
    cursor.execute("SELECT * FROM transactions LIMIT 5")
    rows = cursor.fetchall()
    print("\nSample records:")
    for row in rows:
        print(row)
        
    conn.close()

if __name__ == "__main__":
    create_mock_bank_data()
