"use client";

import React, { useState, useEffect } from "react";
import { courseData, DayData } from "../data/course_data";
import Sidebar from "../components/Sidebar";
import Textbook from "../components/Textbook";
import AiTutor from "../components/AiTutor";
import { ChevronLeft, ChevronRight, Menu, MessageSquare } from "lucide-react";

export default function Home() {
  const [activeDay, setActiveDay] = useState<DayData | null>(null);
  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [showSidebar, setShowSidebar] = useState(true);
  const [showTutor, setShowTutor] = useState(true);

  // Local storage initialization
  useEffect(() => {
    // Set Day 1 as default active lesson
    if (courseData.length > 0) {
      setActiveDay(courseData[0]);
    }
    
    const savedDays = localStorage.getItem("cba-ai-academy-completed-days");
    if (savedDays) {
      setCompletedDays(JSON.parse(savedDays));
    }

    const savedTheme = localStorage.getItem("cba-ai-academy-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("cba-ai-academy-theme", nextTheme);
  };

  const toggleDayCompletion = (dayId: number) => {
    const updated = completedDays.includes(dayId)
      ? completedDays.filter(id => id !== dayId)
      : [...completedDays, dayId];
    
    setCompletedDays(updated);
    localStorage.setItem("cba-ai-academy-completed-days", JSON.stringify(updated));
  };

  const getTopicColor = (topic: string) => {
    switch (topic) {
      case "Mathematics for ML": return "var(--color-blue)";
      case "SQL & Data Engineering": return "var(--color-cyan)";
      case "Python Tools & EDA": return "var(--color-gold)";
      case "Machine Learning Paradigms": return "var(--color-emerald)";
      case "Regression Models": return "var(--color-purple)";
      case "Classification Metrics": return "var(--color-red)";
      case "Trees & Ensembles": return "var(--color-emerald)";
      case "XGBoost & SMOTE": return "var(--color-amber)";
      case "Deep Learning & PyTorch": return "var(--color-purple)";
      case "PyTorch Training Loops": return "var(--color-blue)";
      case "Sequence Models & CNNs": return "var(--color-cyan)";
      case "Transformers & LoRA": return "var(--color-emerald)";
      case "Production MLOps & Cloud": return "var(--color-red)";
      default: return "var(--text-disabled)";
    }
  };

  const progressPercentage = Math.round((completedDays.length / 91) * 100);

  if (!activeDay) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#070b14", color: "#fff" }}>
        <span>Waking up CBA ML-OS...</span>
      </div>
    );
  }

  return (
    <div className={theme}>
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: `${showSidebar ? "250px" : "0px"} 1fr ${showTutor ? "300px" : "0px"}`, 
        height: "100vh", 
        overflow: "hidden", 
        background: "var(--bg-dark)",
        color: "var(--text-primary)",
        transition: "grid-template-columns 0.3s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s ease, color 0.3s ease"
      }}>
        
        {/* COLUMN 1: LEFT SIDEBAR PANEL */}
        <div style={{ 
          width: showSidebar ? "250px" : "0px", 
          overflow: "hidden", 
          transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          borderRight: showSidebar ? "1px solid var(--border-color)" : "none"
        }}>
          <Sidebar 
            completedDays={completedDays} 
            activeDay={activeDay} 
            onSelectDay={setActiveDay} 
            progressPercentage={progressPercentage}
            theme={theme}
            onToggleTheme={toggleTheme}
          />
        </div>

        {/* COLUMN 2: CENTER TEXTBOOK PANEL WITH FLOATING TOGGLES */}
        <div style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
          {/* Sidebar Toggle Button */}
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            style={{
              position: "absolute",
              left: "15px",
              top: "22px",
              zIndex: 50,
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              color: "var(--text-secondary)",
              padding: "6px",
              borderRadius: "6px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
              transition: "var(--transition-smooth)"
            }}
            title={showSidebar ? "Hide Sidebar" : "Show Sidebar"}
          >
            {showSidebar ? <ChevronLeft style={{ width: "16px", height: "16px" }} /> : <Menu style={{ width: "16px", height: "16px" }} />}
          </button>

          {/* AI Tutor Toggle Button */}
          <button
            onClick={() => setShowTutor(!showTutor)}
            style={{
              position: "absolute",
              right: "15px",
              top: "22px",
              zIndex: 50,
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              color: "var(--text-secondary)",
              padding: "6px",
              borderRadius: "6px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
              transition: "var(--transition-smooth)"
            }}
            title={showTutor ? "Hide AI Tutor" : "Show AI Tutor"}
          >
            {showTutor ? <ChevronRight style={{ width: "16px", height: "16px" }} /> : <MessageSquare style={{ width: "16px", height: "16px" }} />}
          </button>

          <Textbook 
            day={activeDay} 
            isCompleted={completedDays.includes(activeDay.id)} 
            onToggleComplete={() => toggleDayCompletion(activeDay.id)} 
            topicColor={getTopicColor(activeDay.topic)} 
          />
        </div>

        {/* COLUMN 3: RIGHT AI TUTOR & VIDEOS PANEL */}
        <div style={{ 
          width: showTutor ? "300px" : "0px", 
          overflow: "hidden", 
          transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          borderLeft: showTutor ? "1px solid var(--border-color)" : "none"
        }}>
          <AiTutor day={activeDay} />
        </div>

      </div>
    </div>
  );
}
