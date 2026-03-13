import React from 'react'; 
import { Layout, CheckCircle2 } from 'lucide-react'; 

interface JourneyMapProps { 
  score: number; 
  currentYear: number; 
  isDark: boolean; 
} 

const JourneyMap: React.FC<JourneyMapProps> = ({ score, currentYear, isDark }) => { 
  const cardBg = isDark ? "bg-[#161920] border-slate-800/50" : "bg-white border-slate-200 shadow-sm"; 
  const trackBg = isDark ? "bg-slate-800" : "bg-slate-100"; 

  return ( 
    <section className={`p-8 rounded-[2.5rem] border relative overflow-hidden transition-all duration-300 ${cardBg}`}> 
      <div className="flex justify-between items-center mb-10"> 
        <h2 className={`text-xl font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-800'}`}> 
          <Layout size={20} className="text-yellow-500"/> Journey Roadmap 
        </h2> 
        <div className={`${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'} px-4 py-2 rounded-xl border flex items-center gap-3`}> 
          <span className="text-[10px] uppercase font-bold text-slate-500">Employability Score</span> 
          <span className="text-lg font-black text-yellow-500">{score}%</span> 
        </div> 
      </div> 

      <div className="relative py-8 px-4"> 
        <div className={`absolute top-1/2 left-0 w-full h-[2px] -translate-y-1/2 ${trackBg}`} /> 
        <div  
          className="absolute top-1/2 left-0 h-[3px] bg-gradient-to-r from-yellow-500 to-yellow-200 -translate-y-1/2 shadow-[0_0_20px_rgba(234,179,8,0.4)] transition-all duration-1000"  
          style={{ width: `${score}%` }}  
        /> 
        <div className="relative flex justify-between"> 
          {["Foundation", "Internship", "Professional", "Placement"].map((label, i) => ( 
            <JourneyNode key={i} label={label} year={i + 1} current={currentYear} isDark={isDark} /> 
          ))} 
        </div> 
      </div> 
    </section> 
  ); 
}; 

// Sub-component for individual nodes
function JourneyNode({ label, year, current, isDark }: any) { 
  const isActive = current >= year; 
  const nodeBg = isActive  
    ? 'bg-yellow-500 border-yellow-500 text-black shadow-lg shadow-yellow-500/20'  
    : isDark ? 'bg-[#161920] border-slate-800 text-slate-600' : 'bg-white border-slate-200 text-slate-300'; 

  return ( 
    <div className="flex flex-col items-center gap-3 relative z-10"> 
      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${nodeBg}`}> 
        {isActive ? <CheckCircle2 size={16} /> : <span className="text-[10px] font-bold">{year}</span>} 
      </div> 
      <p className={`text-[9px] font-black uppercase tracking-widest ${isActive ? (isDark ? 'text-white' : 'text-slate-900') : 'text-slate-500'}`}>{label}</p> 
    </div> 
  ); 
} 

export default JourneyMap;