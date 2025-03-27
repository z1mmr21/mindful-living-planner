
import { useState, useEffect } from 'react';
import { 
  Utensils, 
  Plus, 
  Apple, 
  Search,
  ArrowRight,
  Pizza,
  Coffee,
  Beef,
  Loader2,
  X,
  Info
} from 'lucide-react';
import { ProgressCard } from '@/components/ui/progress-card';
import { FoodItem as FoodItemComponent } from '@/components/ui/food-item';
import { searchFoods } from '@/services/edamamService';
import { FoodItem, DailyLogItem, NutritionTotals } from '@/types/edamam';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import debounce from 'lodash/debounce';

const Nutrition = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [dailyLog, setDailyLog] = useState<DailyLogItem[]>([]);
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);
  
  // Дебаунс пошуку
  const debouncedSearch = debounce(async (query: string) => {
    if (query.trim() === '') {
      setFoods([]);
      setSearchPerformed(false);
      return;
    }
    
    setIsLoading(true);
    try {
      const results = await searchFoods(query);
      setFoods(results);
      setSearchPerformed(true);
    } catch (error) {
      console.error('Error searching foods:', error);
      toast.error('Помилка при пошуку продуктів', {
        description: 'Спробуйте пізніше або змініть запит'
      });
      setFoods([]);
    } finally {
      setIsLoading(false);
    }
  }, 500);
  
  // Викликаємо пошук при зміні searchTerm
  useEffect(() => {
    debouncedSearch(searchTerm);
    
    // Очищення дебаунса при розмонтуванні
    return () => debouncedSearch.cancel();
  }, [searchTerm]);
  
  // Фільтруємо продукти за категорією
  const filteredFoods = foods.filter(food => {
    return activeTab === "all" || food.category === activeTab;
  });
  
  // Розраховуємо загальні нутрієнти
  const calculateTotals = (): NutritionTotals => {
    return dailyLog.reduce((totals, item) => {
      totals.calories += item.food.calories * item.amount;
      totals.protein += item.food.protein * item.amount;
      totals.carbs += item.food.carbs * item.amount;
      totals.fat += item.food.fat * item.amount;
      return totals;
    }, { calories: 0, protein: 0, carbs: 0, fat: 0 });
  };
  
  const totals = calculateTotals();
  
  // Додаємо продукт до щоденного журналу
  const handleAddFood = (foodId: string, amount: number) => {
    const foodToAdd = foods.find(food => food.id === foodId);
    if (foodToAdd) {
      setDailyLog([...dailyLog, { food: foodToAdd, amount }]);
      toast.success('Продукт додано', {
        description: `${foodToAdd.name} додано до журналу`
      });
    }
  };

  // Очистити журнал
  const clearLog = () => {
    setDailyLog([]);
    toast.info('Журнал харчування очищено');
  };

  // Видалити один запис з журналу
  const removeLogItem = (index: number) => {
    const newLog = [...dailyLog];
    newLog.splice(index, 1);
    setDailyLog(newLog);
    toast.info('Запис видалено з журналу');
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
            <p className="text-sm text-gray-500">Пошук відбувається через API Edamam</p>
          </div>
          
          <div className="glass rounded-xl p-5">
            {/* Search Bar */}
            <div className="relative mb-5">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Введіть назву продукту англійською..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              {searchTerm && (
                <button 
                  onClick={() => {
                    setSearchTerm("");
                    setFoods([]);
                    setSearchPerformed(false);
                  }}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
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
            
            {/* Loading indicator or food grid */}
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-10">
                <Loader2 className="h-10 w-10 text-primary animate-spin mb-4" />
                <p className="text-gray-500">Шукаємо продукти...</p>
              </div>
            ) : (
              <>
                {/* Food Grid */}
                {filteredFoods.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredFoods.map(food => (
                      <FoodItemComponent
                        key={food.id}
                        name={food.name}
                        calories={food.calories}
                        protein={food.protein}
                        carbs={food.carbs}
                        fat={food.fat}
                        serving={food.serving}
                        image={food.image}
                        onAdd={(amount) => handleAddFood(food.id, amount)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    {searchPerformed ? (
                      <>
                        <Info className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                        <p className="text-gray-500">Не знайдено продуктів, що відповідають вашим критеріям пошуку.</p>
                        <p className="text-sm text-gray-400 mt-1">Спробуйте змінити запит або категорію.</p>
                      </>
                    ) : (
                      <>
                        <Search className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                        <p className="text-gray-500">Введіть назву продукту англійською для пошуку.</p>
                        <p className="text-sm text-gray-400 mt-1">Наприклад: "apple", "chicken", "rice"</p>
                      </>
                    )}
                  </div>
                )}
              </>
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
              <h3 className="font-medium">Прийоми їжі</h3>
              <button 
                className="text-sm text-primary hover:underline"
                onClick={clearLog}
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
                      <div className="flex items-start">
                        <div className="text-right mr-2">
                          <p className="font-medium">{Math.round(item.food.calories * item.amount)} ккал</p>
                          <p className="text-xs text-gray-500">
                            Б: {Math.round(item.food.protein * item.amount)}г &middot; 
                            В: {Math.round(item.food.carbs * item.amount)}г &middot; 
                            Ж: {Math.round(item.food.fat * item.amount)}г
                          </p>
                        </div>
                        <button 
                          onClick={() => removeLogItem(index)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <X size={16} />
                        </button>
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
