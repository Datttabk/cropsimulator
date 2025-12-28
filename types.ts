
export interface FarmerInput {
  location: string;
  landArea: number;
  soilType: 'sandy' | 'loam' | 'clay' | 'red' | 'black' | 'laterite' | 'alluvial' | 'coastal' | 'unknown';
  waterSource: 'rainfed' | 'well' | 'canal' | 'drip' | 'unknown';
  lastCrop: string;
  farmingGoal: 'yield' | 'cost' | 'low-risk' | 'organic';
  budget: number;
  labor: 'low' | 'medium' | 'high';
}

export interface DetailedPlan {
  timeline: {
    plantingDate: string;
    harvestDate: string;
  };
  irrigationSchedule: { week: number; details: string }[];
  fertilizerPlan: { stage: string; npkRatio: string; fertilizerType: string; quantity: string; details: string }[];
  pestAlerts: { pestName: string; prevention: string }[];
  marketForecast: string;
  riskAlerts: string[];
}

export interface CropRecommendation extends DetailedPlan {
  cropName: string;
  cropNameEn: string;
  thumbnailUrl: string;
  expectedYield: string;
  profitEstimate: string;
  marketRate: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  summary: string;
}

export interface ChatMessage {
    sender: 'user' | 'bot';
    text: string;
}

export interface GroundingSource {
    uri: string;
    title: string;
}
