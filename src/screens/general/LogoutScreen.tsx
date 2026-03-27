import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { signOutUser } from '../../api/auth';

export default function LogoutScreen() {
  const nav = useNavigation<any>();

  useEffect(() => {
    const logout = async () => {
      await signOutUser();
      nav.reset({ index: 0, routes: [{ name: 'SelectCampus' }] });
    };

    logout();
  }, [nav]);

  return (
    <View style={styles.page}>
      <Text style={styles.title}>Logging out...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F3F4F6' },
  title: { fontSize: 18, fontWeight: '800', color: '#111827' },
});