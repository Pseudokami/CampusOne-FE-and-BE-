import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme/colors';
const colors = theme.colors;

const courses = [
  {
    code: 'CS 301',
    name: 'Data Structures and Algorithms',
    instructor: 'Dr. Maria Santos',
    schedule: 'MWF 10:00-11:00 AM',
    room: 'CL-401',
    section: 'CS3A',
    units: 3,
  },
  {
    code: 'CS 302',
    name: 'Database Management Systems',
    instructor: 'Prof. Robert Chen',
    schedule: 'TTh 1:00-2:30 PM',
    room: 'CL-402',
    section: 'CS3A',
    units: 3,
  },
  {
    code: 'CS 303',
    name: 'Software Engineering',
    instructor: 'Dr. Anna Reyes',
    schedule: 'MWF 2:00-3:00 PM',
    room: 'CL-403',
    section: 'CS3A',
    units: 3,
  },
  {
    code: 'CS 304',
    name: 'Computer Networks',
    instructor: 'Engr. John Lim',
    schedule: 'TTh 3:00-4:30 PM',
    room: 'CL-404',
    section: 'CS3A',
    units: 3,
  },
  {
    code: 'MATH 301',
    name: 'Discrete Mathematics',
    instructor: 'Prof. Susan Garcia',
    schedule: 'MWF 8:00-9:00 AM',
    room: 'SB-201',
    section: 'CS3A',
    units: 3,
  },
  {
    code: 'PE 3',
    name: 'Physical Education 3',
    instructor: 'Coach David Cruz',
    schedule: 'Sat 9:00-11:00 AM',
    room: 'Gym',
    section: 'CS3A',
    units: 2,
  },
];

type Props = {
  onConfirm?: () => void;
};

export default function RegularPathEnrollmentScreen({ onConfirm }: Props) {
  const nav = useNavigation<any>();
  const totalCourses = courses.length;
  const totalUnits = courses.reduce((sum, course) => sum + course.units, 0);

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
          <Text style={styles.title}>Block Schedule Viewer</Text>
          <Text style={styles.subtitle}>
            Your courses have been automatically assigned based on your program
            curriculum.
          </Text>

          <View style={styles.outerCard}>
            <View style={styles.summaryCard}>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Total Courses:</Text>
                <Text style={styles.summaryValue}> {totalCourses}</Text>
              </View>

              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Total Units:</Text>
                <Text style={styles.summaryValue}> {totalUnits}</Text>
              </View>

              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Section:</Text>
                <Text style={styles.summaryValue}> CS3A</Text>
              </View>
            </View>

            {courses.map((course, index) => (
              <View
                key={`${course.code}-${index}`}
                style={[
                  styles.courseCard,
                  index === courses.length - 1 && { marginBottom: 0 },
                ]}
              >
                <View style={styles.courseTopRow}>
                  <View style={{ flex: 1, paddingRight: 12 }}>
                    <Text style={styles.courseCode}>{course.code}</Text>
                    <Text style={styles.courseName}>{course.name}</Text>
                  </View>

                  <View style={styles.unitsPill}>
                    <Text style={styles.unitsText}>{course.units} Units</Text>
                  </View>
                </View>

                <View style={styles.metaBlock}>
                  <View style={styles.metaRow}>
                    <Ionicons
                      name="person-outline"
                      size={18}
                      color="#6B7280"
                      style={styles.metaIcon}
                    />
                    <Text style={styles.metaText}>{course.instructor}</Text>
                  </View>

                  <View style={styles.metaRow}>
                    <Ionicons
                      name="time-outline"
                      size={18}
                      color="#6B7280"
                      style={styles.metaIcon}
                    />
                    <Text style={styles.metaText}>{course.schedule}</Text>
                  </View>

                  <View style={styles.metaRow}>
                    <Ionicons
                      name="location-outline"
                      size={18}
                      color="#6B7280"
                      style={styles.metaIcon}
                    />
                    <Text style={styles.metaText}>{course.room}</Text>
                  </View>
                </View>

                <View style={styles.courseDivider} />

                <Text style={styles.sectionText}>
                  Section:<Text style={styles.sectionValue}> {course.section}</Text>
                </Text>
              </View>
            ))}

            <TouchableOpacity
              style={styles.primaryBtn}
              activeOpacity={0.9}
              onPress={onConfirm}
            >
              <Text style={styles.primaryBtnText}>Confirm Block Schedule</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryBtn} activeOpacity={0.9}>
              <Text style={styles.secondaryBtnText}>Request Advisor Consultation</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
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
    margin: 14,
  },

  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    color: '#6B7280',
    marginBottom: 16,
  },

  outerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },

  summaryCard: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  summaryLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },

  summaryValue: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
  },

  courseCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },

  courseTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },

  courseCode: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },

  courseName: {
    fontSize: 16,
    lineHeight: 24,
    color: '#111827',
    fontWeight: '600',
  },

  unitsPill: {
    backgroundColor: '#EAB308',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    minWidth: 88,
    alignItems: 'center',
    justifyContent: 'center',
  },

  unitsText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },

  metaBlock: {
    marginBottom: 14,
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  metaIcon: {
    marginRight: 10,
  },

  metaText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },

  courseDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginBottom: 14,
  },

  sectionText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },

  sectionValue: {
    color: '#111827',
    fontWeight: '600',
  },

  primaryBtn: {
    marginTop: 2,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  primaryBtnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },

  secondaryBtn: {
    marginTop: 10,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  secondaryBtnText: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '600',
  },
});
