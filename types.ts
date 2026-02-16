
export interface MarketingInput {
  targetArea: string;       // 困っている領域
  currentMeasures: string;  // 現在の施策
  salesStructure: string;   // 売上構造
  customerType: string;    // 顧客タイプ
  productFeatures: string; // 商品特性
}

export interface DiagnosisResult {
  summary: string;          // ①状況整理
  bottleneck: string;       // ②詰まり領域
  structuralFactors: string;// ③構造要因
  nextStep: string;         // ④次の一歩
}

export enum LoadingState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
