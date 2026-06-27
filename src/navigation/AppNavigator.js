import React, { useContext } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { AuthContext } from '../context/AuthContext';
import Login from '../screens/Login';
import NodalRegistration from '../screens/NodalRegistration';
import ForgotPassword from '../screens/ForgotPassword';
import OTPScreen from '../screens/OTPScreen';
import AdminDashboard from '../screens/AdminDashboard';
import NodalDashboard from '../screens/NodalDashboard';
import DepartmentDashboard from '../screens/DepartmentDashboard';
import OfficerDashboard from '../screens/OfficerDashboard';
import { theme } from '../theme/theme';

const Stack = createStackNavigator();

const screenOptions = {
  headerStyle: { backgroundColor: theme.colors.primary },
  headerTintColor: theme.colors.onPrimary,
  headerTitleStyle: { fontWeight: 'bold' },
};

export default function AppNavigator() {
  const { userToken, userRole } = useContext(AuthContext);

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      {!userToken ? (
        <>
          <Stack.Screen
            name="Login"
            component={Login}
            options={{ title: 'Login' }}
          />
          <Stack.Screen
            name="NodalRegistration"
            component={NodalRegistration}
            options={{ title: 'Nodal Registration' }}
          />
          <Stack.Screen
            name="ForgotPassword"
            component={ForgotPassword}
            options={{ title: 'Forgot Password' }}
          />
          <Stack.Screen
            name="OTPScreen"
            component={OTPScreen}
            options={{ title: 'OTP Verification' }}
          />
        </>
      ) : userRole === 'Admin' ? (
        <Stack.Screen
          name="AdminDashboard"
          component={AdminDashboard}
          options={{ title: 'Admin Dashboard', headerLeft: null, gestureEnabled: false }}
        />
      ) : userRole === 'Nodal' ? (
        <Stack.Screen
          name="NodalDashboard"
          component={NodalDashboard}
          options={{ title: 'Nodal Dashboard', headerLeft: null, gestureEnabled: false }}
        />
      ) : userRole === 'Department' ? (
        <Stack.Screen
          name="DepartmentDashboard"
          component={DepartmentDashboard}
          options={{ title: 'Department Dashboard', headerLeft: null, gestureEnabled: false }}
        />
      ) : userRole === 'Officer' ? (
        <Stack.Screen
          name="OfficerDashboard"
          component={OfficerDashboard}
          options={{ title: 'Officer Dashboard', headerLeft: null, gestureEnabled: false }}
        />
      ) : (
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ title: 'Login' }}
        />
      )}
    </Stack.Navigator>
  );
}
