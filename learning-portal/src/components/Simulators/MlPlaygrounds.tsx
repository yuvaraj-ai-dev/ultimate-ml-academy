"use client";

import React, { useState, useEffect } from "react";
import { Play, RotateCcw, AlertCircle, TrendingUp, Check, Settings, ShieldAlert, Cpu } from "lucide-react";

interface SimulatorProps {
  topic: string;
}

export default function MlPlaygrounds({ topic }: SimulatorProps) {
  if (topic === "Mathematics for ML" || topic === "Regression Models") {
    return <GradientDescentSim />;
  }
  if (topic === "SQL & Data Engineering") {
    return <SqlWindowSim />;
  }
  if (topic === "Python Tools & EDA") {
    return <DataPreprocessingSim />;
  }
  if (topic === "Machine Learning Paradigms") {
    return <ParadigmClassifierSim />;
  }
  if (topic === "Classification Metrics") {
    return <ThresholdSolverSim />;
  }
  if (topic === "Trees & Ensembles") {
    return <DecisionTreeSplitSim />;
  }
  if (topic === "XGBoost & SMOTE") {
    return <SmoteSynthesizerSim />;
  }
  if (topic === "Deep Learning & PyTorch" || topic === "PyTorch Training Loops") {
    return <NeuralNetActivationSim />;
  }
  if (topic === "Sequence Models & CNNs") {
    return <LstmGateSim />;
  }

  return (
    <div style={{ textAlign: "center", padding: "20px", color: "var(--text-disabled)" }}>
      Interactive simulator configured for {topic}. Run assignments locally in Python to build your model checkpoints.
    </div>
  );
}

// 1. GRADIENT DESCENT SIMULATOR
function GradientDescentSim() {
  const [learningRate, setLearningRate] = useState(0.1);
  const [w, setW] = useState(2.0); // Weight parameter
  const [steps, setSteps] = useState<number[]>([]);
  const targetW = 0.5; // True parameter minimizing loss

  const runStep = () => {
    // Loss = (w - targetW)^2 -> gradient = 2 * (w - targetW)
    const gradient = 2 * (w - targetW);
    const newW = w - learningRate * gradient;
    setW(newW);
    setSteps(prev => [...prev, newW]);
  };

  const resetSim = () => {
    setW(2.0);
    setSteps([]);
  };

  return (
    <div style={{ background: "rgba(255,255,255,0.01)", border: "1px solid var(--border-color)", padding: "20px", borderRadius: "12px" }}>
      <span style={{ fontSize: "11px", color: "var(--color-blue)", fontWeight: "800", textTransform: "uppercase", letterSpacing: "1px", display: "block", marginBottom: "12px" }}>
        📉 GRADIENT DESCENT ITERATIVE VISUALIZER
      </span>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", alignItems: "center" }}>
        <div>
          <label style={{ fontSize: "12px", display: "block", marginBottom: "8px", color: "var(--text-secondary)" }}>
            Learning Rate (&eta;): <strong>{learningRate}</strong>
          </label>
          <input 
            type="range" min="0.01" max="0.9" step="0.05" value={learningRate} 
            onChange={(e) => setLearningRate(parseFloat(e.target.value))}
            style={{ width: "100%", marginBottom: "16px" }}
          />

          <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
            <button onClick={runStep} style={{ flex: 1, padding: "8px 12px", background: "var(--color-blue)", border: "none", color: "#fff", borderRadius: "6px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", fontSize: "12px", fontWeight: "700" }}>
              <Play style={{ width: "12px" }} /> Take Gradient Step
            </button>
            <button onClick={resetSim} style={{ padding: "8px 12px", background: "transparent", border: "1px solid var(--border-color)", color: "var(--text-primary)", borderRadius: "6px", cursor: "pointer" }}>
              <RotateCcw style={{ width: "12px" }} />
            </button>
          </div>

          <div style={{ fontSize: "11px", color: "var(--text-disabled)" }}>
            Current weight: <span style={{ color: "var(--color-blue)", fontWeight: "700" }}>{w.toFixed(4)}</span> (Target: {targetW})
          </div>
        </div>

        <div style={{ background: "rgba(0,0,0,0.2)", height: "140px", borderRadius: "8px", padding: "10px", display: "flex", flexDirection: "column", justifyContent: "flex-end", overflow: "hidden", border: "1px solid var(--border-color)" }}>
          <span style={{ fontSize: "9px", color: "var(--text-disabled)", alignSelf: "flex-start", marginBottom: "auto" }}>LOSS SLOPE MINIMIZATION</span>
          <div style={{ display: "flex", alignItems: "flex-end", height: "80px", gap: "4px" }}>
            {steps.map((val, idx) => {
              const loss = Math.pow(val - targetW, 2);
              const heightPct = Math.min(100, Math.max(10, loss * 40));
              return (
                <div key={idx} style={{ flex: 1, background: "var(--color-blue)", height: `${heightPct}%`, borderRadius: "2px 2px 0 0", transition: "height 0.3s ease" }} title={`Step ${idx+1}: Loss=${loss.toFixed(4)}`} />
              );
            })}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "8px", color: "var(--text-disabled)", marginTop: "4px" }}>
            <span>Start</span>
            <span>Convergence Valley</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. SQL WINDOW FUNCTION VISUALIZER
function SqlWindowSim() {
  const [activeRow, setActiveRow] = useState(0);
  const rows = [
    { date: "2026-07-01", amount: 100, merchant: "Coles" },
    { date: "2026-07-02", amount: 250, merchant: "Woolworths" },
    { date: "2026-07-03", amount: 50, merchant: "Uber" },
    { date: "2026-07-04", amount: 500, merchant: "Apple Store" },
    { date: "2026-07-05", amount: 120, merchant: "Netflix" }
  ];

  // Calculate rolling values
  const getWindowStats = (idx: number) => {
    const subset = rows.slice(Math.max(0, idx - 2), idx + 1);
    const sum = subset.reduce((acc, row) => acc + row.amount, 0);
    const avg = sum / subset.length;
    const lag = idx > 0 ? rows[idx - 1].amount : null;
    return { avg, lag };
  };

  const stats = getWindowStats(activeRow);

  return (
    <div style={{ background: "rgba(255,255,255,0.01)", border: "1px solid var(--border-color)", padding: "20px", borderRadius: "12px" }}>
      <span style={{ fontSize: "11px", color: "var(--color-cyan)", fontWeight: "800", textTransform: "uppercase", letterSpacing: "1px", display: "block", marginBottom: "12px" }}>
        🔲 SQL WINDOW OVER() PARTITION SLIDER
      </span>
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "20px" }}>
        <div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border-color)", color: "var(--text-disabled)", textAlign: "left" }}>
                <th style={{ padding: "6px" }}>SLIDE</th>
                <th style={{ padding: "6px" }}>Date</th>
                <th style={{ padding: "6px" }}>Amount</th>
                <th style={{ padding: "6px" }}>Merchant</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => {
                const isSelected = activeRow === idx;
                const isInWindow = idx >= activeRow - 2 && idx <= activeRow;
                return (
                  <tr key={idx} style={{ 
                    background: isSelected ? "rgba(79, 140, 255, 0.1)" : isInWindow ? "rgba(16, 185, 129, 0.03)" : "transparent",
                    borderLeft: isSelected ? "3px solid var(--color-blue)" : isInWindow ? "3px solid var(--color-emerald)" : "3px solid transparent",
                    borderBottom: "1px solid var(--border-color)",
                    transition: "var(--transition-smooth)"
                  }}>
                    <td style={{ padding: "6px" }}>
                      <input type="radio" checked={isSelected} onChange={() => setActiveRow(idx)} />
                    </td>
                    <td style={{ padding: "6px" }}>{row.date}</td>
                    <td style={{ padding: "6px" }}>${row.amount}</td>
                    <td style={{ padding: "6px" }}>{row.merchant}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div className="glass" style={{ padding: "12px", background: "var(--bg-card)", borderRadius: "8px" }}>
            <span style={{ fontSize: "9px", color: "var(--text-disabled)", display: "block" }}>SQL WINDOW CONFIG</span>
            <code style={{ fontSize: "9px", color: "var(--color-gold)", display: "block", marginTop: "4px" }}>
              AVG(amount) OVER(<br/>
              &nbsp;&nbsp;ORDER BY date<br/>
              &nbsp;&nbsp;ROWS BETWEEN 2 PRECEDING AND CURRENT ROW<br/>
              )
            </code>
          </div>

          <div className="glass" style={{ padding: "12px", background: "var(--bg-card)", borderRadius: "8px" }}>
            <span style={{ fontSize: "9px", color: "var(--text-disabled)", display: "block" }}>COMPUTED ROLLING AVG</span>
            <span style={{ fontSize: "16px", fontWeight: "800", color: "var(--color-emerald)", display: "block", marginTop: "4px" }}>
              ${stats.avg.toFixed(2)}
            </span>
          </div>

          <div className="glass" style={{ padding: "12px", background: "var(--bg-card)", borderRadius: "8px" }}>
            <span style={{ fontSize: "9px", color: "var(--text-disabled)", display: "block" }}>LAG(amount, 1) VALUE</span>
            <span style={{ fontSize: "16px", fontWeight: "800", color: "var(--color-blue)", display: "block", marginTop: "4px" }}>
              {stats.lag !== null ? `$${stats.lag}` : "NULL"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. DATA PREPROCESSING SIMULATOR
function DataPreprocessingSim() {
  const [imputeStrategy, setImputeStrategy] = useState<"none" | "zero" | "median">("none");
  const [scaleStrategy, setScaleStrategy] = useState<"none" | "minmax" | "standard">("none");

  const rawData = [
    { name: "John", age: 30, balance: 5000 },
    { name: "Jane", age: 25, balance: 12000 },
    { name: "Bob", age: null, balance: 1000 },
    { name: "Alice", age: 40, balance: null },
  ];

  const processedData = rawData.map(row => {
    let age = row.age;
    let balance = row.balance;

    // 1. Imputation
    if (age === null) {
      if (imputeStrategy === "zero") age = 0;
      else if (imputeStrategy === "median") age = 30; // median of 30, 25, 40 is 30
    }
    if (balance === null) {
      if (imputeStrategy === "zero") balance = 0;
      else if (imputeStrategy === "median") balance = 5000; // median of 5k, 12k, 1k is 5k
    }

    // 2. Scaling (simulated values for visual representation)
    let scaledAge: string | number = age === null ? "NaN" : age;
    let scaledBal: string | number = balance === null ? "NaN" : balance;

    if (age !== null && balance !== null) {
      if (scaleStrategy === "minmax") {
        // minmax age: [0, 1] range based on bounds 25 and 40
        scaledAge = ((age - 25) / (40 - 25)).toFixed(2);
        // minmax balance: bounds 1k and 12k
        scaledBal = ((balance - 1000) / (12000 - 1000)).toFixed(2);
      } else if (scaleStrategy === "standard") {
        // standard age: mean 31.6, std 6.2
        scaledAge = ((age - 31.6) / 6.2).toFixed(2);
        // standard balance: mean 6000, std 4545
        scaledBal = ((balance - 6000) / 4545).toFixed(2);
      }
    }

    return { name: row.name, age: scaledAge, balance: scaledBal };
  });

  return (
    <div style={{ background: "rgba(255,255,255,0.01)", border: "1px solid var(--border-color)", padding: "20px", borderRadius: "12px" }}>
      <span style={{ fontSize: "11px", color: "var(--color-gold)", fontWeight: "800", textTransform: "uppercase", letterSpacing: "1px", display: "block", marginBottom: "12px" }}>
        ⚡ PIPELINE PREPROCESSING CALCULATOR
      </span>
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "20px", alignItems: "center" }}>
        <div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border-color)", color: "var(--text-disabled)", textAlign: "left" }}>
                <th style={{ padding: "6px" }}>Name</th>
                <th style={{ padding: "6px" }}>Age</th>
                <th style={{ padding: "6px" }}>Balance</th>
              </tr>
            </thead>
            <tbody>
              {processedData.map((row, idx) => (
                <tr key={idx} style={{ borderBottom: "1px solid var(--border-color)" }}>
                  <td style={{ padding: "6px", fontWeight: "700" }}>{row.name}</td>
                  <td style={{ padding: "6px", color: row.age === "NaN" ? "var(--color-red)" : "var(--text-primary)" }}>{row.age}</td>
                  <td style={{ padding: "6px", color: row.balance === "NaN" ? "var(--color-red)" : "var(--text-primary)" }}>{row.balance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div>
            <label style={{ fontSize: "10px", display: "block", marginBottom: "4px", color: "var(--text-disabled)", fontWeight: "700" }}>1. IMPUTATION (NaNs)</label>
            <select value={imputeStrategy} onChange={(e) => setImputeStrategy(e.target.value as any)} style={{ width: "100%", padding: "8px", background: "var(--bg-card)", border: "1px solid var(--border-color)", color: "#fff", borderRadius: "6px" }}>
              <option value="none">Keep NaNs (Fail on Model)</option>
              <option value="zero">Fill with Zero (0)</option>
              <option value="median">Fill with Group Median</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: "10px", display: "block", marginBottom: "4px", color: "var(--text-disabled)", fontWeight: "700" }}>2. FEATURE SCALING</label>
            <select value={scaleStrategy} onChange={(e) => setScaleStrategy(e.target.value as any)} style={{ width: "100%", padding: "8px", background: "var(--bg-card)", border: "1px solid var(--border-color)", color: "#fff", borderRadius: "6px" }}>
              <option value="none">Raw Scales (Balances Dominate)</option>
              <option value="minmax">MinMaxScaler [0, 1]</option>
              <option value="standard">StandardScaler (Z-Score)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

// 4. PARADIGM CLASSIFIER SIMULATOR
function ParadigmClassifierSim() {
  const [paradigm, setParadigm] = useState<"supervised" | "unsupervised">("supervised");

  return (
    <div style={{ background: "rgba(255,255,255,0.01)", border: "1px solid var(--border-color)", padding: "20px", borderRadius: "12px" }}>
      <span style={{ fontSize: "11px", color: "var(--color-emerald)", fontWeight: "800", textTransform: "uppercase", letterSpacing: "1px", display: "block", marginBottom: "12px" }}>
        🧩 MACHINE LEARNING PARADIGM COMPARATOR
      </span>
      <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
        <button onClick={() => setParadigm("supervised")} style={{ flex: 1, padding: "8px", background: paradigm === "supervised" ? "var(--color-blue)" : "transparent", border: "1px solid var(--border-color)", color: "#fff", borderRadius: "6px", cursor: "pointer", fontSize: "11px", fontWeight: "700" }}>
          Supervised Class Boundaries
        </button>
        <button onClick={() => setParadigm("unsupervised")} style={{ flex: 1, padding: "8px", background: paradigm === "unsupervised" ? "var(--color-emerald)" : "transparent", border: "1px solid var(--border-color)", color: "#fff", borderRadius: "6px", cursor: "pointer", fontSize: "11px", fontWeight: "700" }}>
          Unsupervised Centroid Clusters
        </button>
      </div>

      <div style={{ background: "rgba(0,0,0,0.3)", height: "140px", border: "1px solid var(--border-color)", borderRadius: "8px", position: "relative", overflow: "hidden" }}>
        {/* Plotting points */}
        <div style={{ position: "absolute", left: "20%", top: "30%", width: "8px", height: "8px", borderRadius: "50%", background: paradigm === "supervised" ? "var(--color-red)" : "var(--color-purple)" }} />
        <div style={{ position: "absolute", left: "25%", top: "45%", width: "8px", height: "8px", borderRadius: "50%", background: paradigm === "supervised" ? "var(--color-red)" : "var(--color-purple)" }} />
        <div style={{ position: "absolute", left: "15%", top: "60%", width: "8px", height: "8px", borderRadius: "50%", background: paradigm === "supervised" ? "var(--color-red)" : "var(--color-purple)" }} />

        <div style={{ position: "absolute", left: "75%", top: "40%", width: "8px", height: "8px", borderRadius: "50%", background: paradigm === "supervised" ? "var(--color-emerald)" : "var(--color-blue)" }} />
        <div style={{ position: "absolute", left: "80%", top: "65%", width: "8px", height: "8px", borderRadius: "50%", background: paradigm === "supervised" ? "var(--color-emerald)" : "var(--color-blue)" }} />
        <div style={{ position: "absolute", left: "70%", top: "70%", width: "8px", height: "8px", borderRadius: "50%", background: paradigm === "supervised" ? "var(--color-emerald)" : "var(--color-blue)" }} />

        {paradigm === "supervised" ? (
          <>
            {/* Supervised dividing line */}
            <div style={{ position: "absolute", left: "50%", top: "0", bottom: "0", width: "2px", background: "var(--color-gold)", boxShadow: "0 0 8px var(--color-gold)" }} />
            <span style={{ position: "absolute", left: "53%", top: "10px", fontSize: "8px", color: "var(--color-gold)" }}>DECISION HYPERPLANE (Boundary)</span>
            <span style={{ position: "absolute", left: "10px", bottom: "10px", fontSize: "9px", color: "var(--color-red)" }}>Class A: Default Risk</span>
            <span style={{ position: "absolute", right: "10px", bottom: "10px", fontSize: "9px", color: "var(--color-emerald)" }}>Class B: Approved</span>
          </>
        ) : (
          <>
            {/* Unsupervised centroid targets */}
            <div style={{ position: "absolute", left: "20%", top: "45%", width: "16px", height: "16px", border: "2px solid #fff", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "8px", fontWeight: "900", transform: "translate(-4px, -4px)", color: "#fff" }}>x</div>
            <div style={{ position: "absolute", left: "75%", top: "58%", width: "16px", height: "16px", border: "2px solid #fff", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "8px", fontWeight: "900", transform: "translate(-4px, -4px)", color: "#fff" }}>x</div>
            <span style={{ position: "absolute", left: "25px", top: "55px", fontSize: "8px", color: "#fff" }}>Centroid 1</span>
            <span style={{ position: "absolute", left: "80px", top: "70px", fontSize: "8px", color: "#fff" }}>Centroid 2</span>
            <span style={{ position: "absolute", left: "10px", bottom: "10px", fontSize: "9px", color: "var(--text-disabled)" }}>Groups transactions by geographic spatial distances without labels.</span>
          </>
        )}
      </div>
    </div>
  );
}

// 5. THRESHOLD DECISION SOLVER
function ThresholdSolverSim() {
  const [threshold, setThreshold] = useState(0.5);

  // Simulated validation test values (e.g. 100 applications: 20 defaults, 80 approves)
  const defaultData = [
    { risk: 0.1, actual: 0 }, { risk: 0.15, actual: 0 }, { risk: 0.2, actual: 0 }, { risk: 0.25, actual: 0 },
    { risk: 0.3, actual: 0 }, { risk: 0.35, actual: 0 }, { risk: 0.4, actual: 0 }, { risk: 0.45, actual: 1 },
    { risk: 0.52, actual: 0 }, { risk: 0.58, actual: 1 }, { risk: 0.65, actual: 1 }, { risk: 0.72, actual: 1 },
    { risk: 0.81, actual: 1 }, { risk: 0.88, actual: 1 }, { risk: 0.92, actual: 1 }, { risk: 0.95, actual: 1 }
  ];

  let tp = 0, fp = 0, tn = 0, fn = 0;
  defaultData.forEach(row => {
    const pred = row.risk >= threshold ? 1 : 0;
    if (pred === 1 && row.actual === 1) tp++;
    else if (pred === 1 && row.actual === 0) fp++;
    else if (pred === 0 && row.actual === 0) tn++;
    else if (pred === 0 && row.actual === 1) fn++;
  });

  const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
  const recall = tp + fn > 0 ? tp / (tp + fn) : 0;

  // Cost calculation: Default default loss is $5,000. Customer friction (FP) is $200.
  const totalCost = fn * 5000 + fp * 200;

  return (
    <div style={{ background: "rgba(255,255,255,0.01)", border: "1px solid var(--border-color)", padding: "20px", borderRadius: "12px" }}>
      <span style={{ fontSize: "11px", color: "var(--color-red)", fontWeight: "800", textTransform: "uppercase", letterSpacing: "1px", display: "block", marginBottom: "12px" }}>
        🎯 CLASSIFICATION RISK THRESHOLD CALCULATOR
      </span>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <div>
          <label style={{ fontSize: "12px", display: "block", marginBottom: "8px", color: "var(--text-secondary)" }}>
            Decision Threshold: <strong>{threshold.toFixed(2)}</strong>
          </label>
          <input 
            type="range" min="0.05" max="0.95" step="0.05" value={threshold} 
            onChange={(e) => setThreshold(parseFloat(e.target.value))}
            style={{ width: "100%", marginBottom: "16px" }}
          />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", fontSize: "11px" }}>
            <div className="glass" style={{ padding: "8px", background: "var(--bg-card)" }}>
              <span>Precision: <strong>{(precision * 100).toFixed(0)}%</strong></span>
            </div>
            <div className="glass" style={{ padding: "8px", background: "var(--bg-card)" }}>
              <span>Recall: <strong>{(recall * 100).toFixed(0)}%</strong></span>
            </div>
          </div>

          <div style={{ marginTop: "12px", padding: "10px", background: "rgba(239, 68, 68, 0.05)", borderLeft: "3px solid var(--color-red)", borderRadius: "0 6px 6px 0" }}>
            <span style={{ fontSize: "10px", color: "var(--color-red)", fontWeight: "700", display: "block" }}>BUSINESS IMPACT COST</span>
            <span style={{ fontSize: "15px", fontWeight: "900", color: "#fff", display: "block" }}>${totalCost.toLocaleString()}</span>
            <span style={{ fontSize: "8px", color: "var(--text-disabled)", display: "block" }}>(FN Loss: $5k, FP friction: $200)</span>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px", background: "rgba(0,0,0,0.2)", padding: "10px", borderRadius: "8px", border: "1px solid var(--border-color)" }}>
          <div style={{ borderBottom: "1px solid var(--border-color)", borderRight: "1px solid var(--border-color)", padding: "6px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
            <span style={{ fontSize: "8px", color: "var(--text-disabled)" }}>TRUE POSITIVE (TP)</span>
            <span style={{ fontSize: "16px", fontWeight: "800", color: "var(--color-emerald)" }}>{tp}</span>
          </div>
          <div style={{ borderBottom: "1px solid var(--border-color)", padding: "6px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
            <span style={{ fontSize: "8px", color: "var(--text-disabled)" }}>FALSE POSITIVE (FP)</span>
            <span style={{ fontSize: "16px", fontWeight: "800", color: "var(--color-red)" }}>{fp}</span>
          </div>
          <div style={{ borderRight: "1px solid var(--border-color)", padding: "6px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
            <span style={{ fontSize: "8px", color: "var(--text-disabled)" }}>FALSE NEGATIVE (FN)</span>
            <span style={{ fontSize: "16px", fontWeight: "800", color: "var(--color-red)" }}>{fn}</span>
          </div>
          <div style={{ padding: "6px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
            <span style={{ fontSize: "8px", color: "var(--text-disabled)" }}>TRUE NEGATIVE (TN)</span>
            <span style={{ fontSize: "16px", fontWeight: "800", color: "var(--color-emerald)" }}>{tn}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 6. DECISION TREE SPLIT SIMULATOR
function DecisionTreeSplitSim() {
  const [splitThreshold, setSplitThreshold] = useState(50); // Income split threshold

  const data = [
    { income: 20, default: 1 }, { income: 30, default: 1 }, { income: 45, default: 1 },
    { income: 60, default: 0 }, { income: 80, default: 0 }, { income: 100, default: 0 }
  ];

  // Calculate Gini Impurity
  const getGini = (left: typeof data, right: typeof data) => {
    const calc = (set: typeof data) => {
      if (set.length === 0) return 0;
      const pos = set.filter(x => x.default === 1).length / set.length;
      const neg = 1 - pos;
      return 1 - (pos * pos + neg * neg);
    };
    const total = left.length + right.length;
    return (left.length / total) * calc(left) + (right.length / total) * calc(right);
  };

  const left = data.filter(x => x.income <= splitThreshold);
  const right = data.filter(x => x.income > splitThreshold);
  const gini = getGini(left, right);

  return (
    <div style={{ background: "rgba(255,255,255,0.01)", border: "1px solid var(--border-color)", padding: "20px", borderRadius: "12px" }}>
      <span style={{ fontSize: "11px", color: "var(--color-emerald)", fontWeight: "800", textTransform: "uppercase", letterSpacing: "1px", display: "block", marginBottom: "12px" }}>
        🌳 DECISION TREE FEATURE SPLITTING SLIDER
      </span>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <div>
          <label style={{ fontSize: "12px", display: "block", marginBottom: "8px", color: "var(--text-secondary)" }}>
            Splitting Threshold (Income): <strong>${splitThreshold}k</strong>
          </label>
          <input 
            type="range" min="25" max="90" step="5" value={splitThreshold} 
            onChange={(e) => setSplitThreshold(parseInt(e.target.value))}
            style={{ width: "100%", marginBottom: "16px" }}
          />

          <div style={{ fontSize: "11px", color: "var(--text-disabled)" }}>
            Left Node Count: <strong style={{ color: "var(--color-blue)" }}>{left.length}</strong> | Right Node Count: <strong style={{ color: "var(--color-emerald)" }}>{right.length}</strong>
          </div>
        </div>

        <div className="glass" style={{ padding: "16px", background: "var(--bg-card)", borderRadius: "8px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <span style={{ fontSize: "9px", color: "var(--text-disabled)" }}>COMPUTED SPLIT IMPURITY</span>
          <span style={{ fontSize: "20px", fontWeight: "900", color: gini === 0 ? "var(--color-emerald)" : "var(--color-gold)", marginTop: "4px", display: "block" }}>
            Gini: {gini.toFixed(3)}
          </span>
          <span style={{ fontSize: "8px", color: "var(--text-disabled)", display: "block" }}>
            {gini === 0 ? "🎉 Pure Split Achieved!" : "Adjust the split to drive impurity to 0."}
          </span>
        </div>
      </div>
    </div>
  );
}

// 7. SMOTE SYNTHESIZER SIMULATOR
function SmoteSynthesizerSim() {
  const [points, setPoints] = useState<{ x: number; y: number; synthetic: boolean }[]>([
    { x: 30, y: 40, synthetic: false },
    { x: 40, y: 30, synthetic: false },
    { x: 35, y: 55, synthetic: false }
  ]);

  const addSyntheticPoint = () => {
    // Pick random neighbor lines to interpolate
    if (points.length < 2) return;
    const p1 = points[0];
    const p2 = points[1];
    const lambda = Math.random();
    const newX = p1.x + lambda * (p2.x - p1.x);
    const newY = p1.y + lambda * (p2.y - p1.y);
    setPoints(prev => [...prev, { x: newX, y: newY, synthetic: true }]);
  };

  return (
    <div style={{ background: "rgba(255,255,255,0.01)", border: "1px solid var(--border-color)", padding: "20px", borderRadius: "12px" }}>
      <span style={{ fontSize: "11px", color: "var(--color-amber)", fontWeight: "800", textTransform: "uppercase", letterSpacing: "1px", display: "block", marginBottom: "12px" }}>
        🧬 SMOTE NEIGHBOR SYNTHESIZER
      </span>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", alignItems: "center" }}>
        <div>
          <button onClick={addSyntheticPoint} style={{ width: "100%", padding: "10px", background: "var(--color-amber)", border: "none", color: "#000", borderRadius: "6px", cursor: "pointer", fontWeight: "800", fontSize: "11px", marginBottom: "12px" }}>
            Interpolate SMOTE Point
          </button>
          <button onClick={() => setPoints(points.slice(0, 3))} style={{ width: "100%", padding: "6px", background: "transparent", border: "1px solid var(--border-color)", color: "#fff", borderRadius: "6px", cursor: "pointer", fontSize: "10px" }}>
            Reset Points
          </button>
        </div>

        <div style={{ background: "rgba(0,0,0,0.3)", height: "130px", border: "1px solid var(--border-color)", borderRadius: "8px", position: "relative" }}>
          {points.map((p, idx) => (
            <div key={idx} style={{ 
              position: "absolute", 
              left: `${p.x}%`, 
              top: `${p.y}%`, 
              width: "10px", 
              height: "10px", 
              borderRadius: "50%", 
              background: p.synthetic ? "var(--color-amber)" : "var(--color-blue)",
              transform: "translate(-5px, -5px)",
              boxShadow: p.synthetic ? "0 0 8px var(--color-amber)" : "none",
              transition: "all 0.5s ease"
            }} 
            title={p.synthetic ? "Synthetic SMOTE Point" : "Original Minority Point"}
            />
          ))}
          <span style={{ position: "absolute", right: "10px", bottom: "10px", fontSize: "8px", color: "var(--text-disabled)" }}>
            Blue: Real | Amber: Synthesized
          </span>
        </div>
      </div>
    </div>
  );
}

// 8. NEURAL NETWORK ACTIVATION VISUALIZER
function NeuralNetActivationSim() {
  const [x1, setX1] = useState(0.8);
  const [w, setW] = useState(1.5);
  const bias = -0.5;

  const preActivation = x1 * w + bias;
  const activated = Math.max(0, preActivation); // ReLU

  return (
    <div style={{ background: "rgba(255,255,255,0.01)", border: "1px solid var(--border-color)", padding: "20px", borderRadius: "12px" }}>
      <span style={{ fontSize: "11px", color: "var(--color-purple)", fontWeight: "800", textTransform: "uppercase", letterSpacing: "1px", display: "block", marginBottom: "12px" }}>
        🧠 NEURAL ACTIVATION ReLU GATE
      </span>
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "20px", alignItems: "center" }}>
        <div>
          <label style={{ fontSize: "11px", display: "block", marginBottom: "4px", color: "var(--text-secondary)" }}>Input value (x1): <strong>{x1}</strong></label>
          <input type="range" min="-1" max="1" step="0.1" value={x1} onChange={(e) => setX1(parseFloat(e.target.value))} style={{ width: "100%", marginBottom: "10px" }} />

          <label style={{ fontSize: "11px", display: "block", marginBottom: "4px", color: "var(--text-secondary)" }}>Weight parameter (w): <strong>{w}</strong></label>
          <input type="range" min="-2" max="2" step="0.1" value={w} onChange={(e) => setW(parseFloat(e.target.value))} style={{ width: "100%" }} />
        </div>

        <div className="glass" style={{ padding: "14px", background: "var(--bg-card)", borderRadius: "8px" }}>
          <span style={{ fontSize: "9px", color: "var(--text-disabled)" }}>PRE-ACTIVATION (z = wx + b)</span>
          <span style={{ fontSize: "12px", fontWeight: "700", color: "#fff", display: "block" }}>{preActivation.toFixed(2)}</span>

          <span style={{ fontSize: "9px", color: "var(--text-disabled)", display: "block", marginTop: "10px" }}>ACTIVATED ReLU OUT</span>
          <span style={{ fontSize: "16px", fontWeight: "800", color: activated > 0 ? "var(--color-purple)" : "var(--color-red)", display: "block" }}>
            {activated.toFixed(2)}
          </span>
          <span style={{ fontSize: "8px", color: "var(--text-disabled)" }}>
            {activated > 0 ? "⚡ Signal Transmitted" : "❌ Node Deactivated (ReLU Clamps to 0)"}
          </span>
        </div>
      </div>
    </div>
  );
}

// 9. LSTM SEQUENCE GATE CONTROLLER
function LstmGateSim() {
  const [forgetGate, setForgetGate] = useState(true);
  const [inputGate, setInputGate] = useState(true);
  const [cellState, setCellState] = useState("Original Vault Cash Balance Details");

  useEffect(() => {
    if (!forgetGate) {
      setCellState("Vault cash details erased.");
    } else if (inputGate) {
      setCellState("Original Vault Cash Balance Details + [Added new deposit aggregates]");
    } else {
      setCellState("Original Vault Cash Balance Details");
    }
  }, [forgetGate, inputGate]);

  return (
    <div style={{ background: "rgba(255,255,255,0.01)", border: "1px solid var(--border-color)", padding: "20px", borderRadius: "12px" }}>
      <span style={{ fontSize: "11px", color: "var(--color-cyan)", fontWeight: "800", textTransform: "uppercase", letterSpacing: "1px", display: "block", marginBottom: "12px" }}>
        📟 LSTM CELL STATE GATES REGULATOR
      </span>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "11px" }}>Forget Gate (f_t):</span>
            <button onClick={() => setForgetGate(!forgetGate)} style={{ padding: "4px 8px", background: forgetGate ? "var(--color-emerald)" : "var(--color-red)", border: "none", color: "#fff", borderRadius: "4px", fontSize: "10px", cursor: "pointer" }}>
              {forgetGate ? "Retain Memory" : "Erase Memory"}
            </button>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "11px" }}>Input Gate (i_t):</span>
            <button onClick={() => setInputGate(!inputGate)} style={{ padding: "4px 8px", background: inputGate ? "var(--color-emerald)" : "var(--color-red)", border: "none", color: "#fff", borderRadius: "4px", fontSize: "10px", cursor: "pointer" }}>
              {inputGate ? "Allow Write" : "Block Write"}
            </button>
          </div>
        </div>

        <div className="glass" style={{ padding: "14px", background: "var(--bg-card)", borderRadius: "8px", minHeight: "90px" }}>
          <span style={{ fontSize: "9px", color: "var(--text-disabled)" }}>CELL STATE CONVEYOR (C_t)</span>
          <p style={{ fontSize: "11px", fontWeight: "700", marginTop: "6px", color: "var(--color-cyan)" }}>
            {cellState}
          </p>
        </div>
      </div>
    </div>
  );
}
