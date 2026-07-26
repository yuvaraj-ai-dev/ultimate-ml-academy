# 🎓 Ultimate Machine Learning Engineer Academy
### 🏦 Custom-Tailored for Commonwealth Bank of Australia (CBA) Financial & Banking Scenarios
> **Target Role:** Senior Machine Learning Engineer (Classical ML, Deep Learning, and GenAI/Agentic Systems)  
> **Your Background:** 10+ Years Software Engineering (.NET, Angular, Node.js, Next.js)  
> **Study Plan:** 2 Hours/Day | 13-Topic Structured Curriculum

---

## 🌐 Live Interactive Portal (Vercel)

The entire interactive course textbook, daily quiz engines, visual concept flowcharts, and interactive sliders are hosted online!

[![Vercel Deployment](https://img.shields.io/badge/Vercel-Live_Academy_Portal-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://ultimate-ml-academy.vercel.app/)

### 💻 To Run the Learning Portal Locally:
1. Open a terminal in the folder: `./learning-portal/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧭 Project Architecture & Blueprint
This repository compiles a rigorous, **13-topic** custom bootcamp designed to bridge software engineering experience into machine learning expertise. Every topic features:
*   **Why Mathematics is Required:** Intuitive vector, gradient, and statistics guides.
*   **Real-Time Banking Scenario:** Practical production setups inside CBA's system.
*   **Key Advantages & Disadvantages:** Production trade-offs and performance limits.
*   **Interactive Simulation Playgrounds:** In-browser calculators to explore convergence, splits, and gate operations.

```mermaid
gantt
    title 13-Topic ML Engineer Curriculum
    dateFormat  YYYY-MM-DD
    section Phase 1: Foundations
    1. Mathematics for ML          :active, t1, 2026-07-06, 7d
    2. SQL & Data Engineering      :t2, after t1, 7d
    3. Python Tools & EDA          :t3, after t2, 7d
    4. ML Paradigms (5 Classes)    :t4, after t3, 7d
    section Phase 2: Classical ML
    5. Regression Models           :t5, after t4, 7d
    6. Classification Metrics       :t6, after t5, 7d
    7. Trees & Ensembles           :t7, after t6, 7d
    8. XGBoost & SMOTE             :t8, after t7, 7d
    section Phase 3: Deep Networks
    9. Deep Learning & PyTorch     :t9, after t8, 7d
    10. PyTorch Training Loops     :t10, after t9, 7d
    11. Sequence Models & CNNs     :t11, after t10, 7d
    section Phase 4: Modern AI
    12. Transformers & LoRA        :t12, after t11, 7d
    13. Production MLOps & Cloud   :t13, after t12, 7d
```

---

## 🧠 Core Memory Anchor Cheat-Sheet
Master the *concept story* instead of rote memorization:

| ML Concept | Jargon / Notation | Real-World Analogy | Memory Mnemonic |
| :--- | :--- | :--- | :--- |
| **Vector** | $[x_1, x_2, \dots, x_n]$ | A GPS coordinate + speed pointing to a destination. | **V**ector = **V**elocity + Direction. |
| **Matrix** | Multi-dimensional grid | A customer spreadsheet. Matrix dot-product is like applying a batch tax rule at once. | **M**atrix = **M**ulti-row Spreadsheet. |
| **Gradient Descent** | $\theta = \theta - \eta \nabla L(\theta)$ | Walking down a foggy mountain in the dark. You feel the slope with your boots and step downward. | **G**radient **D**escent = **G**o **D**own the slope. |
| **Learning Rate ($\eta$)** | $\eta$ | Your step size down the mountain. Too big: you jump off a cliff. Too small: it takes 100 years. | **L**earning **R**ate = **L**ride **R**ange (Stride Length). |
| **Overfitting** | High Variance | A student who memorizes past exam questions (including typos) but fails new ones. | **Over**fitting = **Over**-memorized. |
| **Underfitting** | High Bias | A student who memorizes *only one* formula and tries to use it for everything. | **Under**fitting = **Under**-prepared. |
| **Logistic Regression** | Sigmoid Function | A bouncer at a club gate. Decides if a customer is "In" ($1$) or "Out" ($0$). | **Log**istic = **Log**-in or **Log**-out (Binary). |
| **XGBoost** | Gradient Boosting | A team of golf players. Player 2 hits the ball from where Player 1 left it, correcting the error. | **Boost**ing = **Boost**ing mistakes. |
| **Self-Attention** | Softmax($\frac{QK^T}{\sqrt{d_k}}$)V | Reading a contract: when your eye sees "it", your brain links it back to "the mortgage agreement". | **Attention** = **Pay Attention** to words. |
| **RAG** | Vector Index + LLM | An open-book exam. Search the index for the page (Retriever) and write the answer (Generator). | **RAG** = **R**ead **A**nd **G**enerate. |

---

## 📅 Topic-by-Topic Syllabus & Assignments

### 📐 Topic 1: Mathematics for ML
*   **Core Focus:** Mastering linear algebra coordinates, derivatives, and Bayes conditional probabilities.
*   **Banking Scenario:** Estimating transaction fraud likelihoods using conditional prior rates.
*   **Math Rationale:** Gradient minimization requires partial derivatives of Loss functions with respect to weight parameters ($\frac{\partial L}{\partial w}$).
*   **Visual Illustration:** [Convex optimization curve visualizer](file:///d:/Projects/Self-Courses/Machine%20Learning/learning-portal/src/components/ui/ConceptDiagram.tsx#L9) showing steps towards global minimum ($w^*$).
*   **Practical Assignment:** [SQL Transaction Feature Store](file:///d:/Projects/Self-Courses/Machine%20Learning/assignments/week01_sql_features/README.md)

### 🔲 Topic 2: SQL & Data Engineering
*   **Core Focus:** Relational window queries, partitions, rollups, and rolling aggregations.
*   **Banking Scenario:** Creating real-time risk flags for card accounts using sliding credit utilization.
*   **Math Rationale:** Temporal sequence models require step-lagged values ($X_{t-1}, X_{t-2}$) structured through relational query offsets.
*   **Visual Illustration:** [Window aggregation slide block diagram](file:///d:/Projects/Self-Courses/Machine%20Learning/learning-portal/src/components/ui/ConceptDiagram.tsx#L38) representing `AVG(amount) OVER (ROWS 2 PRECEDING)`.
*   **Practical Assignment:** [SQL Feature Store solution script](file:///d:/Projects/Self-Courses/Machine%20Learning/assignments/week01_sql_features/solution.py)

### 🐼 Topic 3: Python Tools & EDA
*   **Core Focus:** Pandas indexing, NumPy vector speed optimizations, missing value imputations, and feature scaling.
*   **Banking Scenario:** Standardizing highly skewed transaction files before training classifiers.
*   **Math Rationale:** Z-Score scaling maps feature inputs to mean $\mu=0$ and standard deviation $\sigma=1$ to prevent large values from dominating gradients.
*   **Visual Illustration:** [Data wrangling pipeline flowchart](file:///d:/Projects/Self-Courses/Machine%20Learning/learning-portal/src/components/ui/ConceptDiagram.tsx#L70) showing Imputer, Encoder, and StandardScaler blocks.
*   **Practical Assignment:** [Customer Churn EDA Dashboard using Streamlit](file:///d:/Projects/Self-Courses/Machine%20Learning/assignments/week02_eda/README.md)

### 🧩 Topic 4: Machine Learning Paradigms
*   **Core Focus:** Supervised, Unsupervised, Reinforcement, Semi-Supervised, and Self-Supervised/Transfer learning.
*   **Banking Scenario:** Deciding whether to use labeled default history (supervised classification) or cluster hidden high-risk entities (unsupervised clustering).
*   **Math Rationale:** Loss optimization changes: supervised targets minimize distance to labels, while clustering minimizes intra-cluster variance (Euclidean distance to centroids).
*   **Visual Illustration:** [Supervised hyperplane boundary vs Unsupervised cluster centers](file:///d:/Projects/Self-Courses/Machine%20Learning/learning-portal/src/components/ui/ConceptDiagram.tsx#L88) comparison.

### 📉 Topic 5: Regression Models
*   **Core Focus:** Linear, Ridge, Lasso, and Logistic regression models.
*   **Banking Scenario:** Predicting continuous Customer Lifetime Value (CLV) and credit approval probabilities.
*   **Math Rationale:** Sigmoid activation maps real value output $z$ to a probability space: $\sigma(z) = \frac{1}{1 + e^{-z}} \in [0, 1]$.
*   **Visual Illustration:** [Logistic regression curve plot](file:///d:/Projects/Self-Courses/Machine%20Learning/learning-portal/src/components/ui/ConceptDiagram.tsx#L112) with a 0.5 decision threshold.
*   **Practical Assignment:** [Loan Default Predictor & Evaluator](file:///d:/Projects/Self-Courses/Machine%20Learning/assignments/week03_regression_classification/README.md)

### 🎯 Topic 6: Classification Metrics
*   **Core Focus:** Precision, Recall, F1-Score, ROC-AUC, and Cost-Benefit Analysis (CBA) business thresholds.
*   **Banking Scenario:** Aligning fraud alert sensitivity to reduce customer support calls while catching major scams.
*   **Math Rationale:** The F1 score is the harmonic mean of precision and recall: $F_1 = 2 \cdot \frac{\text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}}$.
*   **Visual Illustration:** [Confusion matrix mapping grid](file:///d:/Projects/Self-Courses/Machine%20Learning/learning-portal/src/components/ui/ConceptDiagram.tsx#L133) separating TP, FP, FN, and TN.

### 🌳 Topic 7: Trees & Ensembles
*   **Core Focus:** Decision Trees, Bagging, Random Forest committee voters, and Gini impurity metrics.
*   **Banking Scenario:** Building transparent decision pathways for lending approvals.
*   **Math Rationale:** Tree splits maximize information gain by reducing node Gini impurity: $I_G(p) = 1 - \sum p_i^2$.
*   **Visual Illustration:** [Parallel Random Forest consensus vote diagram](file:///d:/Projects/Self-Courses/Machine%20Learning/learning-portal/src/components/ui/ConceptDiagram.tsx#L164).

### ⚡ Topic 8: XGBoost & SMOTE
*   **Core Focus:** Gradient Boosting Machines (GBM), SMOTE synthetic coordinate minority generation, and hyperparameter grids.
*   **Banking Scenario:** Detecting rare fraud events (only 0.1% of transactions are fraudulent) using minority oversampling.
*   **Math Rationale:** Sequential boosting updates predictions by fitting a new tree $h_t(x)$ to minimize residuals: $F_t(x) = F_{t-1}(x) + \eta h_t(x)$.
*   **Visual Illustration:** [Sequential residual correction flowchart](file:///d:/Projects/Self-Courses/Machine%20Learning/learning-portal/src/components/ui/ConceptDiagram.tsx#L189).
*   **Practical Assignment:** [Credit Card Fraud Detection using XGBoost + SMOTE](file:///d:/Projects/Self-Courses/Machine%20Learning/assignments/week04_fraud_xgboost/README.md)

### 🧠 Topic 9: Deep Learning & PyTorch
*   **Core Focus:** Feedforward neural layers, backpropagation calculations, weights, and biases.
*   **Banking Scenario:** Classifying card transactions into nested categorization buckets.
*   **Math Rationale:** Multilayer chain rule connects backpropagated loss gradients across weights: $\frac{\partial L}{\partial w_{ij}} = \frac{\partial L}{\partial a_j} \frac{\partial a_j}{\partial z_j} \frac{\partial z_j}{\partial w_{ij}}$.
*   **Visual Illustration:** [Layer network node link diagram](file:///d:/Projects/Self-Courses/Machine%20Learning/learning-portal/src/components/ui/ConceptDiagram.tsx#L214) with backpropagation paths.
*   **Practical Assignment:** [PyTorch deep credit scorer starter script](file:///d:/Projects/Self-Courses/Machine%20Learning/assignments/week05_pytorch/train_pytorch_scorer.py)

### 🔁 Topic 10: PyTorch Training Loops
*   **Core Focus:** Zero-gradient steps, forward steps, loss calculation, backward steps, and weight optimizations.
*   **Banking Scenario:** Implementing training loops to optimize deep credit cards risk classifiers.
*   **Math Rationale:** Gradient optimization updates weights via: $w \leftarrow w - \eta \cdot \text{optimizer\_step}(\nabla_w L)$.
*   **Training Loop Mnemonic:** **Z**ero **F**orward **L**oss **B**ackward **S**tep (**Z**ebra **F**inds **L**ion **B**ehind **S**tone).

### 📟 Topic 11: Sequence Models & CNNs
*   **Core Focus:** Recurrent Networks, LSTM gates (Forget, Input, Output), and 2D image scanning filters.
*   **Banking Scenario:** Forecasting future daily cash balances in vault ATM networks.
*   **Math Rationale:** LSTMs preserve cell states $C_t$ over time by multiplying past state by forget gate vectors: $C_t = f_t \otimes C_{t-1} + i_t \otimes \tilde{C}_t$.
*   **Visual Illustration:** [LSTM gate conveyor belt architecture diagram](file:///d:/Projects/Self-Courses/Machine%20Learning/learning-portal/src/components/ui/ConceptDiagram.tsx#L245).

### 🤖 Topic 12: Transformers & LoRA
*   **Core Focus:** Self-Attention architectures, base model fine-tuning, and Low-Rank Adaptation (LoRA) matrices.
*   **Banking Scenario:** Standardizing bank policies queries using secure, fine-tuned transformer APIs.
*   **Math Rationale:** LoRA adapts frozen weight models ($W_0$) by inserting low-rank factorized matrices $A$ and $B$, optimizing only $W = W_0 + \frac{\alpha}{r} (B \times A)$.
*   **Visual Illustration:** [Self-Attention QKV blocks vs PEFT LoRA matrices](file:///d:/Projects/Self-Courses/Machine%20Learning/learning-portal/src/components/ui/ConceptDiagram.tsx#L268).

### 🚢 Topic 13: Production MLOps & Cloud
*   **Core Focus:** Docker containerization, FastAPI server deployments, Amazon SageMaker endpoints, and PII redacting.
*   **Banking Scenario:** Packaging an XGBoost fraud API inside container subnets compliant with APRA CPS 234 standards.
*   **Math Rationale:** Deployments require latency evaluations, checking P99 response thresholds against throughput constraints ($QPS > 100$).
*   **Visual Illustration:** [Docker FastAPI secure cloud subnet infrastructure pipeline](file:///d:/Projects/Self-Courses/Machine%20Learning/learning-portal/src/components/ui/ConceptDiagram.tsx#L291).

---

## 🧗 Quick Start Checklist
1.  **Explore the Academy Portal:** Open [ultimate-ml-academy.vercel.app](https://ultimate-ml-academy.vercel.app/) and review the lesson blocks.
2.  **Complete Week 1 Assignments:** Run [setup_db.py](file:///d:/Projects/Self-Courses/Machine%20Learning/assignments/week01_sql_features/setup_db.py) to initialize your database, then construct your SQL features in [solution.py](file:///d:/Projects/Self-Courses/Machine%20Learning/assignments/week01_sql_features/solution.py).
3.  **Run Streamlit EDA:** Run [churn_app.py](file:///d:/Projects/Self-Courses/Machine%20Learning/assignments/week02_eda/churn_app.py) in Week 2 to launch your interactive dashboard.
4.  **Set Your Daily Block:** Dedicate 2 hours per day. Leverage your 10+ years of programming experience to fly through Python and data formatting, and spend your time mastering statistical models and optimization details.
