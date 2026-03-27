import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { theme } from '../../theme/colors';
const colors = theme.colors;
import Card from '../../components/Card';
import { useAuth } from '../../context/AuthContext';

export default function ProfileScreen() {
  const nav = useNavigation<any>();
  const { profile } = useAuth();

  const displayName = profile?.full_name ?? '—';

  const formatDate = (iso: string | null) => {
    if (!iso) return '—';
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <View style={styles.page}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => nav.dispatch(DrawerActions.openDrawer())}>
          <Ionicons name="menu" size={22} color="white" />
        </TouchableOpacity>
        <Text style={styles.topTitle}><Text style={styles.campusText}>CAMPUS</Text> Portal</Text>
        <Ionicons name="notifications-outline" size={20} color="white" />
      </View>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <Card style={styles.centerCard}>
          <View style={styles.avatar}><Ionicons name="person" size={54} color="white" /></View>
          <Text style={styles.title}>Student Profile</Text>
          <Info icon="person-outline" label="Full Name" value={displayName} />
          <Info icon="mail-outline" label="Email" value={profile?.email ?? '—'} />
          <Info icon="call-outline" label="Contact Number" value={profile?.contact_number ?? '—'} />
          <Info icon="location-outline" label="Address" value={profile?.address ?? '—'} />
          <Info icon="calendar-outline" label="Date of Birth" value={formatDate(profile?.date_of_birth ?? null)} />
          <TouchableOpacity style={styles.editBtn}><Text style={styles.editText}>Edit Profile</Text></TouchableOpacity>
        </Card>
      </ScrollView>
    </View>
  );
}

function Info({ icon, label, value }: { icon: keyof typeof Ionicons.glyphMap; label: string; value: string }) {
  return (
    <View style={styles.infoCard}>
      <Ionicons name={icon} size={18} color="#6B7280" />
      <View style={{ flex: 1 }}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#E5E7EB' },
  topBar: { height: 56, backgroundColor: '#0B0F14', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14 },
  topTitle: { color: 'white', fontWeight: '800' },
  campusText: { color: colors.primary },
  centerCard: { margin: 14 },
  avatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginBottom: 12 },
  title: { textAlign: 'center', fontSize: 20, fontWeight: '700', color: '#181818', marginBottom: 12 },
  infoCard: { flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, padding: 12, marginBottom: 10 },
  infoLabel: { color: '#6B7280' },
  infoValue: { color: '#111827', fontWeight: '700', marginTop: 2 },
  editBtn: { marginTop: 8, height: 46, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  editText: { color: '#fff', fontWeight: '600' },
});
