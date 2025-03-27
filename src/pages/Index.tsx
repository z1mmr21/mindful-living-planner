
import { Button } from "@/components/ui/button";
import { ProgressCard } from "@/components/ui/progress-card";
import { StatCard } from "@/components/ui/stat-card";
import { CalendarEvent } from "@/components/ui/calendar-event";
import { 
  LineChart,
  Heart,
  ArrowRight,
  Home,
  Brain,
  Smile,
  Utensils,
  Dumbbell,
  Leaf,
  CheckCircle,
  CalendarDays,
  ChevronRight
} from "lucide-react";

// Тимчасові дані для прикладу
const weekActivities = [
  { day: "Пн", value: 65 },
  { day: "Вт", value: 45 },
  { day: "Ср", value: 80 },
  { day: "Чт", value: 60 },
  { day: "Пт", value: 75 },
  { day: "Сб", value: 90 },
  { day: "Нд", value: 50 },
];

const todayEvents = [
  {
    id: 1,
    time: "08:00",
    title: "Ранкова медитація",
    duration: "20 хв",
    category: "mindfulness",
  },
  {
    id: 2,
    time: "12:30",
    title: "Обідня прогулянка",
    duration: "30 хв",
    category: "exercise",
  },
  {
    id: 3,
    time: "18:00",
    title: "Вечірня йога",
    duration: "45 хв",
    category: "exercise",
  },
];

// Головна сторінка
const Index = () => {
  return (
    <div className="animate-slide-up">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Вітаємо у Mindful Living</h1>
        <p className="text-gray-600 mt-1">Ваш персональний асистент здорового життя</p>
      </div>

      {/* Progress Overview */}
      <div className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Ваш прогрес</h2>
          <Button variant="ghost" className="text-sm flex items-center">
            <span>Переглянути все</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <ProgressCard 
            title="Здоров'я" 
            value={75} 
            target={100} 
            unit="%" 
            color="health" 
            icon={<Heart className="h-5 w-5" />}
          />
          <ProgressCard 
            title="Звички" 
            value={85} 
            target={100} 
            unit="%" 
            color="habits" 
            icon={<CheckCircle className="h-5 w-5" />}
          />
          <ProgressCard 
            title="Планування" 
            value={60} 
            target={100} 
            unit="%" 
            color="planner" 
            icon={<CalendarDays className="h-5 w-5" />}
          />
          <ProgressCard 
            title="Харчування" 
            value={70} 
            target={100} 
            unit="%" 
            color="nutrition" 
            icon={<Utensils className="h-5 w-5" />}
          />
        </div>
      </div>

      {/* Main Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Chart */}
        <div className="lg:col-span-2">
          <div className="glass rounded-xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold">Тижнева активність</h3>
              <div className="flex items-center text-sm text-gray-500">
                <span>Останні 7 днів</span>
              </div>
            </div>
            
            <div className="h-56">
              <LineChart />
            </div>
          </div>

          {/* Today Events */}
          <div className="glass rounded-xl p-6 mt-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold">Події на сьогодні</h3>
              <Button variant="ghost" className="text-sm flex items-center">
                <span>Всі події</span>
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-3">
              {todayEvents.map(event => (
                <CalendarEvent 
                  key={event.id}
                  time={event.time}
                  title={event.title}
                  duration={event.duration}
                  category={event.category}
                />
              ))}
              
              <Button variant="outline" className="w-full mt-2 text-sm">
                + Додати нову подію
              </Button>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="space-y-6">
          {/* Wellness Stats */}
          <div className="glass rounded-xl p-6">
            <h3 className="font-bold mb-4">Показники благополуччя</h3>
            
            <div className="space-y-4">
              <StatCard 
                title="Сон" 
                value="7г 20хв" 
                trend="+5%" 
                icon={<Home className="h-5 w-5" />}
              />
              <StatCard 
                title="Стрес" 
                value="Низький" 
                trend="-12%" 
                icon={<Brain className="h-5 w-5" />}
                trendDirection="down"
              />
              <StatCard 
                title="Настрій" 
                value="Чудовий" 
                trend="+8%" 
                icon={<Smile className="h-5 w-5" />}
              />
              <StatCard 
                title="Фізична активність" 
                value="45хв" 
                trend="+15%" 
                icon={<Dumbbell className="h-5 w-5" />}
              />
            </div>
          </div>
          
          {/* Habits Overview */}
          <div className="glass rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold">Ваші звички</h3>
              <Button variant="ghost" className="text-sm flex items-center">
                <span>Перейти</span>
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-habits-100 flex items-center justify-center mr-3">
                    <Leaf className="h-4 w-4 text-habits-500" />
                  </div>
                  <span className="text-sm">Медитація</span>
                </div>
                <span className="text-sm text-gray-500">5/7</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-health-100 flex items-center justify-center mr-3">
                    <Dumbbell className="h-4 w-4 text-health-500" />
                  </div>
                  <span className="text-sm">Фізичні вправи</span>
                </div>
                <span className="text-sm text-gray-500">3/5</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-nutrition-100 flex items-center justify-center mr-3">
                    <Utensils className="h-4 w-4 text-nutrition-500" />
                  </div>
                  <span className="text-sm">Здорове харчування</span>
                </div>
                <span className="text-sm text-gray-500">7/7</span>
              </div>
              
              <Button variant="outline" className="w-full mt-3 text-sm">
                + Створити нову звичку
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
