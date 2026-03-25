import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, StatusBar, TouchableOpacity, Dimensions } from 'react-native';
import PrimaryButton from '../../components/PrimaryButton';
import { theme } from '../../theme/colors';
const colors = theme.colors;

const { height: SCREEN_H } = Dimensions.get("window");

export default function LandingScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.light} />
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          {/* Change Campus Button - Top Left */}
          <TouchableOpacity 
            style={styles.topRow}
            onPress={() => navigation.replace('SelectCampus')}
            activeOpacity={0.7}
          >
            <Text style={styles.topLink}>{"\u2190"} Change Campus</Text>
          </TouchableOpacity>

          <View style={styles.header}>
            <Text style={styles.logo}>🎓</Text>
            <Text style={styles.title}>
              <Text style={styles.campusText}>CAMPUS</Text> Portal
            </Text>
            <Text style={styles.subtitle}>Your complete student management solution</Text>
          </View>
          
          <View style={styles.content}>
            <View style={styles.featureCard}>
              <Text style={styles.featureIcon}>📚</Text>
              <Text style={styles.featureTitle}>Student Portal</Text>
              <Text style={styles.featureText}>Access your courses, grades, and enrollments</Text>
            </View>
            
            <View style={styles.featureCard}>
              <Text style={styles.featureIcon}>📝</Text>
              <Text style={styles.featureTitle}>Apply Now</Text>
              <Text style={styles.featureText}>Submit your application online</Text>
            </View>
            
            <View style={styles.featureCard}>
              <Text style={styles.featureIcon}>🎓</Text>
              <Text style={styles.featureTitle}>Alumni Network</Text>
              <Text style={styles.featureText}>Stay connected with your alma mater</Text>
            </View>
          </View>
          
          <View style={styles.buttons}>
            <PrimaryButton 
              title="Student Login" 
              onPress={() => navigation.navigate('Auth')} 
            />
            <PrimaryButton 
              title="Apply Now" 
              onPress={() => navigation.navigate('Applicant')} 
            />
            <PrimaryButton 
              title="Alumni Portal" 
              onPress={() => navigation.navigate('Alumni')} 
              secondary
            />
          </View>
          
          <Text style={styles.footer}>© 2024 CAMPUS Portal</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.light,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    minHeight: SCREEN_H,
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.light,
  },
  topRow: {
    paddingTop: 10,
    paddingHorizontal: 18,
  },
  topLink: {
    color: "#6B7280",
    fontSize: 13,
  },
  header: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 30,
  },
  logo: {
    fontSize: 60,
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: 8,
  },
  campusText: {
    color: colors.primary,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: 15,
  },
  featureCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featureIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.dark,
    flex: 1,
  },
  featureText: {
    fontSize: 14,
    color: '#6B7280',
    flex: 1.5,
  },
  buttons: {
    gap: 12,
    marginBottom: 20,
  },
  footer: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 12,
    marginBottom: 10,
  },
});

