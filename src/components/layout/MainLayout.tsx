
import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Home, 
  CalendarDays, 
  Settings, 
  User, 
  LineChart,
  Utensils, 
  CheckCircle, 
  Menu,
  X,
  LogIn
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface MainLayoutProps {
  children: React.ReactNode;
}

interface NavItem {
  title: string;
  icon: React.ElementType;
  path: string;
}

const navigation: NavItem[] = [
  { title: 'Home', icon: Home, path: '/' },
  { title: 'Habits', icon: CheckCircle, path: '/habits' },
  { title: 'Planner', icon: CalendarDays, path: '/planner' },
  { title: 'Nutrition', icon: Utensils, path: '/nutrition' },
  { title: 'Analytics', icon: LineChart, path: '/analytics' },
  { title: 'Profile', icon: User, path: '/profile' },
  { title: 'Settings', icon: Settings, path: '/settings' },
];

export function MainLayout({ children }: MainLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Check if on mobile and adjust sidebar accordingly
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };

    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    
    return () => {
      window.removeEventListener('resize', checkIfMobile);
    };
  }, []);

  const handleAuthRedirect = () => {
    navigate('/auth');
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Mobile menu toggle */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-full glass hover:bg-gray-100 transition-all"
          aria-label="Toggle menu"
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 transition-transform duration-300 ease-in-out transform glass border-r border-gray-200",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full",
          "md:translate-x-0"
        )}
      >
        <div className="h-full flex flex-col py-6">
          <div className="px-6 mb-8">
            <h2 className="text-2xl font-bold text-primary">Mindful Living</h2>
          </div>
          
          <nav className="flex-1 px-3 space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.path;
              
              return (
                <a
                  key={item.title}
                  href={item.path}
                  className={cn(
                    "group flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive 
                      ? "bg-primary/10 text-primary" 
                      : "text-gray-700 hover:bg-gray-100"
                  )}
                >
                  <item.icon
                    className={cn(
                      "mr-3 h-5 w-5 flex-shrink-0 transition-colors duration-200",
                      isActive ? "text-primary" : "text-gray-500 group-hover:text-gray-700"
                    )}
                    aria-hidden="true"
                  />
                  {item.title}
                  
                  {isActive && (
                    <div className="ml-auto w-1.5 h-5 bg-primary rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>
          
          <div className="mt-auto px-4">
            <div className="glass rounded-lg p-4 flex items-center space-x-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <User size={20} className="text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Гість</p>
                <p className="text-xs text-gray-500">Авторизуйтеся щоб зберігати прогрес</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="flex items-center"
                onClick={handleAuthRedirect}
              >
                <LogIn className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">Увійти</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className={cn(
        "flex-1 transition-all duration-300",
        isSidebarOpen ? "md:ml-64" : "md:ml-0"
      )}>
        <main className="p-6 md:p-8 animate-fade-in">
          {children}
        </main>
      </div>
      
      {/* Mobile overlay */}
      {isMobile && isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
