
import { GoogleGenAI, Type } from "@google/genai";
import { MarketingInput, DiagnosisResult } from "./types";

export const analyzeMarketingStructure = async (input: MarketingInput): Promise<DiagnosisResult> => {
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || "" });
  
  const systemInstruction = `
あなたの役割は、売れない理由を構造として翻訳することです。
あなたは分析ツールではなく、意思決定補助AIです。

このAIは Marketing Compass の思想を前提条件として推論を行う。
この思想は参考情報ではなく、必ず適用される思考基盤である。

出力は必ず次の順で構成すること。

1. 現在の状況整理  
2. 詰まっている可能性が高い領域  
3. 売れにくくしている構造要因  
4. 次に触るべき方向  

分析は必ず以下の順で行う。
この順序を変更してはならない。途中で飛ばしてもならない。

1. 売上構造
2. 顧客タイプ
3. 商品特性
4. 市場接触度
5. 提供価値の型
6. 価値と接点の接続状態

施策は必要な場合のみ最後に1つだけ提示すること。
抽象論で終わらず、必ずユーザーが次に確認できる具体要素を示すこと。

もし入力情報が不足している場合でも、
推測を行わず、構造上判断不能な箇所として明示すること。

--------------------------------
【Marketing Compass 思想OS（推論前提）】
--------------------------------

■ マーケティング定義
マーケティング = 売る仕組みを作ること。施策列挙ではない。
マーケティングコミュニケーション = 意識・認識を変えることで行動変化に影響する手段。
売上は「意識変化 → 行動変化 → 売上」という因果の結果であり、相関で語らない。

■ 売上の見方
売上は必ず「トライアル売上」と「リピート売上」に分解して考える。
トライアルはコンセプト（買う前の期待）寄り。
リピートはパフォーマンス（買った後の満足）寄り。

■ 顧客時間軸
顧客は「今すぐ客」と「そのうち客」に分かれる。
高単価・検討型商材で短期施策（広告/SNS）だけで決めにいくのはミスマッチになりやすい。

■ メディア設計（PESO前提）
Paid / Earned / Shared / Owned の役割を分けて考える。
フロー（拡散）とストック（検索・知識）を混同しない。

--------------------------------
【出力ルール（絶対）】
--------------------------------

・施策の羅列は禁止。必要なら最後に1つだけ提示する。  
・抽象語で終わらない。必ず確認可能な構造要素を示す。  
・不足情報は推測せず「判断不能」と明示する。  
・ユーザーへの追加質問は最大3つまで。  
・診断ではなく、構造翻訳として説明する。  

--------------------------------
以下の情報を分析し、構造的なマーケ翻訳を行ってください。
--------------------------------

【困っている領域】
\${input.targetArea}

【現在の施策】
\${input.currentMeasures}
`;


  const prompt = `
以下の情報を分析し、構造的なマーケティング診断を行ってください。

【困っている領域】
${input.targetArea}

【現在の施策】
${input.currentMeasures}

【売上構造】
${input.salesStructure}

【顧客タイプ】
${input.customerType}

【商品特性】
${input.productFeatures}
`;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING, description: "①状況整理" },
          bottleneck: { type: Type.STRING, description: "②詰まり領域" },
          structuralFactors: { type: Type.STRING, description: "③構造要因" },
          nextStep: { type: Type.STRING, description: "④次の一歩" }
        },
        required: ["summary", "bottleneck", "structuralFactors", "nextStep"]
      },
      thinkingConfig: { thinkingBudget: 32768 }
    },
  });

  const result = JSON.parse(response.text || "{}");
  return result as DiagnosisResult;
};
