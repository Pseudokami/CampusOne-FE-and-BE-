import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme/colors';
const colors = theme.colors;

const courses = [
  { code: 'CS 401', name: 'Machine Learning', section: 'CS4A', units: 3 },
  { code: 'CS 402', name: 'Mobile Application Development', section: 'CS4A', units: 3 },
  { code: 'CS 403', name: 'Cloud Computing', section: 'CS4A', units: 3 },
  { code: 'CS 404', name: 'Cybersecurity', section: 'CS4A', units: 3 },
  { code: 'CS 405', name: 'Capstone Project 1', section: 'CS4A', units: 3 },
  { code: 'ETHICS 1', name: 'Ethics and Professional Practice', section: 'CS4A', units: 3 },
];

export default function AdvisedCoursesScreen() {
  const nav = useNavigation<any>();
  const totalUnits = courses.reduce((sum, course) => sum + course.units, 0);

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
          <Text style={styles.title}>Advised Courses</Text>
          <Text style={styles.subtitle}>Advised Courses for the First Term AY 2025 - 2026</Text>

          <View style={styles.summaryRow}>
            <Summary label="Total Courses:" value={String(courses.length)} />
            <Summary label="Total Units:" value={String(totalUnits)} />
            <Summary label="Section:" value="CS4A" />
          </View>

          {courses.map((course, index) => (
            <View key={course.code} style={styles.courseCard}>
              <View style={styles.courseTop}>
                <View style={styles.indexCircle}><Text style={styles.indexText}>{index + 1}</Text></View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.courseCode}>{course.code}</Text>
                  <Text style={styles.courseName}>{course.name}</Text>
                  <Text style={styles.courseMeta}>Section: {course.section} • {course.units} Units</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.buttonWrap}>
          <TouchableOpacity style={styles.darkBtn}><Text style={styles.darkText}>View Past Courses</Text></TouchableOpacity>
          <TouchableOpacity style={styles.darkBtn}><Text style={styles.darkText}>Request for Overload</Text></TouchableOpacity>
          <TouchableOpacity style={styles.primaryBtn} onPress={() => nav.navigate('Add/Drop Courses')}><Text style={styles.primaryText}>Add / Drop Courses</Text></TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.summaryItem}>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={styles.summaryValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#E5E7EB' },
  topBar: { height: 56, backgroundColor: '#0B0F14', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14 },
  topTitle: { color: 'white', fontWeight: '800' },
  campusText: { color: colors.primary },
  card: { backgroundColor: '#fff', margin: 14, borderRadius: 14, padding: 14, elevation: 4 },
  title: { fontSize: 18, fontWeight: '700', color: '#111827' },
  subtitle: { color: '#6B7280', marginTop: 4, marginBottom: 12 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#F9FAFB', borderRadius: 10, borderWidth: 1, borderColor: '#E5E7EB', padding: 12, marginBottom: 12 },
  summaryItem: { flex: 1 },
  summaryLabel: { color: '#6B7280', fontSize: 12 },
  summaryValue: { color: '#111827', fontWeight: '700', marginTop: 2 },
  courseCard: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, padding: 14, marginBottom: 10 },
  courseTop: { flexDirection: 'row', gap: 10 },
  indexCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  indexText: { color: '#fff', fontWeight: '700' },
  courseCode: { color: '#181818', fontWeight: '700' },
  courseName: { color: '#111827', marginTop: 2 },
  courseMeta: { color: '#6B7280', marginTop: 6 },
  buttonWrap: { paddingHorizontal: 14 },
  darkBtn: { height: 46, borderRadius: 12, backgroundColor: '#181818', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  darkText: { color: '#fff', fontWeight: '600' },
  primaryBtn: { height: 46, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', },
  primaryText: { color: '#fff', fontWeight: '600' },
});
