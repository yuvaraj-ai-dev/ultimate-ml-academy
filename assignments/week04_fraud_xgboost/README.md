# 🌲 Week 4 Assignment: Credit Card Fraud Detection using XGBoost

## 🎯 Objective
Your goal is to build an advanced classification model to detect fraudulent credit card transactions using **XGBoost** and address severe class imbalance using **SMOTE** (Synthetic Minority Over-sampling Technique).

---

## 🧠 Memory Trick: Gradient Boosting (XGBoost)
*   **Boosting vs Bagging:**
    *   *Bagging (Random Forest):* 100 experts sit in 100 rooms, analyze the data independently, and vote (parallel, consensus-based).
    *   *Boosting (XGBoost):* A golf team where Player 1 hits the ball, Player 2 hits it from where Player 1's ball stopped, and Player 3 hits it from where Player 2's ball stopped. Each tree is built sequentially, specifically designed to correct the errors (residuals) of all trees before it.

---

## 🛠️ Tasks
1.  Load an imbalanced fraud dataset (highly imbalanced: e.g., 0.1% fraud cases).
2.  Install and configure **XGBoost** and **imbalanced-learn** (SMOTE).
3.  Compare two approaches:
    *   Model A: Train XGBoost directly on the imbalanced data.
    *   Model B: Train XGBoost after applying SMOTE to the training set.
4.  Evaluate both models using the Area Under the Precision-Recall Curve (PR-AUC) - do *not* use accuracy (why?).
5.  Extract and plot **Feature Importances** to understand which behavior indicates fraud (e.g., transaction magnitude, distance from home, transaction hour).
