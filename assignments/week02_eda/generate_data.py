import pandas as pd
import numpy as np

def generate_mock_churn_data():
    np.random.seed(42)
    num_customers = 1000
    
    customer_ids = [f"CUST{i:05d}" for i in range(1, num_customers + 1)]
    age = np.random.randint(18, 80, size=num_customers)
    tenure_months = np.random.randint(1, 120, size=num_customers)
    
    # Balance is correlated with age, but has some missing values (nans)
    base_balance = age * 150 + np.random.normal(5000, 3000, size=num_customers)
    base_balance = np.clip(base_balance, 0, None)
    
    # Introduce random NaNs (10% of values)
    mask = np.random.random(num_customers) < 0.1
    credit_card_balance = np.where(mask, np.nan, base_balance)
    
    num_products = np.random.choice([1, 2, 3, 4], size=num_customers, p=[0.4, 0.4, 0.15, 0.05])
    complaints_last_90d = np.random.choice([0, 1, 2, 3], size=num_customers, p=[0.8, 0.15, 0.04, 0.01])
    
    # Calculate churn probability
    # Higher age, higher balance, more complaints, fewer products -> higher churn
    churn_prob = (
        (age / 80) * 0.1 + 
        (complaints_last_90d * 0.25) - 
        (num_products * 0.05) + 
        (tenure_months / 120) * -0.1 +
        0.2
    )
    # Add random noise
    churn_prob += np.random.normal(0, 0.1, size=num_customers)
    churn_prob = np.clip(churn_prob, 0, 1)
    
    churned = (np.random.random(num_customers) < churn_prob).astype(int)
    
    df = pd.DataFrame({
        'customer_id': customer_ids,
        'age': age,
        'tenure_months': tenure_months,
        'credit_card_balance': credit_card_balance,
        'num_products': num_products,
        'complaints_last_90d': complaints_last_90d,
        'churned': churned
    })
    
    file_name = "customer_churn.csv"
    df.to_csv(file_name, index=False)
    print(f"Created mock dataset: {file_name}")
    print(df.head())
    print("\nMissing values:")
    print(df.isnull().sum())
    print("\nChurn Distribution:")
    print(df['churned'].value_counts(normalize=True))

if __name__ == "__main__":
    generate_mock_churn_data()
