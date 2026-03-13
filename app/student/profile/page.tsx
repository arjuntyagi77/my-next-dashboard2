"use client";

import { Pencil, Upload, GraduationCap, User, Settings, LogOut, Mail, Phone, MapPin, Headphones } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { useState } from "react";

export default function ProfilePage() {
  const [isDark, setIsDark] = useState(true);
  const studentYear = 4;

  // 1. Define theme-specific colors
  const theme = {
    pageBg: isDark ? "bg-[#0f1115]" : "bg-gray-100",
    cardBg: isDark ? "bg-[#151821]" : "bg-white",
    cardBorder: isDark ? "border-slate-800" : "border-gray-200",
    textPrimary: isDark ? "text-slate-200" : "text-gray-900",
    textSecondary: isDark ? "text-slate-400" : "text-gray-500",
    divider: isDark ? "border-slate-700" : "border-gray-100",
  };

  return (
    // The main wrapper needs to handle the background color switch
    <div className={`flex min-h-screen transition-all duration-300 ${theme.pageBg} ${theme.textPrimary}`}>
      <Sidebar studentYear={studentYear} isDark={isDark} />

      <div className="flex-1 flex flex-col">
        <Navbar isDark={isDark} setIsDark={setIsDark} studentYear={studentYear} />

        {/* This main container must also be dynamic */}
        <main className={`flex-1 p-12 transition-colors duration-300 ${theme.pageBg}`}>
          <div className="max-w-7xl mx-auto space-y-10">

            {/* Profile Header Card */}
            <div className={`${theme.cardBg} ${theme.cardBorder} border rounded-3xl p-8 flex items-center gap-8 shadow-sm`}>
              <div className="relative">
                <div className="w-32 h-32 rounded-full border-4 border-yellow-400 bg-gray-400" />
                <div className="absolute bottom-2 right-2 bg-yellow-400 p-2 rounded-full cursor-pointer">
                  <Pencil size={16} className="text-black" />
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold">Arjun Tyagi</h2>
                <p className={theme.textSecondary}>+91 82332XXXXX</p>
                <p className={`text-sm mt-1 ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>xyz@email.com</p>
              </div>
            </div>

            {/* Content Grid */}
            <div className="grid lg:grid-cols-2 gap-10">
              {/* Card 1: Personal Information */}
              <div className={`${theme.cardBg} ${theme.cardBorder} border rounded-3xl p-8 shadow-sm`}>
                <div className="flex items-center gap-3 mb-6">
                  <User className="text-yellow-400" />
                  <h3 className="text-xl font-semibold">Personal Information</h3>
                </div>
                <div className="space-y-4">
                  <Info label="Full Name" value="Arjun Tyagi" isDark={isDark} />
                  <Info label="Email" value="xyz@email.com" isDark={isDark} />
                  <Info label="Phone" value="+91 82332XXXXX" isDark={isDark} />
                  <Info label="Address" value="Chandigarh, Mohali" isDark={isDark} />
                </div>
              </div>

              {/* Card 2: Education Details */}
              <div className={`${theme.cardBg} ${theme.cardBorder} border rounded-3xl p-8 shadow-sm`}>
                <div className="flex items-center gap-3 mb-6">
                  <GraduationCap className="text-yellow-400" />
                  <h3 className="text-xl font-semibold">Education Details</h3>
                </div>
                <div className="space-y-4">
                  <Info label="Current Course" value="B.Tech Computer Science" isDark={isDark} />
                  <Info label="Current Year" value="4th Year" isDark={isDark} />
                  <Info label="University" value="XYZ University" isDark={isDark} />
                  <Info label="Specialization" value="AI & ML" isDark={isDark} />
                </div>
                <div className={`mt-6 border-2 border-dashed ${isDark ? 'border-slate-700' : 'border-gray-300'} rounded-2xl p-6 text-center`}>
                  <Upload className="mx-auto mb-4 text-yellow-400" />
                  <button className="bg-yellow-400 text-black px-6 py-2 rounded-xl font-semibold hover:bg-yellow-500 transition-colors">
                    Upload Certificate
                  </button>
                </div>
              </div>
            </div>

            {/* Card 3: Account Settings */}
            <div className={`${theme.cardBg} ${theme.cardBorder} border rounded-3xl p-8 shadow-sm`}>
              <h3 className="text-xl font-semibold mb-6">Account Settings</h3>
              <SettingItem icon={<Mail />} title="Email Verification" value="xyz@email.com" isDark={isDark} theme={theme} />
              <SettingItem icon={<Phone />} title="Primary Phone" value="98298XXXXX" isDark={isDark} theme={theme} />
              <SettingItem icon={<MapPin />} title="Current Address" value="Chandigarh, Mohali" isDark={isDark} theme={theme} />
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

function Info({ label, value, isDark }: any) {
  return (
    <div>
      <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}

function SettingItem({ icon, title, value, isDark, theme }: any) {
  return (
    <div className={`flex items-center justify-between py-4 border-b ${theme.divider} last:border-none`}>
      <div className="flex items-center gap-4">
        <div className="bg-yellow-400/20 text-yellow-400 p-3 rounded-xl">{icon}</div>
        <div>
          <p className="font-medium">{title}</p>
          {value && <p className={`text-sm mt-1 ${isDark ? 'text-slate-300' : 'text-gray-600'}`}>{value}</p>}
        </div>
      </div>
      <span className="text-slate-400">›</span>
    </div>
  );
}