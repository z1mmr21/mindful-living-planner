import { useState, useEffect } from 'react';
import axios from 'axios';
import { createContext } from 'react';

export const AuthContext = createContext({
  user: null,
  loading: true, // Add a loading state
  login: (email: string, password: string) => {},
  logout: () => {},
  register: (email: string, password: string, fullName: string, confirmPassword: string) => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Initialize loading state

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (token) {
      setUser('dummy');
      // axios.defaults.headers.common['Authorization'] = Bearer ${token};
      // axios.get('/api/me')
      //   .then(({ data }) => setUser(data))
      //   .catch(() => console.log('no data'));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/Authentication/login`, { email, password });

    if (!data.flag) {
      return data.message;
    }

    localStorage.setItem('token', data.token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
    
    const { data: userTokenData } = await axios.get(`${import.meta.env.VITE_API_URL}/Me`);

    const response = await axios.get(`${import.meta.env.VITE_API_URL}/UserProfile/single/${userTokenData.userId}`);

    if (response.status === 204) {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/UserProfile/add`, {
        applicationUserId: userTokenData.userId,
      });

      const userDataResponse = await axios.get(`${import.meta.env.VITE_API_URL}/UserProfile/single/${userTokenData.userId}`);
      
      setUser(userDataResponse.data)
    }

    setUser(response.data);
  };

  const logout = () => {
    localStorage.removeItem('token');
    axios.defaults.headers.common['Authorization'] = '';
    setUser(null);
  };

  const register = async (email: string, password: string, fullName: string, confirmPassword: string) => {
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/Authentication/register`, { email, password, fullName, confirmPassword });

    if (response.statusText === "OK") {
      login(email, password);
    }

  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};