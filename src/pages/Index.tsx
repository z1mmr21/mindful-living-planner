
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
  const todayDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="animate-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <p className="text-sm font-medium text-gray-500">Welcome back</p>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-600 mt-1">{todayDate}</p>
        </div>
        
        <div className="mt-4 sm:mt-0">
          <a href='/profile' className="bg-primary text-white px-4 py-2 rounded-lg flex items-center hover:bg-primary/90 transition-colors">
            <span>Your Profile</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard 
          title="Habits Completed" 
          value="3/5" 
          change="60% today" 
          positive={true} 
          icon={<CheckCircle className="h-5 w-5 text-health-600" />} 
        />
        <StatCard 
          title="Today's Events" 
          value="4" 
          change="2 completed" 
          positive={true} 
          icon={<CalendarDays className="h-5 w-5 text-planner-600" />} 
        />
        <StatCard 
          title="Calories" 
          value="1,450" 
          change="72% of target" 
          positive={true} 
          icon={<Utensils className="h-5 w-5 text-nutrition-600" />} 
        />
        <StatCard 
          title="Active Days" 
          value="5" 
          change="Streak" 
          positive={true} 
          icon={<TrendingUp className="h-5 w-5 text-habits-600" />} 
        />
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Habits section */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Today's Habits</h2>
            <a href="/habits" className="text-primary flex items-center text-sm">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </a>
          </div>
          
          <div className="space-y-4">
            <HabitCard 
              name="Morning Meditation" 
              description="10 minutes of mindfulness" 
              streak={5} 
              category="Wellness" 
              status="completed" 
            />
            <HabitCard 
              name="8 Glasses of Water" 
              description="Stay hydrated throughout the day" 
              streak={2} 
              category="Health" 
              status="pending" 
            />
            <HabitCard 
              name="Read for 30 Minutes" 
              description="Continue current book" 
              streak={10} 
              category="Personal" 
              status="pending" 
            />
            <HabitCard 
              name="Exercise" 
              description="30 minutes cardio or strength" 
              streak={3} 
              category="Fitness" 
              status="pending" 
            />
          </div>
        </div>

        {/* Day planner section */}
        <div>
          <div className="mb-4">
            <h2 className="text-xl font-bold">Today's Schedule</h2>
          </div>
          
          <div className="glass rounded-xl p-4 mb-6">
            <CalendarEvent 
              title="Team Meeting" 
              time="9:00 AM - 10:00 AM" 
              category="work" 
              isCompleted={true}
            />
            <CalendarEvent 
              title="Gym Workout" 
              time="12:30 PM - 1:30 PM" 
              category="fitness" 
              isCompleted={false}
            />
            <CalendarEvent 
              title="Doctor Appointment" 
              time="3:00 PM - 4:00 PM" 
              category="health" 
              isCompleted={false}
            />
            <CalendarEvent 
              title="Family Dinner" 
              time="7:00 PM - 8:30 PM" 
              category="personal" 
              isCompleted={false}
            />
            
            <div className="mt-4">
              <a href="/planner" className="text-primary flex items-center text-sm justify-center">
                View Full Calendar <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </div>
          </div>
          
          <div className="mb-4">
            <h2 className="text-xl font-bold">Nutrition Summary</h2>
          </div>
          
          <div className="space-y-4">
            <ProgressCard 
              title="Calories" 
              value={1450} 
              target={2000} 
              unit="kcal" 
              color="nutrition" 
              icon={<Utensils className="h-5 w-5" />}
            />
            <div className="grid grid-cols-3 gap-3">
              <ProgressCard 
                title="Protein" 
                value={75} 
                target={120} 
                unit="g" 
                color="health" 
              />
              <ProgressCard 
                title="Carbs" 
                value={180} 
                target={250} 
                unit="g" 
                color="planner" 
              />
              <ProgressCard 
                title="Fat" 
                value={45} 
                target={65} 
                unit="g" 
                color="habits" 
              />
            </div>
            
            <div className="mt-2">
              <a href="/nutrition" className="text-primary flex items-center text-sm justify-center">
                Track Food <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
