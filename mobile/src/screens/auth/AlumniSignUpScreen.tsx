import React from 'react';
import RegisterPage from '../alumni/RegisterPage';
import { lightTheme } from '../alumni/theme';

// AlumniSignUpScreen — wraps Alumni_User's RegisterPage into SPRINT4's react-navigation stack.
// Accessed via WelcomeScreen → "Alumni Sign Up" → navigation.navigate('AlumniSignUpFlow')
// onBack → go back to Welcome
// onLogin → navigate to Login screen after successful registration

export default function AlumniSignUpScreen({ navigation }: { navigation: any }) {
  return (
    <RegisterPage
      isDarkMode={false}
      theme={lightTheme}
      onBack={() => navigation.navigate('Welcome')}
      onLogin={() => navigation.navigate('Login')}
    />
  );
}
