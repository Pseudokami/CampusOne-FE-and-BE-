export type RootStackParamList = {
  SelectUniversity: undefined;
  Landing: undefined;
  Login: undefined;
  ForgotPassword: undefined;
  ApplicantFlow: undefined;
  StudentDrawer: undefined;
};

export type ApplicantStackParamList = {
  SelectApplicationType: undefined;
  CreateApplicationAccount: undefined;
  ApplicantProfile: undefined;
  ApplicantAcademicBackground: undefined;
  DocumentCenter: undefined;
  AdmissionResult: undefined;
};

export type StudentDrawerParamList = {
  Dashboard: undefined;

  "Enrollment Search": undefined;
  "Enrollment Cart": undefined;
  "My Courses": undefined;
  Notifications: undefined;

  Profile: undefined;
  "Course Details": undefined;
  Evaluation: undefined;

  "Online Enrollment": undefined;
  "Regular Path Enrollment": { schoolYear: string; term: string };
  "Irregular Path Enrollment": { schoolYear: string; term: string };
  "Balance Payment": undefined;
  "Advised Courses": undefined;
  "Add/Drop Courses": undefined;
  Deficiencies: undefined;
  "Requirement Checklist": undefined;

  "View Semestral Grades": undefined;
  Graduation: undefined;

  Help: undefined;
  Settings: undefined;
  Logout: undefined;
};
