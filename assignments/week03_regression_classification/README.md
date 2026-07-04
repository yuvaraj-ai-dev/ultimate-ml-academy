# 📉 Week 3 Assignment: Loan Default Classification & Evaluation

## 🎯 Objective
Your goal is to build a classifier that predicts whether a borrower will default on their loan using **Logistic Regression** and evaluate it using appropriate credit-risk metrics (focusing on Precision and Recall).

---

## 🧠 Memory Trick: Precision vs Recall in Loan Approvals
*   **Precision:** Out of all the loans my model flagged as "Default Risk", how many were *actually* default risks? (High Precision means we don't accidentally reject good customers).
*   **Recall:** Out of all the people who *actually* defaulted, how many did my model catch? (High Recall means the bank doesn't lose money on bad loans).
*   **The Trade-off:** 
    *   If you set the bar super high (approve everyone unless they look like active scammers), you have **high precision** (few false alarms) but **low recall** (letting a lot of defaults slip through).
    *   If you set the bar super low (reject anyone with a tiny blemish), you have **high recall** (catch all defaults) but **low precision** (accusing and blocking lots of good customers).

---

## 🛠️ Tasks
1.  Generate a mock dataset using standard distributions (simulated credit card and loan customers).
2.  Split the data into training ($80\%$) and testing ($20\%$) sets.
3.  Train a **Logistic Regression** classifier using Scikit-Learn.
4.  Plot the **Confusion Matrix**.
5.  Plot the **Precision-Recall Curve** and calculate the F1-Score.
6.  Explain which threshold is optimal for the bank if a single default costs $10,000 but a rejected good customer only costs $500 in lost interest.
