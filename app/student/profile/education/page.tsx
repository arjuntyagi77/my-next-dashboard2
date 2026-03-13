"use client";

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { useState } from "react";

export default function EducationPage() {
  const [isDark, setIsDark] = useState(true);
  const studentYear = 4;

  return (
    <div className="flex min-h-screen bg-[#0f1115] text-slate-200">
      <Sidebar studentYear={studentYear} isDark={isDark} />
      <div className="flex-1 flex flex-col">
        <Navbar
          isDark={isDark}
          setIsDark={setIsDark}
          studentYear={studentYear}
        />
        <main className="p-10">
          <h2 className="text-2xl font-bold mb-6">
            Education Details
          </h2>

          <div className="space-y-4">
            <Info label="Current Course" value="B.Tech Computer Science" />
            <Info label="Current Year" value="4th Year" />
            <Info label="University" value="XYZ University" />
            <Info label="Specialization" value="AI & ML" />
            <Info label="Certifications" value="AWS, React Developer" />
          </div>
        </main>
      </div>
    </div>
  );
}

function Info({ label, value }: any) {
  return (
    <div>
      <p className="text-sm text-slate-400">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}