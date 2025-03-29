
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
import { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '@/context/Auth/AuthProvider';

const Index = () => {
  // Sample data - in a real app, this would come from an API or state management
  const todayDate = new Date().toLocaleDateString('uk-UA', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const { user } = useContext(AuthContext);
  const [habits, setHabits] = useState([]);
  const [totalHabitsCounter, setTotalHabitsCounter] = useState(0);
  const [filter, setFilter] = useState("all");
  const [openNewHabitDialog, setOpenNewHabitDialog] = useState(false);
  const [events, setEvents] = useState([]);
  const [nextDayEvents, setNextDayEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        if (!user?.userId) return;
        const editedDate = selectedDate;
        
        editedDate.setHours(editedDate.getHours() + 2);

        const datePart = editedDate.toISOString().split('T')[0];

        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/Events?userId=${user.userId}&date=${datePart}`
        );

        setEvents(response.data);
      } catch (error) {
        console.error('Error fetching events:', error);
      }
    };
    
    fetchEvents();
  }, [user, selectedDate]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await axios.get(`${import.meta.env.VITE_API_URL}/api/Habit/user/${user.userId}`);
        
        const data = result.data

        return data;

      } catch {
        return [];
      }
    };

    fetchData().then(data => {
      setHabits(data);
      setTotalHabitsCounter(data.length);
    });
  }, [setHabits, user]);
  
  const addHours = (dateString, hours) => {
    const date = new Date(dateString);
    date.setHours(date.getHours() + hours);
    return date.toISOString().split('T')[1].split(':').slice(0, 2).join(':');
  };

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
          title="Виконані звички" 
          value={`${habits.filter(habit => habit.executions[habit.executions.length - 1].status === 0).length}/${totalHabitsCounter}`} 
          change={habits.filter(habit => habit.executions[habit.executions.length - 1].status === 0).length / totalHabitsCounter * 100} 
          positive={true} 
          icon={<CheckCircle className="h-5 w-5 text-health-600" />} 
        />
        <StatCard 
          title="Сьогоднішні події" 
          value={events.length} 
          change={events.filter(event => event.isCompleted).length / events.length * 100} 
          positive={true} 
          icon={<CalendarDays className="h-5 w-5 text-planner-600" />} 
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
            {habits.map(habit => (
              <HabitCard
                isDisabled
                key={habit.id}
                title={habit.title} 
                description={habit.description} 
                category={habit.category} 
                status={habit.executions[habit.executions.length - 1].status} 
              />
            ))}
          </div>
        </div>

        {/* Day planner section */}
        <div>
          <div className="mb-4">
            <h2 className="text-xl font-bold">Розклад на сьогодні</h2>
          </div>
          
          <div className="glass rounded-xl p-4 mb-6">
            {events.map(event => (
              <CalendarEvent
                key={event.id}
                title={event.title}
                time={`${addHours(event.startTime, 4)}-${addHours(event.endTime, 4)}`}
                category={event.category}
                isCompleted={event.status}
              />
            ))}
            
            <div className="mt-4">
              <a href="/planner" className="text-primary flex items-center text-sm justify-center">
                Повний календар <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </div>
          </div>
          
          <div className="mb-4">
            <h2 className="text-xl font-bold">Зведення харчування</h2>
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
                Відстеження їжі <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
