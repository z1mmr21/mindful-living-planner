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
    const fetchUserData = () => {
      const token = localStorage.getItem('token');

      if (!token) {
        setLoading(false);
        return;
      }
      
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      axios.get(`${import.meta.env.VITE_API_URL}/api/Me`)
        .then(({ data: userTokenData }) => {
          return axios.get(`${import.meta.env.VITE_API_URL}/api/UserProfile/single/${userTokenData.userId}`)
            .then(response => {
              if (response.status === 204) {
                return axios.post(`${import.meta.env.VITE_API_URL}/api/UserProfile/add`, {
                  applicationUserId: userTokenData.userId,
                }).then(() => {
                  return axios.get(`${import.meta.env.VITE_API_URL}/api/UserProfile/single/${userTokenData.userId}`);
                }).then(userDataResponse => {
                  setUser({
                    ...userDataResponse.data,
                    ...userTokenData,
                  });

                  setLoading(false);
                });
              } else {
                setUser({
                  ...response.data,
                  ...userTokenData,
                });

                setLoading(false);
              }
            });
        })
        .catch(error => {
          console.error("Error fetching user data:", error);
        })
        .finally(() => {
          setLoading(false);
        });
    };

    fetchUserData();
  }, []);

  const login = async (email: string, password: string) => {
    const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/api/Authentication/login`, { email, password });

    if (!data.flag) {
      return data.message;
    }

    localStorage.setItem('token', data.token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
    
    const { data: userTokenData } = await axios.get(`${import.meta.env.VITE_API_URL}/api/Me`);

    const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/UserProfile/single/${userTokenData.userId}`);

    if (response.status === 204) {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/UserProfile/add`, {
        applicationUserId: userTokenData.userId,
      });

      const userDataResponse = await axios.get(`${import.meta.env.VITE_API_URL}/api/UserProfile/single/${userTokenData.userId}`);
      
      setUser({
        ...userDataResponse.data,
        ...userTokenData
      })
    }

    setUser({
      ...response.data,
      ...userTokenData
    });
  };

  const logout = () => {
    localStorage.removeItem('token');
    axios.defaults.headers.common['Authorization'] = '';
    setUser(null);
  };

  const register = async (email: string, password: string, fullName: string, confirmPassword: string) => {
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/Authentication/register`, { email, password, fullName, confirmPassword });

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