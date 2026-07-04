# 🚀 Personalized 12-Week Machine Learning Engineer Roadmap
### Custom-Tailored for: Commonwealth Bank of Australia (CBA) Banking Use Cases
**Target Role:** Senior ML Engineer (GenAI, LLMs, Classical ML, and Agentic Systems)
**Your Background:** 10+ Years Full-Stack Developer (.NET, Angular, Node.js, Next.js, Python beginner)
**Availability:** 2 Hours/Day | **Timeline:** 12 Weeks (3 Months)

---

## 🖥️ Interactive Premium Web Learning Portal (Next.js)
We have expanded and upgraded the premium interactive learning portal located in `d:\Projects\Self-Courses\GenAI\learning-portal\` to include the full 90-day unified syllabus covering both Classical Machine Learning and Generative AI!

### To Launch the Premium Next.js Portal:
1. Open a terminal in the folder: `d:\Projects\Self-Courses\GenAI\learning-portal\`
2. Start the developer server:
   ```bash
   npm run dev
   ```
3. Open your browser to: [http://localhost:3000](http://localhost:3000)

*(Note: We also keep a lightweight fallback portal inside this folder. Run `python run_portal.py` to view it.)*


---

## 🧭 Executive Summary & Strategy
You have a massive advantage: **10 years of strong software engineering experience**. You already know how to write clean code, design systems, debug, work with databases, and deploy applications.
To transition to a senior ML Engineer role in **3 months**, we are compressing the **41-week academic certificate curriculum** into a **12-week high-impact engineering bootcamp**.

### The Strategy: "Code-First, Concepts-Over-Memorization"
*   **Leverage Developer Intuitions:** Translate ML jargon into standard programming concepts (e.g., *a weights matrix is just a config file with 100M floats; a tensor is just a high-performance multidimensional array*).
*   **Memory Tricks & Visual Analogies:** Every complex mathematical or algorithmic concept is paired with a vivid real-world analogy, a mental canvas, and links to top-tier animation channels (like 3Blue1Brown and StatQuest) to bypass rote memorization.
*   **CBA-Specific Context:** All datasets, projects, and SQL exercises are designed around banking use cases: fraud detection, credit scoring, transaction categorization, and financial report automation.
*   **GenAI & Agentic Focus:** The final 4 weeks focus heavily on LLMs, RAG, and AI Agents to align with CBA's modern tech stack (Claude Code, OpenAI, AWS, GitHub Copilot).

---

## 🗺️ The 12-Week Curriculum Overview

```mermaid
gantt
    title 12-Week ML Engineer Bootcamp
    dateFormat  YYYY-MM-DD
    section Phase 1: Foundations
    Math & SQL for ML           :active, w1, 2026-07-06, 7d
    Python, Pandas & EDA        :w2, after w1, 7d
    section Phase 2: Core ML
    Regression & Classification  :w3, after w2, 7d
    Ensembles (XGBoost) & Clusters:w4, after w3, 7d
    section Phase 3: Deep Learning
    PyTorch & Deep Networks      :w5, after w4, 7d
    CNNs, RNNs & LSTMs          :w6, after w5, 7d
    section Phase 4: GenAI & LLMs
    Transformers & Fine-Tuning   :w7, after w6, 7d
    RAG & Vector Databases       :w8, after w7, 7d
    Agentic AI & Tool-Use        :w9, after w8, 7d
    section Phase 5: Production & Capstone
    MLOps & AWS Deployment       :w10, after w9, 7d
    CBA Banking Capstone Project :w11, after w10, 7d
    Interview Prep & Mock Panels :w12, after w11, 7d
```

---

## 🧠 Core Memory Anchor Sheet (Cheat Sheet)
Keep these analogies in mind whenever you encounter these terms. You don't need to memorize the formulas; memorize the *concept story*.

| ML Concept | Jargon / Math Symbol | Real-World Analogy | Memory Trick / Mnemonic |
| :--- | :--- | :--- | :--- |
| **Vector** | $[x, y, z]$ | A GPS coordinate + speed pointing to a destination. | **V**ector = **V**elocity + Direction. |
| **Matrix** | Rows & Columns | A spreadsheet of customers. Matrix multiplication is like applying a batch tax rule to all accounts at once. | **M**atrix = **M**ulti-row Spreadsheet. |
| **Gradient Descent** | $\theta = \theta - \alpha \nabla J(\theta)$ | Walking down a foggy mountain in the dark. You feel the slope with your feet and step downward. | **G**radient **D**escent = **G**o **D**own the hill. |
| **Learning Rate ($\alpha$)** | $\alpha$ | Your step size down the mountain. Too big: you jump off the cliff. Too small: you take 100 years to reach the bottom. | **L**earning **R**ate = **L**ride **R**ange (Stride Length). |
| **Overfitting** | High Variance | A student who memorizes past exam questions (with typos) but fails new questions. | **Over**fitting = **Over**-memorized. |
| **Underfitting** | High Bias | A student who only memorizes *one* formula and tries to use it for everything. | **Under**fitting = **Under**-prepared. |
| **Logistic Regression** | Sigmoid Function | A bouncer at the club gate. Decides if a customer is "In" ($1$) or "Out" ($0$). | **Log**istic = **Log**-in or **Log**-out (Binary). |
| **XGBoost** | Gradient Boosting | A team of golf players. Player 2 hits the ball from where Player 1 left it, correcting the remaining distance (error). | **Boost**ing = **Boost**ing each other's mistakes. |
| **Self-Attention** | Transformer | Reading a legal document: when you see "it", your eyes look back to "the loan agreement". | **Attention** = **Pay Attention** to related words. |
| **RAG** | Vector Search + LLM | An open-book exam. Search the index for the page (Retriever) and write the answer (Generator). | **RAG** = **R**ead **A**nd **G**enerate. |

---

## 📅 Week-by-Week Detailed Plan (With Illustrations)

### 📐 Week 1: Mathematics & Advanced SQL for ML
* **Goal:** Master the core math underpinnings of ML without getting bogged down in proofs, and learn how to extract ML features from banking tables.
* **Milestone:** Build a feature generation pipeline using SQL window functions.

#### 🧠 Visual Explanations & Animations:
*   **Mental Canvas (Gradient Descent):** Imagine you are dropped on a dark, foggy mountain. You cannot see the valley floor, but you can feel the slope of the ground under your boots. To find safety at the bottom, you take a step in the direction where the slope goes down the steepest.
*   **Visual Infographic:**
    ![Gradient Descent](images/gradient_descent.png)
*   **Highly Recommended Animations:**
    *   🎥 [Essence of Linear Algebra - 3Blue1Brown](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab) (Excellent 3D animations of vectors, dot products, and transformations)
    *   🎥 [Essence of Calculus - 3Blue1Brown](https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr) (Visual guide to derivatives, slopes, and integration)
    *   🎥 [Bayes Theorem Visualized - Veritasium](https://www.youtube.com/watch?v=R13BD8qKeTg) (Animated guide to conditional probability)

#### Daily Plan:
*   **Day 1: Linear Algebra (Vectors & Matrices)**
    *   *Practice:* Implement matrix multiplication in pure Python (nested loops) vs NumPy.
*   **Day 2: Linear Algebra (Eigenvalues & Eigenvectors)**
    *   *Practice:* Compute PCA manually on a $2\times2$ matrix.
*   **Day 3: Calculus (Derivatives & Chain Rule)**
    *   *Practice:* Manually calculate the derivative of a simple function ($y = 3x^2 + 5$) and implement it in code.
*   **Day 4: Calculus (Gradients & Optimization)**
    *   *Practice:* Write a simple gradient descent loop in Python to find the minimum of $f(x) = x^2 - 4x + 4$.
*   **Day 5: Probability & Stats (Distributions)**
    *   *Practice:* Generate normal distributions using NumPy and plot them.
*   **Day 6: Probability & Stats (Bayes Theorem)**
    *   *Practice:* Write a python function that calculates Bayes theorem for fraud cases.
*   **Day 7: Advanced SQL for Feature Engineering**
    *   *Practice:* Write a SQL query to calculate rolling 7-day average transaction volumes for credit cards.

**Weekly Case Study:** Fraud Detection Feature Store Design.
**Assignment 1:** [SQL Transaction Feature Store](assignments/week01_sql_features/README.md)

---

### 🐼 Week 2: Python Data Engineering & Exploratory Data Analysis (EDA)
* **Goal:** Master NumPy, Pandas, and visualization libraries to clean, transform, and analyze banking datasets.
* **Milestone:** Build an interactive customer churn dashboard.

#### 🧠 Visual Explanations & Animations:
*   **Mental Canvas (Categorical Encoding):** Imagine a sorting board with slots labeled "Home Loan", "Car Loan", and "Personal Loan". When a customer record slides down, they fall only through the slot matching their loan type, setting it to 1, while other slots remain blocked at 0.
*   **Highly Recommended Animations:**
    *   🎥 [Pandas Tutorial - Corey Schafer](https://www.youtube.com/playlist?list=PL-osiE80TeTsWmV9i9c58mdDCSskIFdDS) (Clear visual walkthrough of Pandas operations)
    *   🎥 [Data Visualizations & Histograms - StatQuest](https://www.youtube.com/watch?v=qBigTkJYF6g) (Visual explanation of data distributions)

#### Daily Plan:
*   **Day 1: NumPy & Vectorization**
    *   *Practice:* Speed test: Pure Python loops vs NumPy vectorized operations for computing interest.
*   **Day 2: Pandas DataFrames & Series**
    *   *Practice:* Read a CSV of customer loan records. Filter customers with debt-to-income ratio > 40%.
*   **Day 3: Data Cleaning & Wrangling**
    *   *Practice:* Fill missing income values using median grouping by occupation.
*   **Day 4: Categorical Encoding & Scaling**
    *   *Practice:* Apply `OneHotEncoder` and `StandardScaler` from Scikit-Learn.
*   **Day 5: Visualizing Bank Insights**
    *   *Practice:* Create a correlation heatmap of features leading to loan defaults.
*   **Day 6: Exploratory Data Analysis (EDA)**
    *   *Practice:* Perform a full EDA notebook on CBA customer transaction logs.
*   **Day 7: Preprocessing Pipelines**
    *   *Practice:* Apply `ColumnTransformer` to assemble a clean pipeline.

**Weekly Case Study:** Identifying customer churn indicators from credit card utilization.
**Assignment 2:** [EDA & Churn dashboard using Streamlit](assignments/week02_eda/README.md)

---

### 📉 Week 3: Core ML: Regression & Classification
* **Goal:** Master classical machine learning algorithms and understand how to evaluate them.
* **Milestone:** Train a model to predict loan defaults and evaluate it under imbalanced conditions.

#### 🧠 Visual Explanations & Animations:
*   **Mental Canvas (SVM Kernel Trick):** Imagine red and blue marbles mixed on a table. You cannot draw a straight line on the table to divide them. But if you slap the table, the marbles fly into the air (a 3D space). In mid-air, you can slide a flat sheet of paper (the hyperplane) between the red marbles and the blue ones.
*   **Visual Infographic:**
    ![SVM Hyperplane Trick](images/svm_hyperplane_trick.png)
*   **Highly Recommended Animations:**
    *   🎥 [Logistic Regression Visualized - StatQuest](https://www.youtube.com/watch?v=yIYKR4sgzI8) (Step-by-step visual on Sigmoid function classification)
    *   🎥 [Support Vector Machines (SVM) - StatQuest](https://www.youtube.com/watch?v=efR1C6Bh3z0) (Excellent 3D animations of the kernel trick)

#### Daily Plan:
*   **Day 1: Linear Regression & CLV**
    *   *Practice:* Fit a linear model using `LinearRegression` from Scikit-Learn.
*   **Day 2: Regularization (Ridge & Lasso)**
    *   *Practice:* Implement Ridge vs Lasso regression and observe coefficient shrinkage.
*   **Day 3: Logistic Regression (Classification)**
    *   *Practice:* Train a logistic regression model on credit card defaults.
*   **Day 4: Classification Metrics**
    *   *Practice:* Calculate precision and recall curves for an imbalanced dataset.
*   **Day 5: Support Vector Machines (SVM)**
    *   *Practice:* Use SVM with RBF kernel to classify non-linear spending categories.
*   **Day 6: Naive Bayes**
    *   *Practice:* Build a basic text classifier to categorize transaction descriptions (e.g., "WOOLWORTHS" -> Grocery).
*   **Day 7: Cross-Validation & Hyperparameter Tuning**
    *   *Practice:* Tune hyper-parameters of a loan risk classifier.

**Weekly Case Study:** Designing a system that balances False Positives vs False Negatives in transaction alerts.
**Assignment 3:** [Loan Default Predictor & Evaluator](assignments/week03_regression_classification/README.md)

---

### 🌲 Week 4: Advanced ML: Trees, Ensembles & Clustering
* **Goal:** Master the absolute workhorse models of the banking industry: Decision Trees, Random Forests, and XGBoost, plus customer segmentation.
* **Milestone:** Train an XGBoost model for credit risk assessment.

#### 🧠 Visual Explanations & Animations:
*   **Mental Canvas (Random Forest vs XGBoost):** 
    *   *Random Forest:* 100 diverse financial advisors sitting in separate rooms, look at a loan application independently, and vote on approval (Parallel consensus).
    *   *XGBoost:* A golf team where Player 1 hits the ball, Player 2 steps up and hits the ball from where Player 1's ball landed, correcting the remaining distance. Player 3 hits it from Player 2's spot, getting even closer to the hole (Sequential error correction).
*   **Highly Recommended Animations:**
    *   🎥 [Decision Trees Visualized - StatQuest](https://www.youtube.com/watch?v=7VeUPuFGJHk) (Animated step-by-step building)
    *   🎥 [Random Forests Explained - StatQuest](https://www.youtube.com/watch?v=J4Wdy0Wc_xQ) (Visualizing bagging and voting)
    *   🎥 [XGBoost Details - StatQuest](https://www.youtube.com/watch?v=OtD8wVaFm6E) (Animated explanation of gradients and sequential trees)

#### Daily Plan:
*   **Day 1: Decision Trees**
    *   *Practice:* Train and visualize a Decision Tree using `export_graphviz`.
*   **Day 2: Random Forests**
    *   *Practice:* Train a Random Forest classifier and output feature importances.
*   **Day 3: Boosting & XGBoost / LightGBM**
    *   *Practice:* Install XGBoost, set parameters, and fit credit risk data.
*   **Day 4: Hyperparameter Tuning for Trees**
    *   *Practice:* Use Optuna or RandomizedSearchCV to optimize an XGBoost credit scoring model.
*   **Day 5: Unsupervised Learning: Clustering**
    *   *Practice:* Perform K-Means customer segmentation.
*   **Day 6: Dimensionality Reduction (PCA & t-SNE)**
    *   *Practice:* Compress 50 credit card behavior features into 2 principal components.
*   **Day 7: Handling Imbalanced Data (SMOTE)**
    *   *Practice:* Train XGBoost with and without SMOTE and compare ROC-AUC scores.

**Weekly Case Study:** Credit Card Fraud Detection Pipeline.
**Assignment 4:** [Credit Card Fraud Detection using XGBoost + SMOTE](assignments/week04_fraud_xgboost/README.md)

---

### 🔥 Week 5: Deep Learning & PyTorch
* **Goal:** Understand neural networks and master PyTorch (the industry standard deep learning library).
* **Milestone:** Build a custom neural network to predict customer credit scores.

#### 🧠 Visual Explanations & Animations:
*   **Mental Canvas (Neural Network as a Water Filter):** Imagine a water filtration plant. Muddy water (data) flows in from the top. It passes through several layers of mesh screens (hidden layers). Each screen has dials that control the mesh size (weights) and water pressure (biases). At the bottom, clean water (predictions) flows out. During training, if the output is muddy (high loss), you send a signal back up the pipe (backpropagation) to adjust the dials (weights).
*   **Highly Recommended Animations:**
    *   🎥 [But what is a neural network? - 3Blue1Brown](https://www.youtube.com/watch?v=aircAruvnKk) (Best 3D neural network visual animation ever created)
    *   🎥 [Gradient Descent & Backpropagation Math - 3Blue1Brown](https://www.youtube.com/watch?v=IHZwWFHWa-w) (Animated visual proof of backpropagation)

#### Daily Plan:
*   **Day 1: Neural Network Anatomy & Backpropagation**
    *   *Practice:* Write a simple neuron layer forward pass in pure NumPy.
*   **Day 2: PyTorch Tensors & Autograd**
    *   *Practice:* Create tensors, perform operations, and calculate gradients using `.backward()`.
*   **Day 3: PyTorch Dataset & DataLoader**
    *   *Practice:* Build a custom PyTorch dataset for customer credit details.
*   **Day 4: Building a Neural Network**
    *   *Practice:* Define a 3-layer feedforward network in PyTorch.
*   **Day 5: Training Loop from Scratch**
    *   *Mnemonic:* **Z**ero **F**orward **L**oss **B**ackward **S**tep (**Z**ebra **F**inds **L**ion **B**ehind **S**tone).
    *   *Practice:* Write the training loop and monitor training loss.
*   **Day 6: Regularization & Optimization**
    *   *Practice:* Add dropout layers and compare convergence rates of SGD vs Adam.
*   **Day 7: Model Evaluation & Serialization**
    *   *Practice:* Save your trained PyTorch model and load it back for inference.

**Weekly Case Study:** Deep Neural Network vs XGBoost for credit risk (Trade-offs in interpretability).
**Assignment 5:** [PyTorch Deep Credit Scorer](assignments/week05_pytorch/README.md)

---

### ⏱️ Week 6: Sequence Models (RNNs & LSTMs) & CNNs
* **Goal:** Learn how to handle sequence and time-series data (like transaction histories or stock prices) and image data (OCR of bank checks).
* **Milestone:** Build an LSTM model to predict future bank account balance.

#### 🧠 Visual Explanations & Animations:
*   **Mental Canvas (LSTM cell):** Imagine a personal journal (cell state). Every day, you look at your new experiences. The **Forget Gate** acts like an eraser: it rubs out entries in your journal that are no longer useful (e.g. an expired subscription). The **Input Gate** is a pen: it writes down important new events in the empty spaces.
*   **Highly Recommended Animations:**
    *   🎥 [Convolutions (CNN) visual animations - 3Blue1Brown](https://www.youtube.com/watch?v=KuXjwB4LzSA) (Interactive graphics of scanning filters)
    *   🎥 [RNN and LSTM Networks - Serrano.Academy](https://www.youtube.com/watch?v=UNmqgFMupMc) (Highly visual, cartoon/animated breakdown of cell states and gates)

#### Daily Plan:
*   **Day 1: Convolutional Neural Networks (CNNs)**
    *   *Practice:* Build a simple CNN in PyTorch to classify handwritten digits (MNIST).
*   **Day 2: Recurrent Neural Networks (RNNs)**
    *   *Practice:* Implement a basic RNN layer forward step in NumPy.
*   **Day 3: LSTMs & GRUs**
    *   *Practice:* Create an `nn.LSTM` model in PyTorch.
*   **Day 4: Data Preparation for Time-Series**
    *   *Practice:* Prepare a sequence dataset from historical transaction data.
*   **Day 5: Training an LSTM for Balance Forecasting**
    *   *Practice:* Build and train an LSTM network to predict customer balances.
*   **Day 6: Evaluating Time-Series Models**
    *   *Practice:* Compare the LSTM performance against a simple moving average baseline.
*   **Day 7: ONNX Model Export**
    *   *Practice:* Export your LSTM to ONNX and run inference using Node.js or C#.

**Weekly Case Study:** Predicting bank liquidity requirements using LSTM time-series models.
**Assignment 6:** [Account Balance LSTM Forecast Engine](assignments/week06_lstm/README.md)

---

### 🤖 Week 7: Transformers & Fine-Tuning LLMs
* **Goal:** Master the Transformer architecture (the backbone of modern LLMs) and learn how to fine-tune Hugging Face models.
* **Milestone:** Fine-tune a BERT-like model to classify financial news/tweets into sentiment scores.

#### 🧠 Visual Explanations & Animations:
*   **Mental Canvas (Self-Attention):** When you read a financial news sentence: *"The bank approved the loan because it was secure"*, your eyes jump between words. When your eyes look at the word *"it"*, self-attention draws a thick glowing connection back to the noun *"loan"*, but if the sentence said *"because it was profitable"*, the line might connect more strongly to *"bank"*. It calculates connection weights between all words.
*   **Highly Recommended Animations:**
    *   🎥 [Attention & Transformers Visualized - 3Blue1Brown](https://www.youtube.com/watch?v=eMlx5fFNoYc) (Stunning 3D animations of embeddings, attention matrices, and transformers)
    *   🎥 [GPT from Scratch - Andrej Karpathy](https://www.youtube.com/watch?v=kCc8FmEb1nY) (Excellent coding walkthrough drawing blocks step-by-step)

#### Daily Plan:
*   **Day 1: Self-Attention & Transformers**
    *   *Practice:* Write self-attention math in pure PyTorch (Softmax(QK^T/sqrt(d))V).
*   **Day 2: Hugging Face Ecosystem**
    *   *Practice:* Use the `transformers` pipeline for sentiment analysis and entity extraction on banking emails.
*   **Day 3: BERT vs GPT Architectures**
    *   *Practice:* Compare outputs of BERT embeddings vs GPT generation.
*   **Day 4: Fine-Tuning with HF Trainer**
    *   *Practice:* Set up a script to fine-tune DistilBERT on financial sentiment data.
*   **Day 5: Parameter-Efficient Fine-Tuning (PEFT/LoRA)**
    *   *Practice:* Use the `peft` library to configure a LoRA adapter for a model.
*   **Day 6: Model Quantization**
    *   *Practice:* Load a model in 4-bit precision using `bitsandbytes`.
*   **Day 7: Evaluation & Model Hub**
    *   *Practice:* Calculate accuracy and confusion matrix for your fine-tuned model.

**Weekly Case Study:** Auto-routing customer service tickets at CBA based on inquiry text.
**Assignment 7:** [Financial Sentiment Classifier via BERT Fine-tuning](assignments/week07_transformers/README.md)

---

### 📚 Week 8: Retrieval-Augmented Generation (RAG) & Vector Databases
* **Goal:** Build search systems that query private bank documents (mortgage rules, compliance files) and use LLMs to answer questions accurately without hallucinations.
* **Milestone:** Build a QA system over CBA's Product Disclosure Statements (PDS).

#### 🧠 Visual Explanations & Animations:
*   **Mental Canvas (Vector Search & Embeddings):** Imagine a massive, starry galaxy (3D space). Every document is a star placed in this galaxy based on its meaning. All mortgage documents cluster together in a bright blue nebula on the left, while credit cards cluster in a yellow nebula on the right. When a user asks a question, we launch a probe into the galaxy and find the nearest 3 stars (document chunks) to retrieve the answer.
*   **Highly Recommended Animations:**
    *   🎥 [Vector Embeddings - Cohere](https://www.youtube.com/watch?v=gQddtTbbGz8) (Interactive visual illustrations of document vectors)
    *   🎥 [Retrieval-Augmented Generation (RAG) Architecture - LangChain](https://www.youtube.com/watch?v=tcqEUSNCn8I) (Clean schematic animation of the RAG pipeline)

#### Daily Plan:
*   **Day 1: Vector Embeddings & Vector Stores**
    *   *Practice:* Generate embeddings using OpenAI API/HuggingFace and save them in ChromaDB/Pinecone.
*   **Day 2: Chunking Strategies**
    *   *Practice:* Write a custom Python script to split PDF text into semantic blocks.
*   **Day 3: LlamaIndex & LangChain Basics**
    *   *Practice:* Load a folder of financial PDFs and query them in 10 lines of code.
*   **Day 4: Advanced RAG: Hybrid Search**
    *   *Practice:* Implement a hybrid search query in ChromaDB.
*   **Day 5: Advanced RAG: Re-ranking**
    *   *Practice:* Add a re-ranking step to your LlamaIndex pipeline.
*   **Day 6: Sentence Window Retrieval**
    *   *Practice:* Set up sentence-window indexing in LlamaIndex.
*   **Day 7: Evaluating RAG Pipelines**
    *   *Practice:* Run evaluation metrics over a test set of bank Q&As.

**Weekly Case Study:** Building a compliance QA bot that must not hallucinate policy rules.
**Assignment 8:** [CBA Product Disclosure Statement (PDS) QA Bot](assignments/week08_rag/README.md)

---

### 🕵️ Week 9: Agentic AI & Tool-Use
* **Goal:** Build autonomous agents that can plan, execute SQL queries, analyze data, and build dashboards with minimal human intervention.
* **Milestone:** Build a SQL-speaking agent that generates financial reports and plots charts.

#### 🧠 Visual Explanations & Animations:
*   **Mental Canvas (ReAct Loop):** Think of an agent like a detective at a desk with a notepad. They write a **Thought** (*"I need to sum accounts by state"*). They make an **Action** (*"Call DB Query Tool"*). They look at the **Observation** (*"SQL output: NSW=$2M, VIC=$1M"*). They write the next **Thought** (*"Now I must plot a bar chart"*), and repeat the cycle until done.
*   **Highly Recommended Animations:**
    *   🎥 [LLM Agents & Tool Use - LangChain](https://www.youtube.com/watch?v=hM_c97FwZDU) (Animations illustrating planning, function calling, and execution)

#### Daily Plan:
*   **Day 1: The ReAct Framework (Reason + Act)**
    *   *Practice:* Write a simple ReAct loop manually in python using raw OpenAI API calls.
*   **Day 2: Tool-Calling (Function Calling)**
    *   *Practice:* Define custom calculator and database querying tools that Claude/GPT can call.
*   **Day 3: Building Agents with LangChain/LangGraph**
    *   *Practice:* Implement an agent that routes inquiries between a support database and human handoff.
*   **Day 4: SQL Agent (Automated Reporting)**
    *   *Practice:* Connect an agent to a SQLite banking database.
*   **Day 5: Multi-Agent Systems (CrewAI / AutoGen)**
    *   *Practice:* Define a crew to produce a formatted weekly financial newsletter from data.
*   **Day 6: Agent Guardrails & Prompt Injection Defense**
    *   *Practice:* Implement system prompt guardrails and check input/output using a regex/LLM validator.
*   **Day 7: Autonomy & Human-in-the-Loop**
    *   *Practice:* Add a manual approval check before an agent executes a SQL write operation.

**Weekly Case Study:** Self-executing Reporting Agent for CBA Risk teams.
**Assignment 9:** [FinSight: Natural Language SQL Reporting Agent](assignments/week09_agentic_sql/README.md)

---

### 🚢 Week 10: MLOps, AWS, & Deployment
* **Goal:** Deploy models into production, containerize applications, and build monitoring systems using AWS (CBA's cloud standard).
* **Milestone:** Deploy a fraud prediction API to a mock AWS service (using local environments simulating AWS).

#### 🧠 Visual Explanations & Animations:
*   **Mental Canvas (Docker Containers):** Imagine you are shipping delicate computer parts across the ocean. Instead of wrapping them in loose boxes that might get crushed depending on the ship's hold, you place them inside a standard heavy steel shipping container. The container fits perfectly on any cargo ship, truck, or train on earth. A Docker container is a standard software box that runs the same on your laptop, a testing server, or AWS cloud.
*   **Highly Recommended Animations:**
    *   🎥 [Docker Visualized - TechWorld with Nana](https://www.youtube.com/watch?v=3c-iBn73dDE) (Animated guide to Docker files, layers, and runtimes)
    *   🎥 [AWS SageMaker Infrastructure - Amazon Web Services](https://www.youtube.com/watch?v=HCN9s-4tIq0) (Animated overview of ML deployment models)

#### Daily Plan:
*   **Day 1: FastAPI for ML APIs**
    *   *Practice:* Wrap your Week 4 XGBoost model in a FastAPI endpoint `/predict_fraud`.
*   **Day 2: Dockerizing ML Models**
    *   *Practice:* Dockerize your FastAPI application and test it locally.
*   **Day 3: AWS SageMaker Basics**
    *   *Practice:* Write a Boto3 Python script to upload a model artifact to S3 and define a SageMaker configuration.
*   **Day 4: Serverless ML (AWS Lambda)**
    *   *Practice:* Package an XGBoost model into an AWS Lambda container image.
*   **Day 5: Monitoring & Data Drift**
    *   *Practice:* Use EvidentlyAI to generate a data drift report for banking transactions.
*   **Day 6: CI/CD for Machine Learning**
    *   *Practice:* Create a `.github/workflows/ml-ci.yml` pipeline that runs unit tests on model predictions.
*   **Day 7: Performance Optimization**
    *   *Practice:* Optimize your FastAPI server to handle 100 concurrent requests.

**Weekly Case Study:** Deploying high-throughput fraud screening APIs.
**Assignment 10:** [Dockerized FastAPI SageMaker-style deployer](assignments/week10_mlops/README.md)

---

## 🛠️ Tools & Libraries Setup
To get started, make sure you have the following installed on your machine:
```bash
# Install core Python libraries
pip install numpy pandas scikit-learn matplotlib seaborn plotly xgboost lightgbm

# Install Deep Learning
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu118 # (or CPU variant)

# Install LLM & Agent libraries
pip install transformers peft bitsandbytes datasets langchain llama-index langchain-openai langchain-anthropic

# Install API & Dashboard tools
pip install fastapi uvicorn pydantic streamlit
```

---

## 🧗 Action Items to Begin
1. Review this **`README.md`** file.
2. We have generated the starter workspaces for your assignments! Navigate to your local folder to get started with **Week 1**.
3. Set your calendar: Block out **2 hours per day** (e.g., 7:00 AM - 9:00 AM or 8:00 PM - 10:00 PM) for deep learning.
4. Let's do this! Post your progress to your team or peers. You're going to make a great ML Engineer.
