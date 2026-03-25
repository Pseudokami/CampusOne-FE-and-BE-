import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Pressable,
} from 'react-native';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme/colors';
import { mockStudent } from '../../data/mockStudent';

const colors = theme.colors;

export default function OnlineEnrollmentScreen() {
  const nav = useNavigation<any>();
  const [term, setTerm] = useState('Select Term');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const studentStatus = mockStudent.status;

  const terms = useMemo(() => {
    if (studentStatus === 'regular') {
      return [
        'AY 2026-2027 - First Semester',
        'AY 2026-2027 - Second Semester',
      ];
    }

    return [
      'AY 2026-2027 - First Semester',
      'AY 2026-2027 - Second Semester',
      'AY 2026-2027 - Summer',
    ];
  }, [studentStatus]);

  const handleProceed = () => {
    if (term === 'Select Term') return;

    if (studentStatus === 'regular') {
      nav.navigate('Regular Path Enrollment');
    } else {
      nav.navigate('Irregular Path Enrollment');
    }
  };

  const selectTerm = (value: string) => {
    setTerm(value);
    setDropdownOpen(false);
  };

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
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Online Enrollment</Text>
          <View style={styles.orangeLine} />

          <Text style={styles.subHeader}>Student Details</Text>
          <View style={styles.infoBox}>
            <Row label="Student Name" value={mockStudent.name} />
            <Row label="Student Number" value={mockStudent.studentNumber} />
            <Row label="Program" value={mockStudent.program} />
            <Row label="Current School Year" value={mockStudent.schoolYear} />
            <Row
              label="Status"
              value={studentStatus === 'regular' ? 'Regular' : 'Irregular'}
              isLast
            />
          </View>

          <View style={styles.noteBox}>
            <Text style={styles.noteText}>
              You are eligible to enroll for the upcoming academic year. Please
              select Academic Year and term to proceed.
            </Text>
          </View>

          <Text style={styles.label}>Select Academic Year and Term</Text>
          <TouchableOpacity
            style={styles.dropdown}
            activeOpacity={0.85}
            onPress={() => setDropdownOpen(true)}
          >
            <Text
              style={[
                styles.dropdownText,
                term === 'Select Term' && { color: '#9CA3AF' },
              ]}
            >
              {term}
            </Text>
            <Ionicons name="chevron-down" size={16} color="#6B7280" />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.primaryBtn,
              term === 'Select Term' && styles.primaryBtnDisabled,
            ]}
            activeOpacity={0.9}
            onPress={handleProceed}
            disabled={term === 'Select Term'}
          >
            <Text style={styles.primaryText}>Proceed to Enrollment</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal
        visible={dropdownOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDropdownOpen(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setDropdownOpen(false)}>
          <Pressable style={styles.dropdownModalCard}>
            <Text style={styles.dropdownModalTitle}>Select Academic Year and Term</Text>

            {terms.map((item) => {
              const isSelected = term === item;

              return (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.dropdownItem,
                    isSelected && styles.dropdownItemSelected,
                  ]}
                  onPress={() => selectTerm(item)}
                >
                  <Text
                    style={[
                      styles.dropdownItemText,
                      isSelected && styles.dropdownItemTextSelected,
                    ]}
                  >
                    {item}
                  </Text>

                  {isSelected ? (
                    <Ionicons name="checkmark-circle" size={18} color={colors.primary} />
                  ) : null}
                </TouchableOpacity>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

function Row({
  label,
  value,
  isLast,
}: {
  label: string;
  value: string;
  isLast?: boolean;
}) {
  return (
    <View style={[styles.row, isLast && styles.rowLast]}>
      <Text style={styles.rowL}>{label}</Text>
      <Text style={styles.rowR}>{value}</Text>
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

  card: {
    backgroundColor: '#FFFFFF',
    margin: 14,
    borderRadius: 14,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },

  sectionTitle: { fontSize: 17, fontWeight: '600', color: '#111827' },

  orangeLine: {
    height: 6,
    width: 110,
    backgroundColor: colors.primary,
    borderRadius: 999,
    marginTop: 8,
  },

  subHeader: {
    marginTop: 12,
    color: '#000000',
    fontWeight: '600',
    fontSize: 13,
  },

  infoBox: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    marginTop: 10,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },

  rowLast: {
    borderBottomWidth: 0,
  },

  rowL: {
    color: '#757575',
    fontSize: 12.5,
    fontWeight: '500',
  },

  rowR: {
    color: '#111827',
    fontSize: 12.5,
    fontWeight: '600',
  },

  noteBox: {
    backgroundColor: '#EFF6FF',
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
  },

  noteText: {
    fontSize: 12.2,
    color: '#1F2937',
  },

  label: {
    marginTop: 12,
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
  },

  dropdown: {
    marginTop: 8,
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dropdownText: {
    color: '#111827',
    fontSize: 12.8,
    fontWeight: '500',
    flex: 1,
    paddingRight: 12,
  },

  primaryBtn: {
    marginTop: 12,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  primaryBtnDisabled: {
    opacity: 0.45,
  },

  primaryText: {
    fontWeight: '600',
    color: '#fcfcfc',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.22)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  dropdownModalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },

  dropdownModalTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    paddingHorizontal: 6,
    paddingBottom: 8,
  },

  dropdownItem: {
    minHeight: 46,
    borderRadius: 10,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },

  dropdownItemSelected: {
    backgroundColor: '#FFF7ED',
  },

  dropdownItemText: {
    flex: 1,
    color: '#111827',
    fontSize: 13,
    fontWeight: '500',
    paddingRight: 10,
  },

  dropdownItemTextSelected: {
    color: '#111827',
    fontWeight: '600',
  },
});
