export type Mood = 'Happy' | 'Calm' | 'Anxious' | 'Stressed' | 'Low' | 'Irritable' | 'Fatigue' | 'Energised';

export interface FoodItem {
  id: string;
  name: string;
  brand?: string;
  score: number;
  gl: number;
  category: 'UPF' | 'Whole Food' | 'Processed';
  nutrients: {
    calories: number;
    carbs: number;
    sugar: number;
    protein: number;
    fat: number;
    fiber: number;
    tryptophan?: number;
    magnesium?: number;
    omega3?: number;
  };
  moodImpact: number;
  gutImpact: number;
  ingredients?: { name: string; status: 'OK' | 'ALERT'; reason?: string }[];
  alternatives?: string[];
}

export interface MealLog {
  id: string;
  timestamp: number;
  foodId: string;
  portion: number;
  moodBefore?: Mood;
  moodAfter?: Mood;
}

export interface DailyStats {
  gutBrainScore: number;
  serotoninLevel: number;
  stressLevel: 'Low' | 'Moderate' | 'High';
  hydration: number;
  streak: number;
}
