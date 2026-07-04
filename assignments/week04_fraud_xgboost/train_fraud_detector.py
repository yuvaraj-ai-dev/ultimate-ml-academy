import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, confusion_matrix, precision_recall_curve, auc
import os

# We will dynamically import xgboost and imblearn to prevent failures if they aren't fully installed yet
try:
    import xgboost as xgb
    from imblearn.over_sampling import SMOTE
except ImportError:
    print("WARNING: xgboost or imbalanced-learn is not installed. Please install them using:")
    print("pip install xgboost imbalanced-learn")

def train_and_compare():
    data_file = "credit_card_transactions.csv"
    if not os.path.exists(data_file):
        print(f"Error: {data_file} not found. Run generate_data.py first.")
        return

    # 1. Load Data
    df = pd.read_csv(data_file)
    X = df[['amount_aud', 'distance_from_home_km', 'transaction_hour']]
    y = df['is_fraud']
    
    # 2. Train-Test Split (using stratify to ensure fraud splits evenly)
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    print(f"Training set transactions: {len(y_train)} | Fraud cases: {y_train.sum()}")
    print(f"Test set transactions: {len(y_test)} | Fraud cases: {y_test.sum()}")
    print("-" * 60)
    
    # --- MODEL A: Standard XGBoost ---
    print("Training Model A: Standard XGBoost...")
    model_a = xgb.XGBClassifier(random_state=42, eval_metric='logloss')
    model_a.fit(X_train, y_train)
    
    # Predictions
    y_pred_a = model_a.predict(X_test)
    y_probs_a = model_a.predict_proba(X_test)[:, 1]
    
    # --- MODEL B: XGBoost with SMOTE ---
    print("Training Model B: XGBoost with SMOTE oversampling...")
    smote = SMOTE(random_state=42)
    X_train_res, y_train_res = smote.fit_resample(X_train, y_train)
    print(f"SMOTE Resampled Training set size: {len(y_train_res)} | Fraud cases: {y_train_res.sum()}")
    
    model_b = xgb.XGBClassifier(random_state=42, eval_metric='logloss')
    model_b.fit(X_train_res, y_train_res)
    
    # Predictions
    y_pred_b = model_b.predict(X_test)
    y_probs_b = model_b.predict_proba(X_test)[:, 1]
    
    # --- EVALUATION ---
    # Precision-Recall Curves
    precision_a, recall_a, _ = precision_recall_curve(y_test, y_probs_a)
    auc_a = auc(recall_a, precision_a)
    
    precision_b, recall_b, _ = precision_recall_curve(y_test, y_probs_b)
    auc_b = auc(recall_b, precision_b)
    
    print("\n" + "=" * 60)
    print("MODEL PERFORMANCE COMPARISON")
    print("=" * 60)
    print(f"Model A (Standard XGBoost) PR-AUC: {auc_a:.4f}")
    print(f"Model B (SMOTE + XGBoost)  PR-AUC: {auc_b:.4f}")
    print("-" * 60)
    
    print("\n[MODEL A (Standard) Classification Report]")
    print(classification_report(y_test, y_pred_a))
    
    print("\n[MODEL B (SMOTE) Classification Report]")
    print(classification_report(y_test, y_pred_b))
    
    # Plot and Save PR Curves
    fig, ax = plt.subplots(figsize=(6, 4))
    ax.plot(recall_a, precision_a, color='blue', label=f'Standard XGBoost (AUC = {auc_a:.3f})')
    ax.plot(recall_b, precision_b, color='orange', label=f'SMOTE + XGBoost (AUC = {auc_b:.3f})')
    ax.set_title("Fraud Detection Precision-Recall Curves")
    ax.set_xlabel("Recall")
    ax.set_ylabel("Precision")
    ax.grid(True)
    ax.legend()
    plt.tight_layout()
    plt.savefig("precision_recall_comparison.png")
    plt.close()
    print("Saved PR-curve comparison: precision_recall_comparison.png")
    
    # Feature Importances (Model B)
    importances = model_b.feature_importances_
    features_df = pd.DataFrame({
        'Feature': X.columns,
        'Importance': importances
    }).sort_values(by='Importance', ascending=False)
    
    print("\n[Feature Importances (SMOTE Model)]")
    print(features_df.to_string(index=False))

if __name__ == "__main__":
    train_and_compare()
