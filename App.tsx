
import React, { useState, useCallback } from 'react';
import { MarketingInput, DiagnosisResult, LoadingState } from './types';
import { analyzeMarketingStructure } from './geminiService';
import InputSection from './components/InputSection';
import ResultSection from './components/ResultSection';

const App: React.FC = () => {
  const [input, setInput] = useState<MarketingInput>({
    targetArea: '',
    currentMeasures: '',
    salesStructure: '',
    customerType: '',
    productFeatures: '',
  });

  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (field: keyof MarketingInput, value: string) => {
    setInput(prev => ({ ...prev, [field]: value }));
  };

  const handleDiagnose = useCallback(async () => {
    setLoadingState(LoadingState.ANALYZING);
    setError(null);
    setResult(null);

    try {
      const diagnosis = await analyzeMarketingStructure(input);
      setResult(diagnosis);
      setLoadingState(LoadingState.SUCCESS);
      // Scroll to result on desktop
      if (window.innerWidth >= 768) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const resultEl = document.getElementById('result-area');
        resultEl?.scrollIntoView({ behavior: 'smooth' });
      }
    } catch (err: any) {
      console.error(err);
      setError('分析中にエラーが発生しました。時間をおいて再度お試しください。');
      setLoadingState(LoadingState.ERROR);
    }
  }, [input]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-4 py-4 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">Marketing Compass</h1>
              <p className="text-xs text-slate-500 hidden sm:block">マーケティングの現在地を読み解くAI</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-5 space-y-6">
            <div className="mb-8">
              <h2 className="text-3xl font-extrabold text-slate-900 mb-4">
                状況を整理すると、<br />
                <span className="text-indigo-600">次のステップが見えてきます。</span>
              </h2>
              <p className="text-slate-600 leading-relaxed">
                このAIはマーケティングの流れを読み解き、 動くべきポイントを明らかにします。
              </p>
            </div>

            <InputSection 
              input={input} 
              onChange={handleInputChange} 
              onSubmit={handleDiagnose}
              disabled={loadingState === LoadingState.ANALYZING}
            />

            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center space-x-3 text-red-600">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span className="text-sm font-medium">{error}</span>
              </div>
            )}
          </div>

          {/* Right Column: Results */}
          <div id="result-area" className="lg:col-span-7">
            {loadingState === LoadingState.ANALYZING ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 flex flex-col items-center justify-center text-center space-y-6 min-h-[400px]">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">構造的なボトルネックを抽出中...</h3>
                  <p className="text-slate-500 mt-2">思考エンジンがマーケティング構造をスキャンしています。</p>
                </div>
                <div className="w-full max-w-xs bg-slate-100 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-indigo-600 h-full animate-progress-fast"></div>
                </div>
              </div>
            ) : result ? (
              <ResultSection result={result} />
            ) : (
              <div className="bg-slate-100/50 rounded-2xl border-2 border-dashed border-slate-200 p-12 flex flex-col items-center justify-center text-center text-slate-400 min-h-[400px]">
                <svg className="w-16 h-16 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                <p className="text-lg font-medium">診断準備完了</p>
                <p className="text-sm max-w-xs mt-2">左側のフォームから情報を入力して、<br />構造診断を開始してください。</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <style>{`
        @keyframes progress-fast {
          0% { width: 0; }
          100% { width: 100%; }
        }
        .animate-progress-fast {
          animation: progress-fast 2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default App;
