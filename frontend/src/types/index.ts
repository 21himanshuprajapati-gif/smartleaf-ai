export interface Prediction {
  success: boolean; plant: string | null; disease: string; confidence: number; healthy: boolean | null
  description: string | null; care_recommendations: string[]; model_name: string; model_available: boolean
}
export interface ScanRecord {
  id: string; date: string; thumb: string; status: 'success' | 'error'; result?: Prediction; error?: string
}
export interface Verification {
  id: string; sampleId: string; plant: string; aiDisease: string; aiConfidence: string
  labDiagnosis: string; method: string; lab: string; date: string; notes: string
}
