# 🐼 Week 2 Assignment: Exploratory Data Analysis & Churn Dashboard

## 🎯 Objective
Your goal is to load customer profile and account usage data, clean it, compute correlation coefficients, and build a simple, interactive dashboard using **Streamlit** to visualize which factors correlate strongest with customer churn.

---

## 🧠 Memory Trick: Data Cleaning & Scaling
*   **Mean vs Median Imputation:** If you have an office with 9 junior developers earning $80k and 1 director earning $5M, the *average* (mean) salary is $572k. The *middle* (median) salary is $80k. If a new junior developer joins and forgets to submit their salary, imputing with the *mean* ($572k) is a massive distortion. Impute with the *median* ($80k) when data has outliers!
*   **Standard Scaling vs MinMax Scaling:**
    *   *MinMax Scaling:* Squishing all values between a minimum of 0 and a maximum of 1 (like resizing a photo to fit a specific box).
    *   *Standard Scaling (Z-score normalization):* Center the data around 0 (mean) and express values in terms of how many "standard deviations" they are from average (like saying a person's height is "2 standard offsets taller than the average human").

---

## 🗄️ Dataset Description
You will work with a simulated dataset `customer_churn.csv` which has:
*   `customer_id`: Unique customer identifier.
*   `age`: Customer age.
*   `tenure_months`: How many months they have been with CBA.
*   `credit_card_balance`: Current credit card balance in AUD.
*   `num_products`: Number of active accounts/loans.
*   `complaints_last_90d`: Number of complaints.
*   `churned`: $1$ if they closed their accounts in the last month, $0$ if they stayed.

---

## 🛠️ Tasks
1.  **Generate Dataset:** Run `generate_data.py` to create the mock csv.
2.  **Clean & Scale:** Create a python script/notebook `preprocess.py` to:
    *   Check for missing values and fill them (use median for balances).
    *   One-hot encode categorical variables.
    *   Scale numerical columns (credit card balance, age) using Standard Scaling.
3.  **Build Streamlit Dashboard:** Complete the `churn_app.py` script. The dashboard should allow:
    *   Filtering by Age/Tenure.
    *   Displaying a bar chart of churn rate per product count.
    *   Displaying a scatter plot of balance vs tenure colored by churn status.

---

## 🚀 Run Your Dashboard
First install streamlit:
```bash
pip install streamlit pandas matplotlib seaborn
```
Run the app:
```bash
streamlit run churn_app.py
```
Streamlit will launch a server and open a browser window displaying your dashboard.
