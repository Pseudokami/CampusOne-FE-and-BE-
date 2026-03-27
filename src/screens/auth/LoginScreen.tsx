import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CommonActions } from '@react-navigation/native';
import { theme } from '../../theme/colors';
import { signIn } from '../../api/auth';
import GoogleIcon from '../../components/GoogleIcon';

const colors = theme.colors;

type Props = {
  navigation: any;
};

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

export default function LoginScreen({ navigation }: Props) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [forgotPasswordPressed, setForgotPasswordPressed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const cardWidth = useMemo(() => {
    const max = 420;
    const w = Math.min(max, SCREEN_W - 40);
    return Math.max(315, w);
  }, []);

  const handleLogin = async () => {
    console.log('LOGIN BUTTON CLICKED');

    if (!username.trim() || !password.trim()) {
      Alert.alert('Missing details', 'Please enter your email and password.');
      return;
    }

    try {
      setIsSubmitting(true);
      console.log('Attempting sign in with:', username.trim());

      const { data, error } = await signIn(username.trim(), password);

      console.log('SIGN IN DATA:', data);
      console.log('SIGN IN ERROR:', error);

      if (error) {
        Alert.alert('Login failed', error.message);
        return;
      }

      console.log('SIGN IN SUCCESS - navigating to Student');

      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Student' }],
        })
      );
    } catch (err: any) {
      console.log('LOGIN CATCH ERROR:', err);
      Alert.alert('Login failed', err?.message || 'Something went wrong.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.page}>
      <View style={styles.topRow}>
        <TouchableOpacity onPress={() => navigation.goBack?.()}>
          <Text style={styles.topLink}>{'\u2190'} Change Campus</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={[styles.centerWrap, { minHeight: SCREEN_H - 40 }]}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[styles.card, { width: cardWidth }]}>
            <View style={styles.logoWrap}>
              <View style={styles.logoCircle}>
                <Ionicons name="school-outline" size={34} color={colors.dark} />
              </View>
            </View>

            <Text style={styles.brand}>
              <Text style={styles.brandAccent}>CAMPUS</Text> Portal
            </Text>
            <Text style={styles.subtitle}>
              Welcome back! Please login to your account
            </Text>

            <View style={styles.field}>
              <Text style={styles.label}>Username</Text>
              <View style={styles.inputRow}>
                <Ionicons
                  name="person-outline"
                  size={18}
                  color="#9CA3AF"
                  style={styles.inputIcon}
                />
                <TextInput
                  value={username}
                  onChangeText={setUsername}
                  placeholder="Enter your email"
                  placeholderTextColor="#9CA3AF"
                  style={styles.input}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputRow}>
                <Ionicons
                  name="lock-closed-outline"
                  size={18}
                  color="#9CA3AF"
                  style={styles.inputIcon}
                />
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  placeholderTextColor="#9CA3AF"
                  style={styles.input}
                  secureTextEntry={!showPw}
                />
                <TouchableOpacity
                  onPress={() => setShowPw((v) => !v)}
                  style={styles.eyeBtn}
                  hitSlop={10}
                >
                  <Ionicons
                    name={showPw ? 'eye-off-outline' : 'eye-outline'}
                    size={18}
                    color="#9CA3AF"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.rowBetween}>
              <TouchableOpacity
                style={styles.rememberRow}
                onPress={() => setRememberMe((v) => !v)}
                activeOpacity={0.8}
              >
                <View style={[styles.checkbox, rememberMe && styles.checkboxOn]}>
                  {rememberMe && (
                    <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                  )}
                </View>
                <Text style={styles.rememberText}>Remember me</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => navigation.navigate?.('ForgotPassword')}
                onPressIn={() => setForgotPasswordPressed(true)}
                onPressOut={() => setForgotPasswordPressed(false)}
              >
                <Text style={[styles.forgot, forgotPasswordPressed && styles.forgotPressed]}>
                  Forgot Password?
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[styles.primaryBtn, isSubmitting && styles.primaryBtnDisabled]}
              activeOpacity={0.9}
              onPress={handleLogin}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <ActivityIndicator size="small" color="#111827" />
              ) : (
                <Text style={styles.primaryBtnText}>Login</Text>
              )}
            </TouchableOpacity>

            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>Or continue with</Text>
              <View style={styles.dividerLine} />
            </View>

            <TouchableOpacity style={styles.googleBtn} activeOpacity={0.9}>
              <GoogleIcon size={20} />
              <Text style={styles.googleText}>Continue with Google</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  topRow: {
    paddingTop: Platform.OS === 'ios' ? 50 : 22,
    paddingHorizontal: 18,
  },
  topLink: {
    color: '#6B7280',
    fontSize: 13,
  },
  centerWrap: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingBottom: 28,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 18,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  logoWrap: {
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 10,
  },
  logoCircle: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '700',
    color: colors.dark,
    marginTop: 6,
  },
  brandAccent: {
    color: colors.primary,
  },
  subtitle: {
    textAlign: 'center',
    fontSize: 12.5,
    color: '#6B7280',
    marginTop: 6,
  },
  field: {
    marginTop: 14,
  },
  label: {
    fontSize: 12.5,
    color: '#111827',
    marginBottom: 6,
    fontWeight: '600',
  },
  inputRow: {
    height: 46,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    color: '#111827',
    fontSize: 13.5,
  },
  eyeBtn: {
    marginLeft: 8,
  },
  rowBetween: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  checkboxOn: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  rememberText: {
    fontSize: 12.5,
    color: '#6B7280',
  },
  forgot: {
    fontSize: 12.5,
    color: '#6B7280',
  },
  forgotPressed: {
    color: colors.primary,
  },
  primaryBtn: {
    marginTop: 16,
    height: 46,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnDisabled: {
    opacity: 0.75,
  },
  primaryBtnText: {
    color: '#111827',
    fontSize: 13.5,
    fontWeight: '700',
  },
  dividerRow: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    marginHorizontal: 10,
    fontSize: 12,
    color: '#9CA3AF',
  },
  googleBtn: {
    marginTop: 14,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  googleText: {
    marginLeft: 8,
    color: '#111827',
    fontSize: 13.5,
    fontWeight: '600',
  },
});