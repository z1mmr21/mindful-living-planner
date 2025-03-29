
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, CheckCircle, CalendarDays, Utensils, LineChart, User, Settings } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const sitemapSections = [
  {
    title: 'Основні сторінки',
    links: [
      { title: 'Головна', path: '/', icon: Home, description: 'Панель керування з оглядом активності' },
      { title: 'Звички', path: '/habits', icon: CheckCircle, description: 'Відстеження та керування щоденними звичками' },
      { title: 'Планувальник', path: '/planner', icon: CalendarDays, description: 'Календар та розклад подій' },
      { title: 'Харчування', path: '/nutrition', icon: Utensils, description: 'Відстеження харчування та калорій' },
      { title: 'Аналітика', path: '/analytics', icon: LineChart, description: 'Статистика та прогрес' },
      { title: 'Профіль', path: '/profile', icon: User, description: 'Управління особистим профілем' },
      { title: 'Налаштування', path: '/settings', icon: Settings, description: 'Налаштування додатку' },
    ]
  },
  {
    title: 'Інші сторінки',
    links: [
      { title: 'Карта сайту', path: '/sitemap', icon: ArrowRight, description: 'Навігація по всіх сторінках сайту' },
      { title: 'Автентифікація', path: '/auth', icon: ArrowRight, description: 'Вхід та реєстрація' },
    ]
  }
];

const Sitemap = () => {
  return (
    <div className="animate-slide-up">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Карта сайту</h1>
        <p className="text-gray-600 mt-1">Повний перелік всіх сторінок сайту Mindful Living</p>
      </div>

      <div className="space-y-8">
        {sitemapSections.map((section, index) => (
          <div key={index}>
            <h2 className="text-xl font-bold mb-4">{section.title}</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {section.links.map((link, linkIndex) => (
                <Card key={linkIndex} className="transition-all hover:shadow-md">
                  <CardHeader className="pb-2">
                    <div className="flex items-center">
                      <link.icon className="h-5 w-5 mr-2 text-primary" />
                      <CardTitle className="text-lg">{link.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mb-4">{link.description}</CardDescription>
                    <Link 
                      to={link.path} 
                      className="text-primary flex items-center text-sm hover:underline"
                    >
                      Перейти <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sitemap;
