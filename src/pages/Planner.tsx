
import { useContext, useEffect, useState } from 'react';
import { format } from "date-fns";
import { 
  CalendarDays, 
  ChevronLeft, 
  ChevronRight, 
  Plus,
  Clock,
  CheckCircle,
  Calendar as CalendarIcon,
  Save
} from 'lucide-react';
import { CalendarEvent } from '@/components/ui/calendar-event';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AuthContext } from '@/context/Auth/AuthProvider';
import EventForm from '@/components/forms/EventForm';
import axios from 'axios';

const Planner = () => {
  const [events, setEvents] = useState([]);
  const [nextDayEvents, setNextDayEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  
  const { user } = useContext(AuthContext);

  const addHours = (dateString, hours) => {
    const date = new Date(dateString);
    date.setHours(date.getHours() + hours);
    return date.toISOString().split('T')[1].split(':').slice(0, 2).join(':');
  };

  const addDays = (date, days) => {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + days);
    return newDate;
  };

  useEffect(() => {
    const fetchEvents = async (selectedDate) => {
      try {
        if (!user?.userId) return;
        const editedDate = new Date(selectedDate);

        editedDate.setUTCHours(editedDate.getUTCHours() + 2);

        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/Events?userId=${user.userId}&date=${format(selectedDate, "yyyy-MM-dd")}`
        );

        setEvents(response.data);
      } catch (error) {
        console.error('Error fetching events:', error);
      }
    };

    const fetchNextDayEvents = async () => {
      try {
        if (!user?.userId) return;
        const nextDay = addDays(new Date(), 1);

        const datePart = nextDay.toISOString().split('T')[0];

        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/Events?userId=${user.userId}&date=${datePart}`
        );

        setNextDayEvents(response.data);
      } catch (error) {
        console.error('Error fetching events:', error);
      }
    };
    
    fetchEvents(selectedDate);
    fetchNextDayEvents();
  }, [user, selectedDate]);

  const toggleEventCompletion = (id: number) => {

    setEvents(events.map(event => {
      if (event.id === id) {
        axios.put(`${import.meta.env.VITE_API_URL}/api/Events/update-status/${event.id}?status=${!event.isCompleted}`);

        return { ...event, isCompleted: !event.isCompleted }
      }

      return event
    }
    ));
  };


  // Handle successful event creation
  const handleEventCreated = async() => {
    setIsEventModalOpen(false);
    try {
      if (!user?.userId) return;
      
      const editedDate = new Date(selectedDate);

      editedDate.setUTCHours(editedDate.getUTCHours() + 2);

      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/Events?userId=${user.userId}&date=${format(selectedDate, "yyyy-MM-dd")}`
      );


      setEvents(response.data);
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  // Filter events by selected date
  const filteredEvents = events.filter(event => {
    const eventDate = new Date(event.startTime);
    
    return (
      eventDate.getFullYear() === selectedDate.getFullYear() &&
      eventDate.getMonth() === selectedDate.getMonth() &&
      eventDate.getDate() === selectedDate.getDate()
    );
  });

  const handleDeleteEvent = async (id, e): Promise<void> => {
    e.stopPropagation()

    axios.delete(`${import.meta.env.VITE_API_URL}/api/Events/${id}`)

    setEvents(events.filter(event => event.id !== id))
  }

  return (
    <div className="animate-slide-up max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Щоденний планувальник</h1>
          <p className="text-gray-600 mt-1">Плануйте та організовуйте свій день</p>
        </div>
        
        <div className="mt-4 sm:mt-0 flex items-center gap-2">
          <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-[240px] justify-start text-left font-normal",
                  !selectedDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-5 w-5" />
                {selectedDate ? format(selectedDate, "PPP") : <span>Оберіть дату</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => {
                  if (date) {
                    setSelectedDate(date);
                    setIsCalendarOpen(false);
                  }
                }}
                initialFocus
                className={cn("p-3 pointer-events-auto")}
              />
            </PopoverContent>
          </Popover>
          
          <Dialog open={isEventModalOpen} onOpenChange={setIsEventModalOpen}>
            <DialogTrigger asChild>
              <Button variant="default" size="sm">
                <Plus className="mr-2 h-4 w-4" />
                <span>Нова подія</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <EventForm 
                userId={user?.userId || 0}
                selectedDate={selectedDate}
                onSuccess={handleEventCreated}
                onCancel={() => setIsEventModalOpen(false)}
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Side - Calendar and Quick Add */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass rounded-xl p-4 shadow-sm">
            <h3 className="font-medium text-gray-700 mb-3">Майбутні події</h3>
            <div className="space-y-3">
              <div>
                <h4 className="text-xs uppercase text-gray-500 font-medium mb-2">Завтра</h4>
                {nextDayEvents.map(event => (
                  <div key={event.id} className="flex items-start p-1">
                    <CalendarEvent
                      title={event.title}
                      time={`${addHours(event.startTime, 6)}-${addHours(event.endTime, 6)}`}
                      category={event.category}
                      description={event.description}
                      isCompleted={event.isCompleted}
                      className="flex-1"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Side - Today's Schedule */}
        <div className="lg:col-span-3">
          <div className="glass rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold flex items-center">
                <Clock className="h-5 w-5 mr-2 text-planner-600" />
                Розклад на {format(selectedDate, "dd.MM.yyyy")}
              </h2>
            </div>
            
            {/* Events List */}
            <div className="space-y-2 mb-6">
              {filteredEvents.map(event => (
                <div key={event.id} className="flex items-start p-1">
                  <button 
                    onClick={() => toggleEventCompletion(event.id)}
                    className={`mt-1 mr-3 ${event.isCompleted ? "text-green-500" : "text-gray-300"}`}
                  >
                    <CheckCircle className="h-5 w-5" />
                  </button>
                  
                  <CalendarEvent
                    shouldShowDelete
                    title={event.title}
                    time={`${addHours(event.startTime, 6)}-${addHours(event.endTime, 6)}`}
                    category={event.category}
                    description={event.description}
                    isCompleted={event.isCompleted}
                    className="flex-1"
                    onClick={() => toggleEventCompletion(event.id)}
                    onDelete={(e) => handleDeleteEvent(event.id, e)}
                  />
                </div>
              ))}
              
              {filteredEvents.length === 0 && (
                <div className="text-center py-12">
                  <CalendarIcon className="h-12 w-12 mx-auto text-gray-300 mb-3" />
                  <p className="text-gray-500 mb-3">На {format(selectedDate, "dd.MM.yyyy")} немає запланованих подій.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Planner;
