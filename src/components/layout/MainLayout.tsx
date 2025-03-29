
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
  LogIn,
  Map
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
  { title: 'Головна', icon: Home, path: '/' },
  { title: 'Звички', icon: CheckCircle, path: '/habits' },
  { title: 'Планувальник', icon: CalendarDays, path: '/planner' },
  { title: 'Харчування', icon: Utensils, path: '/nutrition' },
  // { title: 'Аналітика', icon: LineChart, path: '/analytics' },
  { title: 'Профіль', icon: User, path: '/profile' },
  { title: 'Налаштування', icon: Settings, path: '/settings' },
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
    <div className="min-h-screen flex flex-col bg-background">
      {/* Mobile menu toggle */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-full glass hover:bg-gray-100 transition-all"
          aria-label="Перемикач меню"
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
            
            <div className="pt-4 mt-2 border-t border-gray-200">
              <a
                href="/sitemap"
                className={cn(
                  "group flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                  location.pathname === "/sitemap" 
                    ? "bg-primary/10 text-primary" 
                    : "text-gray-700 hover:bg-gray-100"
                )}
              >
                <Map
                  className={cn(
                    "mr-3 h-5 w-5 flex-shrink-0 transition-colors duration-200",
                    location.pathname === "/sitemap" ? "text-primary" : "text-gray-500 group-hover:text-gray-700"
                  )}
                  aria-hidden="true"
                />
                Карта сайту
                
                {location.pathname === "/sitemap" && (
                  <div className="ml-auto w-1.5 h-5 bg-primary rounded-full" />
                )}
              </a>
            </div>
          </nav>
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
        
        {/* Footer */}
        <footer className={cn(
          "py-4 px-6 border-t border-gray-200 text-center text-sm text-gray-500",
          isSidebarOpen ? "md:ml-64" : "md:ml-0"
        )}>
          <p>© 2023 Mindful Living. Всі права захищені.</p>
          <div className="mt-2">
            <a href="/sitemap" className="text-primary hover:underline">Карта сайту</a>
          </div>
        </footer>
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
