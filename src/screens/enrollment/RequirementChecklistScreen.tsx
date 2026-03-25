import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

const requirements = [
  { name: 'Student ID Photo', submissionDate: 'March 10, 2026', status: 'Complete' },
  { name: 'Certificate of Good Moral', submissionDate: 'March 12, 2026', status: 'Complete' },
  { name: 'Medical Certificate', submissionDate: null, status: 'Open' },
  { name: 'Form 137 (Transcript of Records)', submissionDate: 'March 8, 2026', status: 'Complete' },
  { name: 'Birth Certificate (PSA Copy)', submissionDate: null, status: 'Incomplete' },
  { name: 'Enrollment Form', submissionDate: 'March 14, 2026', status: 'Complete' },
  { name: 'Clearance from Previous School', submissionDate: null, status: 'Incomplete' },
  { name: 'Scholarship Application Form', submissionDate: null, status: 'Locked' },
];

export default function RequirementChecklistScreen() {
  const nav = useNavigation<any>();
  const completeCount = requirements.filter((r) => r.status === 'Complete').length;
  const progress = Math.round((completeCount / requirements.length) * 100);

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
        <View style={styles.card}>
          <Text style={styles.title}>Requirement Checklist</Text>
          <Text style={styles.progressLabel}>{completeCount} of {requirements.length} requirements completed</Text>
          <View style={styles.progressBar}><View style={[styles.progressFill, { width: `${progress}%` }]} /></View>
          <Text style={styles.progressValue}>{progress}%</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.titleSmall}>Transaction History</Text>
          {requirements.map((req) => (
            <View key={req.name} style={styles.reqRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.reqName}>{req.name}</Text>
                <Text style={styles.reqDate}>{req.submissionDate ? `Submitted: ${req.submissionDate}` : 'Not yet submitted'}</Text>
              </View>
              <Status status={req.status} />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function Status({ status }: { status: string }) {
  const map: Record<string, { bg: string; fg: string }> = {
    Complete: { bg: '#22C55E', fg: '#fff' },
    Open: { bg: '#181818', fg: '#fff' },
    Incomplete: { bg: '#EB0D0D', fg: '#fff' },
    Locked: { bg: '#374151', fg: '#fff' },
  };
  const style = map[status] || map.Locked;
  return (
    <View style={[styles.badge, { backgroundColor: style.bg }]}>
      <Text style={[styles.badgeText, { color: style.fg }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#E5E7EB' },
  topBar: { height: 56, backgroundColor: '#0B0F14', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14 },
  topTitle: { color: 'white', fontWeight: '800' },
  campusText: { color: colors.primary },
  card: { backgroundColor: '#fff', marginHorizontal: 14, marginTop: 14, borderRadius: 14, padding: 14, elevation: 4 },
  title: { fontSize: 18, fontWeight: '900', color: '#111827' },
  progressLabel: { color: '#6B7280', marginTop: 8 },
  progressBar: { height: 10, backgroundColor: '#E5E7EB', borderRadius: 999, marginTop: 12, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#22C55E' },
  progressValue: { color: '#111827', fontWeight: '800', marginTop: 8 },
  titleSmall: { fontSize: 16, fontWeight: '800', color: '#111827', marginBottom: 10 },
  reqRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, borderTopWidth: 1, borderTopColor: '#F3F4F6' },
  reqName: { color: '#111827', fontWeight: '700' },
  reqDate: { color: '#6B7280', marginTop: 4, fontSize: 12.5 },
  badge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 },
  badgeText: { fontWeight: '800', fontSize: 12 },
});
