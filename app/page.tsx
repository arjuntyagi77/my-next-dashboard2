"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, BrainCircuit, MessageSquare, Zap } from "lucide-react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import JourneyMap from "../components/JourneyMap";

export default function StudentDashboard() {
  const router = useRouter();

  const [studentYear, setStudentYear] = useState(4);
  const [isDark, setIsDark] = useState(true);
  const employabilityScore = 82;

  const themeClass = isDark
    ? "bg-[#0f1115] text-slate-200"
    : "bg-[#e2e8f0] text-slate-900";

  return (
    <div className={`flex min-h-screen ${themeClass} font-sans`}>
      
      {/* Sidebar */}
      <Sidebar studentYear={studentYear} isDark={isDark} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        
        {/* Navbar */}
        <Navbar
          isDark={isDark}
          setIsDark={setIsDark}
          studentYear={studentYear}
        />

        {/* Main Content */}
        <main className="p-6 md:p-10 space-y-10">

          {/* Header */}
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h2 className={`text-3xl font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                Student Journey Map
              </h2>
              <p className="text-slate-500 text-sm font-medium mt-1">
                {studentYear === 4
                  ? "Placement and Job Phase Active"
                  : "Building Foundations"}
              </p>
            </div>

            {studentYear === 4 && (
              <button
                onClick={() => router.push("/student/ai-cv")}
                className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-black px-8 py-4 rounded-2xl font-black text-sm shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 uppercase tracking-tighter"
              >
                <FileText size={18} /> Generate AI CV
              </button>
            )}
          </header>

          {/* Journey Map */}
          <JourneyMap
            score={employabilityScore}
            currentYear={studentYear}
            isDark={isDark}
          />

          {/* AI Mentor Section */}
          <section
            className={`rounded-3xl p-8 shadow-lg transition-all ${
              isDark
                ? "bg-[#151821] border border-slate-800"
                : "bg-white border border-slate-200"
            }`}
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              
              {/* Left */}
              <div className="space-y-3 max-w-xl">
                <div className="flex items-center gap-3">
                  <BrainCircuit className="text-yellow-400" size={26} />
                  <h3 className="text-2xl font-bold tracking-tight">
                    AI Mentor
                  </h3>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed">
                  Get personalized career guidance, interview preparation tips,
                  skill recommendations, and resume improvements powered by AI.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <span className="flex items-center gap-2 text-xs px-4 py-2 rounded-full bg-yellow-500/10 text-yellow-400">
                    <Zap size={14} /> Skill Roadmap
                  </span>

                  <span className="flex items-center gap-2 text-xs px-4 py-2 rounded-full bg-blue-500/10 text-blue-400">
                    <MessageSquare size={14} /> Mock Interview
                  </span>

                  <span className="flex items-center gap-2 text-xs px-4 py-2 rounded-full bg-green-500/10 text-green-400">
                    <FileText size={14} /> Resume Review
                  </span>
                </div>
              </div>

              {/* Right */}
              <button
                className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-black font-bold px-8 py-4 rounded-2xl shadow-xl hover:scale-[1.03] active:scale-[0.97] transition-all uppercase text-sm tracking-wide"
              >
                Start AI Session
              </button>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}