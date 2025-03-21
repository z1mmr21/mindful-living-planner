
import { useState } from 'react';
import { 
  Plus, 
  Filter, 
  CheckCircle, 
  Calendar, 
  BarChart3,
  AlertCircle
} from 'lucide-react';
import { HabitCard } from '@/components/ui/habit-card';

// Sample data
const sampleHabits = [
  {
    id: 1,
    name: "Morning Meditation",
    description: "10 minutes of mindfulness",
    streak: 5,
    category: "Wellness",
    frequency: "Daily",
    status: "completed" as const
  },
  {
    id: 2,
    name: "8 Glasses of Water",
    description: "Stay hydrated throughout the day",
    streak: 2,
    category: "Health",
    frequency: "Daily",
    status: "pending" as const
  },
  {
    id: 3,
    name: "Read for 30 Minutes",
    description: "Continue current book",
    streak: 10,
    category: "Personal",
    frequency: "Daily",
    status: "pending" as const
  },
  {
    id: 4,
    name: "Exercise",
    description: "30 minutes cardio or strength",
    streak: 3,
    category: "Fitness",
    frequency: "3x Week",
    status: "pending" as const
  },
  {
    id: 5,
    name: "Take Vitamins",
    description: "Daily supplements",
    streak: 15,
    category: "Health",
    frequency: "Daily",
    status: "completed" as const
  },
  {
    id: 6,
    name: "Practice Guitar",
    description: "15 minutes minimum",
    streak: 0,
    category: "Hobby",
    frequency: "Daily",
    status: "missed" as const
  },
  {
    id: 7,
    name: "Journaling",
    description: "Write about your day",
    streak: 7,
    category: "Wellness",
    frequency: "Daily",
    status: "pending" as const
  }
];

const Habits = () => {
  const [habits, setHabits] = useState(sampleHabits);
  const [filter, setFilter] = useState("all");
  
  // Filter habits based on selected filter
  const filteredHabits = habits.filter(habit => {
    if (filter === "all") return true;
    return habit.status === filter;
  });
  
  const handleHabitStatusChange = (id: number, status: "completed" | "missed" | "pending") => {
    setHabits(habits.map(habit => 
      habit.id === id ? { ...habit, status } : habit
    ));
  };

  return (
    <div className="animate-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Habit Tracker</h1>
          <p className="text-gray-600 mt-1">Track and build your daily habits</p>
        </div>
        
        <div className="mt-4 sm:mt-0">
          <button className="bg-primary text-white px-4 py-2 rounded-lg flex items-center hover:bg-primary/90 transition-colors">
            <Plus className="mr-2 h-4 w-4" />
            <span>New Habit</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="glass rounded-xl p-5">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-health-100 text-health-600 mr-4">
              <CheckCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Completed Today</p>
              <h2 className="text-2xl font-bold">2/7</h2>
            </div>
          </div>
        </div>
        
        <div className="glass rounded-xl p-5">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-habits-100 text-habits-600 mr-4">
              <Calendar className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Current Streaks</p>
              <h2 className="text-2xl font-bold">3 Habits</h2>
            </div>
          </div>
        </div>
        
        <div className="glass rounded-xl p-5">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-planner-100 text-planner-600 mr-4">
              <BarChart3 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Weekly Progress</p>
              <h2 className="text-2xl font-bold">68%</h2>
            </div>
          </div>
        </div>
        
        <div className="glass rounded-xl p-5">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-red-100 text-red-600 mr-4">
              <AlertCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Needs Attention</p>
              <h2 className="text-2xl font-bold">1 Habit</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button 
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-full text-sm ${
            filter === "all" ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          } transition-colors`}
        >
          All Habits
        </button>
        <button 
          onClick={() => setFilter("completed")}
          className={`px-4 py-2 rounded-full text-sm ${
            filter === "completed" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          } transition-colors`}
        >
          Completed
        </button>
        <button 
          onClick={() => setFilter("pending")}
          className={`px-4 py-2 rounded-full text-sm ${
            filter === "pending" ? "bg-yellow-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          } transition-colors`}
        >
          Pending
        </button>
        <button 
          onClick={() => setFilter("missed")}
          className={`px-4 py-2 rounded-full text-sm ${
            filter === "missed" ? "bg-red-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          } transition-colors`}
        >
          Missed
        </button>
        
        <div className="ml-auto">
          <button className="flex items-center px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">
            <Filter className="h-4 w-4 mr-2" />
            More Filters
          </button>
        </div>
      </div>

      {/* Habits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredHabits.map(habit => (
          <HabitCard
            key={habit.id}
            name={habit.name}
            description={habit.description}
            streak={habit.streak}
            category={habit.category}
            frequency={habit.frequency}
            status={habit.status}
            onStatusChange={(status) => handleHabitStatusChange(habit.id, status)}
          />
        ))}
      </div>
      
      {filteredHabits.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No habits match your filter. Try a different filter or add new habits.</p>
        </div>
      )}
    </div>
  );
};

export default Habits;
