import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, confusion_matrix, precision_recall_curve, f1_score
import os

def train_and_evaluate():
    data_file = "loan_data.csv"
    if not os.path.exists(data_file):
        print(f"Error: {data_file} not found. Run generate_data.py first.")
        return

    # 1. Load Data
    df = pd.read_csv(data_file)
    
    # Features (X) and Target (y)
    X = df[['annual_income', 'credit_score', 'debt_to_income_ratio']]
    y = df['defaulted']
    
    # 2. Train-Test Split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    # 3. Standardize Features
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # 4. Train Model
    model = LogisticRegression(random_state=42)
    model.fit(X_train_scaled, y_train)
    
    # 5. Predict on Test Set
    y_pred = model.predict(X_test_scaled)
    y_probs = model.predict_proba(X_test_scaled)[:, 1] # Probabilities of default
    
    # 6. Evaluation metrics
    print("=" * 60)
    print("LOGISTIC REGRESSION CLASSIFICATION REPORT")
    print("=" * 60)
    print(classification_report(y_test, y_pred))
    
    # 7. Plot and Save Confusion Matrix
    cm = confusion_matrix(y_test, y_pred)
    fig, ax = plt.subplots(figsize=(5, 4))
    sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', xticklabels=['Stayed', 'Defaulted'], yticklabels=['Stayed', 'Defaulted'], ax=ax)
    ax.set_title("Confusion Matrix")
    ax.set_xlabel("Predicted")
    ax.set_ylabel("Actual")
    plt.tight_layout()
    plt.savefig("confusion_matrix.png")
    plt.close()
    print("Saved confusion matrix visualization to: confusion_matrix.png")
    
    # 8. Plot and Save Precision-Recall Curve
    precisions, recalls, thresholds = precision_recall_curve(y_test, y_probs)
    
    fig, ax = plt.subplots(figsize=(6, 4))
    ax.plot(recalls, precisions, label='Logistic Regression', color='blue', lw=2)
    ax.set_title("Precision-Recall Curve")
    ax.set_xlabel("Recall (Fraction of defaults caught)")
    ax.set_ylabel("Precision (Fraction of default predictions correct)")
    ax.grid(True)
    plt.tight_layout()
    plt.savefig("precision_recall_curve.png")
    plt.close()
    print("Saved precision-recall curve to: precision_recall_curve.png")
    
    # 9. Business Decision Simulation
    print("\n" + "=" * 60)
    print("BANK BUSINESS THRESHOLD OPTIMIZATION REPORT")
    print("=" * 60)
    print("Cost Assumptions:")
    print(" - Cost of letting a default happen (False Negative): $10,000")
    print(" - Cost of rejecting a good customer (False Positive): $500 in lost profit")
    print("-" * 60)
    
    best_threshold = 0.5
    min_cost = float('inf')
    best_results = {}
    
    # Search for the optimal classification threshold (from 0.05 to 0.95)
    for t in np.arange(0.05, 0.95, 0.05):
        preds = (y_probs >= t).astype(int)
        tn, fp, fn, tp = confusion_matrix(y_test, preds).ravel()
        
        # Calculate cost
        total_cost = (fn * 10000) + (fp * 500)
        
        if total_cost < min_cost:
            min_cost = total_cost
            best_threshold = t
            best_results = {
                'threshold': t,
                'cost': total_cost,
                'false_negatives': fn,
                'false_positives': fp,
                'precision': tp / (tp + fp) if (tp + fp) > 0 else 0,
                'recall': tp / (tp + fn) if (tp + fn) > 0 else 0
            }
            
        print(f"Threshold: {t:.2f} | False Pos (Lost Sales): {fp:3d} | False Neg (Losses): {fn:2d} | Cost: ${total_cost:,.2f}")
        
    print("-" * 60)
    print("OPTIMAL DECISION RULE FOUND:")
    print(f" - Best Threshold: {best_results['threshold']:.2f}")
    print(f" - Minimized Total Cost: ${best_results['cost']:,.2f}")
    print(f" - Defaults Missed: {best_results['false_negatives']} (out of {y_test.sum()})")
    print(f" - Customers Wrongly Rejected: {best_results['false_positives']}")
    print(f" - Target Model Precision: {best_results['precision']:.2f} | Recall: {best_results['recall']:.2f}")
    print("=" * 60)

if __name__ == "__main__":
    train_and_evaluate()
