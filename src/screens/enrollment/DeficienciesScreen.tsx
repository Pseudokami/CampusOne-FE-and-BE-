import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme/colors';
import { mockStudent, StudentStatus } from '../../data/mockStudent';

const colors = theme.colors;

const deficiencyItems = [
  {
    title: 'Failed Subject',
    description: 'CS 201 - Computer Programming 2',
    status: 'Needs Retake',
  },
  {
    title: 'Incomplete Grade',
    description: 'MATH 202 - Linear Algebra',
    status: 'Pending Completion',
  },
  {
    title: 'Academic Clearance',
    description: 'Please consult your adviser before final enrollment.',
    status: 'For Review',
  },
];

export default function DeficienciesScreen() {
  const nav = useNavigation<any>();
  const studentStatus: StudentStatus = mockStudent.status;

  return (
    <View style={styles.page}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => nav.dispatch(DrawerActions.openDrawer())}>
          <Ionicons name="menu" size={22} color="white" />
        </TouchableOpacity>

        <Text style={styles.topTitle}>
          <Text style={styles.campusText}>CAMPUS</Text> Portal
        </Text>

        <Ionicons name="notifications-outline" size={20} color="white" />
      </View>

      <ScrollView contentContainerStyle={{ padding: 14, paddingBottom: 30 }}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <Ionicons name="alert-circle-outline" size={26} color="#F59E0B" />
            <Text style={styles.title}>Deficiencies</Text>
          </View>

          {studentStatus === 'regular' ? (
            <View style={styles.emptyState}>
              <View style={styles.iconCircle}>
                <Ionicons name="checkmark" size={34} color="#22C55E" />
              </View>

              <Text style={styles.emptyTitle}>No deficiencies found</Text>
              <Text style={styles.emptySubtitle}>
                You have met all academic requirements
              </Text>
            </View>
          ) : (
            <View>
              <View style={styles.irregularHeaderBox}>
                <Text style={styles.irregularHeaderTitle}>Outstanding Deficiencies</Text>
                <Text style={styles.irregularHeaderSub}>
                  The following items must be resolved before full enrollment clearance.
                </Text>
              </View>

              {deficiencyItems.map((item, index) => (
                <View key={`${item.title}-${index}`} style={styles.deficiencyCard}>
                  <View style={styles.deficiencyTopRow}>
                    <Text style={styles.deficiencyTitle}>{item.title}</Text>
                    <View style={styles.statusPill}>
                      <Text style={styles.statusPillText}>{item.status}</Text>
                    </View>
                  </View>

                  <Text style={styles.deficiencyDescription}>{item.description}</Text>
                </View>
              ))}

              <View style={styles.noticeBox}>
                <Ionicons name="information-circle-outline" size={18} color="#F59E0B" />
                <Text style={styles.noticeText}>
                  Please coordinate with your adviser or registrar to resolve these deficiencies.
                </Text>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#E5E7EB',
  },

  topBar: {
    height: 56,
    backgroundColor: '#0B0F14',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
  },

  topTitle: {
    color: 'white',
    fontWeight: '800',
    letterSpacing: 0.3,
  },

  campusText: {
    color: colors.primary,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 18,
  },

  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },

  emptyState: {
    backgroundColor: '#DCFCE7',
    borderWidth: 1,
    borderColor: '#22C55E',
    borderRadius: 20,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 5,
    borderColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    backgroundColor: 'transparent',
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },

  emptySubtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
    textAlign: 'center',
  },

  irregularHeaderBox: {
    backgroundColor: '#FEF3C7',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#FCD34D',
  },

  irregularHeaderTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 6,
  },

  irregularHeaderSub: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 20,
  },

  deficiencyCard: {
    borderWidth: 1,
    borderColor: '#FCA5A5',
    backgroundColor: '#FEF2F2',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },

  deficiencyTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 8,
  },

  deficiencyTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },

  statusPill: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },

  statusPillText: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: '600',
  },

  deficiencyDescription: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 19,
    fontWeight: '500',
  },

  noticeBox: {
    marginTop: 8,
    backgroundColor: '#FFF7ED',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FDBA74',
    padding: 12,
    flexDirection: 'row',
    gap: 8,
  },

  noticeText: {
    flex: 1,
    fontSize: 13,
    color: '#7C2D12',
    lineHeight: 19,
    fontWeight: '500',
  },
});
