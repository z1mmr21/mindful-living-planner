import { useContext, useEffect, useState } from 'react';
import { 
  Plus, 
  CheckCircle, 
  Calendar, 
  BarChart3,
  AlertCircle
} from 'lucide-react';
import { HabitCard } from '@/components/ui/habit-card';
import axios from 'axios';
import { AuthContext } from '@/context/Auth/AuthProvider';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Form, FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

enum States {
  'completed',
  'pending',
  'missed',
}

const formSchema = z.object({
  name: z.string().min(1, "Habit name is required"),
  description: z.string().optional(),
  category: z.string().optional(),
  frequency: z.string().optional(),
});

const Habits = () => {
  const { user } = useContext(AuthContext);
  const { toast } = useToast();
  const [habits, setHabits] = useState([]);
  const [filter, setFilter] = useState("all");
  const [openNewHabitDialog, setOpenNewHabitDialog] = useState(false);
  
  const handleHabitStatusChange = (id: number, status: States) => {
    axios.put(`${import.meta.env.VITE_API_URL}/api/Habit/update-status/${id}?status=${status}`);

    setHabits(habits.map(habit => 
      habit.id === id ? { ...habit, executions: [...habit.executions, { status }] } : habit
    ));
  };

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      category: "General",
      frequency: "0",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    const {
      name: title,
      category,
      description,
      frequency
    } = values;

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/Habit/easy-add?userId=${user.userId}`, {
        title,
        category,
        description,
        frequencyType: Number(frequency),
      });
      
      if (response.data) {
        toast({
          title: "Success!",
          description: "New habit created successfully.",
        });
        setOpenNewHabitDialog(false);
        form.reset();
        
        if (filter !== 'all') {
          fetchDataByFilter().then(setHabits);
        } else {
          fetchData().then(setHabits);
        }
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create new habit. Please try again.",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    const fetchDataByFilter = async () => {
      try {
        const result = await axios.get(`${import.meta.env.VITE_API_URL}/api/Habit/user/${user.userId}/status/${States[filter]}`);
        
        const data = result.data || []
  
        return data;
      } catch {
        return [];
      }
    };
    
    const fetchData = async () => {
      try {
        const result = await axios.get(`${import.meta.env.VITE_API_URL}/api/Habit/user/${user.userId}`);
        
        const data = result.data

        return data;

      } catch {
        return [];
      }
    };

    if (filter !== 'all') {
      fetchDataByFilter().then(setHabits);
    } else {
      fetchData().then(setHabits);
    }
  }, [filter, setHabits, user]);

  const fetchDataByFilter = async () => {
    try {
      const result = await axios.get(`${import.meta.env.VITE_API_URL}/api/Habit/user/${user.userId}/status/${States[filter]}`);
      
      const data = result.data || []

      return data;
    } catch {
      return [];
    }
  };
  
  const fetchData = async () => {
    try {
      const result = await axios.get(`${import.meta.env.VITE_API_URL}/api/Habit/user/${user.userId}`);
      
      const data = result.data

      return data;

    } catch {
      return [];
    }
  };

  console.log(habits)

  return (
    <div className="animate-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Habit Tracker</h1>
          <p className="text-gray-600 mt-1">Track and build your daily habits</p>
        </div>
        
        <div className="mt-4 sm:mt-0">
          <button 
            onClick={() => setOpenNewHabitDialog(true)}
            className="bg-primary text-white px-4 py-2 rounded-lg flex items-center hover:bg-primary/90 transition-colors"
          >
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
              <h2 className="text-2xl font-bold">{habits.filter(habit => habit.executions[habit.executions.length - 1].status === 0).length}/{habits.length}</h2>
            </div>
          </div>
        </div>
        
        {/* <div className="glass rounded-xl p-5">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-habits-100 text-habits-600 mr-4">
              <Calendar className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Current Streaks</p>
              <h2 className="text-2xl font-bold">3 Habits</h2>
            </div>
          </div>
        </div> */}
{/*         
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
         */}
        <div className="glass rounded-xl p-5">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-red-100 text-red-600 mr-4">
              <AlertCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Needs Attention</p>
              <h2 className="text-2xl font-bold">{habits.filter(habit => habit.executions[habit.executions.length - 1].status === 2).length} habits</h2>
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
      </div>

      {/* Habits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {habits.map(habit => (
          <HabitCard
            key={habit.id}
            title={habit.title}
            description={habit.description}
            streak={habit.streak}
            category={habit.category}
            frequencyType={habit.frequencyType}
            status={habit.executions[habit.executions.length - 1].status}
            onStatusChange={(status) => handleHabitStatusChange(habit.id, status)}
          />
        ))}
      </div>
      
      {habits.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No habits match your filter. Try a different filter or add new habits.</p>
        </div>
      )}

      {/* New Habit Dialog */}
      <Dialog open={openNewHabitDialog} onOpenChange={setOpenNewHabitDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create New Habit</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Habit Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter habit name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter description" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <FormControl>
                      <Input placeholder="E.g., Health, Finance, Personal" {...field} />
                    </FormControl>
                    <FormDescription>
                      Group similar habits together.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="frequency"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Frequency</FormLabel>
                    <FormControl>
                      <select
                        {...field}
                        className="pl-3 w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        defaultValue={'0'}
                      >
                        <option value="0">Daily</option>
                        <option value="1">Three Times a Week</option>
                        <option value="2">Weekly</option>
                        <option value="3">Monthly</option>
                        <option value="4">Custom</option>
                      </select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setOpenNewHabitDialog(false)}>
                  Cancel
                </Button>
                <Button type="submit">Create Habit</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Habits;
