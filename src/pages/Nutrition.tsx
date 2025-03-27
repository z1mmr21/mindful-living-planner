
import { useState } from 'react';
import { 
  Utensils, 
  Plus, 
  Apple, 
  Search,
  ArrowRight,
  Pizza,
  Coffee,
  Beef
} from 'lucide-react';
import { ProgressCard } from '@/components/ui/progress-card';
import { FoodItem } from '@/components/ui/food-item';

// Sample food database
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
  }
];

const Nutrition = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [dailyLog, setDailyLog] = useState<any[]>([]);
  
  // Filter foods based on search and category
  const filteredFoods = sampleFoods.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeTab === "all" || food.category === activeTab;
    return matchesSearch && matchesCategory;
  });
  
  // Calculate nutrition totals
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
        
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="bg-primary text-white px-4 py-2 rounded-lg flex items-center hover:bg-primary/90 transition-colors">
            <Plus className="mr-2 h-4 w-4" />
            <span>Додати власну їжу</span>
          </button>
        </div>
      </div>

      {/* Nutrition Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 mb-8">
        <ProgressCard 
          title="Калорії" 
          value={Math.round(totals.calories)} 
          target={2000} 
          unit="ккал" 
          color="nutrition" 
          icon={<Utensils className="h-5 w-5" />}
        />
        <ProgressCard 
          title="Білки" 
          value={Math.round(totals.protein)} 
          target={120} 
          unit="г" 
          color="health" 
          icon={<Beef className="h-5 w-5" />}
        />
        <ProgressCard 
          title="Вуглеводи" 
          value={Math.round(totals.carbs)} 
          target={250} 
          unit="г" 
          color="planner" 
          icon={<Apple className="h-5 w-5" />}
        />
        <ProgressCard 
          title="Жири" 
          value={Math.round(totals.fat)} 
          target={65} 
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
              <button 
                className="px-4 py-2 rounded-full text-sm whitespace-nowrap bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
              >
                Вибрані
              </button>
              <button 
                className="px-4 py-2 rounded-full text-sm whitespace-nowrap bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
              >
                Нещодавні
              </button>
            </div>
            
            {/* Food Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFoods.map(food => (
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
              
              {filteredFoods.length === 0 && (
                <div className="col-span-2 text-center py-8">
                  <p className="text-gray-500">Не знайдено продуктів, що відповідають вашим критеріям пошуку.</p>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Daily Log */}
        <div>
          <div className="mb-4">
            <h2 className="text-xl font-bold">Журнал на сьогодні</h2>
          </div>
          
          <div className="glass rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium">Прийоми їжі</h3>
              <button className="text-sm text-primary hover:underline">Очистити все</button>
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
            
            <div className="mt-6">
              <button className="w-full py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 text-sm transition-colors flex items-center justify-center">
                <span>Переглянути історію прийомів їжі</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>
          
          <div className="glass rounded-xl p-5 mt-6">
            <h3 className="font-medium mb-4">Ваші цілі харчування</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Щоденні калорії</span>
                <span className="text-sm font-medium">2,000 ккал</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Білки</span>
                <span className="text-sm font-medium">120г (24%)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Вуглеводи</span>
                <span className="text-sm font-medium">250г (50%)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Жири</span>
                <span className="text-sm font-medium">65г (26%)</span>
              </div>
              
              <div className="pt-3 mt-2 border-t border-gray-100">
                <button className="text-primary text-sm hover:underline">
                  Налаштувати цілі харчування
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nutrition;
