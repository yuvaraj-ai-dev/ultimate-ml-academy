import pandas as pd
import numpy as np

def generate_credit_score_data():
    np.random.seed(42)
    n_samples = 3000
    
    # Customer financial features
    age = np.random.randint(18, 75, n_samples)
    annual_income = np.random.normal(80000, 30000, n_samples)
    annual_income = np.clip(annual_income, 15000, 300000)
    
    debt_to_income = np.random.beta(2.5, 6, n_samples) # float between 0 and 1
    savings_balance = annual_income * np.random.uniform(0.05, 1.5, n_samples)
    
    payment_history_score = np.random.normal(90, 10, n_samples) # score out of 100
    payment_history_score = np.clip(payment_history_score, 30, 100)
    
    # Calculate a non-linear score probability
    # Higher income, higher savings, higher payment score, lower debt ratio -> higher credit score
    score_metric = (
        (annual_income / 300000) * 2.0 +
        (savings_balance / 100000) * 1.5 -
        (debt_to_income * 3.5) +
        (payment_history_score / 100) * 4.0 -
        (age / 75) * 0.5 - 
        1.0
    )
    
    # Standardize score between 300 and 850 (typical Equifax credit score range in Australia)
    min_m, max_m = score_metric.min(), score_metric.max()
    normalized_score = (score_metric - min_m) / (max_m - min_m)
    credit_score = 300 + (normalized_score * 550)
    
    # Binary label: Approved (credit score > 620)
    approved = (credit_score >= 620).astype(int)
    
    df = pd.DataFrame({
        'customer_id': [f"CUST{i:05d}" for i in range(1, n_samples + 1)],
        'age': age,
        'annual_income': np.round(annual_income, 2),
        'debt_to_income_ratio': np.round(debt_to_income, 4),
        'savings_balance': np.round(savings_balance, 2),
        'payment_history_score': np.round(payment_history_score, 1),
        'credit_score': np.round(credit_score, 0).astype(int),
        'approved': approved
    })
    
    output_file = "credit_score_data.csv"
    df.to_csv(output_file, index=False)
    print(f"Created credit score dataset: {output_file}")
    print(df.head())
    print("\nApproval breakdown:")
    print(df['approved'].value_counts(normalize=True))

if __name__ == "__main__":
    generate_credit_score_data()
