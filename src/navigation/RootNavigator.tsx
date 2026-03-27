import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SelectCampusScreen from '../screens/auth/SelectCampusScreen';
import LandingScreen from '../screens/auth/LandingScreen';
import AuthStack from './AuthStack';
import StudentDrawer from './StudentDrawer';
import ApplicantStack from './ApplicantStack';
import AlumniScreen from '../screens/general/AlumniScreen';
import { useAuth } from '../context/AuthContext';
import { View } from 'react-native';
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
      console.log('RootNavigator session:', session);

      if (!session?.user?.id) {
        console.log('No session user id found.');
        if (isMounted) {
          setRole(null);
          setRoleLoading(false);
        }
        return;
      }

      if (isMounted) {
        setRoleLoading(true);
      }

      try {
        console.log('Checking student profile for user id:', session.user.id);

        const { data: student, error: studentError } = await supabase
          .from('profiles')
          .select('id, email')
          .eq('id', session.user.id)
          .maybeSingle();

        console.log('Student lookup data:', student);
        console.log('Student lookup error:', studentError);

        if (!isMounted) return;

        if (student) {
          console.log('Detected student account');
          setRole('student');
          return;
        }

        console.log('Checking applicant profile for user id:', session.user.id);

        const { data: applicant, error: applicantError } = await supabase
          .from('applicant_profiles')
          .select('id, email')
          .eq('id', session.user.id)
          .maybeSingle();

        console.log('Applicant lookup data:', applicant);
        console.log('Applicant lookup error:', applicantError);

        if (!isMounted) return;

        if (applicant) {
          console.log('Detected applicant account');
          setRole('applicant');
          return;
        }

        console.log('No matching student or applicant profile found.');
        setRole(null);
      } catch (error) {
        console.error('Role detection failed:', error);
        if (isMounted) {
          setRole(null);
        }
      } finally {
        if (isMounted) {
          setRoleLoading(false);
        }
      }
    };

    loadRole();

    return () => {
      isMounted = false;
    };
  }, [session?.user?.id]);

  if (loading || roleLoading) {
    return <View style={{ flex: 1, backgroundColor: '#F3F4F6' }} />;
  }

  console.log('Final routing decision:', { hasSession: !!session, role });

  return (
    <Stack.Navigator initialRouteName="SelectCampus" screenOptions={{ headerShown: false }}>
      {!session ? (
        <>
          <Stack.Screen name="SelectCampus" component={SelectCampusScreen} />
          <Stack.Screen name="Landing" component={LandingScreen} />
          <Stack.Screen name="Auth" component={AuthStack} />
          <Stack.Screen name="Applicant" component={ApplicantStack} />
          <Stack.Screen name="Alumni" component={AlumniScreen} />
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
      ) : role === 'student' || role === 'admin' ? (
        <>
          <Stack.Screen name="Student" component={StudentDrawer} />
          <Stack.Screen name="Applicant" component={ApplicantStack} />
          <Stack.Screen name="Alumni" component={AlumniScreen} />
          <Stack.Screen name="Auth" component={AuthStack} />
          <Stack.Screen name="SelectCampus" component={SelectCampusScreen} />
          <Stack.Screen name="Landing" component={LandingScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="SelectCampus" component={SelectCampusScreen} />
          <Stack.Screen name="Landing" component={LandingScreen} />
          <Stack.Screen name="Auth" component={AuthStack} />
          <Stack.Screen name="Applicant" component={ApplicantStack} />
          <Stack.Screen name="Alumni" component={AlumniScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
