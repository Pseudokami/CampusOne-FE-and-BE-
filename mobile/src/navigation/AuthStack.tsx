import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from '../screens/auth/WelcomeScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import AlumniSignUpScreen from '../screens/auth/AlumniSignUpScreen';

// Admissions flow
import AdmissionsFlow from '../screens/admissions/AdmissionsFlow';
import CreateAccount from '../screens/admissions/CreateAccount';
import PersonalProfile from '../screens/admissions/PersonalProfile';
import ParentInformation from '../screens/admissions/ParentInformation';
import AcademicBackground from '../screens/admissions/AcademicBackground';
import AlumniRelativeInformation from '../screens/admissions/AlumniRelativeInformation';
import ProgramSelection from '../screens/admissions/ProgramSelection';
import DocumentUpload from '../screens/admissions/DocumentUpload';
import ApplicationConfirmation from '../screens/admissions/ApplicationConfirmation';
import ApplicationTracking from '../screens/admissions/ApplicationTracking';
import SchoolLevelSelection from '../screens/admissions/SchoolLevelSelection';
import ApplicantTypeSelection from '../screens/admissions/ApplicantTypeSelection';
import AdmissionsHome from '../screens/admissions/AdmissionsHome';
import AdmissionsWebView from '../screens/admissions/AdmissionsWebView';

export type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  AlumniSignUpFlow: undefined;
  AdmissionsFlow: undefined;
  AdmissionsHome: undefined;
  AdmissionsWebView: undefined;
  CreateAccount: any;
  PersonalProfile: any;
  ParentInformation: any;
  AcademicBackground: any;
  AlumniRelativeInformation: any;
  ProgramSelection: any;
  DocumentUpload: any;
  ApplicationConfirmation: any;
  ApplicationTracking: undefined;
  SchoolLevelSelection: any;
  ApplicantTypeSelection: any;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export default function AuthStack() {
  return (
    <Stack.Navigator initialRouteName="Welcome" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="AlumniSignUpFlow" component={AlumniSignUpScreen} />
      <Stack.Screen name="AdmissionsFlow" component={AdmissionsFlow} />
      <Stack.Screen name="AdmissionsHome" component={AdmissionsHome} />
      <Stack.Screen name="AdmissionsWebView" component={AdmissionsWebView} />
      <Stack.Screen name="CreateAccount" component={CreateAccount} />
      <Stack.Screen name="PersonalProfile" component={PersonalProfile} />
      <Stack.Screen name="ParentInformation" component={ParentInformation} />
      <Stack.Screen name="AcademicBackground" component={AcademicBackground} />
      <Stack.Screen name="AlumniRelativeInformation" component={AlumniRelativeInformation} />
      <Stack.Screen name="ProgramSelection" component={ProgramSelection} />
      <Stack.Screen name="DocumentUpload" component={DocumentUpload} />
      <Stack.Screen name="ApplicationConfirmation" component={ApplicationConfirmation} />
      <Stack.Screen name="ApplicationTracking" component={ApplicationTracking} />
      <Stack.Screen name="SchoolLevelSelection" component={SchoolLevelSelection} />
      <Stack.Screen name="ApplicantTypeSelection" component={ApplicantTypeSelection} />
    </Stack.Navigator>
  );
}
