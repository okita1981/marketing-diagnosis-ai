
import React from 'react';
import { MarketingInput } from '../types';

interface InputSectionProps {
  input: MarketingInput;
  onChange: (field: keyof MarketingInput, value: string) => void;
  onSubmit: () => void;
  disabled: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ input, onChange, onSubmit, disabled }) => {
  const fields = [
    { id: 'targetArea', label: '困っている領域', placeholder: '例：新規獲得コストが高騰している、リピート率が上がらない、商談化率が低いなど' },
    { id: 'currentMeasures', label: '現在の施策', placeholder: '例：Meta広告を月50万運用、週1回のメルマガ配信、LPOの実施など' },
    { id: 'salesStructure', label: '売上構造', placeholder: '例：LTV 5万円、獲得単価 1万円、チャーン率 3%など' },
    { id: 'customerType', label: '顧客タイプ', placeholder: '例：30代共働き女性、時短を求めている、ブランド重視など' },
    { id: 'productFeatures', label: '商品特性', placeholder: '例：高価格帯のサプリメント、独自成分配合、定期購入モデルなど' },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-6">
      <div className="flex items-center space-x-2 mb-4">
        <div className="w-2 h-8 bg-indigo-600 rounded-full"></div>
        <h2 className="text-xl font-bold text-slate-800">現状の入力</h2>
      </div>
      
      {fields.map((field) => (
        <div key={field.id} className="space-y-1.5">
          <label className="block text-sm font-semibold text-slate-700">
            {field.label}
          </label>
          <textarea
            value={input[field.id as keyof MarketingInput]}
            onChange={(e) => onChange(field.id as keyof MarketingInput, e.target.value)}
            placeholder={field.placeholder}
            disabled={disabled}
            className="w-full min-h-[80px] p-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none resize-none"
          />
        </div>
      ))}

      <button
        onClick={onSubmit}
        disabled={disabled || !input.targetArea || !input.currentMeasures}
        className={`w-full py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center space-x-2
          ${disabled ? 'bg-slate-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 active:transform active:scale-[0.98] shadow-lg hover:shadow-indigo-200'}
        `}
      >
        {disabled ? (
          <>
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>構造を分析中...</span>
          </>
        ) : (
          <span>診断を実行する</span>
        )}
      </button>
    </div>
  );
};

export default InputSection;
