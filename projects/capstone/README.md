# 🏆 CBA Capstone Project: FinSight Agentic SQL Dashboard

## 🎯 Project Vision
To build an AI-Powered Financial Reporting Analyst. In banking operations, staff and executives spend hours writing SQL queries, downloading CSVs, cleaning them, creating charts in Excel, and writing summaries. 
This Capstone Project automates this entire pipeline: a user asks a question in natural language (e.g., *"What is our total transaction volume in Groceries vs Gambling for customers over 40 years old last month, and are there any risk outliers?"*), the AI Agent:
1.  Analyzes the database schema.
2.  Writes and runs a SQLite query.
3.  Returns the structured data.
4.  Generates a chart layout (using Chart.js/Recharts on the frontend).
5.  Writes a natural language summary with business insights.

---

## 🏗️ System Architecture

```mermaid
graph TD
    User([Bank Analyst / Staff]) -->|Natural Language Query| UI[Frontend: Next.js or Streamlit]
    UI -->|API Request| FastAPI[FastAPI Backend]
    
    subgraph Agentic System
        FastAPI -->|Query + Schema| Agent[LangChain / ReAct Agent]
        Agent -->|Checks Schema| DB_Tool[DB Schema Tool]
        Agent -->|Generates & Executes SQL| SQL_Tool[SQL Execution Tool]
        SQL_Tool <---> BankDB[(Bank SQLite DB)]
        Agent -->|Synthesizes Insight| LLM[LLM: OpenAI / Claude]
    end
    
    Agent -->|JSON: Text + Chart Data| FastAPI
    FastAPI -->|Response| UI
    UI -->|Renders UI Card + Chart| User
```

---

## 🛠️ Components to Build

### 1. The Database (`bank_analytics.db`)
Create a SQLite database containing three tables:
*   `customers`: demographic details (age, income, credit score).
*   `accounts`: account details (balance, account type, status).
*   `transactions`: transactional history (amount, date, merchant category).

### 2. The Agent Backend (FastAPI + LangChain)
Create a Python backend using FastAPI that sets up:
*   An endpoint `/api/query` accepting a natural language string.
*   An LLM agent equipped with database inspection and execution tools.
*   **Safety Guardrails:** A validation step ensuring the LLM *only* executes `SELECT` statements (preventing SQL injections or database writes/drops).

### 3. The Frontend (Streamlit or Next.js)
Create an interactive chat interface:
*   A chat prompt where the user inputs questions.
*   A response card displaying the agent's "Thought process", the generated SQL query (for developer transparency), the raw table output, and a formatted chart.

---

## 🚀 Execution Strategy
1.  **Phase 1 (Week 9):** Set up the SQLite database and test connection. Write raw Python scripts that let an LLM write and execute queries.
2.  **Phase 2 (Week 10):** Wrap the query engine in a FastAPI application. Dockerize the backend.
3.  **Phase 3 (Week 11):** Connect a frontend UI (Streamlit is the fastest; Next.js if you want a premium full-stack portfolio piece matching your Angular/Node knowledge).
4.  **Phase 4 (Week 12):** Add guardrails and create a 3-minute video walkthrough of your system to showcase to your team at Commonwealth Bank of Australia.
