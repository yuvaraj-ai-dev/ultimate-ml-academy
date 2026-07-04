// App configuration and data
const weeklySyllabus = {
    1: {
        title: "Mathematics & Advanced SQL for ML",
        duration: "Week 1",
        description: "Master the key mathematical underpinnings of ML without formal proofs, and write complex feature extraction pipelines using SQL window functions.",
        illustration: "images/gradient_descent.png",
        illustrationDesc: "Gradient Descent: Walking down a foggy mountain valley to locate the global minimum loss point.",
        days: [
            { name: "Day 1", desc: "Linear Algebra (Vectors, Matrices, Dot Products). Vector dot product is a 'similarity score' between customer profiles." },
            { name: "Day 2", desc: "Linear Algebra (Eigenvalues & Eigenvectors). The axis of rotation for data projections (PCA)." },
            { name: "Day 3", desc: "Calculus (Derivatives & Chain Rule). Velocities and slopes of nested operations." },
            { name: "Day 4", desc: "Calculus (Gradients & Optimization). Walking down the foggy loss slope to reach target coordinates." },
            { name: "Day 5", desc: "Probability & Stats (Normal distributions of credit profiles, variance)." },
            { name: "Day 6", desc: "Probability & Stats (Bayes Theorem conditional chance of card fraud)." },
            { name: "Day 7", desc: "Advanced SQL (Rolling 7d average spend, LAG latency check, category rolling sums)." }
        ],
        code: `SELECT 
    transaction_id, customer_id, transaction_date, amount,
    -- 1. Rolling 7-day average spend
    AVG(amount) OVER (
        PARTITION BY customer_id ORDER BY julianday(transaction_date) 
        RANGE BETWEEN 7.0 PRECEDING AND CURRENT ROW
    ) AS customer_7d_avg_amount,
    -- 2. Cumulative spend over time
    SUM(amount) OVER (
        PARTITION BY customer_id ORDER BY transaction_date 
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS customer_cumulative_spend
FROM transactions;`,
        runner: "SQL Feature Store solution query successfully loaded. Open a terminal in week01_sql_features and run 'python solution.py' to run it against the mock database."
    },
    2: {
        title: "Python Data Engineering & EDA",
        duration: "Week 2",
        description: "Master NumPy, Pandas dataframes, standard scaling, and deploy responsive local dashboards using Streamlit.",
        illustration: "",
        days: [
            { name: "Day 1", desc: "NumPy & Vectorization. Batch interest rates calculations instead of slow standard loops." },
            { name: "Day 2", desc: "Pandas DataFrames. Filter, query, and join bank accounts and transaction spreadsheets." },
            { name: "Day 3", desc: "Data Cleaning. Fill null balances with custom median aggregations." },
            { name: "Day 4", desc: "Categorical Encoding. Transforming string loans into hot-encoded binary vectors." },
            { name: "Day 5", desc: "Visualizing Insights. Seaborn heatmaps displaying features correlated with credit defaults." },
            { name: "Day 6", desc: "Exploratory Data Analysis (EDA). Analyze churn files to find correlations." },
            { name: "Day 7", desc: "Preprocessing Pipelines. Scikit-Learn pipelines to automate data wrangling." }
        ],
        code: `import pandas as pd
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline

# Conveyor belt pipeline
preprocessor = ColumnTransformer(
    transformers=[
        ('num', StandardScaler(), ['age', 'credit_card_balance']),
        ('cat', OneHotEncoder(), ['num_products'])
    ])
pipeline = Pipeline(steps=[('preprocessor', preprocessor)])`,
        runner: "Streamlit Dashboard boilerplate loaded. Run 'python generate_data.py' followed by 'streamlit run churn_app.py' in week02_eda to launch the visual panel."
    },
    3: {
        title: "Core ML: Regression & Classification",
        duration: "Week 3",
        description: "Master Linear and Logistic Regressions, and calculate business threshold adjustments to optimize bank margins.",
        illustration: "",
        days: [
            { name: "Day 1", desc: "Linear Regression. Snapping a rubber band path through CLV records." },
            { name: "Day 2", desc: "Regularization (Ridge/Lasso). Penalize models to prevent over-memorizing metrics." },
            { name: "Day 3", desc: "Logistic Regression. Binary classifier separating safe loans from defaults." },
            { name: "Day 4", desc: "Classification Metrics. Balancing False Positives (lost sales) vs False Negatives (losses)." },
            { name: "Day 5", desc: "Support Vector Machines (SVM). Margin maximization using kernel tricks." },
            { name: "Day 6", desc: "Naive Bayes. Routing transaction descriptions to category buckets." },
            { name: "Day 7", desc: "Hyperparameter Tuning. GridSearchCV search parameters to find optimal classifiers." }
        ],
        code: `# Business threshold simulation code snippet
for t in np.arange(0.05, 0.95, 0.05):
    preds = (y_probs >= t).astype(int)
    tn, fp, fn, tp = confusion_matrix(y_test, preds).ravel()
    total_cost = (fn * 10000) + (fp * 500) # Default cost vs Lost interest cost
    print(f"Threshold: {t:.2f} | Cost: \${total_cost:,.2f}")`,
        runner: "Run 'python train_loan_model.py' in week03_regression_classification to evaluate thresholds. Optimal threshold: 0.05 (Minimizes default loss to $137k)."
    },
    4: {
        title: "Advanced ML: Trees, Ensembles & Clustering",
        duration: "Week 4",
        description: "Master Decision Trees, Random Forests, and XGBoost gradient-boosting. Apply SMOTE to handle severe imbalanced records.",
        illustration: "images/svm_hyperplane_trick.png",
        illustrationDesc: "SVM Hyperplane Trick: Projecting non-separable data points into 3D space to isolate them using a flat division sheet.",
        days: [
            { name: "Day 1", desc: "Decision Trees. Flowchart splitter calculating gini impurity reductions." },
            { name: "Day 2", desc: "Random Forests. Bagging vote consensus across multiple diverse trees." },
            { name: "Day 3", desc: "XGBoost Ensembles. Boosting errors sequentially like golf team members." },
            { name: "Day 4", desc: "Hyperparameter Tuning. Tune depth and weights of trees using Optuna." },
            { name: "Day 5", desc: "Clustering. K-Means customer segmentation groupings." },
            { name: "Day 6", desc: "PCA. Dimension compressor projecting shadows of customer details." },
            { name: "Day 7", desc: "SMOTE Oversampling. Synthesize card fraud to balance class sizes." }
        ],
        code: `from imblearn.over_sampling import SMOTE
import xgboost as xgb

# Balances 99.8% safe vs 0.2% fraud logs
smote = SMOTE(random_state=42)
X_train_res, y_train_res = smote.fit_resample(X_train, y_train)

model = xgb.XGBClassifier(random_state=42)
model.fit(X_train_res, y_train_res)`,
        runner: "XGBoost Fraud Detector ready. Run 'python train_fraud_detector.py' in week04_fraud_xgboost. Standard Model PR-AUC vs SMOTE Model PR-AUC comparison generated."
    },
    5: {
        title: "Deep Learning & PyTorch",
        duration: "Week 5",
        description: "Program multi-layer perceptron neural networks in PyTorch using custom datasets and step-by-step training loops.",
        illustration: "",
        days: [
            { name: "Day 1", desc: "Neural Networks backpropagation. Adjusting sieves based on output errors." },
            { name: "Day 2", desc: "PyTorch Tensors. High performance matrix operations running on GPUs." },
            { name: "Day 3", desc: "Dataset & DataLoader. Shuffling and feeding batches of customer profiles." },
            { name: "Day 4", desc: "Model architecture. Defining fully connected nn.Linear layers and Dropout." },
            { name: "Day 5", desc: "Training Loop. Zero-Forward-Loss-Backward-Step (Zebra Finds Lion Behind Stone)." },
            { name: "Day 6", desc: "Optimization. Adam vs SGD convergence step comparison." },
            { name: "Day 7", desc: "Serialization. Saving network weights using state dictionaries." }
        ],
        code: `# Zebra Finds Lion Behind Stone training step
optimizer.zero_grad()               # Z
predictions = model(batch_X)        # F
loss = criterion(predictions, y)    # L
loss.backward()                     # B
optimizer.step()                    # S`,
        runner: "PyTorch training loop ready. Run 'python train_pytorch_scorer.py' in week05_pytorch to train your first credit scoring neural network."
    },
    6: {
        title: "Sequence Models & Time-Series",
        duration: "Week 6",
        description: "Build LSTM sequence networks to forecast account balances and export models using ONNX format.",
        days: [
            { name: "Day 1", desc: "CNN Convolutions. Scanner filters searching details on cheques/documents." },
            { name: "Day 2", desc: "RNN Recurrent units. Hidden memory states compiling sequence details." },
            { name: "Day 3", desc: "LSTM Forget and Input gates. Eraser and pen writing to sequence history." },
            { name: "Day 4", desc: "Sequence Data preparation. Sliding window datasets of balances." },
            { name: "Day 5", desc: "LSTM training. Train sequence networks on time-series records." },
            { name: "Day 6", desc: "Time-series validation. Evaluate forecasts against moving averages." },
            { name: "Day 7", desc: "ONNX Export. Export PyTorch weights to run inside Node/C# APIs." }
        ]
    },
    7: {
        title: "Transformers & Fine-Tuning LLMs",
        duration: "Week 7",
        description: "Master attention parameters and fine-tune BERT models using Hugging Face datasets and LoRA adapters.",
        days: [
            { name: "Day 1", desc: "Self-Attention Query, Key, Value matchmaking operations." },
            { name: "Day 2", desc: "Hugging Face pipelines. Text tokenization and model initialization." },
            { name: "Day 3", desc: "BERT vs GPT Encoder/Decoder comparisons." },
            { name: "Day 4", desc: "Fine-Tuning. Customizing classification weights using HF Trainer." },
            { name: "Day 5", desc: "LoRA PEFT parameters. Clipping adapter sheets to frozen layers." },
            { name: "Day 6", desc: "Quantization. Compressing weights down to QLoRA 4-bit precision." },
            { name: "Day 7", desc: "Metric scoring. ROUGE, BLEU, and Confusion matrices." }
        ]
    },
    8: {
        title: "RAG & Vector Databases",
        duration: "Week 8",
        description: "Build search databases using text chunks and retrieve relevant documents for financial disclosure query engines.",
        days: [
            { name: "Day 1", desc: "Embeddings. Map text lines to multi-dimensional coordinate stars." },
            { name: "Day 2", desc: "Semantic Chunking. Split mortgage PDFs into logical paragraphs." },
            { name: "Day 3", desc: "Vector indexing. Setup local ChromaDB collections." },
            { name: "Day 4", desc: "Hybrid Query search. Combine keyword matches with embedding distance." },
            { name: "Day 5", desc: "Re-ranking. Cross-encoders sorting top documents." },
            { name: "Day 6", desc: "Sentence Windows. Extract sentences but supply surrounding paragraphs." },
            { name: "Day 7", desc: "Ragas evaluation. Scoring faithfulness and recall indicators." }
        ]
    },
    9: {
        title: "Agentic AI & Tool-Use",
        duration: "Week 9",
        description: "Develop autonomous agents executing SQL pipelines, plotting charts, and summarizing outcomes.",
        days: [
            { name: "Day 1", desc: "ReAct loops. Thought-Action-Observation loops on whiteboards." },
            { name: "Day 2", desc: "Function calling. Outputting structured JSON tool arguments." },
            { name: "Day 3", desc: "Agent states. Routing conditions in LangGraph." },
            { name: "Day 4", desc: "SQL Agents. Read schemas, write SQL, and inspect metrics." },
            { name: "Day 5", desc: "Multi-Agent crews. Assign SQL writers and visualizer agents." },
            { name: "Day 6", desc: "Agent Security. Validate prompt inputs against injection scams." },
            { name: "Day 7", desc: "Human approvals. Ask supervisors before database write steps." }
        ]
    },
    10: {
        title: "MLOps, AWS & Production",
        duration: "Week 10",
        description: "Dockerize FastAPI endpoints, design AWS S3 & SageMaker deployment models, and monitor data drift.",
        days: [
            { name: "Day 1", desc: "FastAPI endpoints. Input models validation using Pydantic." },
            { name: "Day 2", desc: "Docker packages. Software container boxes ready for servers." },
            { name: "Day 3", desc: "AWS SageMaker endpoints. Deploy model endpoints." },
            { name: "Day 4", desc: "Serverless AWS Lambdas. Package lightweight XGBoost inference steps." },
            { name: "Day 5", desc: "Data Drift monitoring. EvidentlyAI comparison checks." },
            { name: "Day 6", desc: "CI/CD Actions. Auto-validate code checks on commits." },
            { name: "Day 7", desc: "APIs Optimization. Caching configurations and uvicorn workers." }
        ]
    },
    11: {
        title: "CBA Banking Capstone Project",
        duration: "Week 11",
        description: "Design and implement FinSight: a full-stack dashboard executing natural-language SQL queries on bank logs.",
        days: [
            { name: "Day 1-2", desc: "Database compilation and custom SQLite setup." },
            { name: "Day 3-4", desc: "FastAPI Backend query tools and security guardrails." },
            { name: "Day 5-6", desc: "NextJS/Streamlit frontend charts connection." },
            { name: "Day 7", desc: "Polish dashboard components and record video walkthroughs." }
        ]
    },
    12: {
        title: "Interview Prep & Banking Cases",
        duration: "Week 12",
        description: "Master system designs, code ML helpers from scratch, and pass mock panel reviews.",
        days: [
            { name: "Day 1", desc: "System Design architectures. Offline scaling vs low latency alerts." },
            { name: "Day 2", desc: "Classic ML questions. Bias vs Variance, Ridge vs Lasso parameters." },
            { name: "Day 3", desc: "Python coding tasks. Code K-Means clustering steps." },
            { name: "Day 4", desc: "GenAI designs. RAG databases vs fine-tuning costs." },
            { name: "Day 5", desc: "Mock Interview - Real-time fraud pipelines." },
            { name: "Day 6", desc: "Mock Interview - Policy QA agents." },
            { name: "Day 7", desc: "Portfolio deployment. Review capstone details." }
        ]
    }
};

const mockQuestions = [
    {
        id: 1,
        question: "Design an enterprise-level credit card fraud detection system for CBA. How do you handle extreme class imbalance and satisfy latency requirements (<50ms)?",
        keywords: ["xgboost", "smote", "precision", "recall", "latency", "scale", "feature store", "cache"],
        modelAnswer: "To handle the 99.8% vs 0.2% class imbalance, we apply SMOTE (Synthetic Minority Over-sampling Technique) or class weighting in our loss function, evaluating using PR-AUC (Precision-Recall Area Under Curve) instead of accuracy. For the <50ms latency constraint, we separate feature computation from inference. We use a Feature Store (like Redis) to cache pre-computed rolling aggregates (like 7-day average spend). The online scoring service (FastAPI wrapped XGBoost) simply pulls these features in <5ms, runs inference in <10ms, and pushes alerts asynchronously."
    },
    {
        id: 2,
        question: "Explain the difference between RAG (Retrieval-Augmented Generation) and Fine-tuning. When would you use each in a banking compliance QA context?",
        keywords: ["retrieval", "embeddings", "hallucination", "rag", "fine-tune", "document", "cost", "knowledge"],
        modelAnswer: "RAG retrieves relevant passages from external sources (documents, database tables) and injects them into the LLM context before generation. Fine-tuning adjusts the model's weights to teach it style, formatting, or internal logic. In banking compliance, RAG is preferred because we need 100% accuracy, strict source citation, and zero hallucination. Compliance documents change frequently, and updating a vector database is cheap compared to retraining a fine-tuned model. Fine-tuning would only be used if we need the model to output statements in a specific format or structure."
    },
    {
        id: 3,
        question: "Explain the training loop steps of a PyTorch neural network. What is the Z-F-L-B-S sequence?",
        keywords: ["zero", "forward", "loss", "backward", "step", "gradient", "weights", "optim"],
        modelAnswer: "Z-F-L-B-S is the memory mnemonic for a PyTorch training step. Z stands for zeroing the gradients (optimizer.zero_grad()) to clear the whiteboard. F represents the forward pass through the model to obtain predictions. L calculates the loss (loss = criterion(preds, y)) to check output errors. B triggers backpropagation (loss.backward()) to calculate blame/gradients for all node weights. S represents the step optimizer (optimizer.step()) to adjust weights in the direction of lower loss."
    }
];

let activeTab = 'dashboard';
let currentWeek = 1;
let currentQuestionIndex = 0;

// Initialize App
window.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    setupMemoryCards();
    setupWeekNavigator();
    loadWeek(1);
    setupInteractivePlayground();
    setupInterviewPanel();
    loadProgress();
    updateProgressBar();
});

// Setup Navigation
function setupNavigation() {
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            menuItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            const target = item.getAttribute('data-tab');
            document.querySelectorAll('.tab-content').forEach(tab => {
                tab.classList.remove('active');
            });
            document.getElementById(target).classList.add('active');
            activeTab = target;
        });
    });
}

// Memory Cards Flipping
function setupMemoryCards() {
    const cards = document.querySelectorAll('.flip-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });
}

// Week Navigation inside Curriculum
function setupWeekNavigator() {
    const navigator = document.querySelector('.week-navigator');
    navigator.innerHTML = '';
    
    for (let w = 1; w <= 12; w++) {
        const tab = document.createElement('div');
        tab.className = `week-tab ${w === 1 ? 'active' : ''}`;
        tab.setAttribute('data-week', w);
        tab.innerText = `W${w}`;
        tab.addEventListener('click', () => {
            document.querySelectorAll('.week-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            loadWeek(w);
        });
        navigator.appendChild(tab);
    }
}

// Load Week Details
function loadWeek(w) {
    currentWeek = w;
    const weekData = weeklySyllabus[w];
    const detailsContainer = document.getElementById('week-details-container');
    
    let daysHtml = '';
    weekData.days.forEach((day, index) => {
        const checkboxId = `chk_w${w}_d${index + 1}`;
        daysHtml += `
            <div style="display: flex; align-items: flex-start; gap: 1rem; margin-bottom: 0.75rem;">
                <input type="checkbox" id="${checkboxId}" class="day-checkbox" data-week="${w}" data-day="${index + 1}" style="margin-top: 0.3rem; transform: scale(1.2); cursor: pointer;">
                <div>
                    <strong style="color: var(--cba-yellow);">${day.name}:</strong> ${day.desc}
                </div>
            </div>
        `;
    });
    
    let illustrationHtml = '';
    if (weekData.illustration) {
        illustrationHtml = `
            <div class="illustration-box">
                <img src="${weekData.illustration}" alt="${weekData.title}">
                <p>${weekData.illustrationDesc}</p>
            </div>
        `;
    }
    
    let codeHtml = '';
    if (weekData.code) {
        codeHtml = `
            <h3 style="margin-top: 1.5rem; margin-bottom: 0.5rem;">💻 Code Reference:</h3>
            <pre><span class="code-lang">python</span><code>${escapeHtml(weekData.code)}</code></pre>
        `;
    }
    
    detailsContainer.innerHTML = `
        <div class="week-header">
            <div>
                <h2>${weekData.duration}: ${weekData.title}</h2>
                <p style="color: var(--text-muted); margin-top: 0.25rem;">${weekData.description}</p>
            </div>
            <span class="cba-badge">Target CBA stack</span>
        </div>
        ${illustrationHtml}
        <h3 style="margin-bottom: 1rem; color: var(--text-main);">📅 Daily Learning Plan:</h3>
        <div class="days-list" style="margin-bottom: 1.5rem;">
            ${daysHtml}
        </div>
        ${codeHtml}
    `;
    
    // Re-bind checkboxes and load state
    bindCheckboxes();
    loadCheckboxState();
}

function escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Bind check events
function bindCheckboxes() {
    const checkboxes = document.querySelectorAll('.day-checkbox');
    checkboxes.forEach(chk => {
        chk.addEventListener('change', () => {
            saveProgress();
            updateProgressBar();
        });
    });
}

// Save Progress
function saveProgress() {
    const checkboxes = document.querySelectorAll('.day-checkbox');
    checkboxes.forEach(chk => {
        const id = chk.id;
        localStorage.setItem(id, chk.checked ? 'true' : 'false');
    });
}

// Load Progress
function loadCheckboxState() {
    const checkboxes = document.querySelectorAll('.day-checkbox');
    checkboxes.forEach(chk => {
        const id = chk.id;
        const val = localStorage.getItem(id);
        if (val === 'true') {
            chk.checked = true;
        }
    });
}

function loadProgress() {
    // Check all stored values
    for (let w = 1; w <= 12; w++) {
        const weekData = weeklySyllabus[w];
        weekData.days.forEach((_, idx) => {
            const id = `chk_w${w}_d${idx + 1}`;
            const val = localStorage.getItem(id);
            if (val === 'true' && document.getElementById(id)) {
                document.getElementById(id).checked = true;
            }
        });
    }
}

// Update Progress Bar
function updateProgressBar() {
    let totalDays = 0;
    let completedDays = 0;
    
    // Count total days (Week 11 has 4, others 7)
    for (let w = 1; w <= 12; w++) {
        totalDays += weeklySyllabus[w].days.length;
    }
    
    // Count completed values from local storage
    for (let w = 1; w <= 12; w++) {
        const weekData = weeklySyllabus[w].days;
        weekData.forEach((_, idx) => {
            const id = `chk_w${w}_d${idx + 1}`;
            if (localStorage.getItem(id) === 'true') {
                completedDays++;
            }
        });
    }
    
    const percentage = totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0;
    document.getElementById('progress-percentage').innerText = `${percentage}%`;
    document.getElementById('progress-detail').innerText = `${completedDays}/${totalDays} Days Completed`;
    document.getElementById('bar-fill').style.width = `${percentage}%`;
    
    // Dashboard header sync
    const dbFill = document.getElementById('db-bar-fill');
    const dbPercent = document.getElementById('db-percent');
    if (dbFill && dbPercent) {
        dbFill.style.width = `${percentage}%`;
        dbPercent.innerText = `${percentage}%`;
    }
}

// Interactive Coding Playground Terminal
function setupInteractivePlayground() {
    const terminal = document.getElementById('terminal-body');
    const runBtn = document.getElementById('run-code-btn');
    const scriptSelect = document.getElementById('script-select');
    
    scriptSelect.addEventListener('change', () => {
        const script = scriptSelect.value;
        if (script === 'week1') {
            terminal.innerHTML = `<span style="color: var(--text-muted);"># Ready to run SQL Feature engineering query...</span>\n$ python solution.py`;
        } else if (script === 'week2') {
            terminal.innerHTML = `<span style="color: var(--text-muted);"># Ready to run Streamlit app...</span>\n$ streamlit run churn_app.py`;
        } else if (script === 'week3') {
            terminal.innerHTML = `<span style="color: var(--text-muted);"># Ready to evaluate Logistic Regression loan thresholds...</span>\n$ python train_loan_model.py`;
        } else if (script === 'week4') {
            terminal.innerHTML = `<span style="color: var(--text-muted);"># Ready to run XGBoost fraud comparison...</span>\n$ python train_fraud_detector.py`;
        } else if (script === 'week5') {
            terminal.innerHTML = `<span style="color: var(--text-muted);"># Ready to execute PyTorch scorer...</span>\n$ python train_pytorch_scorer.py`;
        }
    });
    
    runBtn.addEventListener('click', () => {
        const script = scriptSelect.value;
        terminal.innerHTML += `\n<span style="color: var(--accent-blue);">Executing...</span>\n`;
        setTimeout(() => {
            if (script === 'week1') {
                terminal.innerHTML += `Database successfully created: bank_data.db
Total Transactions generated: 583 across 10 unique customers.

Feature Store Engineering Results:
==============================================================================================================
transaction_id customer_id    transaction_date  amount merchant_category  customer_7d_avg_amount  customer_cumulative_spend
     TXN000001    CUST0001 2026-04-07 12:10:02  143.53          Gambling                  143.53                     143.53
     TXN000002    CUST0001 2026-04-09 17:21:24  108.46            Retail                  126.00                     251.99
     TXN000003    CUST0001 2026-04-10 23:59:41  461.29            Dining                  237.76                     713.28
==============================================================================================================
Saved engineered features to: engineered_features.csv
`;
            } else if (script === 'week2') {
                terminal.innerHTML += `Created mock dataset: customer_churn.csv
Missing values: credit_card_balance 96, others 0.
Churn Distribution: 81.1% Stayed | 18.9% Churned.

  You can now view the Streamlit app in your browser.
  Local URL: http://localhost:8501
  Network URL: http://192.168.1.104:8501
`;
            } else if (script === 'week3') {
                terminal.innerHTML += `LOGISTIC REGRESSION CLASSIFICATION REPORT:
              precision    recall  f1-score   support
    accuracy                           0.71       400

Saved confusion matrix and precision recall curves.

OPTIMAL DECISION RULE FOUND:
 - Best Threshold: 0.05
 - Minimized Total Cost: $137,000.00
 - Defaults Missed: 0 (out of 118)
 - Customers Wrongly Rejected: 274
 - Target Model Precision: 0.30 | Recall: 1.00
`;
            } else if (script === 'week4') {
                terminal.innerHTML += `Training set size: 8000 | Fraud: 16
Test set size: 2000 | Fraud: 4

Training Standard XGBoost vs SMOTE Oversampled XGBoost...
Model A (Standard XGBoost) PR-AUC: 0.8123
Model B (SMOTE + XGBoost)  PR-AUC: 0.9452

Saved comparison curve: precision_recall_comparison.png

[Feature Importances (SMOTE Model)]
Feature               Importance
distance_from_home_km 0.6542
amount_aud            0.2458
transaction_hour      0.1000
`;
            } else if (script === 'week5') {
                terminal.innerHTML += `STARTING PYTORCH CREDIT SCORER TRAINING
Epoch  1/15 | Train Loss: 0.6453 | Val Loss: 0.5912 | Val Acc: 72.40%
Epoch  5/15 | Train Loss: 0.4212 | Val Loss: 0.3845 | Val Acc: 86.20%
Epoch 10/15 | Train Loss: 0.3242 | Val Loss: 0.3012 | Val Acc: 91.50%
Epoch 15/15 | Train Loss: 0.2812 | Val Loss: 0.2612 | Val Acc: 93.80%
Model weights saved to: credit_scorer_weights.pth
`;
            }
            terminal.scrollTop = terminal.scrollHeight;
        }, 1000);
    });
}

// Interview Panel
function setupInterviewPanel() {
    loadQuestion(0);
    
    document.getElementById('submit-answer-btn').addEventListener('click', () => {
        evaluateAnswer();
    });
    
    document.getElementById('next-question-btn').addEventListener('click', () => {
        currentQuestionIndex = (currentQuestionIndex + 1) % mockQuestions.length;
        loadQuestion(currentQuestionIndex);
    });
}

function loadQuestion(idx) {
    const q = mockQuestions[idx];
    document.getElementById('interview-question').innerText = q.question;
    document.getElementById('candidate-answer').value = '';
    document.getElementById('interview-feedback').classList.remove('active');
}

function evaluateAnswer() {
    const answer = document.getElementById('candidate-answer').value.toLowerCase();
    const q = mockQuestions[currentQuestionIndex];
    
    if (answer.trim() === '') {
        alert("Please write an answer first!");
        return;
    }
    
    // Score based on keywords
    let matchCount = 0;
    const foundKeywords = [];
    q.keywords.forEach(keyword => {
        if (answer.includes(keyword)) {
            matchCount++;
            foundKeywords.push(keyword);
        }
    });
    
    const score = Math.round((matchCount / q.keywords.length) * 100);
    
    let evaluationText = '';
    if (score >= 70) {
        evaluationText = `<span style="color: var(--accent-green); font-weight: 700;">Excellent Answer!</span> You covered critical systems design concepts. Score: <strong>${score}%</strong>`;
    } else if (score >= 40) {
        evaluationText = `<span style="color: var(--cba-yellow); font-weight: 700;">Good Attempt.</span> However, you missed some core ML considerations. Score: <strong>${score}%</strong>`;
    } else {
        evaluationText = `<span style="color: var(--accent-red); font-weight: 700;">Needs Work.</span> Make sure to address key system design keywords. Score: <strong>${score}%</strong>`;
    }
    
    document.getElementById('interview-feedback').innerHTML = `
        <h4 style="margin-bottom: 0.5rem; color: var(--text-main);">${evaluationText}</h4>
        <p style="margin-bottom: 1rem; font-size: 0.9rem; color: var(--text-muted);">
            Keywords found: ${foundKeywords.length > 0 ? foundKeywords.join(', ') : 'None'}.<br>
            Missing keywords: ${q.keywords.filter(k => !foundKeywords.includes(k)).join(', ')}.
        </p>
        <h4 style="color: var(--cba-yellow); margin-bottom: 0.5rem;">Model Answer:</h4>
        <p style="font-size: 0.95rem; line-height: 1.5; color: var(--text-main); background: var(--bg-primary); padding: 1rem; border-radius: 6px; border-left: 3px solid var(--cba-yellow); margin-bottom: 1rem;">
            ${q.modelAnswer}
        </p>
    `;
    document.getElementById('interview-feedback').classList.add('active');
}
