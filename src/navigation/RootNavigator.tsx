import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SelectCampusScreen from '../screens/auth/SelectCampusScreen';
import LandingScreen from '../screens/auth/LandingScreen';
import AuthStack from './AuthStack';
import StudentDrawer from './StudentDrawer';
import ApplicantStack from './ApplicantStack';
import AlumniScreen from '../screens/general/AlumniScreen';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

export type RootStackParamList = {
  SelectCampus: undefined;
  Landing: undefined;
  Auth: undefined;
  Student: undefined;
  Applicant: undefined;
  Alumni: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

type UserRole = 'student' | 'applicant' | 'admin' | null;

export default function RootNavigator() {
  const { session, loading } = useAuth();
  const [role, setRole] = useState<UserRole>(null);
  const [roleLoading, setRoleLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadRole = async () => {
      if (!session?.user?.id) {
        if (isMounted) {
          setRole(null);
          setRoleLoading(false);
        }
        return;
      }

      if (isMounted) {
        setRoleLoading(true);
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', session.user.id)
        .single();

      if (!isMounted) return;

      if (error) {
        console.log('Failed to load profile role:', error.message);
        setRole(null);
      } else {
        setRole((data?.role as UserRole) ?? null);
      }

      setRoleLoading(false);
    };

    loadRole();

    return () => {
      isMounted = false;
    };
  }, [session?.user?.id]);

  if (loading || roleLoading) {
    return null;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!session ? (
        <>
          <Stack.Screen name="SelectCampus" component={SelectCampusScreen} />
          <Stack.Screen name="Landing" component={LandingScreen} />
          <Stack.Screen name="Auth" component={AuthStack} />
          <Stack.Screen name="Applicant" component={ApplicantStack} />
          <Stack.Screen name="Alumni" component={AlumniScreen} />
          <Stack.Screen name="Student" component={StudentDrawer} />
        </>
      ) : role === 'applicant' ? (
        <>
          <Stack.Screen name="Applicant" component={ApplicantStack} />
          <Stack.Screen name="Student" component={StudentDrawer} />
          <Stack.Screen name="Alumni" component={AlumniScreen} />
          <Stack.Screen name="Auth" component={AuthStack} />
          <Stack.Screen name="SelectCampus" component={SelectCampusScreen} />
          <Stack.Screen name="Landing" component={LandingScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Student" component={StudentDrawer} />
          <Stack.Screen name="Applicant" component={ApplicantStack} />
          <Stack.Screen name="Alumni" component={AlumniScreen} />
          <Stack.Screen name="Auth" component={AuthStack} />
          <Stack.Screen name="SelectCampus" component={SelectCampusScreen} />
          <Stack.Screen name="Landing" component={LandingScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}