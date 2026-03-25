import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  ScrollView,
} from 'react-native';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../../components/Card';
import { theme } from '../../theme/colors';
const colors = theme.colors;

const subjects = [
  {
    id: '1',
    code: 'CS401',
    name: 'Software Engineering 2',
    instructor: 'Prof. Smith',
    schedule: 'Mon 1:00 PM',
    slots: '15 / 40 slots available',
    units: 3,
  },
  {
    id: '2',
    code: 'CS201',
    name: 'Software Engineering 1',
    instructor: 'Dr. Brown',
    schedule: 'Thu 2:00 PM',
    slots: '12 / 40 slots available',
    units: 3,
  },
  {
    id: '3',
    code: 'MATH301',
    name: 'Statistics Essentials for Analytics',
    instructor: 'Dr. Johnson',
    schedule: 'Tue 9:00 AM',
    slots: '8 / 35 slots available',
    units: 3,
  },
];

export default function IrregularPathEnrollmentScreen() {
  const nav = useNavigation<any>();
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState<string[]>([]);
  const [reviewModalVisible, setReviewModalVisible] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return subjects;
    return subjects.filter((item) =>
      (item.name + item.code + item.instructor).toLowerCase().includes(q),
    );
  }, [query]);

  const selectedSubjects = useMemo(
    () => subjects.filter((subject) => cart.includes(subject.id)),
    [cart],
  );

  const totalUnits = selectedSubjects.reduce((sum, subject) => sum + subject.units, 0);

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

      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        <View style={styles.contentContainer}>
          <Text style={styles.title}>Subject Drafter</Text>
          <Text style={styles.subtitle}>
            For irregular students, shiftees, transferees, and returnees.
          </Text>

          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search subjects..."
            style={styles.search}
            placeholderTextColor="#9CA3AF"
          />

          <FlatList
            data={filtered}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={({ item }) => {
              const added = cart.includes(item.id);
              return (
                <Card>
                  <View style={styles.subjectRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.subjectName}>{item.name}</Text>
                      <Text style={styles.subjectMeta}>
                        {item.code} • {item.instructor}
                      </Text>
                      <Text style={styles.subjectMeta}>
                        {item.schedule} • {item.slots}
                      </Text>
                    </View>

                    <TouchableOpacity
                      style={[styles.addBtn, added && styles.addedBtn]}
                      onPress={() =>
                        setCart((prev) =>
                          added ? prev.filter((x) => x !== item.id) : [...prev, item.id],
                        )
                      }
                    >
                      <Text style={styles.addBtnText}>{added ? '✓' : '+'}</Text>
                    </TouchableOpacity>
                  </View>
                </Card>
              );
            }}
          />

          <Card style={styles.cartCard}>
            <Text style={styles.cartTitle}>Subject Cart</Text>

            {selectedSubjects.length === 0 ? (
              <Text style={styles.emptyCartText}>No subjects added yet.</Text>
            ) : (
              selectedSubjects.map((subject) => (
                <View key={subject.id} style={styles.selectedRow}>
                  <View>
                    <Text style={styles.selectedCode}>{subject.code}</Text>
                    <Text style={styles.selectedUnits}>{subject.units} units</Text>
                  </View>

                  <TouchableOpacity onPress={() => setCart((prev) => prev.filter((x) => x !== subject.id))}>
                    <Text style={styles.removeText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              ))
            )}

            <Row label="Total Subjects" value={String(cart.length)} />
            <Row label="Total Units" value={String(totalUnits)} accent />
            <Row label="Unit Limit" value="24" />

            <TouchableOpacity
              style={[
                styles.submitBtn,
                selectedSubjects.length === 0 && styles.submitBtnDisabled,
              ]}
              disabled={selectedSubjects.length === 0}
              onPress={() => setReviewModalVisible(true)}
            >
              <Text style={styles.submitText}>Submit for Review</Text>
            </TouchableOpacity>

            <Text style={styles.note}>Enrollment is subject to advisor approval.</Text>
          </Card>

          <Modal
            visible={reviewModalVisible}
            transparent
            animationType="fade"
            onRequestClose={() => setReviewModalVisible(false)}
          >
            <View style={styles.modalOverlay}>
              <View style={styles.modalCard}>
                <Text style={styles.modalTitle}>Request Submitted</Text>
                <Text style={styles.modalMessage}>
                  We will get back to you after your subject request has been reviewed.
                </Text>

                <View style={styles.inProgressBadge}>
                  <Text style={styles.inProgressText}>In Progress</Text>
                </View>

                <TouchableOpacity
                  style={styles.modalButton}
                  onPress={() => setReviewModalVisible(false)}
                >
                  <Text style={styles.modalButtonText}>Okay</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        </View>
      </ScrollView>
    </View>
  );
}

function Row({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <View style={styles.cartRow}>
      <Text style={styles.cartRowLabel}>{label}</Text>
      <Text style={[styles.cartRowValue, accent && { color: '#EAB308' }]}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#E5E7EB' },

  topBar: {
    height: 56,
    backgroundColor: '#0B0F14',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
  },

  topTitle: { color: 'white', fontWeight: '800', letterSpacing: 0.3 },
  campusText: { color: colors.primary },

  contentContainer: {
    marginHorizontal: 14,
  },

  container: { marginTop: 8 },

  title: { fontSize: 18, fontWeight: '600', color: '#181818' },

  subtitle: {
    color: '#6B7280',
    marginTop: 4,
    marginBottom: 10,
    fontSize: 12.5,
  },

  search: {
    height: 44,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 10,
  },

  subjectRow: { flexDirection: 'row', gap: 10, alignItems: 'center' },

  subjectName: { color: '#111827', fontWeight: '600' },

  subjectMeta: { color: '#6B7280', marginTop: 4, fontSize: 12.5 },

  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },

  addedBtn: { backgroundColor: '#10B981' },

  addBtnText: { color: '#fff', fontWeight: '900', fontSize: 18 },

  cartCard: { backgroundColor: '#0A1222' },

  cartTitle: { color: '#fff', fontWeight: '600', marginBottom: 10 },

  emptyCartText: {
    color: '#D1D5DB',
    marginBottom: 10,
    fontSize: 12.5,
  },

  selectedRow: {
    backgroundColor: '#111827',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  selectedCode: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13.5,
  },

  selectedUnits: {
    color: '#9CA3AF',
    fontSize: 12,
    marginTop: 3,
  },

  removeText: {
    color: '#F87171',
    fontSize: 12.5,
    fontWeight: '600',
  },

  cartRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },

  cartRowLabel: { color: '#D1D5DB' },

  cartRowValue: { color: '#fff', fontWeight: '600' },

  submitBtn: {
    marginTop: 12,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  submitBtnDisabled: {
    opacity: 0.45,
  },

  submitText: { color: '#111827', fontWeight: '600' },

  note: { color: '#9CA3AF', marginTop: 8, fontSize: 12 },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  modalCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
  },

  modalTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },

  modalMessage: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 14,
  },

  inProgressBadge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    marginBottom: 16,
  },

  inProgressText: {
    color: '#2563EB',
    fontWeight: '600',
    fontSize: 13,
  },

  modalButton: {
    width: '100%',
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalButtonText: {
    color: '#111827',
    fontWeight: '600',
    fontSize: 14,
  },
});
