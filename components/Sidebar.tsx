"use client";

import React from "react";
import {
  Home,
  BrainCircuit,
  Target,
  Award,
  FileText,
  Settings,
  LogOut,
} from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

export default function Sidebar({ studentYear, isDark }: any) {
  const router = useRouter();
  const pathname = usePathname();

  const bgClass = isDark
    ? "bg-[#161920] border-slate-800"
    : "bg-white border-slate-200 shadow-xl";

  return (
    <aside
      className={`w-64 h-screen sticky top-0 border-r hidden lg:flex flex-col shrink-0 transition-colors duration-300 ${bgClass} z-50`}
    >
      {/* Logo */}
      <div className="p-8">
        <h2
          className={`text-2xl font-black tracking-tighter ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          EasyJob
        </h2>
        <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold mt-1">
          A HIGH VISION
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
        <SidebarLink
          icon={<Home size={20} />}
          label="Dashboard"
          active={pathname === "/student"}
          onClick={() => router.push("/student")}
        />

        <SidebarLink
          icon={<BrainCircuit size={20} />}
          label="AI Counseling"
        />

        <SidebarLink
          icon={<Target size={20} />}
          label="Mock Interviews"
        />

        <SidebarLink
          icon={<Award size={20} />}
          label="Certifications"
        />

        <SidebarLink
          icon={<FileText size={20} />}
          label="AI CV Maker"
        />
      </nav>

      {/* Bottom Section */}
      <div
        className={`p-4 border-t ${
          isDark ? "border-slate-800" : "border-slate-200"
        }`}
      >
        <div className="bg-yellow-500 rounded-2xl p-4 text-black mb-4 shadow-md">
          <p className="text-[10px] font-black uppercase mb-1 opacity-70">
            Current Plan
          </p>
          <p className="font-bold text-sm">
            Year {studentYear} Placement
          </p>
        </div>

        <SidebarLink
          icon={<Settings size={20} />}
          label="Settings"
          active={pathname === "/student/settings"}
          onClick={() => router.push("/student/settings")}
        />

        <SidebarLink
          icon={<LogOut size={20} />}
          label="Logout"
        />
      </div>
    </aside>
  );
}

/* ---------- SidebarLink Component ---------- */

function SidebarLink({
  icon,
  label,
  active = false,
  onClick,
}: any) {
  const base =
    "w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all";

  const colors = active
    ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20"
    : "text-slate-400 hover:bg-slate-800/40";

  return (
    <button onClick={onClick} className={`${base} ${colors}`}>
      {icon}
      <span className="text-sm font-bold">{label}</span>
    </button>
  );
}