
import { useEffect, useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  Download,
  PieChart,
  LineChart,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { StatCard } from '@/components/ui/stat-card';

// Dummy data for charts (in a real app, you'd use recharts)
const habitData = {
  labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'],
  values: [3, 4, 2, 5, 3, 2, 4]
};

const nutritionData = {
  labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'],
  calories: [1680, 1950, 1830, 2100, 1950, 2250, 2000],
  target: 2000
};

const Analytics = () => {
  const [timeframe, setTimeframe] = useState("week");
  
  // Calculate averages and totals
  const habitsCompleted = habitData.values.reduce((sum, val) => sum + val, 0);
  const avgHabitsPerDay = (habitsCompleted / habitData.values.length).toFixed(1);
  
  const totalCalories = nutritionData.calories.reduce((sum, val) => sum + val, 0);
  const avgCalories = Math.round(totalCalories / nutritionData.calories.length);
  
  const calorieTarget = nutritionData.target * nutritionData.calories.length;
  const caloriePercentage = Math.round((totalCalories / calorieTarget) * 100);

  return (
    <div className="animate-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Аналітика</h1>
          <p className="text-gray-600 mt-1">Відстежуйте свій прогрес та досягнення</p>
        </div>
        
        <div className="mt-4 sm:mt-0 flex flex-wrap gap-3">
          <div className="flex rounded-lg overflow-hidden border border-gray-200">
            <button 
              onClick={() => setTimeframe("week")}
              className={`px-4 py-2 text-sm ${timeframe === "week" ? "bg-primary text-white" : "bg-white text-gray-700"}`}
            >
              Тиждень
            </button>
            <button 
              onClick={() => setTimeframe("month")}
              className={`px-4 py-2 text-sm ${timeframe === "month" ? "bg-primary text-white" : "bg-white text-gray-700"}`}
            >
              Місяць
            </button>
            <button 
              onClick={() => setTimeframe("year")}
              className={`px-4 py-2 text-sm ${timeframe === "year" ? "bg-primary text-white" : "bg-white text-gray-700"}`}
            >
              Рік
            </button>
          </div>
          
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center hover:bg-gray-50 transition-colors">
            <Download className="mr-2 h-4 w-4" />
            <span>Експорт</span>
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard 
          title="Всього виконаних звичок" 
          value={habitsCompleted} 
          change="+8% у порівнянні з минулим тижнем" 
          positive={true} 
          icon={<BarChart3 className="h-5 w-5 text-primary" />} 
        />
        <StatCard 
          title="Середня кількість щоденних звичок" 
          value={avgHabitsPerDay} 
          change="Стабільно" 
          positive={true} 
          icon={<TrendingUp className="h-5 w-5 text-primary" />} 
        />
        <StatCard 
          title="Днів серії" 
          value="5" 
          change="Особистий рекорд" 
          positive={true} 
          icon={<Calendar className="h-5 w-5 text-primary" />} 
        />
        <StatCard 
          title="Ціль харчування" 
          value={`${caloriePercentage}%`} 
          change="Середня дотримання" 
          positive={caloriePercentage >= 90} 
          icon={<PieChart className="h-5 w-5 text-primary" />} 
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Habit Completion Chart */}
        <div className="glass rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Виконання звичок</h2>
            <div className="flex items-center text-sm font-medium text-green-600">
              <ArrowUpRight className="h-4 w-4 mr-1" />
              <span>8% збільшення</span>
            </div>
          </div>
          
          {/* Placeholder for actual chart - in real app, use recharts */}
          <div className="h-64 bg-white rounded-lg overflow-hidden p-4 border border-gray-100">
            <div className="h-full flex items-end justify-between">
              {habitData.values.map((value, index) => (
                <div key={index} className="flex flex-col items-center w-full">
                  <div 
                    className="w-8 bg-primary/80 rounded-t-md transition-all hover:bg-primary"
                    style={{ height: `${value * 10}%` }}
                  ></div>
                  <div className="text-xs mt-2 text-gray-500">{habitData.labels[index]}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-500">Найчастіше виконується</div>
              <div className="text-lg font-bold mt-1">Ранкова медитація</div>
              <div className="text-sm text-gray-500 mt-1">7 днів поспіль</div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-500">Потребує покращення</div>
              <div className="text-lg font-bold mt-1">Тренування</div>
              <div className="text-sm text-gray-500 mt-1">50% виконання</div>
            </div>
          </div>
        </div>
        
        {/* Nutrition Chart */}
        <div className="glass rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Споживання калорій</h2>
            <div className="flex items-center text-sm font-medium text-yellow-600">
              <ArrowDownRight className="h-4 w-4 mr-1" />
              <span>{Math.abs(2000 - avgCalories)} від цілі</span>
            </div>
          </div>
          
          {/* Placeholder for actual chart - in real app, use recharts */}
          <div className="h-64 bg-white rounded-lg overflow-hidden p-4 border border-gray-100">
            <div className="h-full flex items-end justify-between relative">
              {/* Target line */}
              <div 
                className="absolute w-full border-t-2 border-dashed border-red-400"
                style={{ top: '40%' }}
              >
                <div className="absolute -top-6 right-0 text-xs text-red-500">Ціль: {nutritionData.target} ккал</div>
              </div>
              
              {nutritionData.calories.map((value, index) => (
                <div key={index} className="flex flex-col items-center w-full">
                  <div 
                    className={`w-8 rounded-t-md transition-all ${
                      value > nutritionData.target ? 'bg-yellow-400 hover:bg-yellow-500' : 'bg-green-400 hover:bg-green-500'
                    }`}
                    style={{ height: `${(value / 2500) * 100}%` }}
                  ></div>
                  <div className="text-xs mt-2 text-gray-500">{habitData.labels[index]}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="p-3 bg-gray-50 rounded-lg text-center">
              <div className="text-sm text-gray-500">Сер. калорій</div>
              <div className="text-lg font-bold mt-1">{avgCalories}</div>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg text-center">
              <div className="text-sm text-gray-500">Сер. білків</div>
              <div className="text-lg font-bold mt-1">105г</div>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg text-center">
              <div className="text-sm text-gray-500">Споживання води</div>
              <div className="text-lg font-bold mt-1">2.1л</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
