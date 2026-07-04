import pandas as pd
import numpy as np

def generate_fraud_data():
    np.random.seed(42)
    n_samples = 10000
    
    # 99.8% normal transactions, 0.2% fraud transactions (severe imbalance)
    n_fraud = int(n_samples * 0.002)
    n_normal = n_samples - n_fraud
    
    # Generate normal transactions
    normal_amount = np.random.exponential(50, n_normal) + 5
    normal_distance = np.random.normal(5, 4, n_normal)
    normal_distance = np.clip(normal_distance, 0.1, None)
    # Most transactions are at usual hour (lunchtime, shopping hours)
    normal_hour = np.random.normal(14, 4, n_normal) % 24
    
    # Generate fraud transactions
    # Fraud transactions are usually high amounts, unusual times, and long distances
    fraud_amount = np.random.exponential(800, n_fraud) + 200
    fraud_distance = np.random.exponential(150, n_fraud) + 20
    # Fraud is common at odd hours (midnight to 4 am)
    fraud_hour = np.random.normal(2, 2, n_fraud) % 24
    
    # Assemble dataframes
    df_normal = pd.DataFrame({
        'amount_aud': np.round(normal_amount, 2),
        'distance_from_home_km': np.round(normal_distance, 2),
        'transaction_hour': np.round(normal_hour, 1),
        'is_fraud': 0
    })
    
    df_fraud = pd.DataFrame({
        'amount_aud': np.round(fraud_amount, 2),
        'distance_from_home_km': np.round(fraud_distance, 2),
        'transaction_hour': np.round(fraud_hour, 1),
        'is_fraud': 1
    })
    
    df = pd.concat([df_normal, df_fraud]).sample(frac=1, random_state=42).reset_index(drop=True)
    
    # Add an ID column
    df.insert(0, 'transaction_id', [f"TXN{i:06d}" for i in range(1, n_samples + 1)])
    
    output_file = "credit_card_transactions.csv"
    df.to_csv(output_file, index=False)
    print(f"Created credit card transaction dataset: {output_file}")
    print(df.head())
    print("\nClass breakdown (is_fraud):")
    print(df['is_fraud'].value_counts())
    print(df['is_fraud'].value_counts(normalize=True) * 100)

if __name__ == "__main__":
    generate_fraud_data()
