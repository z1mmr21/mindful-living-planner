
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
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  values: [3, 4, 2, 5, 3, 2, 4]
};

const nutritionData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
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
          <h1 className="text-3xl font-bold">Analytics</h1>
          <p className="text-gray-600 mt-1">Track your progress and achievements</p>
        </div>
        
        <div className="mt-4 sm:mt-0 flex flex-wrap gap-3">
          <div className="flex rounded-lg overflow-hidden border border-gray-200">
            <button 
              onClick={() => setTimeframe("week")}
              className={`px-4 py-2 text-sm ${timeframe === "week" ? "bg-primary text-white" : "bg-white text-gray-700"}`}
            >
              Week
            </button>
            <button 
              onClick={() => setTimeframe("month")}
              className={`px-4 py-2 text-sm ${timeframe === "month" ? "bg-primary text-white" : "bg-white text-gray-700"}`}
            >
              Month
            </button>
            <button 
              onClick={() => setTimeframe("year")}
              className={`px-4 py-2 text-sm ${timeframe === "year" ? "bg-primary text-white" : "bg-white text-gray-700"}`}
            >
              Year
            </button>
          </div>
          
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center hover:bg-gray-50 transition-colors">
            <Download className="mr-2 h-4 w-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard 
          title="Total Habits Completed" 
          value={habitsCompleted} 
          change="+8% vs last week" 
          positive={true} 
          icon={<BarChart3 className="h-5 w-5 text-primary" />} 
        />
        <StatCard 
          title="Average Daily Habits" 
          value={avgHabitsPerDay} 
          change="Consistent" 
          positive={true} 
          icon={<TrendingUp className="h-5 w-5 text-primary" />} 
        />
        <StatCard 
          title="Streak Days" 
          value="5" 
          change="Personal best" 
          positive={true} 
          icon={<Calendar className="h-5 w-5 text-primary" />} 
        />
        <StatCard 
          title="Nutrition Goal" 
          value={`${caloriePercentage}%`} 
          change="Average adherence" 
          positive={caloriePercentage >= 90} 
          icon={<PieChart className="h-5 w-5 text-primary" />} 
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Habit Completion Chart */}
        <div className="glass rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Habit Completion</h2>
            <div className="flex items-center text-sm font-medium text-green-600">
              <ArrowUpRight className="h-4 w-4 mr-1" />
              <span>8% increase</span>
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
              <div className="text-sm text-gray-500">Most Completed</div>
              <div className="text-lg font-bold mt-1">Morning Meditation</div>
              <div className="text-sm text-gray-500 mt-1">7 days streak</div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-500">Needs Improvement</div>
              <div className="text-lg font-bold mt-1">Exercise</div>
              <div className="text-sm text-gray-500 mt-1">50% completion</div>
            </div>
          </div>
        </div>
        
        {/* Nutrition Chart */}
        <div className="glass rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Calorie Intake</h2>
            <div className="flex items-center text-sm font-medium text-yellow-600">
              <ArrowDownRight className="h-4 w-4 mr-1" />
              <span>{Math.abs(2000 - avgCalories)} from target</span>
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
                <div className="absolute -top-6 right-0 text-xs text-red-500">Target: {nutritionData.target} kcal</div>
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
              <div className="text-sm text-gray-500">Avg. Calories</div>
              <div className="text-lg font-bold mt-1">{avgCalories}</div>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg text-center">
              <div className="text-sm text-gray-500">Avg. Protein</div>
              <div className="text-lg font-bold mt-1">105g</div>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg text-center">
              <div className="text-sm text-gray-500">Water Intake</div>
              <div className="text-lg font-bold mt-1">2.1L</div>
            </div>
          </div>
        </div>
        
        {/* Weekly Summary */}
        {/* <div className="glass rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Weekly Summary</h2>
            <LineChart className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-500">Overall Completion</span>
                <span className="text-sm font-medium">78%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-500">Habits (15/20)</span>
                <span className="text-sm font-medium">75%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-habits-500 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-500">Events (8/10)</span>
                <span className="text-sm font-medium">80%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-planner-500 rounded-full" style={{ width: '80%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-500">Nutrition (5/7 days)</span>
                <span className="text-sm font-medium">71%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-nutrition-500 rounded-full" style={{ width: '71%' }}></div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium mb-2">Weekly Insights</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Strong performance in morning routines
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Consistent meal tracking on weekdays
              </li>
              <li className="flex items-start">
                <span className="text-yellow-500 mr-2">•</span>
                Weekend workouts need improvement
              </li>
            </ul>
          </div>
        </div>
         */}
        {/* Achievements and Streaks */}
        {/* <div className="glass rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Achievements</h2>
            <TrendingUp className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-white border border-gray-100 rounded-lg text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-3">
                <Calendar className="h-6 w-6" />
              </div>
              <div className="text-lg font-bold">5 Days</div>
              <div className="text-sm text-gray-500">Current Streak</div>
            </div>
            
            <div className="p-4 bg-white border border-gray-100 rounded-lg text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-habits-100 text-habits-600 mb-3">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div className="text-lg font-bold">15 Days</div>
              <div className="text-sm text-gray-500">Best Streak</div>
            </div>
          </div>
          
          <h3 className="font-medium mb-3">Recent Badges</h3>
          
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="p-3 bg-white border border-gray-100 rounded-lg text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-yellow-100 text-yellow-600 mb-2">
                <Calendar className="h-5 w-5" />
              </div>
              <div className="text-xs font-medium">Week Warrior</div>
            </div>
            
            <div className="p-3 bg-white border border-gray-100 rounded-lg text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-green-100 text-green-600 mb-2">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div className="text-xs font-medium">Consistency</div>
            </div>
            
            <div className="p-3 bg-white border border-gray-100 rounded-lg text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-600 mb-2">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div className="text-xs font-medium">Data Master</div>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium mb-2">Your Ranking</h3>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg font-bold">Top 15%</div>
                <div className="text-sm text-gray-500">Among all users</div>
              </div>
              <button className="text-primary text-sm hover:underline">
                View Leaderboard
              </button>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Analytics;
