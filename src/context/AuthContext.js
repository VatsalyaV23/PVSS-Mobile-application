import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginUser } from '../api/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [userInfo, setUserInfo] = useState(null);
  const [isLoading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await loginUser({ email, password });
      if (data?.token && data?.role) {
        setUserToken(data.token);
        setUserRole(data.role);
        setUserInfo(data.user);
        await AsyncStorage.setItem('userToken', data.token);
        await AsyncStorage.setItem('userRole', data.role);
        await AsyncStorage.setItem('userInfo', JSON.stringify(data.user));
      } else {
        throw new Error('Invalid login response');
      }
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.message || 'Login failed' };
    }
  };

  const logout = async () => {
    setLoading(true);
    setUserToken(null);
    setUserRole(null);
    setUserInfo(null);
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userRole');
    await AsyncStorage.removeItem('userInfo');
    setLoading(false);
  };

  const isLoggedIn = async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('userToken');
      const role = await AsyncStorage.getItem('userRole');
      const info = await AsyncStorage.getItem('userInfo');
      if (token && role && info) {
        setUserToken(token);
        setUserRole(role);
        setUserInfo(JSON.parse(info));
      }
    } catch (e) {
      // Handle error silently
    }
    setLoading(false);
  };

  useEffect(() => {
    isLoggedIn();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        userToken,
        userRole,
        userInfo,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
