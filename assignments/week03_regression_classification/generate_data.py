import pandas as pd
import numpy as np

def generate_loan_data():
    np.random.seed(42)
    n_samples = 2000
    
    # Features
    income = np.random.normal(75000, 25000, n_samples)
    income = np.clip(income, 20000, 250000)
    
    credit_score = np.random.normal(650, 100, n_samples)
    credit_score = np.clip(credit_score, 300, 850)
    
    debt_to_income = np.random.beta(2, 5, n_samples) * 100 # percentage
    
    # Introduce correlation for the label (default)
    # Higher debt-to-income, lower credit score, lower income -> higher probability of default
    logit = (
        (debt_to_income / 100) * 4.0 - 
        (credit_score / 850) * 6.0 - 
        (income / 250000) * 2.0 + 
        3.0
    )
    prob_default = 1 / (1 + np.exp(-logit))
    default = (np.random.random(n_samples) < prob_default).astype(int)
    
    df = pd.DataFrame({
        'customer_id': [f"CUST{i:05d}" for i in range(1, n_samples + 1)],
        'annual_income': np.round(income, 2),
        'credit_score': np.round(credit_score, 0).astype(int),
        'debt_to_income_ratio': np.round(debt_to_income, 2),
        'defaulted': default
    })
    
    output_file = "loan_data.csv"
    df.to_csv(output_file, index=False)
    print(f"Created loan default dataset: {output_file}")
    print(df.head())
    print("\nClass breakdown (defaulted vs stayed):")
    print(df['defaulted'].value_counts(normalize=True))

if __name__ == "__main__":
    generate_loan_data()
