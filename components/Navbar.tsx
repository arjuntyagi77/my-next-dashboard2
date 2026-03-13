"use client";

import { Sun, Moon, Bell, Search, User, LogOut, Settings } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Navbar({
  isDark,
  setIsDark,
  studentYear,
}: {
  isDark: boolean;
  setIsDark: React.Dispatch<React.SetStateAction<boolean>>;
  studentYear: number;
}) {
  const router = useRouter(); // ✅ INSIDE component

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={`w-full h-20 flex items-center justify-between px-8 border-b
      ${isDark ? "bg-[#111318] border-slate-800" : "bg-white border-slate-200"}`}
    >
      {/* Left */}
      <div className="flex items-center gap-6">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search..."
            className={`pl-10 pr-4 py-2 rounded-xl text-sm outline-none ${
              isDark
                ? "bg-[#1a1d24] text-white placeholder-slate-400"
                : "bg-slate-100 text-black placeholder-slate-500"
            }`}
          />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6 relative">
        <button
          onClick={() => setIsDark(!isDark)}
          className="p-2 rounded-lg hover:bg-slate-700/20 transition"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <Bell size={18} className="cursor-pointer" />

        <div className="text-sm font-medium">Year {studentYear}</div>

        {/* Profile Dropdown */}
        <div ref={dropdownRef} className="relative">
          <div
            onClick={() => setOpen(!open)}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 flex items-center justify-center text-black font-bold">
              A
            </div>
            <span className="text-sm font-medium hidden md:block">
              Arjun
            </span>
          </div>

          {open && (
            <div
              className={`absolute right-0 mt-4 w-48 rounded-xl shadow-xl p-3 ${
                isDark
                  ? "bg-[#1a1d24] border border-slate-800"
                  : "bg-white border border-slate-200"
              }`}
            >
              <button
                onClick={() => {
                  setOpen(false);
                  router.push("/student/profile");
                }}
                className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-slate-700/10 text-sm"
              >
                <User size={16} /> Profile
              </button>
<button
  onClick={() => {
    setOpen(false);
    router.push("/student/settings");
  }}
  className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-slate-700/10 text-sm"
>
  <Settings size={16} /> Settings
</button>

              <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-red-500/10 text-sm text-red-400">
                <LogOut size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}