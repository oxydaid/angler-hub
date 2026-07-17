import React from 'react';

// Radial chart for fish population percentage
export function RadialChart({ value, label, subtitle }: { value: number; label: string; subtitle?: string }) {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-[#111111] border border-[#333333] rounded-lg">
      <div className="relative flex items-center justify-center">
        <svg className="h-28 w-28 transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="56"
            cy="56"
            r={radius}
            className="stroke-[#222222] fill-transparent"
            strokeWidth="8"
          />
          {/* Foreground circle */}
          <circle
            cx="56"
            cy="56"
            r={radius}
            className="stroke-[#ffd700] fill-transparent transition-all duration-1000 ease-out"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute text-center">
          <span className="text-xl font-bold text-white">{value}%</span>
          {subtitle && <span className="block text-[10px] text-gray-500 uppercase tracking-wider">{subtitle}</span>}
        </div>
      </div>
      <span className="mt-3 text-sm font-semibold text-gray-300 text-center">{label}</span>
    </div>
  );
}

// Progress bar for effectiveness score
export function ProgressBar({ score, label, detail }: { score: number; label: string; detail?: string }) {
  return (
    <div className="w-full bg-[#111111] border border-[#333333] rounded-lg p-4 flex flex-col gap-1.5">
      <div className="flex justify-between items-center text-sm font-semibold">
        <span className="text-gray-300">{label}</span>
        <span className="text-[#ffd700]">{score}%</span>
      </div>
      <div className="w-full bg-[#222222] h-2 rounded-full overflow-hidden">
        <div 
          className="bg-gradient-to-r from-[#ffd700] to-[#c9a84c] h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_8px_rgba(255,215,0,0.4)]"
          style={{ width: `${score}%` }}
        />
      </div>
      {detail && <span className="text-xs text-gray-500 mt-1 leading-relaxed">{detail}</span>}
    </div>
  );
}

// Area Chart for active users or spot growth simulation (FinTech Dashboard style)
export function AreaChartMockup({ title, height = 150 }: { title: string; height?: number }) {
  // SVG path coordinates for a premium looking graph
  const points = "0,130 30,110 60,115 90,80 120,95 150,60 180,65 210,40 240,48 270,20 300,30 330,15 360,5";
  const fillPoints = "0,150 " + points + " 360,150";

  return (
    <div className="bg-[#111111] border border-[#333333] rounded-lg p-5 w-full flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-sm font-semibold text-gray-400">{title}</h3>
          <p className="text-2xl font-bold text-white tracking-tight mt-1">
            24,850 <span className="text-xs font-semibold text-emerald-500 ml-1">+12.4%</span>
          </p>
        </div>
        <div className="flex gap-2">
          <span className="text-[10px] bg-[#222222] border border-[#333333] px-2 py-0.5 rounded text-gray-400">1W</span>
          <span className="text-[10px] bg-[#ffd700]/10 border border-[#ffd700]/30 px-2 py-0.5 rounded text-[#ffd700] font-semibold">1M</span>
          <span className="text-[10px] bg-[#222222] border border-[#333333] px-2 py-0.5 rounded text-gray-400">1Y</span>
        </div>
      </div>
      <div className="w-full relative" style={{ height: `${height}px` }}>
        <svg viewBox="0 0 360 150" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffd700" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#ffd700" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          
          {/* Grid lines */}
          <line x1="0" y1="30" x2="360" y2="30" stroke="#222222" strokeWidth="1" strokeDasharray="4" />
          <line x1="0" y1="75" x2="360" y2="75" stroke="#222222" strokeWidth="1" strokeDasharray="4" />
          <line x1="0" y1="120" x2="360" y2="120" stroke="#222222" strokeWidth="1" strokeDasharray="4" />

          {/* Area fill */}
          <polygon points={fillPoints} fill="url(#chartGradient)" />

          {/* Line path */}
          <polyline
            fill="none"
            stroke="#ffd700"
            strokeWidth="3"
            points={points}
            strokeLinecap="round"
            className="drop-shadow-[0_0_6px_rgba(255,215,0,0.5)]"
          />
        </svg>
      </div>
    </div>
  );
}
