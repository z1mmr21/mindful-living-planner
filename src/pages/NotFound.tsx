import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Помилка: Користувач спробував отримати доступ до неіснуючого маршруту:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center max-w-md p-8 glass rounded-2xl animate-scale-in">
        <h1 className="text-6xl font-bold mb-6 text-primary">404</h1>
        <p className="text-xl text-gray-600 mb-6">
          Схоже, ця сторінка робить усвідомлену перерву в існуванні.
        </p>
        <a 
          href="/" 
          className="inline-flex items-center text-primary hover:text-primary/80 transition-colors font-medium"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Повернутися на головну
        </a>
      </div>
    </div>
  );
};
 
export default NotFound;
