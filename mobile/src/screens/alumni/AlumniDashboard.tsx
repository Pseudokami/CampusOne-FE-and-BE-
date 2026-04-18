import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../../lib/supabase';
import { lightTheme, darkTheme } from './theme';
import DashboardPage from './DashboardPage';

interface AlumniDashboardProps {
  onLogout: () => void;
}

export default function AlumniDashboard({ onLogout }: AlumniDashboardProps) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userInfo, setUserInfo] = useState({
    userName: 'Alumni',
    userFullName: 'Alumni User',
    userEmail: '',
    userInitials: 'AL',
  });

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      // Pull profile from alumni_reg_activity_logs (EDA table — actor_uuid = auth UID)
      const { data: profile } = await supabase
        .from('alumni_reg_activity_logs')
        .select('full_name, email')
        .eq('actor_uuid', user.id)
        .maybeSingle();

      const fullName = profile?.full_name || user.email?.split('@')[0] || 'Alumni';
      const email = profile?.email || user.email || '';
      const firstName = fullName.split(' ')[0] || 'Alumni';
      const initials = fullName
        .split(' ')
        .map((n: string) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2) || 'AL';

      setUserInfo({
        userName: firstName,
        userFullName: fullName,
        userEmail: email,
        userInitials: initials,
      });
    }
    setLoading(false);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    onLogout();
  };

  const theme = isDarkMode ? darkTheme : lightTheme;

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#111111' }} edges={['top']}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator size="large" color="#F5A623" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <DashboardPage
      isDarkMode={isDarkMode}
      theme={theme}
      onToggleDarkMode={setIsDarkMode}
      onSignOut={handleSignOut}
      userName={userInfo.userName}
      userFullName={userInfo.userFullName}
      userEmail={userInfo.userEmail}
      userInitials={userInfo.userInitials}
    />
  );
}
