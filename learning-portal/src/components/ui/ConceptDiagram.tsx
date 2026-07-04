"use client";

import React from "react";

interface ConceptDiagramProps {
  topic: string;
}

export default function ConceptDiagram({ topic }: ConceptDiagramProps) {
  
  if (topic === "Mathematics for ML") {
    // Gradient Descent & convex error slope visualization
    return (
      <div style={{ textAlign: "center", padding: "16px", background: "var(--bg-card)", borderRadius: "12px", border: "1px solid var(--border-color)" }}>
        <span style={{ fontSize: "11px", color: "var(--text-disabled)", display: "block", marginBottom: "12px", fontWeight: "700" }}>GRADIENT DESCENT MINIMIZATION LANDSCAPE</span>
        <svg width="100%" height="120" viewBox="0 0 500 120" fill="none">
          {/* Convex error curve */}
          <path d="M 50,15 A 200,200 0 0,0 250,105 A 200,200 0 0,0 450,15" stroke="var(--border-color)" strokeWidth="2" fill="none" />
          
          {/* Gradient descent step sequence */}
          <circle cx="90" cy="40" r="6" fill="var(--color-red)" />
          <path d="M 90,40 L 140,65" stroke="var(--color-red)" strokeWidth="2" markerEnd="url(#arrow)" />
          
          <circle cx="150" cy="70" r="5" fill="var(--color-amber)" />
          <path d="M 150,70 L 205,92" stroke="var(--color-amber)" strokeWidth="2" />
          
          <circle cx="215" cy="96" r="4" fill="var(--color-emerald)" />
          <path d="M 215,96 L 245,103" stroke="var(--color-emerald)" strokeWidth="2" />
          
          <circle cx="250" cy="105" r="8" fill="var(--color-blue)" />
          <text x="250" y="90" fill="var(--color-blue)" fontSize="9" fontWeight="800" textAnchor="middle">Global Minimum (w*)</text>
          
          {/* Annotations */}
          <text x="130" y="25" fill="var(--text-secondary)" fontSize="9">Calculus: &nabla;L (slope)</text>
          <text x="320" y="75" fill="var(--text-disabled)" fontSize="8">Linear Algebra: weight coordinates (w)</text>

          {/* Marker Definition */}
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--color-red)" />
            </marker>
          </defs>
        </svg>
      </div>
    );
  }

  if (topic === "SQL & Data Engineering") {
    // Sliding window partitioning feature extraction
    return (
      <div style={{ textAlign: "center", padding: "16px", background: "var(--bg-card)", borderRadius: "12px", border: "1px solid var(--border-color)" }}>
        <span style={{ fontSize: "11px", color: "var(--text-disabled)", display: "block", marginBottom: "12px", fontWeight: "700" }}>SQL WINDOW FUNCTION SLIDING AGGREGATOR</span>
        <svg width="100%" height="120" viewBox="0 0 500 120" fill="none">
          {/* Input rows */}
          <rect x="10" y="10" width="80" height="20" rx="4" fill="var(--bg-surface)" stroke="var(--border-color)" />
          <text x="50" y="22" fill="var(--text-muted)" fontSize="8" textAnchor="middle">Row 1: Coles $10</text>
          
          <rect x="10" y="35" width="80" height="20" rx="4" fill="var(--bg-surface)" stroke="var(--border-color)" />
          <text x="50" y="47" fill="var(--text-muted)" fontSize="8" textAnchor="middle">Row 2: Coles $50</text>

          <rect x="10" y="60" width="80" height="20" rx="4" fill="var(--bg-surface)" stroke="var(--border-color)" />
          <text x="50" y="72" fill="var(--text-muted)" fontSize="8" textAnchor="middle">Row 3: Coles $20</text>

          <rect x="10" y="85" width="80" height="20" rx="4" fill="var(--bg-surface)" stroke="var(--border-color)" />
          <text x="50" y="97" fill="var(--text-muted)" fontSize="8" textAnchor="middle">Row 4: Coles $80</text>

          {/* Sliding Window Box */}
          <rect x="5" y="30" width="90" height="55" rx="6" fill="none" stroke="var(--color-cyan)" strokeWidth="2" strokeDasharray="3" />
          <text x="135" y="45" fill="var(--color-cyan)" fontSize="9" fontWeight="800">Sliding Window (ROWS 2)</text>
          <path d="M 95,57 L 200,57" stroke="var(--color-cyan)" strokeWidth="2" />

          {/* Aggregator */}
          <rect x="200" y="35" width="120" height="45" rx="8" fill="var(--bg-surface)" stroke="var(--color-blue)" strokeWidth="2" />
          <text x="260" y="55" fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle">AVG(amount) OVER()</text>
          <text x="260" y="68" fill="var(--color-blue)" fontSize="8" textAnchor="middle">Relational Partitioning</text>
          <path d="M 320,57 L 390,57" stroke="var(--color-blue)" strokeWidth="2" />

          {/* Features Output */}
          <rect x="390" y="35" width="100" height="45" rx="8" fill="var(--bg-surface)" stroke="var(--color-emerald)" strokeWidth="2" />
          <text x="440" y="55" fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle">Feature: $35.00</text>
          <text x="440" y="68" fill="var(--text-disabled)" fontSize="8" textAnchor="middle">(Rolling Spend Avg)</text>
        </svg>
      </div>
    );
  }

  if (topic === "Python Tools & EDA") {
    // Raw Data cleaning and scaling pipeline
    return (
      <div style={{ textAlign: "center", padding: "16px", background: "var(--bg-card)", borderRadius: "12px", border: "1px solid var(--border-color)" }}>
        <span style={{ fontSize: "11px", color: "var(--text-disabled)", display: "block", marginBottom: "12px", fontWeight: "700" }}>DATA WRANGLING & PIPELINE CLEANER</span>
        <svg width="100%" height="120" viewBox="0 0 500 120" fill="none">
          <rect x="10" y="40" width="80" height="40" rx="6" fill="var(--bg-surface)" stroke="var(--color-red)" strokeWidth="2" />
          <text x="50" y="60" fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle">Raw Data (NaNs)</text>
          <path d="M 90,60 L 130,60" stroke="var(--color-red)" strokeWidth="2" />

          <rect x="130" y="40" width="90" height="40" rx="6" fill="var(--bg-surface)" stroke="var(--color-gold)" strokeWidth="2" />
          <text x="175" y="55" fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle">Imputer</text>
          <text x="175" y="68" fill="var(--text-disabled)" fontSize="8" textAnchor="middle">(Median fill)</text>
          <path d="M 220,60 L 260,60" stroke="var(--color-gold)" strokeWidth="2" />

          <rect x="260" y="40" width="100" height="40" rx="6" fill="var(--bg-surface)" stroke="var(--color-purple)" strokeWidth="2" />
          <text x="310" y="55" fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle">Encoder</text>
          <text x="310" y="68" fill="var(--text-disabled)" fontSize="8" textAnchor="middle">(One-Hot columns)</text>
          <path d="M 360,60 L 400,60" stroke="var(--color-purple)" strokeWidth="2" />

          <rect x="400" y="40" width="90" height="40" rx="6" fill="var(--bg-surface)" stroke="var(--color-emerald)" strokeWidth="2" />
          <text x="445" y="55" fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle">StandardScaler</text>
          <text x="445" y="68" fill="var(--text-disabled)" fontSize="8" textAnchor="middle">(Z-Score [0,1])</text>
        </svg>
      </div>
    );
  }

  if (topic === "Machine Learning Paradigms") {
    // Dividing line separating supervised classifications vs unsupervised clusters
    return (
      <div style={{ textAlign: "center", padding: "16px", background: "var(--bg-card)", borderRadius: "12px", border: "1px solid var(--border-color)" }}>
        <span style={{ fontSize: "11px", color: "var(--text-disabled)", display: "block", marginBottom: "12px", fontWeight: "700" }}>SUPERVISED LABELS VS UNSUPERVISED SPATIAL CLUSTERS</span>
        <svg width="100%" height="120" viewBox="0 0 500 120" fill="none">
          {/* Left panel: Supervised */}
          <rect x="10" y="10" width="220" height="100" rx="8" fill="var(--bg-surface)" stroke="var(--color-blue)" strokeWidth="1" />
          <text x="120" y="25" fill="var(--color-blue)" fontSize="9" fontWeight="800" textAnchor="middle">Supervised: Classification</text>
          <circle cx="60" cy="60" r="5" fill="var(--color-red)" />
          <circle cx="80" cy="80" r="5" fill="var(--color-red)" />
          <circle cx="160" cy="50" r="5" fill="var(--color-emerald)" />
          <circle cx="180" cy="70" r="5" fill="var(--color-emerald)" />
          <line x1="120" y1="35" x2="120" y2="100" stroke="var(--color-gold)" strokeWidth="2" strokeDasharray="3" />
          <text x="125" y="45" fill="var(--color-gold)" fontSize="7">Boundary</text>

          {/* Right panel: Unsupervised */}
          <rect x="270" y="10" width="220" height="100" rx="8" fill="var(--bg-surface)" stroke="var(--color-emerald)" strokeWidth="1" />
          <text x="380" y="25" fill="var(--color-emerald)" fontSize="9" fontWeight="800" textAnchor="middle">Unsupervised: Clustering</text>
          <circle cx="310" cy="60" r="5" fill="var(--color-purple)" />
          <circle cx="330" cy="75" r="5" fill="var(--color-purple)" />
          <circle cx="320" cy="45" r="5" fill="var(--color-purple)" />
          <circle cx="320" cy="60" r="15" fill="none" stroke="var(--color-purple)" strokeWidth="1" strokeDasharray="3" />
          
          <circle cx="430" cy="55" r="5" fill="var(--color-blue)" />
          <circle cx="440" cy="70" r="5" fill="var(--color-blue)" />
          <circle cx="420" cy="80" r="5" fill="var(--color-blue)" />
          <circle cx="430" cy="68" r="18" fill="none" stroke="var(--color-blue)" strokeWidth="1" strokeDasharray="3" />
        </svg>
      </div>
    );
  }

  if (topic === "Regression Models") {
    // Sigmoid curve projection mapping linear z outputs to probabilities
    return (
      <div style={{ textAlign: "center", padding: "16px", background: "var(--bg-card)", borderRadius: "12px", border: "1px solid var(--border-color)" }}>
        <span style={{ fontSize: "11px", color: "var(--text-disabled)", display: "block", marginBottom: "12px", fontWeight: "700" }}>LOGISTIC REGRESSION SIGMOID PROJECTION</span>
        <svg width="100%" height="120" viewBox="0 0 500 120" fill="none">
          {/* Coordinates */}
          <line x1="50" y1="10" x2="50" y2="110" stroke="var(--border-color)" />
          <line x1="50" y1="110" x2="450" y2="110" stroke="var(--border-color)" />
          <text x="35" y="15" fill="var(--text-disabled)" fontSize="8">y = 1.0</text>
          <text x="35" y="110" fill="var(--text-disabled)" fontSize="8">y = 0.0</text>

          {/* Sigmoid S Curve */}
          <path d="M 50,105 C 150,105 200,15 450,15" stroke="var(--color-blue)" strokeWidth="3" fill="none" />
          
          {/* Threshold marker */}
          <line x1="50" y1="60" x2="450" y2="60" stroke="var(--color-red)" strokeWidth="1.5" strokeDasharray="3" />
          <text x="410" y="55" fill="var(--color-red)" fontSize="8">Cut-off (Threshold = 0.5)</text>

          <text x="250" y="80" fill="var(--text-secondary)" fontSize="9">z = wᵀx + b (linear mapping)</text>
          <text x="250" y="35" fill="var(--color-blue)" fontSize="10" fontWeight="800">Sigmoid: &sigma;(z) = 1 / (1 + e⁻ᶻ)</text>
        </svg>
      </div>
    );
  }

  if (topic === "Classification Metrics") {
    // Confusion Matrix Grid Layout
    return (
      <div style={{ textAlign: "center", padding: "16px", background: "var(--bg-card)", borderRadius: "12px", border: "1px solid var(--border-color)" }}>
        <span style={{ fontSize: "11px", color: "var(--text-disabled)", display: "block", marginBottom: "12px", fontWeight: "700" }}>CONFUSION MATRIX METRICS ENGINE</span>
        <svg width="100%" height="120" viewBox="0 0 500 120" fill="none">
          {/* Actual vs Predicted headers */}
          <text x="15" y="65" fill="var(--text-disabled)" fontSize="8" transform="rotate(-90 15 65)" textAnchor="middle">ACTUAL CLASS</text>
          <text x="220" y="15" fill="var(--text-disabled)" fontSize="8" textAnchor="middle">PREDICTED CLASS</text>

          {/* Grid boxes */}
          <rect x="120" y="25" width="100" height="40" rx="4" fill="var(--bg-surface)" stroke="var(--color-emerald)" strokeWidth="1.5" />
          <text x="170" y="42" fill="var(--text-primary)" fontSize="9" fontWeight="800" textAnchor="middle">True Positive (TP)</text>
          <text x="170" y="55" fill="var(--color-emerald)" fontSize="8" textAnchor="middle">Scam flagged correctly</text>

          <rect x="225" y="25" width="100" height="40" rx="4" fill="var(--bg-surface)" stroke="var(--color-red)" strokeWidth="1.5" />
          <text x="275" y="42" fill="var(--text-primary)" fontSize="9" fontWeight="800" textAnchor="middle">False Positive (FP)</text>
          <text x="275" y="55" fill="var(--color-red)" fontSize="8" textAnchor="middle">Accidentally locked card</text>

          <rect x="120" y="70" width="100" height="40" rx="4" fill="var(--bg-surface)" stroke="var(--color-red)" strokeWidth="1.5" />
          <text x="170" y="87" fill="var(--text-primary)" fontSize="9" fontWeight="800" textAnchor="middle">False Negative (FN)</text>
          <text x="170" y="100" fill="var(--color-red)" fontSize="8" textAnchor="middle">Missed scam write-off</text>

          <rect x="225" y="70" width="100" height="40" rx="4" fill="var(--bg-surface)" stroke="var(--color-emerald)" strokeWidth="1.5" />
          <text x="275" y="87" fill="var(--text-primary)" fontSize="9" fontWeight="800" textAnchor="middle">True Negative (TN)</text>
          <text x="275" y="100" fill="var(--color-emerald)" fontSize="8" textAnchor="middle">Safe buyer passes</text>

          {/* Formula side panel */}
          <rect x="345" y="25" width="140" height="85" rx="6" fill="var(--bg-surface)" stroke="var(--border-color)" />
          <text x="415" y="45" fill="var(--color-blue)" fontSize="9" fontWeight="800" textAnchor="middle">F1-Score Balance</text>
          <text x="415" y="65" fill="var(--text-primary)" fontSize="10" fontWeight="900" textAnchor="middle">2 * (P * R) / (P + R)</text>
          <text x="415" y="85" fill="var(--text-disabled)" fontSize="8" textAnchor="middle">Harmonic Mean Metrics</text>
        </svg>
      </div>
    );
  }

  if (topic === "Trees & Ensembles") {
    // Random Forest committee voting diagram
    return (
      <div style={{ textAlign: "center", padding: "16px", background: "var(--bg-card)", borderRadius: "12px", border: "1px solid var(--border-color)" }}>
        <span style={{ fontSize: "11px", color: "var(--text-disabled)", display: "block", marginBottom: "12px", fontWeight: "700" }}>RANDOM FOREST BOOTSTRAP COMMITTEE CONSENSUS</span>
        <svg width="100%" height="120" viewBox="0 0 500 120" fill="none">
          {/* Parallel tree flow */}
          <rect x="20" y="35" width="80" height="50" rx="6" fill="var(--bg-surface)" stroke="var(--color-blue)" />
          <text x="60" y="55" fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle">Tree 1 (Bootstrap)</text>
          <text x="60" y="70" fill="var(--color-blue)" fontSize="8" textAnchor="middle">Vote: Approve</text>
          <path d="M 100,60 L 200,60" stroke="var(--color-blue)" strokeWidth="2" />

          <rect x="20" y="90" width="80" height="20" rx="4" fill="var(--bg-surface)" stroke="var(--border-color)" />
          <text x="60" y="102" fill="var(--text-disabled)" fontSize="8" textAnchor="middle">Tree 2 (Vote: Reject)</text>
          <path d="M 100,100 L 200,65" stroke="var(--border-color)" strokeWidth="1.5" />

          <rect x="20" y="5" width="80" height="20" rx="4" fill="var(--bg-surface)" stroke="var(--border-color)" />
          <text x="60" y="17" fill="var(--text-disabled)" fontSize="8" textAnchor="middle">Tree N (Vote: Approve)</text>
          <path d="M 100,15 L 200,55" stroke="var(--border-color)" strokeWidth="1.5" />

          {/* Voting block */}
          <rect x="200" y="35" width="100" height="50" rx="8" fill="var(--bg-surface)" stroke="var(--color-gold)" strokeWidth="2" />
          <text x="250" y="58" fill="var(--text-primary)" fontSize="10" fontWeight="800" textAnchor="middle">Consensus Voter</text>
          <text x="250" y="72" fill="var(--color-gold)" fontSize="8" textAnchor="middle">Majority Rules</text>
          <path d="M 300,60 L 390,60" stroke="var(--color-gold)" strokeWidth="2" />

          {/* Result */}
          <rect x="390" y="40" width="100" height="40" rx="8" fill="var(--bg-surface)" stroke="var(--color-emerald)" strokeWidth="2" />
          <text x="440" y="65" fill="var(--text-primary)" fontSize="10" fontWeight="800" textAnchor="middle">Final: Approved</text>
        </svg>
      </div>
    );
  }

  if (topic === "XGBoost & SMOTE") {
    // Sequential boosting optimization and SMOTE vector interpolations
    return (
      <div style={{ textAlign: "center", padding: "16px", background: "var(--bg-card)", borderRadius: "12px", border: "1px solid var(--border-color)" }}>
        <span style={{ fontSize: "11px", color: "var(--text-disabled)", display: "block", marginBottom: "12px", fontWeight: "700" }}>GRADIENT BOOSTING RESIDUAL SEQUENTIAL CORRECTION</span>
        <svg width="100%" height="120" viewBox="0 0 500 120" fill="none">
          {/* Tree 1 */}
          <rect x="10" y="40" width="80" height="40" rx="6" fill="var(--bg-surface)" stroke="var(--color-blue)" strokeWidth="2" />
          <text x="50" y="58" fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle">Tree 1 fit targets</text>
          <text x="50" y="70" fill="var(--color-blue)" fontSize="8" textAnchor="middle">(Initial Guess)</text>
          <path d="M 90,60 L 140,60" stroke="var(--color-blue)" strokeWidth="2" />

          {/* Residuals */}
          <rect x="140" y="40" width="100" height="40" rx="6" fill="var(--bg-surface)" stroke="var(--color-red)" strokeWidth="2" />
          <text x="190" y="58" fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle">Calculate Residuals</text>
          <text x="190" y="70" fill="var(--color-red)" fontSize="8" textAnchor="middle">y - pred_1 (Errors)</text>
          <path d="M 240,60 L 290,60" stroke="var(--color-red)" strokeWidth="2" />

          {/* Tree 2 */}
          <rect x="290" y="40" width="80" height="40" rx="6" fill="var(--bg-surface)" stroke="var(--color-purple)" strokeWidth="2" />
          <text x="330" y="58" fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle">Tree 2 fit residuals</text>
          <text x="330" y="70" fill="var(--color-purple)" fontSize="8" textAnchor="middle">(Gradient Step)</text>
          <path d="M 370,60 L 420,60" stroke="var(--color-purple)" strokeWidth="2" />

          {/* Scale output */}
          <rect x="420" y="40" width="70" height="40" rx="6" fill="var(--bg-surface)" stroke="var(--color-emerald)" strokeWidth="2" />
          <text x="455" y="58" fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle">Update Model</text>
          <text x="455" y="70" fill="var(--color-emerald)" fontSize="8" textAnchor="middle">F_1 = F_0 + &eta; h_1</text>
        </svg>
      </div>
    );
  }

  if (topic === "Deep Learning & PyTorch" || topic === "PyTorch Training Loops") {
    // Feedforward network layer flow
    return (
      <div style={{ textAlign: "center", padding: "16px", background: "var(--bg-card)", borderRadius: "12px", border: "1px solid var(--border-color)" }}>
        <span style={{ fontSize: "11px", color: "var(--text-disabled)", display: "block", marginBottom: "12px", fontWeight: "700" }}>DEEP LAYER NEURAL CONNECTIONS & ReLU ACTIVATION</span>
        <svg width="100%" height="120" viewBox="0 0 500 120" fill="none">
          {/* Nodes */}
          {/* Input Layer */}
          <circle cx="50" cy="30" r="8" fill="var(--color-blue)" />
          <circle cx="50" cy="60" r="8" fill="var(--color-blue)" />
          <circle cx="50" cy="90" r="8" fill="var(--color-blue)" />
          <text x="50" y="112" fill="var(--color-blue)" fontSize="8" textAnchor="middle">Inputs</text>

          {/* Hidden layer connections */}
          <line x1="58" y1="30" x2="192" y2="40" stroke="var(--border-color)" strokeWidth="1" />
          <line x1="58" y1="30" x2="192" y2="80" stroke="var(--border-color)" strokeWidth="1" />
          <line x1="58" y1="60" x2="192" y2="40" stroke="var(--border-color)" strokeWidth="1" />
          <line x1="58" y1="60" x2="192" y2="80" stroke="var(--border-color)" strokeWidth="1" />
          <line x1="58" y1="90" x2="192" y2="40" stroke="var(--border-color)" strokeWidth="1" />
          <line x1="58" y1="90" x2="192" y2="80" stroke="var(--border-color)" strokeWidth="1" />

          {/* Hidden Layer */}
          <circle cx="200" cy="40" r="8" fill="var(--color-purple)" />
          <circle cx="200" cy="80" r="8" fill="var(--color-purple)" />
          <text x="200" y="112" fill="var(--color-purple)" fontSize="8" textAnchor="middle">Hidden (ReLU)</text>

          {/* Output layer connections */}
          <line x1="208" y1="40" x2="342" y2="60" stroke="var(--border-color)" strokeWidth="1.5" />
          <line x1="208" y1="80" x2="342" y2="60" stroke="var(--border-color)" strokeWidth="1.5" />

          {/* Output Layer */}
          <circle cx="350" cy="60" r="8" fill="var(--color-emerald)" />
          <text x="350" y="85" fill="var(--color-emerald)" fontSize="8" textAnchor="middle">Output (Sigmoid)</text>

          {/* Backpropagation arrow */}
          <path d="M 350,15 L 50,15" stroke="var(--color-red)" strokeWidth="2" strokeDasharray="3" />
          <text x="200" y="10" fill="var(--color-red)" fontSize="9" fontWeight="800" textAnchor="middle">&larr; Backpropagation (Chain Rule Optimizer) &larr;</text>
        </svg>
      </div>
    );
  }

  if (topic === "Sequence Models & CNNs") {
    // LSTM Cell State Conveyor Belt gates flow
    return (
      <div style={{ textAlign: "center", padding: "16px", background: "var(--bg-card)", borderRadius: "12px", border: "1px solid var(--border-color)" }}>
        <span style={{ fontSize: "11px", color: "var(--text-disabled)", display: "block", marginBottom: "12px", fontWeight: "700" }}>LSTM CELL STATE GATES PROCESSOR</span>
        <svg width="100%" height="120" viewBox="0 0 500 120" fill="none">
          {/* Main cell conveyor belt */}
          <line x1="20" y1="30" x2="480" y2="30" stroke="var(--color-cyan)" strokeWidth="3" />
          <text x="250" y="22" fill="var(--color-cyan)" fontSize="8" fontWeight="800" textAnchor="middle">CELL STATE CONVEYOR (C_t-1 &rarr; C_t)</text>

          {/* Forget Gate */}
          <rect x="60" y="55" width="80" height="40" rx="6" fill="var(--bg-surface)" stroke="var(--color-red)" strokeWidth="2" />
          <text x="100" y="73" fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle">Forget Gate (f_t)</text>
          <text x="100" y="85" fill="var(--color-red)" fontSize="8" textAnchor="middle">Erases memory</text>
          <path d="M 100,55 L 100,32" stroke="var(--color-red)" strokeWidth="1.5" />

          {/* Input Gate */}
          <rect x="210" y="55" width="80" height="40" rx="6" fill="var(--bg-surface)" stroke="var(--color-blue)" strokeWidth="2" />
          <text x="250" y="73" fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle">Input Gate (i_t)</text>
          <text x="250" y="85" fill="var(--color-blue)" fontSize="8" textAnchor="middle">Writes details</text>
          <path d="M 250,55 L 250,32" stroke="var(--color-blue)" strokeWidth="1.5" />

          {/* Output Gate */}
          <rect x="360" y="55" width="80" height="40" rx="6" fill="var(--bg-surface)" stroke="var(--color-emerald)" strokeWidth="2" />
          <text x="400" y="73" fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle">Output Gate (o_t)</text>
          <text x="400" y="85" fill="var(--color-emerald)" fontSize="8" textAnchor="middle">Reads output</text>
          <path d="M 400,55 L 400,32" stroke="var(--color-emerald)" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  if (topic === "Transformers & LoRA") {
    // Transformer self-attention block + LoRA low rank factorizations
    return (
      <div style={{ textAlign: "center", padding: "16px", background: "var(--bg-card)", borderRadius: "12px", border: "1px solid var(--border-color)" }}>
        <span style={{ fontSize: "11px", color: "var(--text-disabled)", display: "block", marginBottom: "12px", fontWeight: "700" }}>SELF-ATTENTION & PEFT LORA ADAPTERS</span>
        <svg width="100%" height="120" viewBox="0 0 500 120" fill="none">
          {/* Attention QKV */}
          <rect x="10" y="10" width="220" height="100" rx="8" fill="var(--bg-surface)" stroke="var(--color-blue)" />
          <text x="120" y="25" fill="var(--color-blue)" fontSize="9" fontWeight="800" textAnchor="middle">Self-Attention: softmax(QKᵀ / &radic;d_k)V</text>
          <rect x="25" y="45" width="40" height="30" rx="4" fill="var(--bg-card)" stroke="var(--border-color)" />
          <text x="45" y="64" fill="var(--text-primary)" fontSize="8" textAnchor="middle">Query (Q)</text>
          <rect x="80" y="45" width="40" height="30" rx="4" fill="var(--bg-card)" stroke="var(--border-color)" />
          <text x="100" y="64" fill="var(--text-primary)" fontSize="8" textAnchor="middle">Key (K)</text>
          <rect x="135" y="45" width="40" height="30" rx="4" fill="var(--bg-card)" stroke="var(--border-color)" />
          <text x="155" y="64" fill="var(--text-primary)" fontSize="8" textAnchor="middle">Value (V)</text>

          {/* LoRA */}
          <rect x="270" y="10" width="220" height="100" rx="8" fill="var(--bg-surface)" stroke="var(--color-purple)" />
          <text x="380" y="25" fill="var(--color-purple)" fontSize="9" fontWeight="800" textAnchor="middle">PEFT: Low-Rank Adapter (LoRA)</text>
          <rect x="285" y="45" width="50" height="50" rx="4" fill="var(--bg-card)" stroke="var(--border-color)" />
          <text x="310" y="73" fill="var(--text-muted)" fontSize="8" textAnchor="middle">Base W₀<br/>(Frozen)</text>
          <text x="345" y="73" fill="var(--text-primary)" fontSize="10" fontWeight="900">+</text>
          <rect x="365" y="45" width="20" height="50" rx="2" fill="var(--bg-card)" stroke="var(--color-gold)" />
          <text x="375" y="73" fill="var(--color-gold)" fontSize="8" textAnchor="middle">A</text>
          <text x="395" y="73" fill="var(--text-primary)" fontSize="8">x</text>
          <rect x="415" y="60" width="50" height="20" rx="2" fill="var(--bg-card)" stroke="var(--color-gold)" />
          <text x="440" y="72" fill="var(--color-gold)" fontSize="8" textAnchor="middle">B</text>
        </svg>
      </div>
    );
  }

  if (topic === "Production MLOps & Cloud") {
    // Docker containerized FastAPI endpoint with PII scrubbing in cloud subnets
    return (
      <div style={{ textAlign: "center", padding: "16px", background: "var(--bg-card)", borderRadius: "12px", border: "1px solid var(--border-color)" }}>
        <span style={{ fontSize: "11px", color: "var(--text-disabled)", display: "block", marginBottom: "12px", fontWeight: "700" }}>SECURE CONTAINERIZED MLOps CLOUD PIPELINE</span>
        <svg width="100%" height="120" viewBox="0 0 500 120" fill="none">
          {/* Private VPC Subnet border */}
          <rect x="5" y="5" width="490" height="110" rx="10" fill="none" stroke="var(--border-color)" strokeWidth="1" strokeDasharray="3" />
          <text x="250" y="16" fill="var(--text-disabled)" fontSize="8" textAnchor="middle">SECURE CLOUD SUBNET (APRA CPS 234 COMPLIANT VPC)</text>

          {/* Client */}
          <rect x="15" y="35" width="70" height="40" rx="6" fill="var(--bg-surface)" stroke="var(--color-blue)" />
          <text x="50" y="58" fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle">Client API</text>
          <path d="M 85,55 L 130,55" stroke="var(--color-blue)" strokeWidth="2" />

          {/* PII Redactor */}
          <rect x="130" y="35" width="100" height="40" rx="6" fill="var(--bg-surface)" stroke="var(--color-gold)" />
          <text x="180" y="53" fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle">PII Redactor</text>
          <text x="180" y="67" fill="var(--color-gold)" fontSize="8" textAnchor="middle">(Microsoft Presidio)</text>
          <path d="M 230,55 L 280,55" stroke="var(--color-gold)" strokeWidth="2" />

          {/* Docker Container */}
          <rect x="280" y="30" width="200" height="60" rx="8" fill="var(--bg-surface)" stroke="var(--color-purple)" strokeWidth="2" />
          <text x="380" y="45" fill="var(--color-purple)" fontSize="8" fontWeight="800" textAnchor="middle">DOCKER CONTAINER (FastAPI)</text>
          <rect x="295" y="55" width="80" height="25" rx="4" fill="var(--bg-card)" stroke="var(--border-color)" />
          <text x="335" y="70" fill="var(--text-primary)" fontSize="8" textAnchor="middle">XGBoost model</text>
          <rect x="390" y="55" width="80" height="25" rx="4" fill="var(--bg-card)" stroke="var(--border-color)" />
          <text x="430" y="70" fill="var(--text-primary)" fontSize="8" textAnchor="middle">Compliance Audit</text>
        </svg>
      </div>
    );
  }

  // Fallback default diagram
  return (
    <div style={{ textAlign: "center", padding: "16px", background: "var(--bg-card)", borderRadius: "12px", border: "1px solid var(--border-color)" }}>
      <span style={{ fontSize: "11px", color: "var(--text-disabled)", display: "block", marginBottom: "12px", fontWeight: "700" }}>CONCEPT PIPELINE VISUALIZATION</span>
      <svg width="100%" height="120" viewBox="0 0 500 120" fill="none">
        <rect x="20" y="40" width="100" height="40" rx="8" fill="var(--bg-surface)" stroke="var(--border-color)" strokeWidth="2" />
        <text x="70" y="64" fill="var(--text-primary)" fontSize="10" fontWeight="700" textAnchor="middle">Input data</text>
        
        <path d="M120 60 L200 60" stroke="var(--border-color)" strokeWidth="2" strokeDasharray="4" />
        
        <rect x="200" y="20" width="120" height="80" rx="12" fill="var(--bg-surface)" stroke="var(--color-blue)" strokeWidth="2" />
        <text x="260" y="55" fill="var(--color-blue)" fontSize="11" fontWeight="800" textAnchor="middle">ML Algorithm</text>
        <text x="260" y="70" fill="var(--text-disabled)" fontSize="8" textAnchor="middle">({topic})</text>
        
        <path d="M320 60 L400 60" stroke="var(--color-blue)" strokeWidth="2" />

        <rect x="400" y="40" width="80" height="40" rx="8" fill="var(--bg-surface)" stroke="var(--border-color)" strokeWidth="2" />
        <text x="440" y="64" fill="var(--text-primary)" fontSize="10" fontWeight="700" textAnchor="middle">Output Matrix</text>
      </svg>
    </div>
  );
}
