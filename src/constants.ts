import { FoodItem } from './types';

export const FOOD_DATABASE: FoodItem[] = [
  {
    id: 'parle-g',
    name: 'Parle-G Original',
    brand: 'Parle Products',
    score: 18,
    gl: 72,
    category: 'UPF',
    nutrients: {
      calories: 451,
      carbs: 74,
      sugar: 26,
      protein: 6.7,
      fat: 14,
      fiber: 1.2,
      tryptophan: 0.04,
      magnesium: 8
    },
    moodImpact: -7,
    gutImpact: -6,
    ingredients: [
      { name: 'Wheat Flour (Maida)', status: 'ALERT', reason: 'Refined, high GL' },
      { name: 'Sugar', status: 'ALERT', reason: 'High dopamine override risk' },
      { name: 'Palm Oil', status: 'ALERT', reason: 'Gut barrier disruption' }
    ],
    alternatives: ['walnuts', 'apple-pb']
  },
  {
    id: 'palak-paneer',
    name: 'Palak Paneer',
    score: 85,
    gl: 12,
    category: 'Whole Food',
    nutrients: {
      calories: 280,
      carbs: 8,
      sugar: 2,
      protein: 18,
      fat: 22,
      fiber: 4,
      tryptophan: 0.25,
      magnesium: 120
    },
    moodImpact: 8,
    gutImpact: 7
  },
  {
    id: 'ragi-porridge',
    name: 'Ragi Porridge',
    score: 82,
    gl: 15,
    category: 'Whole Food',
    nutrients: {
      calories: 180,
      carbs: 35,
      sugar: 0,
      protein: 5,
      fat: 2,
      fiber: 8,
      tryptophan: 0.32,
      magnesium: 86
    },
    moodImpact: 8,
    gutImpact: 9
  },
  {
    id: 'walnuts',
    name: 'Walnuts',
    score: 93,
    gl: 5,
    category: 'Whole Food',
    nutrients: {
      calories: 185,
      carbs: 4,
      sugar: 1,
      protein: 4,
      fat: 18,
      fiber: 2,
      omega3: 2.5,
      magnesium: 45
    },
    moodImpact: 8,
    gutImpact: 8
  }
];

export const SCIENCE_CONTENT = {
  gutBrain: {
    title: "The Gut-Brain Axis",
    content: "The gut contains 500 million neurons — it's the body's 'second brain'. 95% of serotonin is produced in the gut."
  },
  psychobiotics: [
    { strain: "L. rhamnosus", benefit: "Reduces cortisol, GABA↑", source: "Dahi / Curd" },
    { strain: "B. longum", benefit: "Lowers anxiety, Cortisol↓", source: "Kefir, aged dahi" }
  ]
};
