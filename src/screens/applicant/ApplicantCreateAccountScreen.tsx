import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { supabase } from '../../lib/supabase';

const { height: SCREEN_H } = Dimensions.get('window');

export default function ApplicantCreateAccountScreen() {
  const nav = useNavigation<any>();
  const route = useRoute<any>();
  const applicantType = route.params?.applicantType;

  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreateAccount = async () => {
    if (!email.trim() || !pw.trim() || !pw2.trim()) {
      Alert.alert('Missing details', 'Please complete all fields before continuing.');
      return;
    }

    if (pw !== pw2) {
      Alert.alert('Passwords do not match', 'Please make sure both passwords are the same.');
      return;
    }

    if (pw.length < 6) {
      Alert.alert('Password too short', 'Your password must be at least 6 characters long.');
      return;
    }

    try {
      setIsSubmitting(true);

      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password: pw,
        options: {
          data: {
            role: 'applicant',
          },
        },
      });

      if (error) {
        Alert.alert('Signup failed', error.message);
        return;
      }

      if (data.session) {
        nav.reset({
          index: 0,
          routes: [{ name: 'Student' }],
        });
        return;
      }

      Alert.alert(
        'Account created',
        'Your account was created successfully. Please log in to continue.'
      );
      nav.getParent()?.navigate('Auth');
    } catch (err: any) {
      Alert.alert('Signup failed', err?.message || 'Something went wrong.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.page}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => nav.goBack()}>
          <Ionicons name="arrow-back" size={22} color="white" />
        </TouchableOpacity>
        <Text style={styles.topTitle}>
          <Text style={styles.campusText}>CAMPUS</Text> Portal
        </Text>
        <Ionicons name="notifications-outline" size={20} color="white" />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            <Text style={styles.title}>Create Applicant Account</Text>

            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#9CA3AF"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#9CA3AF"
              value={pw}
              onChangeText={setPw}
              secureTextEntry
            />

            <Text style={styles.label}>Confirm Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Confirm your password"
              placeholderTextColor="#9CA3AF"
              value={pw2}
              onChangeText={setPw2}
              secureTextEntry
            />

            <TouchableOpacity
              style={[styles.primaryBtn, isSubmitting && styles.primaryBtnDisabled]}
              activeOpacity={0.9}
              onPress={handleCreateAccount}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <ActivityIndicator size="small" color="#111827" />
              ) : (
                <Text style={styles.primaryText}>Continue</Text>
              )}
            </TouchableOpacity>

            <Text style={styles.bottomText}>
              Already have an account?{' '}
              <Text style={styles.link} onPress={() => nav.getParent()?.navigate('Auth')}>
                Login
              </Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#E5E7EB' },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    minHeight: SCREEN_H - 56,
  },
  topBar: {
    height: 56,
    backgroundColor: '#0B0F14',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
  },
  topTitle: { color: 'white', fontWeight: '900' },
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
  title: { fontSize: 16, fontWeight: '600', color: '#111827', marginBottom: 12 },
  label: { fontSize: 12.5, fontWeight: '600', color: '#111827', marginTop: 10 },
  input: {
    marginTop: 6,
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 12,
    color: '#111827',
  },
  primaryBtn: {
    marginTop: 14,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnDisabled: {
    opacity: 0.75,
  },
  primaryText: { fontWeight: '600', color: '#111827' },
  bottomText: { marginTop: 10, fontSize: 12.5, color: '#6B7280', textAlign: 'center' },
  link: { color: colors.primary, fontWeight: '600' },
});