
import { useEffect, useState } from 'react';
import { 
  CalendarDays, 
  ChevronLeft, 
  ChevronRight, 
  Plus,
  Clock,
  CheckCircle,
  Calendar
} from 'lucide-react';
import { CalendarEvent } from '@/components/ui/calendar-event';

// Sample data
const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];
const monthDays = Array.from({ length: 35 }, (_, i) => i + 1 > 31 ? i + 1 - 31 : i + 1);

const currentDay = new Date().getDate();
const currentMonth = new Date().toLocaleString('uk-UA', { month: 'long' });
const currentYear = new Date().getFullYear();

// Sample events
const sampleEvents = [
  {
    id: 1,
    title: "Командна зустріч",
    time: "9:00 - 10:00",
    category: "work" as const,
    description: "Щотижневе узгодження",
    isCompleted: false
  },
  {
    id: 2,
    title: "Тренування в залі",
    time: "12:30 - 13:30",
    category: "fitness" as const,
    description: "День кардіо",
    isCompleted: false
  },
  {
    id: 3,
    title: "Прийом у лікаря",
    time: "15:00 - 16:00",
    category: "health" as const,
    description: "Щорічний огляд",
    isCompleted: false
  },
  {
    id: 4,
    title: "Сімейна вечеря",
    time: "19:00 - 20:30",
    category: "personal" as const,
    description: "Вдома",
    isCompleted: false
  }
];

const Planner = () => {
  const [events, setEvents] = useState(sampleEvents);
  const [selectedDate, setSelectedDate] = useState(currentDay);
  
  console.log(selectedDate)

  const toggleEventCompletion = (id: number) => {
    setEvents(events.map(event => 
      event.id === id ? { ...event, isCompleted: !event.isCompleted } : event
    ));
  };

  useEffect(() => {

  }, [])

  return (
    <div className="animate-slide-up max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Щоденний планувальник</h1>
          <p className="text-gray-600 mt-1">Плануйте та організовуйте свій день</p>
        </div>
        
        <div className="mt-4 sm:mt-0">
          <button className="bg-primary text-white px-4 py-2 rounded-lg flex items-center hover:bg-primary/90 transition-colors">
            <Plus className="mr-2 h-4 w-4" />
            <span>Нова подія</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Side - Calendar and Quick Add */}
        <div className="lg:col-span-1 space-y-6">
          {/* Calendar */}
          <div className="glass rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <CalendarDays className="h-5 w-5 text-primary mr-2" />
                <h2 className="text-xl font-bold">{currentMonth} {currentYear}</h2>
              </div>
              
              <div className="flex items-center space-x-1">
                <button className="p-1.5 rounded-full hover:bg-gray-100">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button className="p-1.5 rounded-full hover:bg-gray-100">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {days.map(day => (
                <div key={day} className="text-center text-xs font-medium text-gray-500 py-1">
                  {day}
                </div>
              ))}
            </div>
            
            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {monthDays.map(day => {
                const isCurrentDay = day === currentDay;
                const isSelected = day === selectedDate;
                const isPrevMonth = day > 25;
                const isNextMonth = day < 7 && parseInt(monthDays[14].toString()) > 14;
                
                return (
                  <div 
                    key={day}
                    onClick={() => setSelectedDate(day)}
                    className={`
                      h-8 w-8 rounded-full flex items-center justify-center text-xs
                      ${isPrevMonth || isNextMonth ? 'text-gray-300' : 'text-gray-700'} 
                      ${isSelected ? 'bg-primary text-white' : isCurrentDay ? 'bg-primary/10 text-primary' : 'hover:bg-gray-100'} 
                      cursor-pointer transition-colors
                    `}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Add Widget */}
          {/* <div className="glass rounded-xl p-4 shadow-sm">
            <h3 className="font-medium mb-3 text-gray-700">Швидке додавання</h3>
            
            <div className="space-y-2">
              <div className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded-md transition-colors">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <button className="text-sm text-gray-700 hover:text-primary">
                  + Робоча подія
                </button>
              </div>
              <div className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded-md transition-colors">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <button className="text-sm text-gray-700 hover:text-primary">
                  + Подія фітнесу
                </button>
              </div>
              <div className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded-md transition-colors">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <button className="text-sm text-gray-700 hover:text-primary">
                  + Подія здоров'я
                </button>
              </div>
              <div className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded-md transition-colors">
                <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                <button className="text-sm text-gray-700 hover:text-primary">
                  + Особиста подія
                </button>
              </div>
            </div>
          </div> */}
        
          {/* Upcoming Events */}
          <div className="glass rounded-xl p-4 shadow-sm">
            <h3 className="font-medium text-gray-700 mb-3">Майбутні події</h3>
            <div className="space-y-3">
              <div>
                <h4 className="text-xs uppercase text-gray-500 font-medium mb-2">Завтра</h4>
                <CalendarEvent 
                  title="Зустріч з дизайну" 
                  time="10:00" 
                  category="work" 
                  isCompleted={false}
                />
                <CalendarEvent 
                  title="Заняття йогою" 
                  time="18:00" 
                  category="fitness" 
                  isCompleted={false}
                />
              </div>
              
              <div>
                <h4 className="text-xs uppercase text-gray-500 font-medium mb-2">Наступного тижня</h4>
                <CalendarEvent 
                  title="Стоматолог" 
                  time="Пн 14:00" 
                  category="health" 
                  isCompleted={false}
                />
                <CalendarEvent 
                  title="Тімбілдінг" 
                  time="Ср 15:00" 
                  category="work" 
                  isCompleted={false}
                />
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
                Розклад на сьогодні
              </h2>
              
              {/* <div className="flex items-center space-x-2">
                <div className="bg-gray-100 p-0.5 rounded-md flex">
                  <button className="px-3 py-1 text-sm bg-white shadow-sm rounded-md">
                    День
                  </button>
                  <button className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800">
                    Тиждень
                  </button>
                  <button className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800">
                    Місяць
                  </button>
                </div>
              </div> */}
            </div>
            
            {/* Events List */}
            <div className="space-y-2 mb-6">
              {events.map(event => (
                <div key={event.id} className="flex items-start p-1">
                  <button 
                    onClick={() => toggleEventCompletion(event.id)}
                    className={`mt-1 mr-3 ${event.isCompleted ? "text-green-500" : "text-gray-300"}`}
                  >
                    <CheckCircle className="h-5 w-5" />
                  </button>
                  
                  <CalendarEvent
                    title={event.title}
                    time={event.time}
                    category={event.category}
                    description={event.description}
                    isCompleted={event.isCompleted}
                    className="flex-1"
                    onClick={() => toggleEventCompletion(event.id)}
                  />
                </div>
              ))}
              
              {events.length === 0 && (
                <div className="text-center py-12">
                  <Calendar className="h-12 w-12 mx-auto text-gray-300 mb-3" />
                  <p className="text-gray-500 mb-3">На сьогодні немає запланованих подій.</p>
                  <button className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg">
                    <Plus className="mr-2 h-4 w-4" />
                    Додати подію
                  </button>
                </div>
              )}
            </div>
            
            {/* Time Slots */}
            {/* <div className="mt-8 space-y-0">
              <h3 className="font-medium mb-4 text-gray-700">Часові блоки</h3>
              
              {Array.from({ length: 8 }, (_, i) => i + 9).map(hour => {
                // Check if there is an event at this hour
                const hourEvents = events.filter(event => {
                  const startHour = parseInt(event.time.split(':')[0]);
                  return startHour === hour || (hour === 12 && startHour === 12);
                });
                
                return (
                  <div key={hour} className="flex items-center py-3 border-t border-gray-100">
                    <div className="w-16 text-sm text-gray-500">
                      {hour === 12 ? 12 : hour % 12}:00 {hour < 12 ? "AM" : "PM"}
                    </div>
                    <div className={`flex-1 min-h-[40px] rounded-md ${hourEvents.length > 0 ? '' : 'bg-gray-50'}`}>
                      {hourEvents.map(event => (
                        <div 
                          key={event.id}
                          className="text-xs px-2 py-1 ml-2 rounded bg-opacity-20 overflow-hidden"
                        >
                          {event.title}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Planner;
