
import { useState } from "react";
import { format } from "date-fns";
import { Calendar, Clock, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { DialogHeader, DialogFooter, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import axios from "axios";

const CATEGORY_MAP = {
  "work": 0,
  "personal": 1,
  "health": 2,
  "fitness": 3,
  "other": 4
};

// For display purposes, reverse mapping
const CATEGORY_LABELS = {
  0: "Робота",
  1: "Особисте",
  2: "Здоров'я",
  3: "Фітнес",
  4: "Інше"
};

interface EventFormProps {
  userId: number;
  selectedDate: Date;
  onSuccess: () => void;
  onCancel: () => void;
}

const EventForm = ({ userId, selectedDate, onSuccess, onCancel }: EventFormProps) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<number>(0);
  const [description, setDescription] = useState("");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("10:00");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Format date with selected time
    const startDate = new Date(selectedDate);
    const [startHours, startMinutes] = startTime.split(":").map(Number);
    startDate.setHours(startHours, startMinutes);
    
    const endDate = new Date(selectedDate);
    const [endHours, endMinutes] = endTime.split(":").map(Number);
    endDate.setHours(endHours, endMinutes);
    
    const eventData = {
      id: 0, // Server will assign real ID
      userId,
      title,
      category,
      description,
      startTime: startDate.toISOString(),
      endTime: endDate.toISOString(),
      isCompleted: false
    };
    
    try {
      setIsSubmitting(true);
      
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/Events`, 
        eventData
      );
      
      toast({
        title: "Успіх!",
        description: "Подію успішно створено",
      });
      
      onSuccess();
    } catch (error) {
      console.error("Помилка при створенні події:", error);
      toast({
        title: "Помилка",
        description: "Не вдалося створити подію",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <DialogHeader>
        <DialogTitle>Нова подія</DialogTitle>
        <DialogDescription>
          Створіть нову подію на {format(selectedDate, "dd.MM.yyyy")}
        </DialogDescription>
      </DialogHeader>

      <div className="grid gap-4 py-4">
        <div className="grid gap-2">
          <Label htmlFor="title">Назва події</Label>
          <Input 
            id="title" 
            placeholder="Введіть назву події" 
            value={title} 
            onChange={e => setTitle(e.target.value)}
            required
          />
        </div>
        
        <div className="grid gap-2">
          <Label htmlFor="category">Категорія</Label>
          <Select 
            value={category.toString()} 
            onValueChange={value => setCategory(Number(value))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Оберіть категорію" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
                <SelectItem key={value} value={value}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="start-time">Час початку</Label>
            <div className="flex items-center">
              <Clock className="mr-2 h-4 w-4 text-gray-500" />
              <Input 
                id="start-time" 
                type="time" 
                value={startTime} 
                onChange={e => setStartTime(e.target.value)}
                required
              />
            </div>
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="end-time">Час закінчення</Label>
            <div className="flex items-center">
              <Clock className="mr-2 h-4 w-4 text-gray-500" />
              <Input 
                id="end-time" 
                type="time" 
                value={endTime} 
                onChange={e => setEndTime(e.target.value)}
                required
              />
            </div>
          </div>
        </div>
        
        <div className="grid gap-2">
          <Label htmlFor="description">Опис</Label>
          <Textarea 
            id="description" 
            placeholder="Додайте опис події" 
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={3}
          />
        </div>
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Скасувати
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <span className="flex items-center">
              <span className="animate-spin mr-2">⏳</span> Збереження...
            </span>
          ) : (
            <span className="flex items-center">
              <Save className="mr-2 h-4 w-4" /> Зберегти
            </span>
          )}
        </Button>
      </DialogFooter>
    </form>
  );
};

export default EventForm;
