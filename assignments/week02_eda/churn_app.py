import streamlit as st
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import os

st.set_page_config(page_title="CBA Churn Analytics Dashboard", layout="wide")

st.title("📊 Commonwealth Bank - Customer Churn Dashboard")
st.markdown("This dashboard helps CBA analysts understand why customers leave and identify risk indicators.")

# Load Data
data_file = "customer_churn.csv"

if not os.path.exists(data_file):
    st.error(f"⚠️ {data_file} not found! Please run `python generate_data.py` first to generate the dataset.")
else:
    df = pd.read_csv(data_file)
    
    # Simple EDA metrics
    total_customers = len(df)
    churn_rate = df['churned'].mean() * 100
    missing_balances = df['credit_card_balance'].isnull().sum()
    
    col1, col2, col3 = st.columns(3)
    col1.metric("Total Customers Analyzed", f"{total_customers:,}")
    col2.metric("Average Churn Rate", f"{churn_rate:.2f}%")
    col3.metric("Missing Balance Records", f"{missing_balances}")
    
    # Data Cleaning Sidebar Option
    st.sidebar.header("🛠️ Preprocessing Panel")
    clean_nans = st.sidebar.checkbox("Impute missing balances with Median", value=True)
    
    if clean_nans:
        median_val = df['credit_card_balance'].median()
        df['credit_card_balance'] = df['credit_card_balance'].fillna(median_val)
        st.sidebar.success(f"Filled missing balances with: ${median_val:,.2f}")
        
    # Filters
    st.sidebar.header("🔍 Filters")
    min_age, max_age = int(df['age'].min()), int(df['age'].max())
    age_filter = st.sidebar.slider("Age Range", min_age, max_age, (min_age, max_age))
    
    filtered_df = df[(df['age'] >= age_filter[0]) & (df['age'] <= age_filter[1])]
    
    # Layout splits
    chart_col1, chart_col2 = st.columns(2)
    
    with chart_col1:
        st.subheader("💳 Balance vs Tenure by Churn Status")
        fig, ax = plt.subplots(figsize=(6, 4))
        # TODO: Create a scatter plot of tenure_months vs credit_card_balance
        # Color the dots by whether the customer 'churned' (using hue='churned' in sns.scatterplot)
        sns.scatterplot(
            data=filtered_df,
            x='tenure_months',
            y='credit_card_balance',
            hue='churned',
            alpha=0.6,
            ax=ax
        )
        ax.set_title("Customer Tenure vs Credit Card Balance")
        ax.set_xlabel("Tenure (Months)")
        ax.set_ylabel("Credit Card Balance ($)")
        st.pyplot(fig)
        
    with chart_col2:
        st.subheader("⚠️ Churn Rate by Number of Products")
        # TODO: Group by 'num_products' and calculate mean of 'churned' * 100
        # Print a bar chart of the result.
        fig, ax = plt.subplots(figsize=(6, 4))
        churn_by_product = filtered_df.groupby('num_products')['churned'].mean() * 100
        churn_by_product.plot(kind='bar', color=['#FFC72C', '#CB1C24', '#004B87', '#333333'], ax=ax)
        ax.set_title("Average Churn % by Number of Active Products")
        ax.set_ylabel("Churn Rate %")
        ax.set_xlabel("Number of Products")
        st.pyplot(fig)
        
    # Correlation Analysis
    st.subheader("🔗 Feature Correlations with Churn")
    # Drop non-numeric IDs for correlation
    corr_matrix = filtered_df.drop(columns=['customer_id']).corr()
    
    fig, ax = plt.subplots(figsize=(8, 4))
    sns.heatmap(corr_matrix, annot=True, cmap="coolwarm", fmt=".2f", vmin=-1, vmax=1, ax=ax)
    st.pyplot(fig)
    
    # Raw Data Table
    st.subheader("📋 Filtered Customer Data View")
    st.dataframe(filtered_df.head(100))
