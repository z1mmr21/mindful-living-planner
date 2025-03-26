
import { useContext, useState } from 'react';
import { 
  User, 
  Mail, 
  Lock, 
  Calendar, 
  Ruler, 
  Weight,
  Activity,
  Edit,
  Camera,
  Save,
  X
} from 'lucide-react';
import { AuthContext } from '@/context/Auth/AuthProvider';
import axios from 'axios';

enum FitnessGoal {
  'Lose weight',
  'Maintain weight',
  'Gain weight',
  'Build muscle',
  'Improve fitness',
}

enum ActivityLevel {
  'Sedentary',
  'Light',
  'Moderate',
  'Active',
  'Very active',
}

enum Gender {
  "Male",
  "Female",
  "Other",
  "Prefer not to say"
}


const Profile = () => {
  const [editMode, setEditMode] = useState(false);
  const { user } = useContext(AuthContext)
  // Sample userInfo data
  const [userInfo, setUserInfo] = useState({
    name: user.name,
    email: user.email,
    age: user.dateOfBirth,
    gender: user.gender,
    height: user.height,
    weight: user.weight,
    goal: user.fitnessGoal,
    activityLevel: user.activityLevel,
    avatar: '' // In a real app, this would be a URL
  });
  
  console.log(user)
  // Form state
  const [formData, setFormData] = useState({ ...userInfo });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSave = async () => {
    setUserInfo(() => ({ ...formData }));

    await axios.put(`${import.meta.env.VITE_API_URL}/api/UserProfile/update`, {
      id: user.id,
      applicationUserId: user.applicationUserId,
      weight: formData.weight,
      height: formData.height,
      dateOfBirth: formData.age,
      activityLevel: Number(formData.activityLevel),
      fitnessGoal: Number(formData.goal),
      gender: formData.gender,
    })

    await axios.put(`${import.meta.env.VITE_API_URL}/update-name?fullName=${formData.name}`, {
      id: user.id,
      applicationUserId: user.applicationUserId,
      weight: formData.weight,
      height: formData.height,
      dateOfBirth: formData.age,
      activityLevel: Number(formData.activityLevel),
      fitnessGoal: Number(formData.goal),
      gender: formData.gender,
    })

    setEditMode(false);
  };
  
  const handleCancel = () => {
    setFormData({ ...userInfo });
    setEditMode(false);
  };

  return (
    <div className="animate-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Your Profile</h1>
          <p className="text-gray-600 mt-1">Manage your personal information</p>
        </div>
        
        <div className="mt-4 sm:mt-0">
          {editMode ? (
            <div className="flex space-x-3">
              <button 
                onClick={handleCancel}
                className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg flex items-center hover:bg-gray-200 transition-colors"
              >
                <X className="mr-2 h-4 w-4" />
                <span>Cancel</span>
              </button>
              
              <button 
                onClick={handleSave}
                className="bg-primary text-white px-4 py-2 rounded-lg flex items-center hover:bg-primary/90 transition-colors"
              >
                <Save className="mr-2 h-4 w-4" />
                <span>Save Changes</span>
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setEditMode(true)}
              className="bg-primary text-white px-4 py-2 rounded-lg flex items-center hover:bg-primary/90 transition-colors"
            >
              <Edit className="mr-2 h-4 w-4" />
              <span>Edit Profile</span>
            </button>
          )}
        </div>
      </div>

      <div className="glass rounded-xl p-8 mb-8">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
          {/* Avatar */}
          <div className="relative">
            <div className="h-24 w-24 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
              {userInfo.avatar ? (
                <img 
                  src={userInfo.avatar} 
                  alt={userInfo.name} 
                  className="h-full w-full object-cover" 
                />
              ) : (
                <User className="h-12 w-12 text-gray-400" />
              )}
            </div>
            
            {editMode && (
              <button className="absolute bottom-0 right-0 p-1.5 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors">
                <Camera className="h-4 w-4" />
              </button>
            )}
          </div>
          
          {/* Basic Info */}
          <div className="flex-1">
            <div className="space-y-2">
              {editMode ? (
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="text-2xl font-bold w-full bg-transparent border-b border-gray-200 focus:border-primary focus:outline-none pb-1"
                />
              ) : (
                <h2 className="text-2xl font-bold">{userInfo.name}</h2>
              )}
              
              <div className="flex items-center text-gray-500">
                <Mail className="h-4 w-4 mr-2" />
                <span>{userInfo.email}</span>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                  {FitnessGoal[userInfo.goal]}
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                  {ActivityLevel[userInfo.activityLevel]} Activity
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass rounded-xl p-6">
          <h2 className="text-xl font-bold mb-6">Personal Information</h2>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* User Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  
                  {editMode ? (
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="pl-10 w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  ) : (
                    <div className="pl-10 w-full p-2 bg-gray-50 border border-gray-100 rounded-md text-gray-700">
                      {userInfo.name}
                    </div>
                  )}
                </div>
              </div>
              
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  
                  {editMode ? (
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="pl-10 w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  ) : (
                    <div className="pl-10 w-full p-2 bg-gray-50 border border-gray-100 rounded-md text-gray-700">
                      {userInfo.email}
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Age */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Age
                </label>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-gray-400" />
                  </div>
                  
                  {editMode ? (
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleChange}
                      className="pl-10 w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  ) : (
                    <div className="pl-10 w-full p-2 bg-gray-50 border border-gray-100 rounded-md text-gray-700">
                      {
                        userInfo.age ? `${userInfo.age} years` : 'Not set'
                      }
                    </div>
                  )}
                </div>
              </div>
              
              {/* Gender */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Gender
                </label>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  
                  {editMode ? (
                    <select
                      name="gender"
                      value={formData.gender || ''}
                      onChange={handleChange}
                      className="pl-10 w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="" defaultChecked disabled>Not set</option>
                      <option value="0">Male</option>
                      <option value="1">Female</option>
                      <option value="2">Other</option>
                      <option value="3">Prefer not to say</option>
                    </select>
                  ) : (
                    <div className="pl-10 w-full p-2 bg-gray-50 border border-gray-100 rounded-md text-gray-700">
                      {
                        userInfo.gender ? Gender[userInfo.gender] : 'Not set'
                      }
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Password (visible only in edit mode) */}
            {editMode && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Change Password
                </label>
                
                <div className="relative mb-3">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  
                  <input
                    type="password"
                    placeholder="Current password"
                    className="pl-10 w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  
                  <input
                    type="password"
                    placeholder="New password"
                    className="pl-10 w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Health Information */}
        <div className="glass rounded-xl p-6">
          <h2 className="text-xl font-bold mb-6">Health Information</h2>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Height */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Height (cm)
                </label>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Ruler className="h-5 w-5 text-gray-400" />
                  </div>
                  
                  {editMode ? (
                    <input
                      type="number"
                      name="height"
                      value={formData.height}
                      onChange={handleChange}
                      className="pl-10 w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  ) : (
                    <div className="pl-10 w-full p-2 bg-gray-50 border border-gray-100 rounded-md text-gray-700">
                      {
                        userInfo.height ? `${userInfo.height} cm` : 'Not set'
                      }
                    </div>
                  )}
                </div>
              </div>
              
              {/* Weight */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Weight (kg)
                </label>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Weight className="h-5 w-5 text-gray-400" />
                  </div>
                  
                  {editMode ? (
                    <input
                      type="number"
                      name="weight"
                      value={formData.weight}
                      onChange={handleChange}
                      className="pl-10 w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  ) : (
                    <div className="pl-10 w-full p-2 bg-gray-50 border border-gray-100 rounded-md text-gray-700">
                      {
                        userInfo.weight ? `${userInfo.weight} kg` : 'Not set'
                      }
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Goal */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fitness Goal
                </label>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Activity className="h-5 w-5 text-gray-400" />
                  </div>
                  
                  {editMode ? (
                    <select
                      name="goal"
                      value={formData.goal || ''}
                      onChange={handleChange}
                      className="pl-10 w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="" defaultChecked disabled>Not set</option>
                      <option value="0">Lose weight</option>
                      <option value="1">Maintain weight</option>
                      <option value="2">Gain weight</option>
                      <option value="3">Build muscle</option>
                      <option value="4">Improve fitness</option>
                    </select>
                  ) : (
                    <div className="pl-10 w-full p-2 bg-gray-50 border border-gray-100 rounded-md text-gray-700">
                      {
                        userInfo.goal ? FitnessGoal[userInfo.goal] : 'Not set'
                      }
                    </div>
                  )}
                </div>
              </div>
              
              {/* Activity Level */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Activity Level
                </label>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Activity className="h-5 w-5 text-gray-400" />
                  </div>
                  
                  {editMode ? (
                    <select
                      name="activityLevel"
                      value={formData.activityLevel || ''}
                      onChange={handleChange}
                      className="pl-10 w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="" defaultChecked disabled>Not set</option>
                      <option value="0">Sedentary</option>
                      <option value="1">Light</option>
                      <option value="2">Moderate</option>
                      <option value="3">Active</option>
                      <option value="4">Very Active</option>
                    </select>
                  ) : (
                    <div className="pl-10 w-full p-2 bg-gray-50 border border-gray-100 rounded-md text-gray-700">
                      {
                        userInfo.activityLevel ? ActivityLevel[userInfo.activityLevel] : 'Not set'
                      }
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {/* BMI Calculation */}
            <div className="p-4 bg-gray-50 rounded-md">
              <h3 className="font-medium mb-2">Body Mass Index (BMI)</h3>
              
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-2xl font-bold">
                    {
                    Math.round((userInfo.weight / Math.pow(userInfo.height / 100, 2)) * 10) / 10 
                      ? Math.round((userInfo.weight / Math.pow(userInfo.height / 100, 2)) * 10) / 10 
                      : 'Set up all health information'
                    }
                  </div>
                  <div className="text-sm text-gray-500">
                    {(() => {
                      const bmi = userInfo.weight / Math.pow(userInfo.height / 100, 2);
                      if (bmi < 18.5) return "Underweight";
                      if (bmi < 25) return "Normal weight";
                      if (bmi < 30) return "Overweight";
                      if (isNaN(bmi)) return "Need more data";
                      return "Obese";
                    })()}
                  </div>
                </div>
                
                <div className="h-10 w-32 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary" 
                    style={{ 
                      width: `${Math.min(100, (userInfo.weight / Math.pow(userInfo.height / 100, 2)) / 40 * 100)}%` 
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
