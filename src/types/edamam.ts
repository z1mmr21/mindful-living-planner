
export interface EdamamSearchResponse {
  hints: EdamamFood[];
  parsed: EdamamParsed[];
  text: string;
  _links?: {
    next?: {
      href: string;
      title: string;
    };
  };
}

export interface EdamamParsed {
  food: EdamamFoodDetails;
}

export interface EdamamFood {
  food: EdamamFoodDetails;
  measures: EdamamMeasure[];
}

export interface EdamamFoodDetails {
  foodId: string;
  label: string;
  knownAs: string;
  nutrients: {
    ENERC_KCAL: number;
    PROCNT: number;
    FAT: number;
    CHOCDF: number;
    FIBTG?: number;
  };
  category: string;
  categoryLabel: string;
  image?: string;
}

export interface EdamamMeasure {
  uri: string;
  label: string;
  weight: number;
}

export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  serving: string;
  category: string;
  image?: string;
}

export interface DailyLogItem {
  food: FoodItem;
  amount: number;
}

export interface NutritionTotals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}
