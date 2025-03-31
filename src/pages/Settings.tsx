
import { useContext, useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Bell, 
  Shield, 
  Download, 
  Moon, 
  Sun
} from 'lucide-react';
import { AuthContext } from '@/context/Auth/AuthProvider';

const Settings = () => {
  const { logout } = useContext(AuthContext)
  // Sample settings data
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: true,
      reminders: true,
      updates: false
    },
    privacy: {
      publicProfile: false,
      shareData: false
    },
    appearance: {
      theme: 'light',
      animations: true
    }
  });
  
  const handleToggleChange = (category: string, setting: string) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [setting]: !prev[category as keyof typeof prev][setting as keyof typeof prev[keyof typeof prev]]
      }
    }));
  };
  
  const handleThemeChange = (theme: string) => {
    setSettings(prev => ({
      ...prev,
      appearance: {
        ...prev.appearance,
        theme
      }
    }));
  };

  return (
    <div className="animate-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Налаштування</h1>
          <p className="text-gray-600 mt-1">Customize your experience</p>
        </div>
        
        <div className="mt-4 sm:mt-0">
          <button className="bg-primary text-white px-4 py-2 rounded-lg flex items-center hover:bg-primary/90 transition-colors">
            <SettingsIcon className="mr-2 h-4 w-4" />
            <span>Зберегти зміни</span>
          </button>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Notifications */}
        <div className="glass rounded-xl p-6">
          <div className="flex items-center mb-6">
            <Bell className="h-5 w-5 text-primary mr-2" />
            <h2 className="text-xl font-bold">Повідомлення</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Поштова скринька</h3>
                <p className="text-sm text-gray-500">Отримувати оновлення через пошту</p>
              </div>
              
              <div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox"
                    className="sr-only peer"
                    checked={settings.notifications.email}
                    onChange={() => handleToggleChange('notifications', 'email')}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Вспливаючі повідомлення</h3>
                <p className="text-sm text-gray-500">Повідомлення на Вашому девайсі</p>
              </div>
              
              <div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox"
                    className="sr-only peer"
                    checked={settings.notifications.push}
                    onChange={() => handleToggleChange('notifications', 'push')}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Щоденні нагадування</h3>
                <p className="text-sm text-gray-500">Нагадування про звички та зустрічі</p>
              </div>
              
              <div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox"
                    className="sr-only peer"
                    checked={settings.notifications.reminders}
                    onChange={() => handleToggleChange('notifications', 'reminders')}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
        
        {/* Privacy & Security */}
        <div className="glass rounded-xl p-6">
          <div className="flex items-center mb-6">
            <Shield className="h-5 w-5 text-primary mr-2" />
            <h2 className="text-xl font-bold">Приватність та безпека </h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Публічний профіль</h3>
                <p className="text-sm text-gray-500">Дозволити іншим користувачам бачити Ваш профіль</p>
              </div>
              
              <div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox"
                    className="sr-only peer"
                    checked={settings.privacy.publicProfile}
                    onChange={() => handleToggleChange('privacy', 'publicProfile')}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Поширювання даних</h3>
                <p className="text-sm text-gray-500">Поширювати анонімну статистику для покращення продукту</p>
              </div>
              
              <div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox"
                    className="sr-only peer"
                    checked={settings.privacy.shareData}
                    onChange={() => handleToggleChange('privacy', 'shareData')}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
            
            <div className="py-4">
              <h3 className="font-medium mb-3">Безпекові налаштування</h3>
              
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                  <span className="font-medium">Змінити пароль</span>
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Appearance & Data */}
        <div className="glass rounded-xl p-6">
          <div className="flex items-center mb-6">
            <Sun className="h-5 w-5 text-primary mr-2" />
            <h2 className="text-xl font-bold">Зовнішній вигляд</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-medium mb-3">Тема</h3>
              
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => handleThemeChange('light')}
                  className={`flex items-center justify-center p-4 rounded-lg border transition-all ${
                    settings.appearance.theme === 'light' 
                      ? 'border-primary bg-primary/5' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Sun className="h-5 w-5 mr-2" />
                  <span>Світла</span>
                </button>
                
                <button 
                  onClick={() => handleThemeChange('dark')}
                  className={`flex items-center justify-center p-4 rounded-lg border transition-all ${
                    settings.appearance.theme === 'dark' 
                      ? 'border-primary bg-primary/5' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Moon className="h-5 w-5 mr-2" />
                  <span>Темна</span>
                </button>
              </div>
            </div>
            
            <div className="py-4 mt-2">
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between px-4 py-3 bg-red-50 hover:bg-red-100 rounded-lg transition-colors text-red-600" onClick={logout}>
                  <div className="flex items-center">
                    <span className="font-medium">Вийти з аккаунту</span>
                  </div>
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* App Information */}
      <div className="glass rounded-xl p-6 mt-6">
        <h2 className="text-xl font-bold mb-4">Про нас</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <h3 className="text-sm font-medium text-gray-500">Версія</h3>
            <p className="mt-1">1.0.0</p>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500">Оновлено</h3>
            <p className="mt-1">{new Date().toLocaleDateString()}</p>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500">Підтримка</h3>
            <p className="mt-1">
              <a href="#" className="text-primary hover:underline">support@mindful.com</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
