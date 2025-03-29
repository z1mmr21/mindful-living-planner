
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
  name: z.string().min(1, "Назва звички є обов'язковою"),
  description: z.string().optional(),
  category: z.string().optional(),
  frequency: z.string().optional(),
});

const Habits = () => {
  const { user } = useContext(AuthContext);
  const { toast } = useToast();
  const [habits, setHabits] = useState([]);
  const [totalHabitsCounter, setTotalHabitsCounter] = useState(0);
  const [filter, setFilter] = useState("all");
  const [openNewHabitDialog, setOpenNewHabitDialog] = useState(false);
  
  const handleHabitStatusChange = (id: number, status: States) => {
    axios.put(`${import.meta.env.VITE_API_URL}/api/Habit/update-status/${id}?status=${status}`);

    setHabits(habits.map(habit => 
      habit.id === id ? { ...habit, executions: [...habit.executions, { status }] } : habit
    ));
  };
  const handleDeleteHabit = (id: number) => {
    axios.delete(`${import.meta.env.VITE_API_URL}/api/Habit/delete/${id}`);

    setHabits(habits.filter(habit => habit.id !== id));
    setTotalHabitsCounter(oldCounter => oldCounter - 1)
  };

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      category: "Загальне",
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
          title: "Успіх!",
          description: "Нову звичку успішно створено.",
        });
        setOpenNewHabitDialog(false);
        form.reset();

        fetchData().then(data => {
          setHabits(data);
          setTotalHabitsCounter(data.length);
        });
      }
    } catch (error) {
      toast({
        title: "Помилка",
        description: "Не вдалося створити нову звичку. Спробуйте ще раз.",
        variant: "destructive",
      });
    }
  };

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
  }, [filter, setHabits, user]);

  const fetchData = async () => {
    try {
      const result = await axios.get(`${import.meta.env.VITE_API_URL}/api/Habit/user/${user.userId}`);
      
      const data = result.data

      return data;

    } catch {
      return [];
    }
  };

  const filteredHabits = habits.filter((habit => {
    switch(filter) {
      case "completed":
        return habit.executions[habit.executions.length - 1].status === 0
      case "missed":
        return habit.executions[habit.executions.length - 1].status === 2
      case "pending":
        return habit.executions[habit.executions.length - 1].status === 1
      case "all":
      default:
        return true
    }
  }));

  return (
    <div className="animate-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Відстеження звичок</h1>
          <p className="text-gray-600 mt-1">Відстежуйте та формуйте ваші щоденні звички</p>
        </div>
        
        <div className="mt-4 sm:mt-0">
          <button 
            onClick={() => setOpenNewHabitDialog(true)}
            className="bg-primary text-white px-4 py-2 rounded-lg flex items-center hover:bg-primary/90 transition-colors"
          >
            <Plus className="mr-2 h-4 w-4" />
            <span>Нова звичка</span>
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
              <p className="text-sm text-gray-500">Виконано сьогодні</p>
              <h2 className="text-2xl font-bold">{habits.filter(habit => habit.executions[habit.executions.length - 1].status === 0).length}/{totalHabitsCounter}</h2>
            </div>
          </div>
        </div>
        
        <div className="glass rounded-xl p-5">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-red-100 text-red-600 mr-4">
              <AlertCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Потребують уваги</p>
              <h2 className="text-2xl font-bold">{habits.filter(habit => habit.executions[habit.executions.length - 1].status === 2).length} звичок</h2>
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
          Усі звички
        </button>
        <button 
          onClick={() => setFilter("completed")}
          className={`px-4 py-2 rounded-full text-sm ${
            filter === "completed" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          } transition-colors`}
        >
          Виконані
        </button>
        <button 
          onClick={() => setFilter("pending")}
          className={`px-4 py-2 rounded-full text-sm ${
            filter === "pending" ? "bg-yellow-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          } transition-colors`}
        >
          Очікують
        </button>
        <button 
          onClick={() => setFilter("missed")}
          className={`px-4 py-2 rounded-full text-sm ${
            filter === "missed" ? "bg-red-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          } transition-colors`}
        >
          Пропущені
        </button>
      </div>

      {/* Habits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredHabits.map(habit => (
          <HabitCard
            shouldShowDelete
            key={habit.id}
            id={habit.id}
            title={habit.title}
            description={habit.description}
            streak={habit.streak}
            category={habit.category}
            frequencyType={habit.frequencyType}
            status={habit.executions[habit.executions.length - 1].status}
            onStatusChange={(status) => handleHabitStatusChange(habit.id, status)}
            onDelete={() => handleDeleteHabit(habit.id)}
          />
        ))}
      </div>
      
      {habits.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Немає звичок, що відповідають вашому фільтру. Спробуйте інший фільтр або додайте нові звички.</p>
        </div>
      )}

      {/* New Habit Dialog */}
      <Dialog open={openNewHabitDialog} onOpenChange={setOpenNewHabitDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Створити нову звичку</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Назва звички</FormLabel>
                    <FormControl>
                      <Input placeholder="Введіть назву звички" {...field} />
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
                    <FormLabel>Опис (необов'язково)</FormLabel>
                    <FormControl>
                      <Input placeholder="Введіть опис" {...field} />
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
                    <FormLabel>Категорія</FormLabel>
                    <FormControl>
                      <Input placeholder="Напр., Здоров'я, Фінанси, Особисте" {...field} />
                    </FormControl>
                    <FormDescription>
                      Групуйте схожі звички разом.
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
                    <FormLabel>Частота</FormLabel>
                    <FormControl>
                      <select
                        {...field}
                        className="pl-3 w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        defaultValue={'0'}
                      >
                        <option value="0">Щодня</option>
                        <option value="1">Тричі на тиждень</option>
                        <option value="2">Щотижня</option>
                        <option value="3">Щомісяця</option>
                        <option value="4">Власна</option>
                      </select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setOpenNewHabitDialog(false)}>
                  Скасувати
                </Button>
                <Button type="submit">Створити звичку</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Habits;
