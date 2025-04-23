import { useContext, useState } from 'react';
import { 
  Utensils, 
  Plus, 
  Apple, 
  Search,
  Pizza,
  Coffee,
  Beef
} from 'lucide-react';
import { ProgressCard } from '@/components/ui/progress-card';
import { FoodItem } from '@/components/ui/food-item';
import { AuthContext } from '@/context/Auth/AuthProvider';
import { 
  Pagination, 
  PaginationContent, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious,
  PaginationEllipsis
} from '@/components/ui/pagination';


const FitnessGoal = {
  '0': -0.15,     // Дефицит калорий (-15%)
  '1': 0,     // Поддержание веса (0%)
  '2': 0.15,      // Избыток калорий (+15%)
  '3': 0.2,      // Активный набор мышц (+20%)
  '4': 0.05   // Лёгкий профицит (+5%)
};

const ACTIVITY_COEFFICIENT = {
  '0': 1.2,
  '1': 1.375,
  '2': 1.55,
  '3': 1.725,
  '4': 1.9
}
const sampleFoods = [
  {
    id: 1,
    name: "Куряча грудка на грилі",
    calories: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6,
    serving: "100г",
    category: "protein"
  },
  {
    id: 2,
    name: "Коричневий рис",
    calories: 112,
    protein: 2.6,
    carbs: 24,
    fat: 0.9,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 3,
    name: "Авокадо",
    calories: 160,
    protein: 2,
    carbs: 8.5,
    fat: 14.7,
    serving: "100г",
    category: "fat"
  },
  {
    id: 4,
    name: "Грецький йогурт",
    calories: 59,
    protein: 10,
    carbs: 3.6,
    fat: 0.4,
    serving: "100г",
    category: "protein"
  },
  {
    id: 5,
    name: "Банан",
    calories: 89,
    protein: 1.1,
    carbs: 22.8,
    fat: 0.3,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 6,
    name: "Мигдаль",
    calories: 576,
    protein: 21.2,
    carbs: 21.7,
    fat: 49.4,
    serving: "100г",
    category: "fat"
  },
  {
    id: 7,
    name: "Лосось на грилі",
    calories: 206,
    protein: 22,
    carbs: 0,
    fat: 13,
    serving: "100г",
    category: "protein"
  },
  {
    id: 8,
    name: "Картопля",
    calories: 77,
    protein: 2,
    carbs: 17,
    fat: 0.1,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 9,
    name: "Оливкова олія",
    calories: 884,
    protein: 0,
    carbs: 0,
    fat: 100,
    serving: "100г",
    category: "fat"
  },
  {
    id: 10,
    name: "Яйце варене",
    calories: 155,
    protein: 13,
    carbs: 1.1,
    fat: 11,
    serving: "100г",
    category: "protein"
  },
  {
    id: 11,
    name: "Гречка",
    calories: 343,
    protein: 13.3,
    carbs: 72.9,
    fat: 3.4,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 12,
    name: "Кешью",
    calories: 553,
    protein: 18.2,
    carbs: 30.2,
    fat: 43.9,
    serving: "100г",
    category: "fat"
  },
  {
    id: 13,
    name: "Творог",
    calories: 98,
    protein: 11,
    carbs: 3.4,
    fat: 4.3,
    serving: "100г",
    category: "protein"
  },
  {
    id: 14,
    name: "Пшоно",
    calories: 378,
    protein: 11,
    carbs: 73,
    fat: 4.2,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 15,
    name: "Грецкі горіхи",
    calories: 654,
    protein: 15.2,
    carbs: 13.7,
    fat: 65.2,
    serving: "100г",
    category: "fat"
  },
  {
    id: 16,
    name: "Курячі яйця",
    calories: 155,
    protein: 13,
    carbs: 1.1,
    fat: 11,
    serving: "100г",
    category: "protein"
  },
  {
    id: 17,
    name: "Червона квасоля",
    calories: 127,
    protein: 8.7,
    carbs: 22.8,
    fat: 0.5,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 18,
    name: "Сир Фета",
    calories: 264,
    protein: 14.2,
    carbs: 4.1,
    fat: 21.3,
    serving: "100г",
    category: "fat"
  },
  {
    id: 19,
    name: "Тунець консервований",
    calories: 132,
    protein: 28,
    carbs: 0,
    fat: 1,
    serving: "100г",
    category: "protein"
  },
  {
    id: 20,
    name: "Квасоля",
    calories: 127,
    protein: 8.7,
    carbs: 22.8,
    fat: 0.5,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 21,
    name: "Кокосове молоко",
    calories: 230,
    protein: 2.3,
    carbs: 6.9,
    fat: 24,
    serving: "100г",
    category: "fat"
  },
  {
    id: 22,
    name: "Сир Чеддер",
    calories: 402,
    protein: 25,
    carbs: 1.3,
    fat: 33,
    serving: "100г",
    category: "fat"
  },
  {
    id: 23,
    name: "Салат Романо",
    calories: 17,
    protein: 1.2,
    carbs: 3.3,
    fat: 0.2,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 24,
    name: "Курячі стегенця",
    calories: 239,
    protein: 26,
    carbs: 0,
    fat: 14,
    serving: "100г",
    category: "protein"
  },
  {
    id: 25,
    name: "Гречані млинці",
    calories: 200,
    protein: 6,
    carbs: 36,
    fat: 4,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 26,
    name: "Фісташки",
    calories: 562,
    protein: 20.6,
    carbs: 28,
    fat: 45.3,
    serving: "100г",
    category: "fat"
  },
  {
    id: 27,
    name: "Тофу",
    calories: 144,
    protein: 15.7,
    carbs: 3.9,
    fat: 8,
    serving: "100г",
    category: "protein"
  },
  {
    id: 28,
    name: "Кукурудзяні пластівці",
    calories: 357,
    protein: 7.5,
    carbs: 84.5,
    fat: 1.5,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 29,
    name: "Масло арахісове",
    calories: 588,
    protein: 25,
    carbs: 20,
    fat: 50,
    serving: "100г",
    category: "fat"
  },
  {
    id: 30,
    name: "Сир Моцарела",
    calories: 280,
    protein: 28,
    carbs: 3.1,
    fat: 17,
    serving: "100г",
    category: "fat"
  },
  {
    id: 31,
    name: "Броколі",
    calories: 34,
    protein: 2.8,
    carbs: 6.6,
    fat: 0.4,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 32,
    name: "Курячі нагетси",
    calories: 296,
    protein: 15,
    carbs: 20,
    fat: 17,
    serving: "100г",
    category: "protein"
  },
  {
    id: 33,
    name: "Сочевиця",
    calories: 116,
    protein: 9,
    carbs: 20,
    fat: 0.4,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 34,
    name: "Кабачки",
    calories: 17,
    protein: 1.2,
    carbs: 3.1,
    fat: 0.2,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 35,
    name: "Сир Брі",
    calories: 334,
    protein: 21,
    carbs: 0.5,
    fat: 27,
    serving: "100г",
    category: "fat"
  },
  {
    id: 37,
    name: "Чіа насіння",
    calories: 486,
    protein: 16.5,
    carbs: 42.1,
    fat: 30.7,
    serving: "100г",
    category: "fat"
  },
  {
    id: 38,
    name: "Спагетті",
    calories: 158,
    protein: 5.8,
    carbs: 31.5,
    fat: 0.9,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 39,
    name: "Курячі крильця",
    calories: 203,
    protein: 30,
    carbs: 0,
    fat: 10,
    serving: "100г",
    category: "protein"
  },
  {
    id: 40,
    name: "Гречані макарони",
    calories: 343,
    protein: 13,
    carbs: 72,
    fat: 3.4,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 41,
    name: "Масло оливкове",
    calories: 884,
    protein: 0,
    carbs: 0,
    fat: 100,
    serving: "100г",
    category: "fat"
  },
  {
    id: 42,
    name: "Квасоля чорна",
    calories: 132,
    protein: 8.9,
    carbs: 23.7,
    fat: 0.5,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 43,
    name: "Сир Пармезан",
    calories: 431,
    protein: 38,
    carbs: 4.1,
    fat: 29,
    serving: "100г",
    category: "fat"
  },
  {
    id: 44,
    name: "Томати",
    calories: 18,
    protein: 0.9,
    carbs: 3.9,
    fat: 0.2,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 45,
    name: "Курячі сосиски",
    calories: 250,
    protein: 12,
    carbs: 2,
    fat: 22,
    serving: "100г",
    category: "protein"
  },
  {
    id: 46,
    name: "Салат Айсберг",
    calories: 14,
    protein: 0.5,
    carbs: 2.9,
    fat: 0.1,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 47,
    name: "Масло кокосове",
    calories: 892,
    protein: 0,
    carbs: 0,
    fat: 100,
    serving: "100г",
    category: "fat"
  },
  {
    id: 48,
    name: "Курячі котлети",
    calories: 250,
    protein: 20,
    carbs: 10,
    fat: 15,
    serving: "100г",
    category: "protein"
  },
  {
    id: 49,
    name: "Перець болгарський",
    calories: 20,
    protein: 0.9,
    carbs: 4.7,
    fat: 0.2,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 50,
    name: "Сир Рікотта",
    calories: 174,
    protein: 11.1,
    carbs: 3.4,
    fat: 13,
    serving: "100г",
    category: "fat"
  },
  {
    id: 51,
    name: "Квашена капуста",
    calories: 19,
    protein: 1.3,
    carbs: 4.3,
    fat: 0.1,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 52,
    name: "Курячі стейки",
    calories: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6,
    serving: "100г",
    category: "protein"
  },
  {
    id: 53,
    name: "Гречка варена",
    calories: 92,
    protein: 3.4,
    carbs: 19.9,
    fat: 0.4,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 54,
    name: "Масло мигдальне",
    calories: 614,
    protein: 21,
    carbs: 21,
    fat: 55,
    serving: "100г",
    category: "fat"
  },
  {
    id: 55,
    name: "Курячі нагетси",
    calories: 296,
    protein: 15,
    carbs: 20,
    fat: 17,
    serving: "100г",
    category: "protein"
  },
  {
    id: 56,
    name: "Солодка картопля",
    calories: 86,
    protein: 1.6,
    carbs: 20.1,
    fat: 0.1,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 57,
    name: "Сир Коттедж",
    calories: 98,
    protein: 11,
    carbs: 3.4,
    fat: 4.3,
    serving: "100г",
    category: "protein"
  },
  {
    id: 58,
    name: "Кокосова стружка",
    calories: 660,
    protein: 6.9,
    carbs: 24.0,
    fat: 65.0,
    serving: "100г",
    category: "fat"
  },
  {
    id: 59,
    name: "Червоний рис",
    calories: 111,
    protein: 2.6,
    carbs: 23.5,
    fat: 0.9,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 60,
    name: "Курячі фрикадельки",
    calories: 250,
    protein: 20,
    carbs: 10,
    fat: 15,
    serving: "100г",
    category: "protein"
  },
  {
    id: 61,
    name: "Салат з тунцем",
    calories: 200,
    protein: 25,
    carbs: 5,
    fat: 10,
    serving: "100г",
    category: "protein"
  },
  {
    id: 62,
    name: "Квасоля червона",
    calories: 127,
    protein: 8.7,
    carbs: 22.8,
    fat: 0.5,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 63,
    name: "Сир Гауда",
    calories: 356,
    protein: 25,
    carbs: 2.2,
    fat: 27,
    serving: "100г",
    category: "fat"
  },
  {
    id: 64,
    name: "Буряк",
    calories: 43,
    protein: 1.6,
    carbs: 9.6,
    fat: 0.2,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 65,
    name: "Курячі стегенця запечені",
    calories: 250,
    protein: 25,
    carbs: 0,
    fat: 15,
    serving: "100г",
    category: "protein"
  },
  {
    id: 66,
    name: "Сочевиця варена",
    calories: 116,
    protein: 9,
    carbs: 20,
    fat: 0.4,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 67,
    name: "Масло насіння соняшника",
    calories: 884,
    protein: 0,
    carbs: 0,
    fat: 100,
    serving: "100г",
    category: "fat"
  },
  {
    id: 68,
    name: "Кабачки запечені",
    calories: 20,
    protein: 1.2,
    carbs: 3.1,
    fat: 0.2,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 69,
    name: "Сир Фета запечений",
    calories: 264,
    protein: 14.2,
    carbs: 4.1,
    fat: 21.3,
    serving: "100г",
    category: "fat"
  },
  {
    id: 70,
    name: "Курячі рулети",
    calories: 220,
    protein: 30,
    carbs: 5,
    fat: 10,
    serving: "100г",
    category: "protein"
  },
  {
    id: 71,
    name: "Гречка з овочами",
    calories: 150,
    protein: 5,
    carbs: 30,
    fat: 2,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 72,
    name: "Масло какао",
    calories: 884,
    protein: 0,
    carbs: 0,
    fat: 100,
    serving: "100г",
    category: "fat"
  },
  {
    id: 73,
    name: "Квасоля біла",
    calories: 127,
    protein: 8.7,
    carbs: 22.8,
    fat: 0.5,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 74,
    name: "Сир Козиний",
    calories: 264,
    protein: 18,
    carbs: 0.1,
    fat: 21,
    serving: "100г",
    category: "fat"
  },
  {
    id: 75,
    name: "Курячі шашлики",
    calories: 250,
    protein: 30,
    carbs: 0,
    fat: 15,
    serving: "100г",
    category: "protein"
  },
  {
    id: 76,
    name: "Картопля фрі",
    calories: 365,
    protein: 3.4,
    carbs: 63,
    fat: 17,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 77,
    name: "Масло грецького горіха",
    calories: 650,
    protein: 15,
    carbs: 20,
    fat: 60,
    serving: "100г",
    category: "fat"
  },
  {
    id: 78,
    name: "Курячі тефтелі",
    calories: 220,
    protein: 20,
    carbs: 10,
    fat: 12,
    serving: "100г",
    category: "protein"
  },
  {
    id: 79,
    name: "Рис басматі",
    calories: 130,
    protein: 2.5,
    carbs: 28,
    fat: 0.3,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 80,
    name: "Масло авокадо",
    calories: 884,
    protein: 0,
    carbs: 0,
    fat: 100,
    serving: "100г",
    category: "fat"
  },
  {
    id: 81,
    name: "Курячі нагетси запечені",
    calories: 250,
    protein: 15,
    carbs: 20,
    fat: 10,
    serving: "100г",
    category: "protein"
  },
  {
    id: 82,
    name: "Квасоля зелена",
    calories: 31,
    protein: 2.4,
    carbs: 7,
    fat: 0.2,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 83,
    name: "Сир Маскарпоне",
    calories: 429,
    protein: 4.3,
    carbs: 4.1,
    fat: 43,
    serving: "100г",
    category: "fat"
  },
  {
    id: 84,
    name: "Курячі стейки на грилі",
    calories: 200,
    protein: 30,
    carbs: 0,
    fat: 8,
    serving: "100г",
    category: "protein"
  },
  {
    id: 85,
    name: "Пшениця",
    calories: 340,
    protein: 13,
    carbs: 72,
    fat: 2,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 86,
    name: "Масло з насіння гарбуза",
    calories: 900,
    protein: 0,
    carbs: 0,
    fat: 100,
    serving: "100г",
    category: "fat"
  },
  {
    id: 87,
    name: "Курячі філе запечені",
    calories: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6,
    serving: "100г",
    category: "protein"
  },
  {
    id: 88,
    name: "Картопля запечена",
    calories: 93,
    protein: 2.5,
    carbs: 21,
    fat: 0.1,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 89,
    name: "Масло з насіння льону",
    calories: 884,
    protein: 0,
    carbs: 0,
    fat: 100,
    serving: "100г",
    category: "fat"
  },
  {
    id: 90,
    name: "Курячі стегенця в соусі",
    calories: 250,
    protein: 25,
    carbs: 5,
    fat: 15,
    serving: "100г",
    category: "protein"
  },
  {
    id: 91,
    name: "Квасоля червона варена",
    calories: 127,
    protein: 8.7,
    carbs: 22.8,
    fat: 0.5,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 92,
    name: "Сир Бри з горіхами",
    calories: 350,
    protein: 20,
    carbs: 1,
    fat: 30,
    serving: "100г",
    category: "fat"
  },
  {
    id: 93,
    name: "Курячі котлети на пару",
    calories: 180,
    protein: 25,
    carbs: 5,
    fat: 7,
    serving: "100г",
    category: "protein"
  },
  {
    id: 94,
    name: "Рис дикий",
    calories: 101,
    protein: 4.3,
    carbs: 21.3,
    fat: 0.3,
    serving: "100г",
    category: "carbs"
  },
  {
    id: 95,
    name: "Масло з оливок",
    calories: 884,
    protein: 0,
    carbs: 0,
    fat: 100,
    serving: "100г",
    category: "fat"
  },
  {
    id: 96,
    name: "Курячі нагетси з овочами",
    calories: 270,
    protein: 18,
    carbs: 25,
    fat: 12,
    serving: "100г",
    category: "protein"
  },
];

function calculateKBJU(weight, height, age, activityLevel, goal) {
  const BMR = 10 * weight + 6.25 * height - 5 * age + 5;
  let TDEE = BMR * ACTIVITY_COEFFICIENT[activityLevel];

  // Коррекция калорий в зависимости от цели
  TDEE += TDEE * FitnessGoal[goal];

  // Белки (1.6–2 г на кг веса)
  const proteinMin = 1.6 * weight;
  const proteinMax = 2.0 * weight;
  const proteinCaloriesMin = proteinMin * 4;
  const proteinCaloriesMax = proteinMax * 4;

  // Жиры (20–25% от TDEE)
  const fatMin = (0.2 * TDEE) / 9;
  const fatMax = (0.25 * TDEE) / 9;
  const fatCaloriesMin = fatMin * 9;
  const fatCaloriesMax = fatMax * 9;

  // Углеводы = оставшиеся калории
  const carbsCaloriesMin = TDEE - (proteinCaloriesMax + fatCaloriesMax);
  const carbsCaloriesMax = TDEE - (proteinCaloriesMin + fatCaloriesMin);
  const carbsMin = carbsCaloriesMin / 4;
  const carbsMax = carbsCaloriesMax / 4;

  return {
    calories: Math.round(TDEE),
    protein: [Math.round(proteinMin), Math.round(proteinMax)],
    fats: [Math.round(fatMin), Math.round(fatMax)],
    carbs: [Math.round(carbsMin), Math.round(carbsMax)]
  };
}

const Nutrition = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [dailyLog, setDailyLog] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  
  // Filter foods based on search and category
  const filteredFoods = sampleFoods.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeTab === "all" || food.category === activeTab;
    return matchesSearch && matchesCategory;
  });

  // Calculate pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentFoods = filteredFoods.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredFoods.length / itemsPerPage);

  // Generate page numbers array for pagination
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  // Handle page change
  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const { user } = useContext(AuthContext)

  const KBJU = calculateKBJU(user.weight, user.height, user.dateOfBirth, user.activityLevel, user.fitnessGoal)

  const calculateTotals = () => {
    return dailyLog.reduce((totals, item) => {
      totals.calories += item.food.calories * item.amount;
      totals.protein += item.food.protein * item.amount;
      totals.carbs += item.food.carbs * item.amount;
      totals.fat += item.food.fat * item.amount;
      return totals;
    }, { calories: 0, protein: 0, carbs: 0, fat: 0 });
  };
  
  const totals = calculateTotals();
  
  // Handle adding food to daily log
  const handleAddFood = (foodId: number, amount: number) => {
    const foodToAdd = sampleFoods.find(food => food.id === foodId);
    if (foodToAdd) {
      setDailyLog([...dailyLog, { food: foodToAdd, amount }]);
    }
  };

  return (
    <div className="animate-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Відстеження харчування</h1>
          <p className="text-gray-600 mt-1">Відстежуйте ваші прийоми їжі та харчування</p>
        </div>
      </div>

      {/* Nutrition Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 mb-8">
        <ProgressCard 
          title="Калорії" 
          value={Math.round(totals.calories)} 
          target={KBJU.calories} 
          unit="ккал" 
          color="nutrition" 
          icon={<Utensils className="h-5 w-5" />}
        />
        <ProgressCard 
          title="Білки" 
          value={Math.round(totals.protein)} 
          target={KBJU.protein[0]} 
          unit="г" 
          color="health" 
          icon={<Beef className="h-5 w-5" />}
        />
        <ProgressCard 
          title="Вуглеводи" 
          value={Math.round(totals.carbs)} 
          target={KBJU.carbs[0]} 
          unit="г" 
          color="planner" 
          icon={<Apple className="h-5 w-5" />}
        />
        <ProgressCard 
          title="Жири" 
          value={Math.round(totals.fat)} 
          target={KBJU.fats[0]} 
          unit="г" 
          color="habits" 
          icon={<Pizza className="h-5 w-5" />}
        />
      </div>

      {/* Food Log and Search */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Food Search */}
        <div className="lg:col-span-2">
          <div className="mb-4">
            <h2 className="text-xl font-bold">База даних продуктів</h2>
          </div>
          
          <div className="glass rounded-xl p-5">
            {/* Search Bar */}
            <div className="relative mb-5">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Пошук продуктів..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            
            {/* Category Tabs */}
            <div className="flex overflow-x-auto pb-2 mb-4 space-x-2">
              <button 
                onClick={() => setActiveTab("all")}
                className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
                  activeTab === "all" ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                } transition-colors`}
              >
                Усі продукти
              </button>
              <button 
                onClick={() => setActiveTab("protein")}
                className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
                  activeTab === "protein" ? "bg-health-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                } transition-colors`}
              >
                Білки
              </button>
              <button 
                onClick={() => setActiveTab("carbs")}
                className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
                  activeTab === "carbs" ? "bg-planner-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                } transition-colors`}
              >
                Вуглеводи
              </button>
              <button 
                onClick={() => setActiveTab("fat")}
                className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
                  activeTab === "fat" ? "bg-habits-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                } transition-colors`}
              >
                Жири
              </button>
            </div>
            
            {/* Food Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentFoods.map(food => (
                <FoodItem
                  key={food.id}
                  name={food.name}
                  calories={food.calories}
                  protein={food.protein}
                  carbs={food.carbs}
                  fat={food.fat}
                  serving={food.serving}
                  onAdd={(amount) => handleAddFood(food.id, amount)}
                />
              ))}
              
              {currentFoods.length === 0 && (
                <div className="col-span-2 text-center py-8">
                  <p className="text-gray-500">Не знайдено продуктів, що відповідають вашим критеріям пошуку.</p>
                </div>
              )}
            </div>

            {/* Pagination */}
            {filteredFoods.length > 0 && (
              <Pagination className="mt-6">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious 
                      href="#" 
                      onClick={(e) => {
                        e.preventDefault();
                        if (currentPage > 1) {
                          handlePageChange(currentPage - 1);
                        }
                      }}
                      disabled={currentPage === 1}
                    />
                  </PaginationItem>
                  
                  {pageNumbers.map(number => {
                    // Show limited page numbers for better UX
                    if (
                      number === 1 || 
                      number === totalPages || 
                      (number >= currentPage - 1 && number <= currentPage + 1)
                    ) {
                      return (
                        <PaginationItem key={number}>
                          <PaginationLink
                            href="#"
                            isActive={number === currentPage}
                            onClick={(e) => {
                              e.preventDefault();
                              handlePageChange(number);
                            }}
                          >
                            {number}
                          </PaginationLink>
                        </PaginationItem>
                      );
                    }
                    
                    // Add ellipsis for breaks in pagination
                    if (number === currentPage - 2 && currentPage > 3) {
                      return <PaginationItem key="ellipsis-prev"><PaginationEllipsis /></PaginationItem>;
                    }
                    
                    if (number === currentPage + 2 && currentPage < totalPages - 2) {
                      return <PaginationItem key="ellipsis-next"><PaginationEllipsis /></PaginationItem>;
                    }
                    
                    return null;
                  })}
                  
                  <PaginationItem>
                    <PaginationNext 
                      href="#" 
                      onClick={(e) => {
                        e.preventDefault();
                        if (currentPage < totalPages) {
                          handlePageChange(currentPage + 1);
                        }
                      }}
                      disabled={currentPage === totalPages}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            )}
          </div>
        </div>
        
        {/* Daily Log */}
        <div>
          <div className="mb-4">
            <h2 className="text-xl font-bold">Журнал на сьогодні</h2>
          </div>
          
          <div className="glass rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium">Прийом їжі</h3>
              <button 
                className="text-sm text-primary hover:underline"
                onClick={() => {
                  setDailyLog([]);
                }}
              >
                Очистити все
              </button>
            </div>
            
            {dailyLog.length > 0 ? (
              <div className="space-y-4">
                {dailyLog.map((item, index) => (
                  <div key={index} className="p-3 bg-white rounded-lg border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">{item.food.name}</h4>
                        <p className="text-sm text-gray-500">{item.amount} × {item.food.serving}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{Math.round(item.food.calories * item.amount)} ккал</p>
                        <p className="text-xs text-gray-500">
                          Б: {Math.round(item.food.protein * item.amount)}г &middot; 
                          В: {Math.round(item.food.carbs * item.amount)}г &middot; 
                          Ж: {Math.round(item.food.fat * item.amount)}г
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Всього</span>
                    <span className="font-medium">{Math.round(totals.calories)} ккал</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Макроси</span>
                    <span>
                      Б: {Math.round(totals.protein)}г &middot; 
                      В: {Math.round(totals.carbs)}г &middot; 
                      Ж: {Math.round(totals.fat)}г
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <Coffee className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                <p className="text-gray-500">Сьогодні ще не записано жодного прийому їжі.</p>
                <p className="text-sm text-gray-400 mt-1">Додайте продукти з бази даних, щоб почати відстеження.</p>
              </div>
            )}
          </div>
          
          <div className="glass rounded-xl p-5 mt-6">
            <h3 className="font-medium mb-4">Ваші цілі харчування</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Щоденні калорії</span>
                <span className="text-sm font-medium">{Number.isNaN(KBJU.calories) ? 0 : KBJU.calories} ккал</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Білки</span>
                <span className="text-sm font-medium">{Number.isNaN(KBJU.protein[0]) ? 0 : KBJU.protein[0]}г - {Number.isNaN(KBJU.protein[1]) ? 0 : KBJU.protein[1]}г</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Вуглеводи</span>
                <span className="text-sm font-medium">{Number.isNaN(KBJU.carbs[0]) ? 0 : KBJU.carbs[0]}г - {Number.isNaN(KBJU.carbs[1]) ? 0 : KBJU.carbs[1]}г</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Жири</span>
                <span className="text-sm font-medium">{Number.isNaN(KBJU.fats[0]) ? 0 : KBJU.fats[0]}г - {Number.isNaN(KBJU.fats[1]) ? 0 : KBJU.fats[1]}г</span>
              </div>
              
              <div className="pt-3 mt-2 border-t border-gray-100">
                <a href='/profile' className="text-primary text-sm hover:underline">
                  Налаштувати цілі харчування
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nutrition;
