import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation, useRoute, DrawerActions } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';
import {
  fetchStudent,
  fetchOfferings,
  submitEnrollment,
  isEnrollmentError,
  type SubjectOffering,
} from '../../api/enrollment';

const colors = theme.colors;

type RouteParams = {
  schoolYear: string;
  term: string;
};

import TopBar from '../../components/TopBar';

export default function RegularPathEnrollmentScreen() {
  const nav = useNavigation<any>();
  const route = useRoute();
  const { schoolYear, term } = route.params as RouteParams;
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [offerings, setOfferings] = useState<SubjectOffering[]>([]);
  const [studentId, setStudentId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    const load = async () => {
      setLoading(true);
      setLoadError(null);

      const studentResult = await fetchStudent(user.id);
      if (isEnrollmentError(studentResult)) {
        setLoadError(studentResult.message);
        setLoading(false);
        return;
      }
      setStudentId(studentResult.id);

      const offeringsResult = await fetchOfferings(schoolYear, term);
      if (isEnrollmentError(offeringsResult)) {
        setLoadError(offeringsResult.message);
        setLoading(false);
        return;
      }
      setOfferings(offeringsResult);
      setLoading(false);
    };

    load();
  }, [user, schoolYear, term]);

  const handleConfirm = async () => {
    if (!studentId || offerings.length === 0) return;

    setSubmitting(true);
    const offeringIds = offerings.map((o) => o.id);
    const result = await submitEnrollment(studentId, schoolYear, term, offeringIds);
    setSubmitting(false);

    if (isEnrollmentError(result)) {
      const friendlyMessage =
        result.code === 'ALREADY_ENROLLED'
          ? 'You are already enrolled for this term.'
          : result.message;
      Alert.alert('Enrollment Failed', friendlyMessage);
      return;
    }

    Alert.alert(
      'Enrollment Confirmed!',
      `Enrollment ID: ${result.enrollmentId}\nStatus: ${result.status}`,
      [{ text: 'OK', onPress: () => nav.goBack() }],
    );
  };

  const totalCourses = offerings.length;
  const totalUnits = offerings.reduce((sum, o) => sum + o.units, 0);
  const section = offerings.length > 0 ? offerings[0].section : '—';

  return (
    <View style={styles.page}>
      <TopBar />

      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        <View style={styles.contentContainer}>
          <Text style={styles.title}>Block Schedule Viewer</Text>
          <Text style={styles.subtitle}>
            Your courses have been automatically assigned based on your program
            curriculum.
          </Text>

          {loading ? (
            <View style={styles.centered}>
              <ActivityIndicator size="large" color={colors.primary} />
            </View>
          ) : loadError ? (
            <View style={styles.centered}>
              <Text style={styles.errorText}>{loadError}</Text>
            </View>
          ) : (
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
                  <Text style={styles.summaryValue}> {section}</Text>
                </View>
              </View>

              {offerings.map((offering, index) => (
                <View
                  key={`${offering.id}-${index}`}
                  style={[
                    styles.courseCard,
                    index === offerings.length - 1 && { marginBottom: 0 },
                  ]}
                >
                  <View style={styles.courseTopRow}>
                    <View style={{ flex: 1, paddingRight: 12 }}>
                      <Text style={styles.courseCode}>{offering.subjectCode}</Text>
                      <Text style={styles.courseName}>{offering.subjectTitle}</Text>
                    </View>

                    <View style={styles.unitsPill}>
                      <Text style={styles.unitsText}>{offering.units} Units</Text>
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
                      <Text style={styles.metaText}>{offering.instructor ?? '—'}</Text>
                    </View>

                    <View style={styles.metaRow}>
                      <Ionicons
                        name="time-outline"
                        size={18}
                        color="#6B7280"
                        style={styles.metaIcon}
                      />
                      <Text style={styles.metaText}>{offering.schedule ?? '—'}</Text>
                    </View>

                    <View style={styles.metaRow}>
                      <Ionicons
                        name="location-outline"
                        size={18}
                        color="#6B7280"
                        style={styles.metaIcon}
                      />
                      <Text style={styles.metaText}>{offering.room ?? '—'}</Text>
                    </View>
                  </View>

                  <View style={styles.courseDivider} />

                  <Text style={styles.sectionText}>
                    Section:<Text style={styles.sectionValue}> {offering.section}</Text>
                  </Text>
                </View>
              ))}

              <TouchableOpacity
                style={[styles.primaryBtn, submitting && styles.primaryBtnDisabled]}
                activeOpacity={0.9}
                onPress={handleConfirm}
                disabled={submitting}
              >
                {submitting ? (
                  <ActivityIndicator size="small" color="#ffffff" />
                ) : (
                  <Text style={styles.primaryBtnText}>Confirm Block Schedule</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity style={styles.secondaryBtn} activeOpacity={0.9}>
                <Text style={styles.secondaryBtnText}>Request Advisor Consultation</Text>
              </TouchableOpacity>
            </View>
          )}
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

  centered: {
    paddingVertical: 60,
    alignItems: 'center',
  },

  errorText: {
    fontSize: 14,
    color: '#EF4444',
    textAlign: 'center',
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

  primaryBtnDisabled: {
    opacity: 0.6,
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
