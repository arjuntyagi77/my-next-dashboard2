"use client";

import {
  Moon,
  Bell,
  Trash2,
  Shield,
  FileText,
} from "lucide-react";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

export default function SettingsPage() {
  const [isDark, setIsDark] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(false);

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

        <main className="flex-1 px-16 py-12">
          <div className="max-w-5xl">

            {/* Header */}
            <h1 className="text-3xl font-bold mb-10">
              Settings
            </h1>

            {/* Settings Card */}
            <div className="bg-[#151821] border border-slate-800 rounded-3xl p-10">

              <p className="text-slate-400 uppercase text-xs mb-8 tracking-wider">
                Other Settings
              </p>

              <div className="space-y-8">

                {/* Dark Mode */}
                <SettingRow
                  icon={<Moon />}
                  title="Dark Mode"
                  right={
                    <Toggle
                      enabled={darkMode}
                      setEnabled={setDarkMode}
                    />
                  }
                />

                {/* Notification */}
                <SettingRow
                  icon={<Bell />}
                  title="Notification"
                  right={
                    <Toggle
                      enabled={notifications}
                      setEnabled={setNotifications}
                    />
                  }
                />

                {/* Delete Account */}
                <SettingRow
                  icon={<Trash2 />}
                  title="Delete Account"
                  right={<Arrow />}
                />

                {/* Privacy */}
                <SettingRow
                  icon={<Shield />}
                  title="Privacy Policy"
                  right={<Arrow />}
                />

                {/* Terms */}
                <SettingRow
                  icon={<FileText />}
                  title="Terms & Condition"
                  right={<Arrow />}
                />
              </div>
            </div>

            {/* Save Button */}
            <div className="mt-10">
              <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-10 py-4 rounded-2xl font-semibold transition">
                Save Changes
              </button>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

/* ---------------- Components ---------------- */

function SettingRow({ icon, title, right }: any) {
  return (
    <div className="flex items-center justify-between border-b border-slate-800 pb-6 last:border-none">
      <div className="flex items-center gap-4">
        <div className="bg-yellow-500/20 text-yellow-400 p-4 rounded-xl">
          {icon}
        </div>
        <p className="font-medium text-lg">{title}</p>
      </div>

      {right}
    </div>
  );
}

function Toggle({ enabled, setEnabled }: any) {
  return (
    <button
      onClick={() => setEnabled(!enabled)}
      className={`w-14 h-7 flex items-center rounded-full p-1 transition ${
        enabled ? "bg-yellow-500" : "bg-slate-600"
      }`}
    >
      <div
        className={`w-5 h-5 bg-white rounded-full shadow-md transform transition ${
          enabled ? "translate-x-7" : ""
        }`}
      />
    </button>
  );
}

function Arrow() {
  return <span className="text-slate-500 text-xl">›</span>;
}