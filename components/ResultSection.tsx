
import React from 'react';
import { DiagnosisResult } from '../types';

interface ResultSectionProps {
  result: DiagnosisResult | null;
}

const ResultSection: React.FC<ResultSectionProps> = ({ result }) => {
  if (!result) return null;

  const sections = [
    { title: '① 状況整理', content: result.summary, icon: '📋', color: 'bg-blue-50 border-blue-100' },
    { title: '② 詰まり領域', content: result.bottleneck, icon: '🚧', color: 'bg-amber-50 border-amber-100' },
    { title: '③ 構造要因', content: result.structuralFactors, icon: '⚙️', color: 'bg-indigo-50 border-indigo-100' },
    { title: '④ 次の一歩', content: result.nextStep, icon: '🚀', color: 'bg-emerald-50 border-emerald-100' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center space-x-2 mb-2">
        <div className="w-2 h-8 bg-indigo-600 rounded-full"></div>
        <h2 className="text-xl font-bold text-slate-800">診断レポート</h2>
      </div>

      {sections.map((section, index) => (
        <div 
          key={index} 
          className={`p-6 rounded-2xl border ${section.color} shadow-sm transition-all hover:shadow-md`}
        >
          <div className="flex items-center space-x-3 mb-4">
            <span className="text-2xl">{section.icon}</span>
            <h3 className="text-lg font-bold text-slate-800">{section.title}</h3>
          </div>
          <div className="whitespace-pre-wrap text-slate-700 leading-relaxed text-sm md:text-base">
            {section.content}
          </div>
        </div>
      ))}

      <div className="pt-8 text-center">
        <p className="text-sm text-slate-400 italic">
          この診断は入力された情報を元に構造的な仮説を提示したものです。
        </p>
      </div>
    </div>
  );
};

export default ResultSection;
