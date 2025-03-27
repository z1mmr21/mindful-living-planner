
import { 
  CheckCircle, 
  CalendarDays, 
  ArrowRight, 
  Utensils, 
  TrendingUp,
  Activity
} from 'lucide-react';
import { StatCard } from '@/components/ui/stat-card';
import { HabitCard } from '@/components/ui/habit-card';
import { ProgressCard } from '@/components/ui/progress-card';
import { CalendarEvent } from '@/components/ui/calendar-event';

const Index = () => {
  // Sample data - in a real app, this would come from an API or state management
  const todayDate = new Date().toLocaleDateString('uk-UA', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="animate-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <p className="text-sm font-medium text-gray-500">Ласкаво просимо</p>
          <h1 className="text-3xl font-bold">Панель керування</h1>
          <p className="text-gray-600 mt-1">{todayDate}</p>
        </div>
        
        <div className="mt-4 sm:mt-0">
          <a href='/profile' className="bg-primary text-white px-4 py-2 rounded-lg flex items-center hover:bg-primary/90 transition-colors">
            <span>Ваш профіль</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard 
          title="Виконано звичок" 
          value="3/5" 
          change="60% сьогодні" 
          positive={true} 
          icon={<CheckCircle className="h-5 w-5 text-health-600" />} 
        />
        <StatCard 
          title="Події сьогодні" 
          value="4" 
          change="2 виконано" 
          positive={true} 
          icon={<CalendarDays className="h-5 w-5 text-planner-600" />} 
        />
        <StatCard 
          title="Калорії" 
          value="1,450" 
          change="72% від мети" 
          positive={true} 
          icon={<Utensils className="h-5 w-5 text-nutrition-600" />} 
        />
        <StatCard 
          title="Активні дні" 
          value="5" 
          change="Серія" 
          positive={true} 
          icon={<TrendingUp className="h-5 w-5 text-habits-600" />} 
        />
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Habits section */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Звички на сьогодні</h2>
            <a href="/habits" className="text-primary flex items-center text-sm">
              Переглянути всі <ArrowRight className="ml-1 h-4 w-4" />
            </a>
          </div>
          
          <div className="space-y-4">
            <HabitCard 
              name="Ранкова медитація" 
              description="10 хвилин усвідомленості" 
              streak={5} 
              category="Благополуччя" 
              status="completed" 
            />
            <HabitCard 
              name="8 склянок води" 
              description="Вживайте воду протягом дня" 
              streak={2} 
              category="Здоров'я" 
              status="pending" 
            />
            <HabitCard 
              name="Читання 30 хвилин" 
              description="Продовжити поточну книгу" 
              streak={10} 
              category="Особисте" 
              status="pending" 
            />
            <HabitCard 
              name="Фізичні вправи" 
              description="30 хвилин кардіо або силові" 
              streak={3} 
              category="Фітнес" 
              status="pending" 
            />
          </div>
        </div>

        {/* Day planner section */}
        <div>
          <div className="mb-4">
            <h2 className="text-xl font-bold">Розклад на сьогодні</h2>
          </div>
          
          <div className="glass rounded-xl p-4 mb-6">
            <CalendarEvent 
              title="Командна зустріч" 
              time="9:00 - 10:00" 
              category="work" 
              isCompleted={true}
            />
            <CalendarEvent 
              title="Тренування в залі" 
              time="12:30 - 13:30" 
              category="fitness" 
              isCompleted={false}
            />
            <CalendarEvent 
              title="Візит до лікаря" 
              time="15:00 - 16:00" 
              category="health" 
              isCompleted={false}
            />
            <CalendarEvent 
              title="Сімейна вечеря" 
              time="19:00 - 20:30" 
              category="personal" 
              isCompleted={false}
            />
            
            <div className="mt-4">
              <a href="/planner" className="text-primary flex items-center text-sm justify-center">
                Переглянути повний календар <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </div>
          </div>
          
          <div className="mb-4">
            <h2 className="text-xl font-bold">Звіт про харчування</h2>
          </div>
          
          <div className="space-y-4">
            <ProgressCard 
              title="Калорії" 
              value={1450} 
              target={2000} 
              unit="ккал" 
              color="nutrition" 
              icon={<Utensils className="h-5 w-5" />}
            />
            <div className="grid grid-cols-3 gap-3">
              <ProgressCard 
                title="Білки" 
                value={75} 
                target={120} 
                unit="г" 
                color="health" 
              />
              <ProgressCard 
                title="Вуглеводи" 
                value={180} 
                target={250} 
                unit="г" 
                color="planner" 
              />
              <ProgressCard 
                title="Жири" 
                value={45} 
                target={65} 
                unit="г" 
                color="habits" 
              />
            </div>
            
            <div className="mt-2">
              <a href="/nutrition" className="text-primary flex items-center text-sm justify-center">
                Відстежувати харчування <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
