import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SelectCampusScreen from '../screens/auth/SelectCampusScreen';
import AuthStack from './AuthStack';
import StudentDrawer from './StudentDrawer';
import { useAuth } from '../context/AuthContext';
import { View } from 'react-native';
import { supabase } from '../lib/supabase';

export type RootStackParamList = {
  SelectCampus: undefined;
  Auth: undefined;
  Student: undefined;
  Alumni: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const { session, loading } = useAuth();
  const [roleLoading, setRoleLoading] = useState(false);
  const [isStudent, setIsStudent] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadRole = async () => {
      if (!session?.user?.id) {
        if (isMounted) { setIsStudent(false); setRoleLoading(false); }
        return;
      }
      if (isMounted) setRoleLoading(true);

      try {
        const { data } = await supabase
          .from('profiles')
          .select('id')
          .eq('id', session.user.id)
          .maybeSingle();

        if (isMounted) setIsStudent(!!data);
      } catch {
        if (isMounted) setIsStudent(false);
      } finally {
        if (isMounted) setRoleLoading(false);
      }
    };

    loadRole();
    return () => { isMounted = false; };
  }, [session?.user?.id]);

  if (loading || roleLoading) {
    return <View style={{ flex: 1, backgroundColor: '#F3F4F6' }} />;
  }

  return (
    <Stack.Navigator initialRouteName="SelectCampus" screenOptions={{ headerShown: false }}>
      {!session ? (
        <>
          <Stack.Screen name="SelectCampus" component={SelectCampusScreen} />
          <Stack.Screen name="Auth" component={AuthStack} />
        </>
      ) : (
        <>
          <Stack.Screen name="Student" component={StudentDrawer} />
          <Stack.Screen name="Auth" component={AuthStack} />
          <Stack.Screen name="SelectCampus" component={SelectCampusScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
