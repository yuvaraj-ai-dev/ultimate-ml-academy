export interface VideoDetail {
  title: string;
  url: string;
  duration: string;
  provider: string;
  category: "Overview" | "Deep Dive" | "Lecture" | "Enterprise" | "Research";
  instructor: string;
  year: number;
  whyRecommended: string;
  learningObjectives: string[];
  prerequisites: string[];
  timestamps: { time: string; label: string }[];
  summary: string;
}

export interface QuizQuestion {
  question: string;
  type: "mcq" | "scenario";
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface CodeWalkthrough {
  language: string;
  code: string;
  architectureDescription: string;
  bestPractices: string[];
  productionNotes: string;
}

export interface DayData {
  id: number;
  week: number;
  title: string;
  topic: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  learningTime: string;
  prerequisites: string[];
  industryUsage: string;
  learningOutcomes: string[];
  overviewText: string;
  whyMatters: string;
  examples: string[];
  story: string;
  analogyTitle: string;
  analogyContent: string;
  memoryHook: string;
  mnemonics: string[];
  architectureSteps: string[];
  architectureDetails: { [key: string]: string };
  whyMaths: string;
  realTimeScenario: string;
  advantages: string[];
  disadvantages: string[];
  bankingUseCase: {
    title: string;
    description: string;
    implementation: string;
  };
  codeWalkthrough?: CodeWalkthrough;
  commonMistakes: {
    beginner: string;
    performance: string;
    scaling: string;
    security: string;
    cost: string;
    traps: string;
  };
  interviewQuestions: {
    beginner: { q: string; a: string };
    intermediate: { q: string; a: string };
    senior: { q: string; a: string };
    architect: { q: string; a: string };
    systemDesign: { q: string; a: string };
    behavioral: { q: string; a: string };
  };
  assignment: string;
  quizzes: QuizQuestion[];
  flashcards: Flashcard[];
  revisionSummary: string;
  importantFormulas?: string[];
  tutorResponses: {
    eli5: string;
    college: string;
    senior: string;
    architect: string;
    banking: string;
    story: string;
  };
  videos: VideoDetail[];
  connections: {
    previous: string;
    next: string;
    related: string[];
  };
}

export const topics = [
  "Mathematics for ML",
  "SQL & Data Engineering",
  "Python Tools & EDA",
  "Machine Learning Paradigms",
  "Regression Models",
  "Classification Metrics",
  "Trees & Ensembles",
  "XGBoost & SMOTE",
  "Deep Learning & PyTorch",
  "PyTorch Training Loops",
  "Sequence Models & CNNs",
  "Transformers & LoRA",
  "Production MLOps & Cloud"
];

interface TopicMetadata {
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  overview: string;
  whyMatters: string;
  examples: string[];
  story: string;
  analogyTitle: string;
  analogyContent: string;
  memoryHook: string;
  mnemonics: string[];
  architectureSteps: string[];
  architectureDetails: { [key: string]: string };
  whyMaths: string;
  realTimeScenario: string;
  advantages: string[];
  disadvantages: string[];
  bankingUseCase: {
    title: string;
    description: string;
    implementation: string;
  };
  commonMistakes: {
    beginner: string;
    performance: string;
    scaling: string;
    security: string;
    cost: string;
    traps: string;
  };
  interviewQuestions: {
    beginner: { q: string; a: string };
    intermediate: { q: string; a: string };
    senior: { q: string; a: string };
    architect: { q: string; a: string };
    systemDesign: { q: string; a: string };
    behavioral: { q: string; a: string };
  };
  assignment: string;
  quizzes: QuizQuestion[];
  flashcards: Flashcard[];
  revisionSummary: string;
  tutorResponses: {
    eli5: string;
    college: string;
    senior: string;
    architect: string;
    banking: string;
    story: string;
  };
  videos: VideoDetail[];
}

const topicMetadataMap: { [key: string]: TopicMetadata } = {
  "Mathematics for ML": {
    difficulty: "Beginner",
    overview: "Core mathematical foundations of machine learning: Linear Algebra (vectors, matrices, dot products), calculus (derivatives, partial derivatives, gradients), and probability (distributions, Bayes Theorem).",
    whyMatters: "Calculus and linear algebra drive all backpropagation weight updates, gradient descent optimization steps, and PCA dimensional reductions.",
    examples: ["Dot Products", "Matrix Multiplications", "Partial Derivatives", "Bayes Classifiers"],
    story: "Imagine dropped on a dark, foggy mountain. You feel the slope under your feet and take a step down in the direction that goes down the steepest. This is gradient descent, calculated via partial derivatives.",
    analogyTitle: "The Foggy Mountain Walk",
    analogyContent: "Optimization is like walking down a mountain in thick fog. You feel the slope with your boots (gradients) and step down the steepest way (gradient steps) until you reach the lowest valley floor (global minimum).",
    memoryHook: "GRAD-DESCENT: Go Down the steepest path step-by-step.",
    mnemonics: ["VECTOR: Velocity + Direction in multidimensional space", "PCA: Principal coordinate alignments"],
    architectureSteps: ["Assemble Features", "Matrix Projection", "Calculate Gradient", "Parameter Shift"],
    architectureDetails: {
      "Assemble Features": "Store variables as 1D vector arrays.",
      "Matrix Projection": "Perform dot products to align coordinate spaces.",
      "Calculate Gradient": "Compute partial derivatives of the loss function.",
      "Parameter Shift": "Subtract gradient times learning rate from current weights."
    },
    whyMaths: "Machine learning algorithms aren't magic—they are mathematical optimization engines. Linear algebra represents features as multi-dimensional coordinates (vectors). Calculus (derivatives) calculates the slope of the error function, showing the optimizer which way to adjust weights. Probability provides frameworks to model uncertainty and calculate risk values (e.g. default probabilities).",
    realTimeScenario: "A credit scoring system takes hundreds of parameters (income, defaults, card usage) and converts them into a 1D vector. We perform a dot product against a weights vector to predict if a client will default on a home loan.",
    advantages: [
      "Guarantees math validation of models",
      "Calculates exact weight directions via calculus",
      "Enables dimensionality reduction (PCA) to save compute"
    ],
    disadvantages: [
      "Assumes assumptions (like normal distributions) which real data often breaks",
      "High dimensional matrix multiplication is computationally expensive",
      "Prone to gradient explosion or vanishing values if step sizes are wrong"
    ],
    bankingUseCase: {
      title: "Credit Risk Matrix Projections",
      description: "Projecting client coordinate vectors onto safety profiles.",
      implementation: "Perform dot products of customer vectors against default weights vectors using NumPy."
    },
    commonMistakes: {
      beginner: "Assuming you can build models without understanding gradient directions.",
      performance: "Writing slow nested Python loops for dot products instead of vectorized BLAS NumPy calls.",
      scaling: "Running optimization steps on non-normalized datasets (makes gradients oscillate wildly).",
      security: "Passing unmasked identifiers inside vector files.",
      cost: "Running matrix calculations on expensive cloud instances instead of pre-compiled local libraries.",
      traps: "Setting a learning rate too high, causing gradient steps to jump out of local minima (gradient explosion)."
    },
    interviewQuestions: {
      beginner: { q: "What is a vector?", a: "A 1D array of floats representing coordinate points in a feature space." },
      intermediate: { q: "Why is a matrix dot product important?", a: "It calculates the similarity alignment score between two feature vectors." },
      senior: { q: "Explain the role of the Chain Rule in neural networks.", a: "It calculates partial derivatives of nested functions, enabling backpropagation of errors from output back to hidden node weights." },
      architect: { q: "Design a high-volume matrix calculator pipeline.", a: "Card log stream ➔ map to numpy floats ➔ batch multiply via optimized BLAS/LAPACK threads." },
      systemDesign: { q: "How would you implement a similarity search using dot products?", a: "Normalize vectors and compute dot products (equivalent to Cosine Similarity) using matrix multiplications." },
      behavioral: { q: "How did you explain gradient descent to a non-technical manager?", a: "I used the foggy mountain walk analogy: feeling the slope of error with your feet and stepping downward." }
    },
    assignment: "Create a Python file utilizing NumPy to compute eigenvalues and manual PCA of a 2x2 matrix.",
    quizzes: [
      {
        question: "Which operation calculates the overlap similarity between two vectors?",
        type: "mcq",
        options: ["Outer Product", "Dot Product", "Determinant", "Matrix Inversion"],
        correctIndex: 1,
        explanation: "The dot product sums element-wise multiplications, checking directional alignment."
      }
    ],
    flashcards: [
      { front: "Gradient", back: "A vector of partial derivatives pointing in the direction of greatest increase." }
    ],
    revisionSummary: "Linear algebra handles structures. Calculus computes slopes. Gradients guide weights optimization.",
    tutorResponses: {
      eli5: "Vectors are lists of numbers showing characteristics. Matrices are spreadsheets. Gradients tell us how to change numbers to make fewer mistakes.",
      college: "Optimization relies on convex manifolds. Gradients are computed by taking partial derivatives of loss objectives.",
      senior: "Verify matrix shapes. Ensure features are standard-scaled so gradients converge quickly.",
      architect: "Isolate heavy algebraic operations on dedicated nodes. Use optimized native runtime libraries.",
      banking: "All financial data matrices must mask individual customer identities.",
      story: "Our optimization model failed to learn credit scores because the learning rate was too high, causing it to bounce back and forth. Reducing the step size resolved it."
    },
    videos: [
      {
        title: "Essence of Linear Algebra",
        url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab",
        duration: "2h 30m",
        provider: "3Blue1Brown",
        category: "Overview",
        instructor: "Grant Sanderson",
        year: 2020,
        whyRecommended: "Stunning 3D animations of vector transformations and matrices.",
        learningObjectives: ["Visualize vectors", "Understand linear changes"],
        prerequisites: ["None"],
        timestamps: [{ time: "00:00", label: "Intro" }],
        summary: "Visual guide to vectors."
      }
    ]
  },
  "SQL & Data Engineering": {
    difficulty: "Intermediate",
    overview: "Feature extraction from banking transaction databases using advanced SQL (Window Functions, CTEs, self-joins) and compiling Feature Stores.",
    whyMatters: "Models require aggregated input variables. Extracting rolling spend habits and transaction count averages is the first step of ML pipelines.",
    examples: ["Window Functions", "Common Table Expressions (CTEs)", "Rolling Averages", "Feature Stores"],
    story: "A bank analyst needs to know if a user's spend has spiked. They write a query that partitions transactions by account code and averages the last 7 days of logs. That is a rolling window feature.",
    analogyTitle: "The Rolling Window Filter",
    analogyContent: "A SQL Window Function is like a sliding window on a movie tape: it slides over the records frame-by-frame, calculating aggregates (averages, counts) for that frame without merging rows.",
    memoryHook: "WINDOW-OVER: `OVER(PARTITION BY card ORDER BY date)` calculates running stats per customer.",
    mnemonics: ["CTE: Common Table Expressions for clean query nesting"],
    architectureSteps: ["Query Ingest", "Partitioning", "Window Calculation", "Feature Commit"],
    architectureDetails: {
      "Query Ingest": "Identify transactional source tables.",
      "Partitioning": "Group records virtually using account keys.",
      "Window Calculation": "Run sliding window aggregates (last 7 days).",
      "Feature Commit": "Write features to cache tables for fast retrieval."
    },
    whyMaths: "Data Engineering converts raw database tables into math coordinate matrices. Writing queries requires understanding the relational algebra of joins and set operations. Sorting offsets (like LAG/LEAD time deltas) uses relational ordering to calculate velocity variables.",
    realTimeScenario: "Calculating a client's card utilization score over the last 30 days. We partition by card number and run a sliding average query to determine credit risk scores.",
    advantages: [
      "Operates directly in the database (efficient)",
      "Avoids pulling gigabytes of raw logs into Python",
      "Standardizes feature columns across different pipelines"
    ],
    disadvantages: [
      "Complex nested windows can lock transactional tables",
      "Tightly coupled to specific database dialects",
      "Does not handle unstructured files natively"
    ],
    bankingUseCase: {
      title: "CBA transaction feature scraper",
      description: "Extracting transaction aggregates for credit scoring.",
      implementation: "Write SQLite queries using PARTITION BY and ORDER BY to compute rolling 7-day average spend."
    },
    commonMistakes: {
      beginner: "Using standard GROUP BY loops that collapse customer rows instead of window partitions.",
      performance: "Neglecting indices on query keys, resulting in slow full-table scans.",
      scaling: "Calculating feature variables in Python loop sweeps instead of database-level queries.",
      security: "Exposing raw card numbers in feature store databases.",
      cost: "Running complex window queries on production master transactional databases.",
      traps: "Assuming transaction records occur daily (use range window frames over julianday floats)."
    },
    interviewQuestions: {
      beginner: { q: "What is a CTE?", a: "A temporary result set defined using the WITH clause to structure complex queries." },
      intermediate: { q: "What is the difference between GROUP BY and PARTITION BY?", a: "GROUP BY collapses multiple rows into a single summary row. PARTITION BY computes aggregates while retaining all individual rows." },
      senior: { q: "Explain the range frame bounds `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW`.", a: "Instructs SQL to compute aggregation functions strictly over the current row and the preceding 6 rows inside the partition." },
      architect: { q: "Design a feature store ingestion pipeline.", a: "Raw logs ➔ Airflow SQL aggregator job ➔ write to Redis cache ➔ model API retrieves in 1ms." },
      systemDesign: { q: "Design a duplicate-transaction flagging query.", a: "Use LAG window function to compare current transaction amount and merchant with the previous record." },
      behavioral: { q: "Describe a time you optimized a slow data pipeline.", a: "I noticed a Python features loop took 4 hours. I replaced it with database-level SQL window aggregates, reducing the runtime to 2 minutes." }
    },
    assignment: "Create a SQLite database, load mock transaction files, and write queries calculating cumulative spend.",
    quizzes: [
      {
        question: "Which clause allows calculating aggregates over virtual partitions without grouping rows?",
        type: "mcq",
        options: ["GROUP BY", "PARTITION BY inside OVER()", "WHERE LIMIT", "HAVING"],
        correctIndex: 1,
        explanation: "OVER(PARTITION BY ...) defines virtual partitions to compute aggregates while keeping individual rows intact."
      }
    ],
    flashcards: [
      { front: "LAG() function", back: "Accesses data from a previous row in the same partition, useful for transaction time delta features." }
    ],
    revisionSummary: "CTEs keep queries organized. Partitions separate customers. Window frames slide to calculate rolling variables.",
    tutorResponses: {
      eli5: "SQL is like a smart librarian. A window function is like asking the librarian to count the books on the shelf near the book you are holding.",
      college: "Window functions execute analytical calculations over partitioned datasets, avoiding row collapses.",
      senior: "Create database indexes on (customer_id, transaction_date) to optimize partition performance.",
      architect: "Isolate feature generation pipelines to read replicas or data warehouses.",
      banking: "All features committed to CBA Feature Stores must be masked.",
      story: "We wrote a python script to calculate rolling balances. It crashed on 1 million logs. We moved it to a SQL window partition, compiling features instantly."
    },
    videos: [
      {
        title: "SQL Window Functions Tutorial",
        url: "https://www.youtube.com/watch?v=Ww71knvhQ-s",
        duration: "25m",
        provider: "Alex The Analyst",
        category: "Overview",
        instructor: "Alex",
        year: 2021,
        whyRecommended: "Clear visual animations explaining OVER, PARTITION BY, and windows.",
        learningObjectives: ["Configure window queries", "Calculate running totals"],
        prerequisites: ["Basic SQL select"],
        timestamps: [{ time: "00:00", label: "Intro" }],
        summary: "Introduction to SQL Window Functions."
      }
    ]
  },
  "Python Tools & EDA": {
    difficulty: "Intermediate",
    overview: "Data preparation, wrangling, standardizing scaling, and visual explorations using NumPy, Pandas, Seaborn, and Streamlit dashboards.",
    whyMatters: "Cleaning missing records, scaling values, and analyzing correlations is essential before feeding parameters into models.",
    examples: ["Pandas DataFrames", "StandardScaler", "Imputations", "Seaborn correlations"],
    story: "A bank receives customer forms with missing ages, typo card numbers, and mixed wages. They use a cleaning pipeline to fill blanks with medians, scale wages, and make charts. That is EDA.",
    analogyTitle: "The Factory Conveyor Belt",
    analogyContent: "Data wrangling is like a factory conveyor: picking up incoming items, washing off mud (NaNs), painting colors into numbers (One-hot encoding), and packing them into standard size boxes (Scaling).",
    memoryHook: "CLEAN: Categorical encoding, Loading variables, Evaluating NaNs, Analyzing correlations, Normalizing scales.",
    mnemonics: ["IMPUTE: Filling missing values with group medians"],
    architectureSteps: ["Load CSV", "Clean NaNs", "Encode Categoricals", "Scale Numerical features"],
    architectureDetails: {
      "Load CSV": "Read datasets into Pandas DataFrames.",
      "Clean NaNs": "Fill null values with median variables.",
      "Encode Categoricals": "Convert product categories to binary columns.",
      "Scale Numerical features": "Transform numeric ranges to zero-mean standard offsets."
    },
    whyMaths: "Data scaling uses statistics (mean, standard deviation, and min/max ranges) to normalize coordinate spaces. Correlation calculations (Pearson/Spearman) utilize covariance formulas to identify redundant parameters.",
    realTimeScenario: "A transaction dataset contains missing customer income values. We perform group-median statistical imputation based on occupation and scale inputs to ensure convergence during training.",
    advantages: [
      "NumPy uses pre-compiled C code for extremely fast calculations",
      "Streamlit enables quick dashboard mockups for banking teams",
      "Exposes data leaks and correlations early"
    ],
    disadvantages: [
      "Pandas loads datasets entirely in RAM (can crash on huge logs)",
      "Mean imputation can distort standard errors of statistics",
      "Over-cleaning data can wash out critical anomaly signals"
    ],
    bankingUseCase: {
      title: "CBA Account Churn Analyzer",
      description: "Visualizing customer behavioral metrics to find churn correlations.",
      implementation: "Build a Streamlit dashboard showing tenure vs card utilization."
    },
    commonMistakes: {
      beginner: "Imputing skewed columns with mean instead of median (distorts distributions).",
      performance: "Iterating over Pandas DataFrame rows using Python loops instead of vectorized filters.",
      scaling: "Scaling features on the entire dataset before train/test splitting (causes data leakage).",
      security: "Exposing client name fields in CSV outputs.",
      cost: "Loading massive CSV files into memory instead of streaming chunks.",
      traps: "Assuming one-hot encoding works for categorical columns with high cardinality (causes dimension explosion)."
    },
    interviewQuestions: {
      beginner: { q: "How do you handle missing values in Pandas?", a: "Use `df.fillna(df.median())` to impute missing fields with column medians." },
      intermediate: { q: "Explain Standard Scaling vs MinMax Scaling.", a: "Standard scaling subtracts mean and divides by standard deviation (outputs Z-scores). MinMax maps values strictly between 0 and 1." },
      senior: { q: "What is data leakage and how do you prevent it?", a: "When information from the validation or test set leaks into training. Prevent by applying scale transforms strictly after splitting." },
      architect: { q: "Design a data validation microservice.", a: "CSV payload ➔ validate schemas with Pydantic ➔ impute nulls ➔ scale features ➔ model scoring." },
      systemDesign: { q: "How would you handle credit data with 20% missing salary fields?", a: "Impute missing salaries with the median salary grouped by occupation categories." },
      behavioral: { q: "Describe a data quality issue you identified and fixed.", a: "I noticed credit balances had NaN records. Imputing with 0 made active accounts look dead. I replaced it with median group fills, saving model accuracy." }
    },
    assignment: "Create a Streamlit dashboard showing churn statistics and imputations.",
    quizzes: [
      {
        question: "Which preprocessing step scales data to have a mean of 0 and variance of 1?",
        type: "mcq",
        options: ["MinMaxScaler", "StandardScaler", "Normalizer", "Binarizer"],
        correctIndex: 1,
        explanation: "StandardScaler standardizes variables by subtracting mean and dividing by standard deviation."
      }
    ],
    flashcards: [
      { front: "One-Hot Encoding", back: "Converting categorical strings to binary columns (1 or 0)." }
    ],
    revisionSummary: "Impute missing fields using median. One-hot encode string columns. Scale variables to standard ranges.",
    tutorResponses: {
      eli5: "Cleaning data is like cleaning vegetables: cutting away bad spots (NaNs), peeling (encoding), and portioning them (scaling).",
      college: "EDA exposes feature covariance. Scaling prevents features with high magnitudes from skewing parameter weights.",
      senior: "Always bundle preprocessors inside Scikit-Learn Pipelines to avoid leaking variables.",
      architect: "Validate data schemas at API gates using strict validation engines.",
      banking: "All datasets handling CBA customer records must strip names and IDs.",
      story: "We forgot to scale credit balances before training. The model ignored transaction counts because the balance magnitude dominated weights updates. Scaling fixed it."
    },
    videos: [
      {
        title: "Pandas Tutorial Series",
        url: "https://www.youtube.com/playlist?list=PL-osiE80TeTsWmV9i9c58mdDCSskIFdDS",
        duration: "1h 30m",
        provider: "Corey Schafer",
        category: "Overview",
        instructor: "Corey",
        year: 2020,
        whyRecommended: "Clear guide to Pandas data transformations.",
        learningObjectives: ["Clean missing data", "Filter dataframes"],
        prerequisites: ["Python basics"],
        timestamps: [{ time: "00:00", label: "Intro" }],
        summary: "Introduction to Pandas dataframes."
      }
    ]
  },
  "Machine Learning Paradigms": {
    difficulty: "Intermediate",
    overview: "The core structures of Machine Learning: Supervised (labels), Unsupervised (patterns), Reinforcement Learning (agents/rewards), Semi-Supervised (mixed sets), and Self-Supervised/Transfer Learning (pre-training).",
    whyMatters: "Choosing the correct paradigm dictates how models are designed, what data is collected, and how we measure success.",
    examples: ["Supervised Classifiers", "Unsupervised Centroids", "RL Environments", "Transfer Adapters"],
    story: "A bank manager has different problems. (1) Classify fraud from labeled histories (Supervised). (2) Group clients into spending clusters (Unsupervised). (3) Train a currency routing agent (RL). Adapting the design style to fit the problem is choosing the paradigm.",
    analogyTitle: "The Five School Classrooms",
    analogyContent: "Supervised is a class with a teacher checking answers. Unsupervised is students sorting LEGO bricks into piles without instructions. Reinforcement is a video game where you learn by winning or losing points. Semi-Supervised is having only 1 textbook but millions of blank worksheets. Self-Supervised is reading a book and guessing hidden words.",
    memoryHook: "PARADIGMS: Supervised, Unsupervised, Reinforcement, Semi-Supervised, Self-Supervised.",
    mnemonics: ["SUPER: Labeled matching input-outputs", "UNSUPER: Discovers structures without training tags"],
    architectureSteps: ["Problem Mapping", "Data Collection Style", "Training Loop Setup", "Inference Check"],
    architectureDetails: {
      "Problem Mapping": "Classify the goal (predict values, cluster points, fine-tune adapters).",
      "Data Collection Style": "Collect labels, raw logs, reward variables, or foundation weights.",
      "Training Loop Setup": "Configure gradient loops, centroid updates, or PEFT layers.",
      "Inference Check": "Output scores, clusters, or fine-tuned responses."
    },
    whyMaths: "Different paradigms use different mathematical metrics. Supervised learning minimizes label mismatch error (cross-entropy/MSE). Unsupervised learning minimizes coordinate distances (Euclidean distances in K-Means). Reinforcement learning maximizes expected rewards (Bellman Equation update loops). Self-supervised learning uses conditional probability to predict masked sequences.",
    realTimeScenario: "At CBA, fraud prediction is Supervised. Grouping customers for marketing is Unsupervised. Training an automated portfolio optimization model uses Reinforcement learning.",
    advantages: [
      "Provides target configurations for any banking use case",
      "Supervised models give highly precise classifications",
      "Self-supervised pre-training leverages massive unlabeled datasets"
    ],
    disadvantages: [
      "Supervised models require highly expensive human labeling",
      "RL systems can be unstable and slow to converge",
      "Unsupervised clustering centroids can be hard to interpret"
    ],
    bankingUseCase: {
      title: "CBA Multi-Paradigm Router",
      description: "Mapping banking requests to classification models or clustering pipelines.",
      implementation: "Write a router system directing incoming customer requests to Supervised default models or Unsupervised segmentation scripts."
    },
    commonMistakes: {
      beginner: "Trying to train a supervised model without any labeled target outputs.",
      performance: "Running unsupervised clustering on millions of rows without principal component reductions.",
      scaling: "Deploying RL agents directly into live production trading without sandbox simulations.",
      security: "Exposing raw customer clusters.",
      cost: "Manually labeling datasets when semi-supervised label propagation could automate it.",
      traps: "Assuming unsupervised algorithms evaluate accuracy using standard classification reports."
    },
    interviewQuestions: {
      beginner: { q: "What is Supervised Learning?", a: "Training a model on input-output pairs where the model learns to map inputs to correct target labels." },
      intermediate: { q: "How does Semi-Supervised learning work?", a: "It uses a small set of labeled data to initialize boundaries, and propagates those labels across adjacent unlabeled data clusters." },
      senior: { q: "Explain the Bellman Equation in Reinforcement Learning.", a: "It calculates the value of a state as the immediate reward plus the discounted expected value of the next state." },
      architect: { q: "Design a hybrid banking machine learning pipeline.", a: "Unlabeled logs ➔ Unsupervised K-Means clustering ➔ tag outliers ➔ Supervised classification on anomaly logs." },
      systemDesign: { q: "How would you handle credit card fraud detection with only 1% labeled logs?", a: "Apply Semi-Supervised label propagation from the 1% labeled set across the 99% unlabeled transaction matrix." },
      behavioral: { q: "Describe a project where choosing the wrong paradigm cost time.", a: "We tried to use Supervised learning for card clustering, but labeling was too expensive. Switching to Unsupervised K-Means saved 3 months of cataloging effort." }
    },
    assignment: "Create a Python script comparing Supervised classification results with Unsupervised K-Means clustering.",
    quizzes: [
      {
        question: "Which paradigm trains models by maximizing expected cumulative rewards from environmental feedback?",
        type: "mcq",
        options: ["Supervised", "Unsupervised", "Reinforcement Learning", "Semi-Supervised"],
        correctIndex: 2,
        explanation: "Reinforcement learning optimizes parameters via rewards and punishments based on actions."
      }
    ],
    flashcards: [
      { front: "Self-Supervised Learning", back: "Pre-training on unlabeled data by masking segments and forcing the model to predict the missing parts." }
    ],
    revisionSummary: "Supervised maps labels. Unsupervised finds patterns. Reinforcement uses rewards. Semi-supervised mixes sets. Self-supervised pretrains.",
    tutorResponses: {
      eli5: "Supervised has a teacher grading. Unsupervised is sorting cards by color yourself. Reinforcement is learning to ride a bike by falling down. Self-supervised is solving crosswords.",
      college: "Paradigms dictate cost functions. We choose metrics (Cross-entropy, silhouette scores, reward returns) matching our objective.",
      senior: "Group features properly. Choose unsupervised segmentations when labeling resources are constrained.",
      architect: "Encapsulate models inside distinct microservices to decouple supervised inferences from unsupervised clusters.",
      banking: "All automated classifications must pass compliance validations.",
      story: "We had no labels for loan defaults. We grouped clients using K-Means clustering, identified high-risk clusters, and labeled only those, saving money."
    },
    videos: [
      {
        title: "Supervised vs Unsupervised vs Reinforcement",
        url: "https://www.youtube.com/watch?v=k2P_pHQDMc0",
        duration: "18m",
        provider: "IBM Technology",
        category: "Overview",
        instructor: "Jeff",
        year: 2021,
        whyRecommended: "Clear whiteboard explanation of the primary paradigms.",
        learningObjectives: ["Distinguish paradigms", "Map bank tasks"],
        prerequisites: ["None"],
        timestamps: [{ time: "00:00", label: "Intro" }],
        summary: "Introduction to ML paradigms."
      }
    ]
  },
  "Regression Models": {
    difficulty: "Advanced",
    overview: "Linear Regression (predicting values), Logistic Regression (binary class boundaries), Support Vector Machines (margins), regularization (Lasso, Ridge), and model tuning.",
    whyMatters: "Regression models are the standard for predicting credit limit values, loan approval risks, and credit score ranges.",
    examples: ["Linear Regression", "Logistic Regression", "SVM margins", "Ridge and Lasso"],
    story: "A bank analyst wants to classify a credit application. They map salary and debt on a chart and draw a straight boundary line. That line is Logistic Regression.",
    analogyTitle: "The Gatekeeper Bouncer",
    analogyContent: "Logistic Regression is like a bouncer at a club gate. They look at your credentials (credit score, income) and calculate the probability that you are 'in' (1) or 'out' (0) using a Sigmoid curve.",
    memoryHook: "SIGMOID: S-shaped curve mapping outputs to probabilities between 0 and 1.",
    mnemonics: ["LASSO: L1 penalty, shrinks redundant parameters to 0"],
    architectureSteps: ["Standardize Data", "Fit Weights", "Apply Sigmoid", "Probability check"],
    architectureDetails: {
      "Standardize Data": "Apply StandardScaler to align parameters.",
      "Fit Weights": "Solve intercept and coefficient gradients.",
      "Apply Sigmoid": "Convert linear log-odds outputs to probabilities.",
      "Probability check": "Map outputs to binary decisions."
    },
    whyMaths: "Regression fits lines to coordinate points. Linear regression solves least squares: minimizing the squared distances between coordinate points and the prediction line. Logistic regression applies the Sigmoid function ($1 / (1 + e^{-z})$) to project output values onto probability ranges. Lasso (L1 regularization) uses absolute values to shrink parameters, while Ridge (L2 regularization) uses squared values.",
    realTimeScenario: "A bank predicts a home buyer's default risk using a logistic regression model. The coefficients represent how much each unit of debt increases default risk log-odds.",
    advantages: [
      "Highly interpretable coefficients",
      "Extremely fast to train and run (5ms API responses)",
      "Lasso automatically removes redundant features"
    ],
    disadvantages: [
      "Assumes linear relationships (fails on complex curves)",
      "Highly sensitive to outliers",
      "Prone to multicollinearity if variables are correlated"
    ],
    bankingUseCase: {
      title: "CBA Credit Line Optimizer",
      description: "Predicting optimal credit limits based on customer salary history.",
      implementation: "Fit a Lasso regression model to predict continuous limit values, regularizing variables."
    },
    commonMistakes: {
      beginner: "Not scaling features before running Logistic Regression (coefficient values will be distorted).",
      performance: "Fitting non-linear kernel SVMs on datasets with millions of records (SVM complexity scales quadratically).",
      scaling: "Assuming Linear Regression works for binary outputs (predictions can fall outside [0, 1] bounds).",
      security: "Exposing raw customer coefficients without encrypting weights.",
      cost: "Training deep models when simple logistic formulas achieve optimal results.",
      traps: "Assuming Lasso and Ridge do the same (Lasso performs feature selection by driving weights to 0)."
    },
    interviewQuestions: {
      beginner: { q: "What is the Sigmoid function?", a: "An S-shaped function that maps any real value into a range between 0 and 1." },
      intermediate: { q: "Explain the difference between Ridge and Lasso regularization.", a: "Lasso adds an L1 absolute penalty and drives coefficients to 0 (feature selection). Ridge adds an L2 squared penalty and shrinks coefficients toward 0." },
      senior: { q: "How does the SVM kernel trick work?", a: "It maps non-linearly separable features into a higher-dimensional space where a linear hyperplane can separate the classes." },
      architect: { q: "Design a low-latency credit score estimator API.", a: "Ingest client profile ➔ scale numeric arrays ➔ compute dot product with model weights ➔ return score in 5ms." },
      systemDesign: { q: "How do you explain a SVM margin prediction?", a: "Identify boundary planes (support vectors) that maximize the gap between default and non-default borrower classes." },
      behavioral: { q: "Describe a case where you selected a simple model over a complex one.", a: "For a regulatory loan approval project, I chose Logistic Regression over neural networks because we had to explain the exact feature weights to auditing committees." }
    },
    assignment: "Train a Logistic Regression model on mock loan defaults, and optimize regularization strength.",
    quizzes: [
      {
        question: "Which regularization technique can reduce feature coefficients to exactly zero?",
        type: "mcq",
        options: ["Ridge (L2)", "Lasso (L1)", "ElasticNet", "Normalizer"],
        correctIndex: 1,
        explanation: "Lasso (L1) adds absolute penalties, forcing less important coefficients to zero."
      }
    ],
    flashcards: [
      { front: "Hyperplane", back: "A decision boundary that separates classes in high-dimensional feature spaces." }
    ],
    revisionSummary: "Linear regression outputs numbers. Logistic uses Sigmoid for classes. Regularize with Lasso/Ridge.",
    tutorResponses: {
      eli5: "Regression predicts a value (like price). Classification decides a category (like yes/no). Regularization keeps the model from guessing too specifically.",
      college: "Logistic regression fits a linear boundary to log-odds representation spaces. Sigmoid projects this onto probability distributions.",
      senior: "Evaluate model coefficients to verify feature importances. Tune regularization parameters using grid search.",
      architect: "Host simple regression models as lightweight inline code scripts inside APIs for optimal performance.",
      banking: "Model coefficients must comply with fair lending guidelines.",
      story: "We used linear regression to predict loan approval. The model predicted -0.2 for low-income clients. We switched to Logistic Regression to clamp values between 0 and 1."
    },
    videos: [
      {
        title: "Logistic Regression Step-by-Step",
        url: "https://www.youtube.com/watch?v=yIYKR4sgzI8",
        duration: "25m",
        provider: "StatQuest",
        category: "Deep Dive",
        instructor: "Josh Starmer",
        year: 2021,
        whyRecommended: " Josh explains log-odds, probability, and fit math visually.",
        learningObjectives: ["Understand log-odds", "Evaluate Sigmoid bounds"],
        prerequisites: ["None"],
        timestamps: [{ time: "00:00", label: "Intro" }],
        summary: "Introduction to Logistic Regression."
      }
    ]
  },
  "Classification Metrics": {
    difficulty: "Advanced",
    overview: "Confusion Matrix, Precision, Recall, F1-Score, ROC-AUC, PR-AUC, and threshold optimizations balancing business cost-benefits.",
    whyMatters: "A bank's risk threshold dictates default losses vs approved revenues. Standard accuracy fails on imbalanced datasets.",
    examples: ["Confusion Matrix", "Precision-Recall", "ROC-AUC", "F1-Score"],
    story: "A fraud team has a detector. If they flag every transaction as fraud, recall is 100%, but precision drops to 0%, locking customer cards. They must optimize thresholds.",
    analogyTitle: "The Police Arrest",
    analogyContent: "Recall is like catching as many bank robbers as possible (even if you accidentally pull over innocent drivers). Precision is ensuring that everyone you arrest is *actually* a bank robber.",
    memoryHook: "RECALL: Catch all positive instances. PRECISION: Ensure positive guesses are correct.",
    mnemonics: ["F1: Harmonic mean balancing precision and recall"],
    architectureSteps: ["Predict Probability", "Generate Metrics", "Plot Curves", "Choose Optimal Threshold"],
    architectureDetails: {
      "Predict Probability": "Model outputs values between 0.0 and 1.0.",
      "Generate Metrics": "Calculate Confusion Matrix values (TP, FP, TN, FN).",
      "Plot Curves": "Draw Precision-Recall or ROC profiles.",
      "Choose Optimal Threshold": "Select the cut-off value that minimizes financial risk."
    },
    whyMaths: "Metrics are derived from set counts. Precision ($TP / (TP + FP)$) and Recall ($TP / (TP + FN)$) are fractional calculations of set overlap. F1 is the harmonic mean ($2 \times \frac{Precision \times Recall}{Precision + Recall}$), which uses reciprocal ratios to ensure a model is penalized heavily if either Precision or Recall drops to 0.",
    realTimeScenario: "A fraud classifier predicts card transactions. We tune the threshold to maximize Recall (catch fraud) while keeping Precision above 85% to minimize customer complaints.",
    advantages: [
      "ROC-AUC evaluates classification across all thresholds",
      "F1 provides a single score that balances Precision and Recall",
      "PR-AUC is highly robust on rare fraud occurrences"
    ],
    disadvantages: [
      "Accuracy completely hides failures on highly imbalanced data",
      "ROC-AUC can look misleadingly high on imbalanced sets",
      "Cost weights can shift, needing threshold changes in code"
    ],
    bankingUseCase: {
      title: "CBA Loan Risk Threshold Solver",
      description: "Finding the optimal approval cut-off to minimize bank losses.",
      implementation: "Write a script calculating approval revenues vs default write-offs across thresholds."
    },
    commonMistakes: {
      beginner: "Evaluating imbalanced datasets using standard accuracy (a dummy model predicting 'no fraud' achieves 99.8% accuracy).",
      performance: "Tuning model structures without considering business financial costs.",
      scaling: "Assuming ROC-AUC is safe for highly imbalanced datasets (PR-AUC is more robust for rare minority classes).",
      security: "Logging individual credit files during testing runs.",
      cost: "Treating false positives and false negatives with equal cost weights.",
      traps: "Failing to check metric changes across shifts in class distribution."
    },
    interviewQuestions: {
      beginner: { q: "What is a Confusion Matrix?", a: "A table layout showing True Positives, False Positives, True Negatives, and False Negatives." },
      intermediate: { q: "Why is PR-AUC better than ROC-AUC for imbalanced data?", a: "PR-AUC focuses on the minority class (Precision and Recall), whereas ROC-AUC uses True Negatives, which can dilute metrics when the majority class is massive." },
      senior: { q: "How do you mathematically optimize a model decision threshold?", a: "Assign cost weights to False Positives (customer friction) and False Negatives (fraud losses), and select the threshold that minimizes the total cost function." },
      architect: { q: "Design an automated metric monitoring dashboard.", a: "Predict logs stream ➔ log targets ➔ compute rolling Precision/Recall hourly ➔ alert on degradation." },
      systemDesign: { q: "Design a classifier for credit card fraud where default is 0.1%.", a: "Train model ➔ evaluate via PR-AUC ➔ adjust threshold down ➔ focus on maximizing recall while keeping precision > 80%." },
      behavioral: { q: "Describe a project where you optimized metrics for a business goal.", a: "Our default rate was high. I analyzed standard metrics, added cost weights (default loss = $5000, reject sale = $200), and shifted the threshold, saving $120,000 annually." }
    },
    assignment: "Create a Python script evaluating classification scores, plotting PR curves, and calculating financial thresholds.",
    quizzes: [
      {
        question: "Which metric evaluates model performance across all thresholds by plotting True Positive Rate vs False Positive Rate?",
        type: "mcq",
        options: ["F1-Score", "ROC-AUC", "Precision-Recall Curve", "Recall"],
        correctIndex: 1,
        explanation: "ROC-AUC plots TPR (Recall) vs FPR across all possible probability thresholds."
      }
    ],
    flashcards: [
      { front: "F1-Score Formula", back: "F1 = 2 * (Precision * Recall) / (Precision + Recall)" }
    ],
    revisionSummary: "Accuracy fails on imbalanced data. Balance Precision vs Recall. Use financial cost curves to choose thresholds.",
    tutorResponses: {
      eli5: "Precision is checking how many times the robot was correct when it said yes. Recall is checking how many real yeses the robot caught.",
      college: "Metric evaluation isolates parameter limits. We optimize thresholds using cost-weighted loss matrices.",
      senior: "Always print classification reports. Look at PR-AUC curves when evaluating fraud.",
      architect: "Build threshold configuration controllers directly into model APIs so business teams can adjust risk profiles.",
      banking: "All loan models must verify threshold changes do not introduce bias.",
      story: "We used accuracy to score fraud. The model reached 99.9% accuracy by predicting 'no fraud' for everyone, missing actual thefts. Changing to Recall solved the leak."
    },
    videos: [
      {
        title: "ROC and AUC curves explained",
        url: "https://www.youtube.com/watch?v=4jRBRDbJemM",
        duration: "18m",
        provider: "StatQuest",
        category: "Deep Dive",
        instructor: "Josh Starmer",
        year: 2020,
        whyRecommended: " Josh explains TPR, FPR, and area calculations visually.",
        learningObjectives: ["Visualize TPR vs FPR", "Understand AUC scores"],
        prerequisites: ["None"],
        timestamps: [{ time: "00:00", label: "Intro" }],
        summary: "Introduction to ROC and AUC."
      }
    ]
  },
  "Trees & Ensembles": {
    difficulty: "Advanced",
    overview: "Decision Trees (splitting criteria), Random Forest parallel ensembles (bagging), and consensus voting.",
    whyMatters: "Tree-based models are highly interpretable, handle categorical features natively, and form the foundation of gradient boosting.",
    examples: ["Decision Trees", "Random Forests", "Gini Impurity", "Bagging"],
    story: "A mortgage team of 100 brokers evaluates a case. Each broker looks at random subsets of variables and votes. The majority vote decides the approval. This is a Random Forest.",
    analogyTitle: "The Broker Committee",
    analogyContent: "A single Decision Tree is a broker flowchart. A Random Forest is a committee of 100 brokers. Each broker checks a random checklist of variables (features) and vote, yielding robust consensus.",
    memoryHook: "BAGGING: Bootstrap Aggregation. Train trees in parallel on random data subsets.",
    mnemonics: ["GINI: Splitting metric measuring impurity"],
    architectureSteps: ["Bootstrap sampling", "Feature Subspace selection", "Tree splitting", "Consensus Voting"],
    architectureDetails: {
      "Bootstrap sampling": "Draw random row subsets with replacement.",
      "Feature Subspace selection": "Restrict node splits to random feature subsets.",
      "Tree splitting": "Grow trees by minimizing Gini impurity.",
      "Consensus Voting": "Average numeric predictions or take majority class vote."
    },
    whyMaths: "Splitting decisions are mathematically driven. Gini Impurity ($1 - \sum p_i^2$) measures node disorder by checking the squared probabilities of each class. Minimizing Gini or maximizing Information Gain (Entropy changes) decides where the decision tree splits features.",
    realTimeScenario: "A credit assessor tree splits on income: `Income > $60k` splits accounts into purer groups. A Random Forest averages 100 such trees to decide if a loan should be approved.",
    advantages: [
      "Highly interpretable node splits",
      "Handles missing values and categorical data natively",
      "Random Forests reduce model variance through voting"
    ],
    disadvantages: [
      "Single decision trees are unstable and overfit easily",
      "Ensembles of trees lose interpretability (hard to audit exact rules)",
      "Cannot extrapolate values outside the training bounds"
    ],
    bankingUseCase: {
      title: "CBA Mortgage Approver",
      description: "Classifying mortgage applications using a Random Forest ensemble.",
      implementation: "Train a RandomForestClassifier and visualize feature importances."
    },
    commonMistakes: {
      beginner: "Not limiting tree depth, causing models to overfit training data.",
      performance: "Setting too many estimators (trees) in Random Forest, slowing training and latency.",
      scaling: "Assuming trees require scaled features (trees are scale-invariant, though pipelines should standardize them anyway).",
      security: "Leaking variables in decision node trees.",
      cost: "Deploying giant forests when simple trees meet requirements.",
      traps: "Assuming decision trees are stable (minor changes in data can lead to completely different splits)."
    },
    interviewQuestions: {
      beginner: { q: "What is a Decision Tree?", a: "A flowchart-like structure where internal nodes test features, branches represent outcomes, and leaf nodes hold predictions." },
      intermediate: { q: "Explain Gini Impurity vs Entropy.", a: "Both measure node purity. Gini is faster to calculate (no log terms). Entropy is mathematically equivalent but slightly slower due to log computations." },
      senior: { q: "Why does Random Forest reduce model variance?", a: "By training multiple independent trees on random data/feature subsets and averaging predictions, individual tree errors cancel out." },
      architect: { q: "Design a tree serialization pipeline.", a: "Train Random Forest ➔ serialize to pickle/joblib file ➔ load in API for inference." },
      systemDesign: { q: "How do you handle feature importance extraction in Random Forest?", a: "Measure how much Gini impurity decreases across all nodes splitting on a specific feature, averaged across all trees." },
      behavioral: { q: "Describe a project where you diagnosed model overfitting.", a: "Our train accuracy was 100% but test was 75%. I reduced max_depth and set min_samples_leaf=4 on our random forest, closing the gap." }
    },
    assignment: "Train a Random Forest classifier on customer demographics, and plot tree splits.",
    quizzes: [
      {
        question: "What is the primary ensemble method used by Random Forest?",
        type: "mcq",
        options: ["Boosting", "Bagging", "Stacking", "Voting"],
        correctIndex: 1,
        explanation: "Random Forest uses Bagging (Bootstrap Aggregation) to train trees in parallel on random subsets."
      }
    ],
    flashcards: [
      { front: "Out-of-Bag (OOB) Error", back: "Error rate computed on training samples that were not selected in the bootstrap step." }
    ],
    revisionSummary: "Decision trees split on purity. Random Forest uses bagging to average predictions, reducing variance.",
    tutorResponses: {
      eli5: "A decision tree is a list of yes/no questions. A random forest is a large group of trees voting on the final answer.",
      college: "Ensemble learning combines weak learners. Random Forest reduces variance via feature decorrelation and bootstrap averaging.",
      senior: "Control max_depth and min_samples_split to manage overfitting. Use OOB score as a validation metric.",
      architect: "Export tree weights to lightweight JSON schemas for local edge executions.",
      banking: "All tree structures must output decision rules for regulatory audit compliance.",
      story: "Our single decision tree was too sensitive: a minor shift in client age changed the entire tree structure. We switched to a Random Forest, stabilizing output scores."
    },
    videos: [
      {
        title: "Random Forests Part 1",
        url: "https://www.youtube.com/watch?v=J4Wdy0Wc_xQ",
        duration: "15m",
        provider: "StatQuest",
        category: "Overview",
        instructor: "Josh Starmer",
        year: 2020,
        whyRecommended: "Josh explains bootstrap sampling and majority voting animations.",
        learningObjectives: ["Visualize bagging", "Calculate OOB errors"],
        prerequisites: ["None"],
        timestamps: [{ time: "00:00", label: "Intro" }],
        summary: "Introduction to Random Forests."
      }
    ]
  },
  "XGBoost & SMOTE": {
    difficulty: "Advanced",
    overview: "Sequential gradient boosting (XGBoost, LightGBM), residual optimization, hyperparameter tuning, imbalanced datasets, and SMOTE oversampling.",
    whyMatters: "XGBoost is the champion of tabular data, consistently beating neural networks on credit scoring and fraud transaction databases.",
    examples: ["XGBoost", "LightGBM", "Residual Tracking", "SMOTE"],
    story: "A card fraud system flags only 0.2% of transactions. Standard models ignore the fraud class. The team uses SMOTE to create fake fraud profiles and trains XGBoost to track residuals. That is advanced classification.",
    analogyTitle: "The Golf Team Relay",
    analogyContent: "XGBoost is like a golf team relay. Player 1 hits a shot (first tree). Player 2 steps up and hits from where the ball landed, correcting the remaining error (second tree), sequentially getting closer to the pin.",
    memoryHook: "BOOST: Building Sequential Trees to correct residual errors.",
    mnemonics: ["SMOTE: Synthetic Minority Over-sampling Technique"],
    architectureSteps: ["Oversample SMOTE", "Compute Residuals", "Fit Gradient Tree", "Update Parameters"],
    architectureDetails: {
      "Oversample SMOTE": "Draw lines between minority points to create synthetic fraud samples.",
      "Compute Residuals": "Calculate difference between predictions and target labels.",
      "Fit Gradient Tree": "Train a weak tree to predict loss gradients.",
      "Update Parameters": "Add new tree predictions scaled by learning rate (eta)."
    },
    whyMaths: "Boosting solves optimization over loss gradients. XGBoost uses Taylor expansion to approximate loss functions using first-order (gradients) and second-order derivatives (Hessians). Node split quality is calculated mathematically using objective gain formulas. SMOTE interpolates coordinates using vector arithmetic ($x_{new} = x_i + \lambda(x_{knn} - x_i)$).",
    realTimeScenario: "Detecting highly imbalanced card fraud. Standard classifiers skip minority alerts. We apply SMOTE training vectors and optimize an XGBoost residual tree loop.",
    advantages: [
      "Extremely high predictive accuracy on tabular data",
      "Handles missing variables automatically",
      "Highly optimized C++ parallel computing libraries"
    ],
    disadvantages: [
      "Easy to overfit if tree depth and learning rates are wrong",
      "Hard to explain decision paths compared to simple logistic regression",
      "SMOTE oversampling can introduce noise if neighbors cross classes"
    ],
    bankingUseCase: {
      title: "CBA Fraud Classifier",
      description: "Classifying imbalanced card transactions using XGBoost and SMOTE.",
      implementation: "Apply SMOTE, fit XGBoost, and evaluate using Precision-Recall curves."
    },
    commonMistakes: {
      beginner: "Applying SMOTE on the entire dataset before splitting (causes target leakage).",
      performance: "Tuning XGBoost trees with max_depth too deep (causes rapid overfitting).",
      scaling: "Assuming gradient boosting is slow (XGBoost utilizes parallel tree building and cache-aware accesses).",
      security: "Passing customer identifiers to tree nodes.",
      cost: "Running large hyperparameter grid searches without early stopping rules.",
      traps: "Assuming boosting is scale-invariant to parameters like scale_pos_weight (needs explicit tuning)."
    },
    interviewQuestions: {
      beginner: { q: "What is Gradient Boosting?", a: "An ensemble method that builds weak learners sequentially, with each new model fitting the residual errors of the previous ones." },
      intermediate: { q: "How does SMOTE generate synthetic data?", a: "It selects a minority sample, finds its k-nearest neighbors, draws lines between them, and places new points along those lines." },
      senior: { q: "What parameters dictate learning limits in XGBoost?", a: "Learning rate (eta), max_depth, subsample (fraction of rows), colsample_bytree (fraction of features), and gamma (min loss reduction to split)." },
      architect: { q: "Design a real-time fraud API backend.", a: "Transaction log stream ➔ scale values ➔ score via containerized XGBoost ➔ trigger warning alert if probability > threshold." },
      systemDesign: { q: "How would you handle a dataset with 0.01% fraud cases?", a: "Apply SMOTE on training data, set scale_pos_weight in XGBoost, and evaluate model via PR-AUC." },
      behavioral: { q: "Describe a time you tuned model parameters to fix overfitting.", a: "Our XGBoost model overfit the training sets. I reduced learning rate from 0.3 to 0.05, added early stopping on validation rounds, and decreased max_depth, stabilizing scores." }
    },
    assignment: "Write an XGBoost pipeline balancing minority classes using SMOTE.",
    quizzes: [
      {
        question: "Which XGBoost parameter acts as the learning rate to scale new tree updates?",
        type: "mcq",
        options: ["max_depth", "eta", "gamma", "subsample"],
        correctIndex: 1,
        explanation: "eta scales step adjustments, shrinking weight updates to prevent overfitting."
      }
    ],
    flashcards: [
      { front: "scale_pos_weight", back: "XGBoost parameter balancing positive/negative class weights directly during loss calculations." }
    ],
    revisionSummary: "Boosting trains sequentially on residuals. Balance imbalanced datasets using SMOTE. Evaluate via PR-AUC.",
    tutorResponses: {
      eli5: "XGBoost is like a team of golfers: each player tries to hit the ball closer to the pin from where the last player hit it. SMOTE adds fake examples to help the players practice.",
      college: "XGBoost optimizes a regularized objective function using second-order Taylor approximations of the loss gradients.",
      senior: "Always validate SMOTE on the training fold only. Implement early stopping to halt training when validation loss stops improving.",
      architect: "Deploy XGBoost models using ONNX or Treelite formats to achieve sub-millisecond API latencies.",
      banking: "All fraud model classifications must log split importances for compliance review.",
      story: "Our fraud detector missed 60% of real scams because of imbalanced data. We balanced training logs with SMOTE and fit XGBoost, raising recall to 94%."
    },
    videos: [
      {
        title: "XGBoost clearly explained",
        url: "https://www.youtube.com/watch?v=OtD8wVaFm6E",
        duration: "30m",
        provider: "StatQuest",
        category: "Deep Dive",
        instructor: "Josh Starmer",
        year: 2021,
        whyRecommended: " Josh explains gradient boosting residuals and split mathematics step-by-step.",
        learningObjectives: ["Understand residuals", "Tune node gains"],
        prerequisites: ["None"],
        timestamps: [{ time: "00:00", label: "Intro" }],
        summary: "Introduction to XGBoost."
      }
    ]
  },
  "Deep Learning & PyTorch": {
    difficulty: "Advanced",
    overview: "Neural network fundamentals (Multilayer Perceptrons), activations (ReLU, Sigmoid), backpropagation, and PyTorch (Tensors, GPU CUDA, Custom Datasets, DataLoaders).",
    whyMatters: "PyTorch is the framework powering modern deep learning, sequence forecasting, and Large Language Model architectures.",
    examples: ["Tensors", "Custom Dataset", "DataLoader", "ReLU activations"],
    story: "A water plant has multiple filter screens. The plant manager changes dials on each screen to clean output water. Adjusting dials based on mud levels is backpropagation.",
    analogyTitle: "The Water Filter Screens",
    analogyContent: "A neural network is like a water filter system. Input data flows through layers of screens (hidden nodes) with adjustable dials (weights). Backpropagation sends error signals back to turn dials.",
    memoryHook: "TENSOR: Multidimensional array optimized for parallel computing on GPUs.",
    mnemonics: ["BACKPROP: Gradient descent via the Chain Rule"],
    architectureSteps: ["Tensor Conversion", "Dataset Wrap", "DataLoader Batching", "Weights Initialization"],
    architectureDetails: {
      "Tensor Conversion": "Transform Pandas float arrays to PyTorch tensors.",
      "Dataset Wrap": "Create a custom class inheriting from `torch.utils.data.Dataset`.",
      "DataLoader Batching": "Stream batched records and shuffle indices.",
      "Weights Initialization": "Set initial node weights using standard normal ranges."
    },
    whyMaths: "Deep learning maps features using linear combinations ($y = Wx + b$) passed through non-linear activation functions ($f(y)$). Backpropagation calculates loss derivatives across layers using the Chain Rule: multiplying partial derivatives backward from output predictions to initial weights.",
    realTimeScenario: "A deep credit scorer uses a custom dataset class to load customer records, standardizes columns to tensors, and passes them to hidden layer layers optimized via automatic gradients.",
    advantages: [
      "Calculates automatic derivatives of complex custom functions",
      "Optimized to run calculations in parallel on GPUs",
      "Extremely flexible network architecture options"
    ],
    disadvantages: [
      "Requires massive datasets to prevent overfitting",
      "Acts as a 'black box' (hard to explain decisions to regulators)",
      "High compute requirements (requires GPU acceleration)"
    ],
    bankingUseCase: {
      title: "CBA Customer Scorer Dataset",
      description: "Building custom datasets and DataLoaders from transaction logs.",
      implementation: "Write PyTorch Dataset and DataLoader loops to stream credit features."
    },
    commonMistakes: {
      beginner: "Forgetting to convert datasets to torch.float32 types (leads to runtime tensor type mismatches).",
      performance: "Forgetting to move tensors and models to GPU device memory (e.g. `x = x.to(device)`).",
      scaling: "Assuming PyTorch handles batching automatically (you must construct a DataLoader).",
      security: "Exposing weights parameters in public locations.",
      cost: "Training deep networks on CPUs when GPUs are available.",
      traps: "Excluding validation mode closures (`model.eval()` and `torch.no_grad()`), causing validation gradients to inflate memory."
    },
    interviewQuestions: {
      beginner: { q: "What is a Tensor?", a: "A multi-dimensional array optimized for GPU execution and automatic gradient calculations." },
      intermediate: { q: "Why do we use activation functions like ReLU?", a: "Activations introduce non-linearities, enabling the network to learn complex coordinate boundary shapes." },
      senior: { q: "How does backpropagation update neural weights?", a: "It calculates the gradient of the loss function with respect to each weight using the Chain Rule, propagating errors backward." },
      architect: { q: "Design a deep learning training infrastructure.", a: "Data lake ➔ PySpark preprocessing ➔ upload tensors ➔ run training on AWS EC2 GPU spot nodes." },
      systemDesign: { q: "How would you handle dataset loading for 10M rows in PyTorch?", a: "Implement a custom Dataset class that loads rows lazily in `__getitem__` instead of loading the entire CSV into VRAM." },
      behavioral: { q: "Describe how you resolved a deep learning memory crash.", a: "During training, GPU VRAM ran out. I reduced the batch size from 256 to 64 and implemented gradient accumulation, stabilizing runs." }
    },
    assignment: "Create a PyTorch Dataset class, wrap it in a DataLoader, and verify batch shapes.",
    quizzes: [
      {
        question: "Which component in PyTorch manages batch streaming and index shuffling?",
        type: "mcq",
        options: ["nn.Module", "DataLoader", "Tensor", "Optimizer"],
        correctIndex: 1,
        explanation: "DataLoader wraps custom datasets, streaming shuffled batches."
      }
    ],
    flashcards: [
      { front: "Autograd", back: "PyTorch's automatic differentiation engine that calculates gradients for weight parameters." }
    ],
    revisionSummary: "Tensors are GPU-optimized arrays. Custom Datasets handle raw files. DataLoaders stream batches.",
    tutorResponses: {
      eli5: "Tensors are lists inside lists that run fast on graphics cards. We load data in batches and use backpropagation to adjust dials.",
      college: "Neural networks represent function approximators. Backpropagation computes optimization coordinates using partial derivatives.",
      senior: "Verify input/output shapes across layers. Run models on CUDA devices.",
      architect: "Compile PyTorch modules to static formats for API deployment.",
      banking: "All deep learning models must satisfy prudential regulatory standards.",
      story: "Our deep model crashed because we loaded the entire 50GB database into memory. We rewrote the pipeline to load rows lazily, resolving the crash."
    },
    videos: [
      {
        title: "But what is a neural network?",
        url: "https://www.youtube.com/watch?v=aircAruvnKk",
        duration: "20m",
        provider: "3Blue1Brown",
        category: "Overview",
        instructor: "Grant Sanderson",
        year: 2017,
        whyRecommended: "Best visual animations of neural networks and activations.",
        learningObjectives: ["Visualize hidden nodes", "Understand weights"],
        prerequisites: ["None"],
        timestamps: [{ time: "00:00", label: "Intro" }],
        summary: "Introduction to Neural Networks."
      }
    ]
  },
  "PyTorch Training Loops": {
    difficulty: "Advanced",
    overview: "Designing feedforward networks, layer connections (Linear, Dropout), and writing training loops using Z-F-L-B-S.",
    whyMatters: "Writing clean loops is essential to train models correctly, clear gradients, and manage optimization parameter shifts.",
    examples: ["nn.Module", "optimizer.step()", "zero_grad()", "Loss criteria"],
    story: "A developer writes a deep credit scorer. They forget to clear gradients. The model accumulates errors across batches and crashes. They learn the Z-F-L-B-S loop.",
    analogyTitle: "The Whiteboard Eraser",
    analogyContent: "zero_grad() is like erasing a whiteboard before writing a new calculation. If you forget to erase, new calculations get scribbled on top of old ones (gradients accumulate), ruining the result.",
    memoryHook: "ZFLBS: Zero gradients, Forward pass, Loss calculation, Backward pass, Step optimizer.",
    mnemonics: ["ZFLBS: Zebra Finds Lion Behind Stone"],
    architectureSteps: ["Zero Gradients", "Forward Pass", "Compute Loss", "Backward Propagation", "Optimizer Step"],
    architectureDetails: {
      "Zero Gradients": "Wipe previous gradients (optimizer.zero_grad()).",
      "Forward Pass": "Compute predictions (outputs = model(inputs)).",
      "Compute Loss": "Compare predictions with labels (loss = criterion(outputs, y)).",
      "Backward Propagation": "Compute parameter error directions (loss.backward()).",
      "Optimizer Step": "Shift weights based on gradients (optimizer.step())."
    },
    whyMaths: "Optimizing weights is a sequence of math transformations. Weights updates subtract the loss gradient times the learning rate ($\theta_{new} = \theta - \eta \nabla L$). We must wipe gradients (`zero_grad()`) each step so batch gradients do not accumulate, which would distort weights adjustments.",
    realTimeScenario: "A credit scoring model runs epochs. We evaluate validation losses each epoch to apply early stopping if validation error starts to rise.",
    advantages: [
      "Gives complete control over the training pipeline logic",
      "Enables gradient clipping to prevent exploding updates",
      "Allows tracking customized multi-metric metrics"
    ],
    disadvantages: [
      "Prone to syntax bugs (missing zero_grad is a classic error)",
      "Requires manually moving models and parameters between CPU/GPU memories",
      "More boilerplate code than Keras or Scikit-Learn"
    ],
    bankingUseCase: {
      title: "CBA deep approval classifier",
      description: "Training a neural network to approve credit files.",
      implementation: "Write a complete Z-F-L-B-S PyTorch training loop on simulated credit logs."
    },
    commonMistakes: {
      beginner: "Forgetting to call `optimizer.zero_grad()`, leading to gradient accumulation.",
      performance: "Forgetting to evaluate models inside `with torch.no_grad():` blocks (wastes memory).",
      scaling: "Not using Dropout layers during training (causes rapid overfitting).",
      security: "Exposing weights files.",
      cost: "Setting learning rates too low (takes forever to converge).",
      traps: "Leaving the model in training mode during validation (always call `model.eval()`)."
    },
    interviewQuestions: {
      beginner: { q: "What does `optimizer.zero_grad()` do?", a: "It clears the gradients of all optimized tensors to prevent accumulation across batches." },
      intermediate: { q: "What is the difference between Adam and SGD?", a: "SGD updates weights using fixed learning rates. Adam uses adaptive learning rates based on moments of gradients, converging faster." },
      senior: { q: "Why do we call `model.eval()` during validation?", a: "It disables training-specific layers like Dropout and Batch Normalization to ensure deterministic evaluation." },
      architect: { q: "Design a model serialization pipeline.", a: "Train model ➔ serialize via `torch.save(model.state_dict(), path)` ➔ load weights inside API." },
      systemDesign: { q: "How would you monitor validation metrics during training?", a: "Track training vs validation loss; alert if validation loss starts rising while training loss falls (overfitting)." },
      behavioral: { q: "Describe a training bug you debugged.", a: "Our model accuracy was stuck. I realized `optimizer.zero_grad()` was missing, causing gradients to explode. Adding it solved the training issue." }
    },
    assignment: "Write a PyTorch module with three Linear layers and a Z-F-L-B-S training loop.",
    quizzes: [
      {
        question: "Which step in the training loop applies calculated gradients to update weights?",
        type: "mcq",
        options: ["loss.backward()", "optimizer.step()", "optimizer.zero_grad()", "model.train()"],
        correctIndex: 1,
        explanation: "optimizer.step() shifts model weight parameters based on calculated gradients."
      }
    ],
    flashcards: [
      { front: "Dropout", back: "A regularization technique that randomly deactivates nodes during training to prevent co-adaptation." }
    ],
    revisionSummary: "Clear gradients (zero_grad). Predict (forward). Score (loss). Backpropagate (backward). Update (step).",
    tutorResponses: {
      eli5: "Z-F-L-B-S: Wipe the board, guess the answer, check the score, trace the mistakes, and adjust the dials.",
      college: "Backpropagation computes optimization coordinates. Gradient steps shift weights toward loss minima.",
      senior: "Track validation loss to detect overfitting. Save model checkpoints using state dicts.",
      architect: "Wrap your PyTorch training code in automated tasks to run training asynchronously.",
      banking: "All AI models must register training logs.",
      story: "We forgot to zero out gradients. The model approved high-risk files because the weights updates exploded. Adding `zero_grad()` fixed it."
    },
    videos: [
      {
        title: "PyTorch Training Loop from Scratch",
        url: "https://www.youtube.com/watch?v=V_xro1bcAuA",
        duration: "25m",
        provider: "Aladdin Persson",
        category: "Deep Dive",
        instructor: "Aladdin",
        year: 2021,
        whyRecommended: " Aladdin builds a complete custom PyTorch network and Z-F-L-B-S loop.",
        learningObjectives: ["Write training loops", "Load state dicts"],
        prerequisites: ["None"],
        timestamps: [{ time: "00:00", label: "Intro" }],
        summary: "Introduction to PyTorch training loops."
      }
    ]
  },
  "Sequence Models & CNNs": {
    difficulty: "Advanced",
    overview: "Recurrent Neural Networks (RNNs) and LSTMs for time-series forecasting, CNNs for image convolutions, and ONNX compiler serialization.",
    whyMatters: "LSTMs are critical for sequential banking logs: forecasting daily deposits, account balance movements, and bank liquidity needs.",
    examples: ["LSTMs", "Forget Gates", "CNN kernels", "ONNX compile"],
    story: "A liquidity team forecasts bank vault cash requirements. Standard regressions fail to capture historical patterns. They train an LSTM to predict future balances.",
    analogyTitle: "The Sequence Journal",
    analogyContent: "An LSTM is like a sequential diary. The Cell State is the diary. The Forget Gate acts like an eraser, the Input Gate is the pen, and the Output Gate decides what to read.",
    memoryHook: "LSTM-GATES: Forget gate erases details. Input gate writes details. Output gate reads details.",
    mnemonics: ["ONNX: Format enabling running PyTorch weights in C# or Node.js"],
    architectureSteps: ["Reshape Sequences", "LSTM Layer Pass", "Aggregate Hidden State", "Export ONNX"],
    architectureDetails: {
      "Reshape Sequences": "Convert daily balance logs into sliding window arrays [batch, seq_len, features].",
      "LSTM Layer Pass": "Process sequences through cell states.",
      "Aggregate Hidden State": "Extract outputs of the final time step.",
      "Export ONNX": "Serialize model weights to ONNX format."
    },
    whyMaths: "Time-series processing maps relationships over sequence step indexes. LSTMs maintain an additive Cell State ($C_t$) vector to prevent gradients from decaying to 0. Cell modifications are controlled by multiplying vectors against sigmoid gate outputs (0 to 1 scaling offsets). CNNs utilize matrix convolutions—sliding a kernel matrix over an input matrix to calculate local dot products.",
    realTimeScenario: "A liquidity model predicts next week's CBA ATM cash requirements. We pass daily cash balance logs over a 30-day window to an LSTM network to forecast outcomes.",
    advantages: [
      "Captures complex sequential dependencies over time steps",
      "Addressed the vanishing gradient issues of standard RNNs",
      "ONNX allows exporting model parameters for native C# use"
    ],
    disadvantages: [
      "Slow to train due to sequential data step constraints (cannot run parallel sequences)",
      "Requires reshaping data matrices into 3D shapes",
      "Fails on extremely long histories (exceeding sequence limits)"
    ],
    bankingUseCase: {
      title: "CBA Account Balance Forecaster",
      description: "Predicting customer cash movements using transaction histories.",
      implementation: "Prepare sliding windows, fit a PyTorch LSTM model, and export weights to ONNX."
    },
    commonMistakes: {
      beginner: "Not preparing the sequence input shapes correctly (LSTMs expect [batch, seq_len, features]).",
      performance: "Using basic RNNs for long sequences (suffers from vanishing/exploding gradients).",
      scaling: "Assuming ONNX runtime supports all custom PyTorch operations.",
      security: "Exposing transaction volumes.",
      cost: "Training deep LSTMs when simple moving averages satisfy business requirements.",
      traps: "Assuming LSTMs can memorize infinite histories (gates have decay thresholds)."
    },
    interviewQuestions: {
      beginner: { q: "What is an LSTM?", a: "Long Short-Term Memory, a recurrent neural network designed to capture long-term dependencies in sequence data." },
      intermediate: { q: "Explain the three gates in an LSTM.", a: "Forget Gate (determines what details to discard), Input Gate (determines what details to store), and Output Gate (determines what details to output)." },
      senior: { q: "Why do LSTMs avoid vanishing gradients?", a: "The cell state acts as an additive conveyor belt, allowing gradients to propagate backward with minimal decay." },
      architect: { q: "Design a time-series deployment stack.", a: "Logs stream ➔ window formatter ➔ ONNX model inference ➔ output forecast ➔ dashboard cache." },
      systemDesign: { q: "How would you deploy a PyTorch model into a C# backend?", a: "Compile the PyTorch model to ONNX format and run it using the Microsoft ONNX Runtime library in C#." },
      behavioral: { q: "Describe a project where you handled sequential dependencies.", a: "Our balance forecasting model failed on basic RNNs because gradients vanished. I replaced it with an LSTM and applied gradient clipping, raising forecasting precision." }
    },
    assignment: "Create a PyTorch LSTM script forecasting a simple time-series vector.",
    quizzes: [
      {
        question: "Which gate in an LSTM cell controls what details to erase from the cell state?",
        type: "mcq",
        options: ["Input Gate", "Forget Gate", "Output Gate", "Update Gate"],
        correctIndex: 1,
        explanation: "The forget gate outputs values between 0 and 1, erasing values when scaling toward 0."
      }
    ],
    flashcards: [
      { front: "Vanishing Gradient", back: "When gradients shrink exponentially as they propagate backward, preventing early layers from training." }
    ],
    revisionSummary: "LSTMs use gates to store sequential state variables. Convolutions extract patterns (CNNs). Export via ONNX.",
    tutorResponses: {
      eli5: "RNNs remember the past. LSTMs are smart diaries: they erase boring details and write down important news. ONNX lets you run these models in other apps.",
      college: "Recurrent networks process sequences using feedback loops. LSTMs maintain long-term gradients via cell states.",
      senior: "Shape sequence tensors. Apply gradient clipping to stabilize training.",
      architect: "Compile PyTorch weights to ONNX format to integrate with non-Python backend services.",
      banking: "Sequence models must protect customer transaction details behind secure access gates.",
      story: "Our account balance forecast model failed because basic RNN gradients vanished. We replaced it with an LSTM, improving accuracy."
    },
    videos: [
      {
        title: "LSTM Networks Explained",
        url: "https://www.youtube.com/watch?v=UNmqgFMupMc",
        duration: "20m",
        provider: "Serrano.Academy",
        category: "Deep Dive",
        instructor: "Luis Serrano",
        year: 2021,
        whyRecommended: "Luis explains cell states and gates animations visually.",
        learningObjectives: ["Understand forget gates", "Trace cell states"],
        prerequisites: ["None"],
        timestamps: [{ time: "00:00", label: "Intro" }],
        summary: "Introduction to LSTMs."
      }
    ]
  },
  "Transformers & LoRA": {
    difficulty: "Advanced",
    overview: "Transformer self-attention math (Q, K, V), tokenization, BERT vs GPT, LoRA fine-tuning adapters, and model quantization.",
    whyMatters: "Transformers power modern Large Language Models. Fine-tuning models locally via LoRA is the standard for banking task customization.",
    examples: ["Attention Math", "Tokenizer", "LoRA", "Quantization"],
    story: "A bank wants to categorize documents using an LLM. Fine-tuning the entire model is too expensive. They use LoRA to train a small adapter on credit files. That is Parameter-Efficient Fine-Tuning.",
    analogyTitle: "The Parallel Meeting Room",
    analogyContent: "Self-Attention is like a meeting room where everyone listens to everyone else simultaneously. The Query is a token's question, the Key is a token's profile matching, and the Value is the actual weight passed forward.",
    memoryHook: "ATTENTION: `softmax(QKᵀ / √d_k)V` calculates how words connect to each other.",
    mnemonics: ["LORA: Low-Rank Adaptation. Freezes base model, trains small adapter matrices"],
    architectureSteps: ["Tokenize Text", "Inject Positionals", "Self-Attention block", "Decouple LoRA layers"],
    architectureDetails: {
      "Tokenize Text": "Convert words to integer tokens.",
      "Inject Positionals": "Add sequence order wave coordinates.",
      "Self-Attention block": "Compute QKᵀ alignment scores.",
      "Decouple LoRA layers": "Inject small adapter weight matrices to track training shifts."
    },
    whyMaths: "Self-attention uses vector projection calculations. The Query ($Q$), Key ($K$), and Value ($V$) matrices are generated by multiplying token vectors against projection weights. Attention coefficients are computed using softmax over scaled dot products: $Softmax(QK^T / \sqrt{d_k})V$. LoRA reduces parameters mathematically by factorizing large weights change matrices ($W_0 + \Delta W$) into low-rank matrix products ($B \times A$).",
    realTimeScenario: "Fine-tuning an open-source 8B LLM to classify internal CBA compliance documents. Instead of updating 8 billion parameters, we add a 4MB LoRA adapter to track policy terms.",
    advantages: [
      "Self-attention allows parallel sequence processing (extremely fast training)",
      "LoRA reduces trainable parameter requirements by 99%",
      "Quantization allows running large models on local bank hardware"
    ],
    disadvantages: [
      "Attention complexity scales quadratically with sequence length",
      "Quantization can degrade model vocabulary semantics slightly",
      "Adapter merging requires careful layer registration matches"
    ],
    bankingUseCase: {
      title: "CBA Credit Policy Classification",
      description: "Fine-tuning a BERT classifier using LoRA.",
      implementation: "Load a model, add LoRA configurations using `peft`, and train on compliance texts."
    },
    commonMistakes: {
      beginner: "Assuming fine-tuning requires updating all model parameters (use LoRA instead).",
      performance: "Not leveraging KV-caching during generation (slows token output speeds).",
      scaling: "Exceeding model context size thresholds without chunking.",
      security: "Sending raw compliance data to public LLM APIs.",
      cost: "Fine-tuning large models when small models (like 3B/8B parameter models) meet requirements.",
      traps: "Assuming LLMs can solve complex math calculations reliably inside attention layers."
    },
    interviewQuestions: {
      beginner: { q: "What is the difference between Encoder and Decoder LLM architectures?", a: "Encoders see the whole sequence (e.g. BERT). Decoders use causal masking to look only at past tokens (e.g. GPT)." },
      intermediate: { q: "How does LoRA optimize fine-tuning?", a: "It freezes the pre-trained model weights and injects trainable rank decomposition matrices, reducing trainable parameter count by 99%." },
      senior: { q: "Explain the math of Scaled Dot-Product Attention.", a: "Multiply Query (Q) by transposed Key (K), scale by sqrt(d_k), apply softmax, and multiply by Value (V)." },
      architect: { q: "Design a local LLM deployment pipeline.", a: "FastAPI server ➔ load quantized Llama model via Ollama/Llama.cpp ➔ process queries locally." },
      systemDesign: { q: "How would you fine-tune a model to classify banking documents?", a: "Use a local 8B model, add a LoRA adapter targetting Q and V projections, train on credit logs, merge weights." },
      behavioral: { q: "Describe a project where you optimized LLM costs.", a: "I replaced a GPT-4 API pipeline with a local, fine-tuned 8B model running on a private GPU instance, saving $5,000 monthly." }
    },
    assignment: "Configure a PEFT LoRA adapter for a HuggingFace transformer model.",
    quizzes: [
      {
        question: "Which mechanism allows transformers to process all words in parallel?",
        type: "mcq",
        options: ["Recurrent hidden states", "Self-Attention pathway", "Softmax vocabulary projection", "Layer Normalization"],
        correctIndex: 1,
        explanation: "Self-attention processes sequence relationships concurrently, bypassing sequential RNN loops."
      }
    ],
    flashcards: [
      { front: "Quantization", back: "Reducing model weight precision (e.g., from FP16 to INT4) to save memory." }
    ],
    revisionSummary: "Self-attention calculates token alignments. LoRA freezes base weights and trains small adapter matrices.",
    tutorResponses: {
      eli5: "Self-attention is like everyone playing catch: they throw the ball directly to who is most ready to catch it, not just the next child in line. LoRA is like updating a book by adding sticky notes instead of printing a new edition.",
      college: "Transformers use multi-head attention to map token representations. LoRA parameters update target rank updates.",
      senior: "Target attention modules (q_proj, v_proj) when configuring LoRA layers. Monitor perplexity changes.",
      architect: "Deploy quantized models inside API microservices to achieve high throughput.",
      banking: "All fine-tuning data must mask customer identifiers.",
      story: "We wanted to fine-tune a 70B model but ran out of VRAM. We used LoRA on an 8B model, reducing memory needs and achieving 95% accuracy."
    },
    videos: [
      {
        title: "Transformers Chapter 5",
        url: "https://www.youtube.com/watch?v=wjZofJX0v4M",
        duration: "27m",
        provider: "3Blue1Brown",
        category: "Overview",
        instructor: "Grant Sanderson",
        year: 2024,
        whyRecommended: "Grant explains attention weights and token projections visually.",
        learningObjectives: ["Visualize token vectors", "Understand attention math"],
        prerequisites: ["None"],
        timestamps: [{ time: "00:00", label: "Intro" }],
        summary: "Visual guide to GPT layers."
      }
    ]
  },
  "Production MLOps & Cloud": {
    difficulty: "Expert",
    overview: "FastAPI wrappers, Docker containerization, AWS deployments, PII masking (Presidio), and compliance security standards (APRA CPS 234).",
    whyMatters: "Deploying models in banks requires strict security, Docker containers, data privacy, and auditing compliance.",
    examples: ["FastAPI", "Docker", "Presidio", "APRA CPS 234"],
    story: "A bank deploys an AI fraud model. To comply with APRA rules, they containerize the API in Docker, deploy it on a secure AWS subnet, and add a PII scrubber. That is production MLOps.",
    analogyTitle: "The Shipping Container",
    analogyContent: "A Docker container is like a steel shipping container. It packs your API, weights, and packages into a standard box that runs identically on your laptop, test servers, or AWS cloud.",
    memoryHook: "MLOPS: Ingest -> Scrutinize -> Scale -> Monitor -> Audit.",
    mnemonics: ["PRESIDIO: Named Entity Recognition tool scrubbing customer PII"],
    architectureSteps: ["Mask PII", "Validate Input", "Model Inference", "Enforce Safety Gates"],
    architectureDetails: {
      "Mask PII": "Run Microsoft Presidio locally to redact names and card codes.",
      "Validate Input": "Check schemas using Pydantic.",
      "Model Inference": "Execute inference inside a Docker container.",
      "Enforce Safety Gates": "Audit outputs using LlamaGuard classification rules."
    },
    whyMaths: "MLOps automates math evaluation loops in production. We calculate drift stats (like Kolmogorov-Smirnov distributions distances) to measure if live customer data profile matrices have shifted away from the training distribution datasets (Data Drift).",
    realTimeScenario: "Deploying a credit scoring model inside a Dockerized container on AWS. To meet APRA regulations, we scrub incoming names using Presidio and run model logging checks.",
    advantages: [
      "Docker guarantees identical runtime executions across local and cloud environments",
      "PII masking prevents data privacy leaks",
      "AWS VPC subnets isolate secure banking variables"
    ],
    disadvantages: [
      "Container deployment pipelines add build complexity",
      "Data drift monitoring requires continuous database logging",
      "Private cloud setups increase infrastructure costs"
    ],
    bankingUseCase: {
      title: "CBA Secure Fraud Endpoint",
      description: "Deploying an XGBoost fraud checker inside a secure API.",
      implementation: "Dockerize a FastAPI wrapper, incorporating Microsoft Presidio and Pydantic validation."
    },
    commonMistakes: {
      beginner: "Storing API tokens or AWS credentials in code files (use environment variables).",
      performance: "Running CPU inferences on unoptimized packages.",
      scaling: "Deploying containers without configuring auto-scaling thresholds.",
      security: "Sending unmasked PII data to third-party public cloud endpoints.",
      cost: "Leaving heavy container instances running when serverless triggers are cheaper.",
      traps: "Assuming model metrics stay stable over time (monitor data drift periodically)."
    },
    interviewQuestions: {
      beginner: { q: "What is Docker?", a: "A containerization platform that packages an application and its dependencies into a virtual container for consistent deployment." },
      intermediate: { q: "How do you protect customer data privacy in banking AI?", a: "Mask PII using local Named Entity Recognition tools (like Presidio) before exporting logs or calling APIs." },
      senior: { q: "What does APRA CPS 234 regulate?", a: "It sets information security requirements for Australian financial institutions, mandating robust protection against cyber threats." },
      architect: { q: "Design a secure, highly-available banking AI pipeline.", a: "Client API Gateway ➔ PII mask ➔ private VPC subnet ➔ Docker container service ➔ secure audit database." },
      systemDesign: { q: "How would you monitor a production model for performance drops?", a: "Track metric drift over time by comparing incoming feature distributions with training distributions using data drift tools." },
      behavioral: { q: "Describe a project where you satisfied strict security compliance.", a: "I designed a credit classifier. I added Presidio filters to mask names, configured local VPC endpoints on AWS, and logged all predictions, meeting APRA audit standards." }
    },
    assignment: "Dockerize a FastAPI model endpoint, incorporating PII filters.",
    quizzes: [
      {
        question: "Which APRA standard governs information security compliance for Australian banks?",
        type: "mcq",
        options: ["CPS 220", "CPS 234", "APS 120", "ASIC Act"],
        correctIndex: 1,
        explanation: "APRA CPS 234 sets cybersecurity compliance rules for financial services providers."
      }
    ],
    flashcards: [
      { front: "Data Drift", back: "The shift in feature distributions over time, causing models to lose accuracy." }
    ],
    revisionSummary: "Dockerize application packages. Mask PII locally using Presidio. Enforce APRA security rules in cloud subnets.",
    tutorResponses: {
      eli5: "Docker is like packing your API inside a steel shipping container so it runs anywhere. Presidio is like a permanent marker that blacks out name details before anyone else sees them.",
      college: "MLOps coordinates pipeline lifecycles. We isolate API instances inside private VPC subnets to satisfy regulatory policies.",
      senior: "Configure health checks on Docker tasks. Use AWS Secrets Manager to store credentials.",
      architect: "Route incoming calls via private endpoints to bypass public routing latency.",
      banking: "All AI deployments at CBA must document compliance protocols for risk audits.",
      story: "Our API was flagged for leaking credit details. We containerized the code, added a Presidio scrubbing step, and locked the database behind private VPC routes."
    },
    videos: [
      {
        title: "Docker Crash Course",
        url: "https://www.youtube.com/watch?v=3c-iBn73dDE",
        duration: "30m",
        provider: "TechWorld with Nana",
        category: "Overview",
        instructor: "Nana",
        year: 2021,
        whyRecommended: "Nana explains containers, images, and ports animations visually.",
        learningObjectives: ["Write Dockerfiles", "Run container tasks"],
        prerequisites: ["None"],
        timestamps: [{ time: "00:00", label: "Intro" }],
        summary: "Introduction to Docker."
      }
    ]
  }
};

// Helper to generate template content dynamically based on topic, injecting day-specific values
function createTemplateDay(id: number, week: number, title: string, topic: string): DayData {
  const metadata = topicMetadataMap[topic] || topicMetadataMap["Mathematics for ML"];

  return {
    id,
    week,
    title,
    topic,
    difficulty: metadata.difficulty,
    learningTime: "2 Hours",
    prerequisites: ["Python fundamentals", "Basic algebra", "API calls"],
    industryUsage: `Core enterprise framework pattern for deploying ${topic} solutions.`,
    learningOutcomes: [
      `Analyze the core parameters of ${title}`,
      `Build a Python implementation representing ${title} workflows`,
      `Design an architectural deployment pattern for ${title} under banking regulations`
    ],
    overviewText: `${title} is a critical component in your mastery of ${topic}. In this lesson, we break down why it was created, its role in solving enterprise scaling or security limits, and how it is implemented.`,
    whyMatters: `Without ${title}, your ${topic} pipelines risk latency bottlenecks, quality regression, or security vulnerabilities in production. ${metadata.whyMatters}`,
    examples: [...metadata.examples, `${title} CBA mock services`],
    story: `On Day ${id}, let's trace the story of ${title}. ${metadata.story}`,
    analogyTitle: `${metadata.analogyTitle} for ${title}`,
    analogyContent: `${metadata.analogyContent} Specifically, ${title} acts as the custom parameter controller routing inputs safely.`,
    memoryHook: `${metadata.memoryHook} (Day ${id}: Focus on ${title})`,
    mnemonics: [...metadata.mnemonics],
    architectureSteps: [...metadata.architectureSteps],
    architectureDetails: { ...metadata.architectureDetails },
    whyMaths: metadata.whyMaths,
    realTimeScenario: metadata.realTimeScenario,
    advantages: [...metadata.advantages],
    disadvantages: [...metadata.disadvantages],
    bankingUseCase: {
      title: `${title} Integration in Banking`,
      description: `Implementing ${title} logic to automate data routing, security audit checks, or workflow loops.`,
      implementation: `Develop an asynchronous FastAPI python endpoint that integrates ${title} structures and parses variables.`
    },
    codeWalkthrough: {
      language: "python",
      code: `
# CBA Production Template: ${title}
import asyncio
from pydantic import BaseModel

class CBAAccountPayload(BaseModel):
    account_id: str
    risk_score: float

async def execute_pipeline():
    print("Loading CBA ${title} logic parameters...")
    await asyncio.sleep(0.5)
    print("Compliance checks complete. Running task...")
    return {"status": "success", "day": ${id}}

if __name__ == '__main__':
    res = asyncio.run(execute_pipeline())
    print(res)
`,
      architectureDescription: `Thin client executing async loops to process ${title} configurations.`,
      bestPractices: ["Ensure async execution paths", "Write comprehensive schemas", "Monitor trace telemetry"],
      productionNotes: "Verify connection timeouts and implement automatic circuit-breaker fallback triggers."
    },
    commonMistakes: { ...metadata.commonMistakes },
    interviewQuestions: { ...metadata.interviewQuestions },
    assignment: `Build a local Python file in your daily_assignments directory named 'day_${id}_${title.toLowerCase().replace(/[^a-z0-9]/g, "_")}.py' demonstrating the core functions.`,
    quizzes: [...metadata.quizzes],
    flashcards: [...metadata.flashcards],
    revisionSummary: `Quickly review the role of ${title} inside ${topic}. Focus on async interfaces, validation models, and compliance checks. ${metadata.revisionSummary}`,
    tutorResponses: { ...metadata.tutorResponses },
    videos: [...metadata.videos],
    connections: {
      previous: id > 1 ? `Day ${id - 1}` : "Start",
      next: id < 91 ? `Day ${id + 1}` : "Graduation",
      related: [topic]
    }
  };
}

// dynamic build
export const courseData: DayData[] = [];

const dailySyllabusTitles = [
  // Week 1: Mathematics for ML
  "Linear Algebra: Vectors, Matrices, and Dot Products",
  "Linear Algebra: Transformations, Eigenvectors, and PCA math",
  "Calculus: Slopes, Derivatives, and the Chain Rule",
  "Calculus: Partial Derivatives, Gradients, and Gradient Descent",
  "Probability: Distributions, Mean, Variance, and Central Limit Theorem",
  "Probability: Conditional Probability and Bayes Theorem in Banking",
  "Week 1 Checkpoint & Mock Interview",
  
  // Week 2: SQL & Data Engineering
  "SQL: Window Functions, CTEs, and Feature Store Queries",
  "SQL: Self-Joins and Hierarchical Corporate Accounts",
  "Data Engineering: ETL Pipelines and SQLite Ingests",
  "Feature Store Ingestion: Caching Rolling Aggregates",
  "Incremental Updates: Syncing Real-Time Databases",
  "Feature Verification: Schema Validations and Type Checks",
  "Week 2 Checkpoint & Mock Interview",
  
  // Week 3: Python Tools & EDA
  "NumPy: Multi-dimensional Arrays and Vectorized Operations",
  "Pandas: DataFrames, Filtering, and Merging Bank Data",
  "Data Cleaning: Outliers, Duplicates, and Median Imputation",
  "Feature Engineering: One-Hot Encoding and Categorical Transformers",
  "Feature Scaling: Standard Scaling vs MinMaxScaler",
  "Data Visualization: Matplotlib, Seaborn, and Plotly Heatmaps",
  "Week 3 Checkpoint & Mock Interview",
  
  // NEW: Machine Learning Paradigms (Days 22-28)
  "Supervised Learning: Labeled Ingestion & Bank Classifiers",
  "Unsupervised Learning: Pattern Mining & Client Segmentations",
  "Reinforcement Learning: Agent Feedback & Dynamic Routing Loops",
  "Semi-Supervised Learning: Label Propagation over Unlabeled Data",
  "Self-Supervised & Transfer Learning: Pretraining on Raw Audit Logs",
  "Paradigm Comparison: Trade-offs & Hybrid Banking Architectures",
  "Machine Learning Paradigms Checkpoint & Quiz",
  
  // Week 4 (now Week 5): Regression Models
  "Linear Regression: Least Squares and Customer Lifetime Value",
  "Regularization: Ridge and Lasso Shrinkage Parameters",
  "Logistic Regression: Sigmoid Function and Odds Ratios",
  "Logistic Regression: Fitting Gradients and Log-Loss Optimization",
  "Support Vector Machines: Margin Maximization and the Kernel Trick",
  "Validation: K-Fold Cross-Validation and Hyperparameter Search",
  "Week 4 Checkpoint & Mock Interview",
  
  // Week 5 (now Week 6): Classification Metrics
  "Classification Metrics: Confusion Matrix, Precision, and Recall",
  "Classification Curves: ROC-AUC and Precision-Recall Area (PR-AUC)",
  "Business Cost Optimization: Threshold Selection for Approvals",
  "Metric Monitoring: Checking for Performance Degradation",
  "Adversarial Evaluation: Evaluating Classification Edge Cases",
  "Case Study: Minimizing Write-off Losses vs Reject Rates",
  "Week 5 Checkpoint & Mock Interview",
  
  // Week 6 (now Week 7): Trees & Ensembles
  "Decision Trees: Entropy, Gini Impurity, and Information Gain",
  "Decision Trees: Tree Splitting and Depth Control regularizations",
  "Random Forests: Bootstrap Aggregation (Bagging) and Voting",
  "Random Forests: Feature Importance calculations",
  "Unsupervised Learning: K-Means Clustering and Silhouette Analysis",
  "Clustering: Hierarchical Clustering and Customer Segmentation",
  "Week 6 Checkpoint & Mock Interview",
  
  // Week 7 (now Week 8): XGBoost & SMOTE
  "Gradient Boosting: Residual Tracking and sequential updates",
  "XGBoost: Core parameters tuning (max_depth, learning_rate)",
  "LightGBM: Fast Leaf-wise Tree Growing systems",
  "Imbalanced Data: Synthetic Minority Over-sampling (SMOTE)",
  "Oversampling Evaluation: PR-curves on unbalanced credit logs",
  "Feature Selection: Tree-split Importances in Fraud",
  "Week 7 Checkpoint & Mock Interview",
  
  // Week 8 (now Week 9): Deep Learning & PyTorch
  "Neural Networks: Neurons, Activations (ReLU, Sigmoid), and Backpropagation",
  "PyTorch: Tensors, Computations, and GPU CUDA environments",
  "PyTorch datasets: Custom Dataset and DataLoader batched streams",
  "Network Design: Defining Linear layers, Dropout, and forward calls",
  "Weight Initializations: Setting Starting Normal Weight coordinates",
  "Tensor Operations: Manipulating Matrix Shapes and Views",
  "Week 8 Checkpoint & Mock Interview",
  
  // Week 9 (now Week 10): PyTorch Training Loops
  "Training Loop: Zero-Forward-Loss-Backward-Step (Z-F-L-B-S)",
  "Optimization: Comparing Adam vs SGD learning rates",
  "Regularization in Loops: Tracking Train vs Validation metrics",
  "Early Stopping: Halting epochs to prevent overfitting",
  "Serialization: Saving state dicts and loading weights",
  "Model Validation: Running torch.no_grad() and model.eval() closures",
  "Week 9 Checkpoint & Mock Interview",
  
  // Week 10 (now Week 11): Sequence Models & CNNs
  "Convolutional Neural Networks: Filters, Kernels, and Image OCR",
  "Recurrent Neural Networks: Recurrence relations and sequence memory",
  "Long Short-Term Memory: Forget, Input, and Output gates",
  "Time-Series: Data preparation and sliding window aggregates",
  "LSTM Training: Forecasting account balances and liquidity",
  "ONNX compilation: Exporting PyTorch weights for Node/C# APIs",
  "Week 10 Checkpoint & Mock Interview",
  
  // Week 11 (now Week 12): Transformers & LoRA
  "LLM Architectures & Transformers: Self-Attention layers",
  "Word Embeddings & Semantic Vectors: Tokenization and BPE",
  "Fine-Tuning: BERT classification adapters",
  "Parameter-Efficient Fine-Tuning: PEFT and LoRA matrix ranks",
  "Model Quantization: Compressing precision to run locally",
  "Text Generation: KV-Caching and logits sampling controls",
  "Week 11 Checkpoint & Mock Interview",
  
  // Week 12 (now Week 13): Production MLOps & Cloud
  "Asynchronous Web API design with FastAPI",
  "Docker: Containerizing API endpoints and weights models",
  "AWS SageMaker: Deploying models on secure cloud subnets",
  "PII Masking & Scrubbing: Local Microsoft Presidio filters",
  "AWS IAM: Least-privilege role policies and VPC endpoints",
  "APRA CPS 234 Cybersecurity standards in Banks",
  "ASIC compliance auditing AI",
  "Model Versioning & Disaster Outage recovery",
  "Capstone Project: CBA Compliance Audit System",
  "CBA AI-OS Graduation & Job Readiness Evaluation"
];

for (let i = 1; i <= 91; i++) {
  const week = Math.ceil(i / 7);
  
  let topic = "Mathematics for ML";
  if (week === 2) topic = "SQL & Data Engineering";
  else if (week === 3) topic = "Python Tools & EDA";
  else if (week === 4) topic = "Machine Learning Paradigms";
  else if (week === 5) topic = "Regression Models";
  else if (week === 6) topic = "Classification Metrics";
  else if (week === 7) topic = "Trees & Ensembles";
  else if (week === 8) topic = "XGBoost & SMOTE";
  else if (week === 9) topic = "Deep Learning & PyTorch";
  else if (week === 10) topic = "PyTorch Training Loops";
  else if (week === 11) topic = "Sequence Models & CNNs";
  else if (week === 12) topic = "Transformers & LoRA";
  else if (week === 13) topic = "Production MLOps & Cloud";

  const computedTitle = dailySyllabusTitles[i - 1] || `Day ${i} Machine Learning Lesson`;
  
  courseData.push(createTemplateDay(i, week, computedTitle, topic));
}
