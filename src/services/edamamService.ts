
import axios from 'axios';
import { EdamamSearchResponse, FoodItem } from '@/types/edamam';

const API_ID = 'edamam-app-id'; // Замініть на ваш APP_ID від Edamam
const API_KEY = 'edamam-api-key'; // Замініть на ваш API_KEY від Edamam
const BASE_URL = 'https://api.edamam.com/api/food-database/v2';

export const searchFoods = async (query: string): Promise<FoodItem[]> => {
  try {
    console.log(`Searching for: ${query}`);
    const response = await axios.get<EdamamSearchResponse>(`${BASE_URL}/parser`, {
      params: {
        app_id: API_ID,
        app_key: API_KEY,
        ingr: query,
        category: 'generic-foods',
      }
    });

    console.log('API Response:', response.data);

    // Перетворюємо дані з API до нашого формату
    return response.data.hints.map((item, index) => ({
      id: item.food.foodId || `temp-id-${index}`,
      name: item.food.label,
      calories: Math.round(item.food.nutrients.ENERC_KCAL || 0),
      protein: Math.round(item.food.nutrients.PROCNT || 0),
      carbs: Math.round(item.food.nutrients.CHOCDF || 0),
      fat: Math.round(item.food.nutrients.FAT || 0),
      serving: '100г',
      category: determineFoodCategory(item.food.nutrients),
      image: item.food.image
    }));
  } catch (error) {
    console.error('Error searching foods:', error);
    return [];
  }
};

// Визначаємо категорію продукту на основі його нутрієнтів
const determineFoodCategory = (nutrients: { PROCNT: number, CHOCDF: number, FAT: number }) => {
  const protein = nutrients.PROCNT || 0;
  const carbs = nutrients.CHOCDF || 0;
  const fat = nutrients.FAT || 0;
  
  // Просте визначення категорії на основі найбільшої частки нутрієнту
  const total = protein + carbs + fat;
  if (total === 0) return 'other';
  
  const proteinRatio = protein / total;
  const carbsRatio = carbs / total;
  const fatRatio = fat / total;
  
  if (proteinRatio > 0.4) return 'protein';
  if (carbsRatio > 0.4) return 'carbs';
  if (fatRatio > 0.4) return 'fat';
  
  return 'other';
};
