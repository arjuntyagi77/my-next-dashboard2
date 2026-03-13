import React from 'react';
import { ArrowRight } from 'lucide-react';

interface TaskCardProps {
  title: string;
  desc: string;
  tag: string;
  icon: React.ReactNode;
  isDark: boolean;
}

const TaskCard: React.FC<TaskCardProps> = ({ title, desc, tag, icon, isDark }) => {
  const cardStyle = isDark 
    ? "bg-[#161920] border-slate-800/50 hover:border-yellow-500/30" 
    : "bg-white border-slate-200 shadow-sm hover:border-yellow-500/50";
  
  const textMain = isDark ? "text-white" : "text-slate-900";

  return (
    <div className={`p-6 rounded-3xl border flex items-center justify-between group transition-all cursor-pointer ${cardStyle}`}>
      <div className="flex gap-4 items-center">
        <div className={`p-3 rounded-2xl transition-colors ${isDark ? 'bg-slate-800/50 group-hover:bg-yellow-500/10' : 'bg-slate-50 group-hover:bg-yellow-50'}`}>
          {icon}
        </div>
        <div>
          <span className="text-[9px] font-black uppercase text-yellow-600 mb-1 block tracking-tighter">{tag}</span>
          <h4 className={`text-sm font-bold group-hover:text-yellow-600 transition-colors ${textMain}`}>{title}</h4>
          <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">{desc}</p>
        </div>
      </div>
      <ArrowRight size={18} className="text-slate-400 group-hover:text-yellow-500 group-hover:translate-x-1 transition-all" />
    </div>
  );
};

export default TaskCard;