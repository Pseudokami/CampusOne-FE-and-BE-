import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme/colors';
const colors = theme.colors;

export default function AddDropCoursesScreen() {
  const nav = useNavigation<any>();
  const [uploadedFile, setUploadedFile] = useState<string | null>('Course_Request_Form.pdf');

  return (
    <View style={styles.page}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => nav.dispatch(DrawerActions.openDrawer())}>
          <Ionicons name="menu" size={22} color="white" />
        </TouchableOpacity>
        <Text style={styles.topTitle}><Text style={styles.campusText}>CAMPUS</Text> Portal</Text>
        <Ionicons name="notifications-outline" size={20} color="white" />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        <View style={styles.card}>
          <Text style={styles.title}>Adding / Dropping of Courses</Text>

          <View style={styles.banner}>
            <Ionicons name="alert-circle-outline" size={18} color="#7C3AED" />
            <View style={{ flex: 1 }}>
              <Text style={styles.bannerTitle}>Instructions</Text>
              <Text style={styles.bannerText}>
                Fill out the form below to request adding or dropping courses. Attach the required documentation and submit for advisor approval.
              </Text>
            </View>
          </View>

          {['Last Name', 'First Name', 'Middle Name', 'Suffix', 'Degree Program', 'Section / Year', 'Contact Number', 'Subject Code'].map((label, index) => (
            <View key={label} style={{ marginTop: index === 0 ? 0 : 10 }}>
              <Text style={styles.label}>{label}</Text>
              <TextInput placeholder={`Enter ${label.toLowerCase()}`} style={styles.input} placeholderTextColor="#9CA3AF" defaultValue={
                label === 'Last Name' ? 'Dela Cruz' :
                label === 'First Name' ? 'Juan' :
                label === 'Middle Name' ? 'Santos' :
                label === 'Degree Program' ? 'BS Computer Science' :
                label === 'Section / Year' ? 'CS3A / 3rd Year' :
                label === 'Contact Number' ? '+63 912 345 6789' : ''
              } />
            </View>
          ))}

          <Text style={[styles.label, { marginTop: 14 }]}>Attached Document</Text>
          <View style={styles.fileBox}>
            {uploadedFile ? (
              <View style={styles.fileRow}>
                <View style={styles.pdfIcon}><Ionicons name="document-text" size={20} color="white" /></View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.fileName}>{uploadedFile}</Text>
                  <Text style={styles.fileMeta}>PDF Document • 245 KB</Text>
                </View>
                <TouchableOpacity onPress={() => setUploadedFile(null)}>
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.uploadState}>
                <Ionicons name="cloud-upload-outline" size={26} color="#6B7280" />
                <Text style={styles.uploadTitle}>Click to upload document</Text>
                <Text style={styles.uploadMeta}>PDF, DOC, DOCX up to 10MB</Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.secondaryBtn} onPress={() => nav.goBack()}>
            <Text style={styles.secondaryText}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.primaryBtn}>
            <Text style={styles.primaryText}>Save Profile</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#E5E7EB' },
  topBar: { height: 56, backgroundColor: '#0B0F14', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14 },
  topTitle: { color: 'white', fontWeight: '800' },
  campusText: { color: colors.primary },
  card: { backgroundColor: '#fff', margin: 14, borderRadius: 14, padding: 14, elevation: 3 },
  title: { fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 10 },
  banner: { backgroundColor: '#DCCCF5', borderWidth: 1, borderColor: '#A78BFA', borderRadius: 12, padding: 12, flexDirection: 'row', gap: 10, marginBottom: 12 },
  bannerTitle: { color: '#111827', fontWeight: '700' },
  bannerText: { color: '#111827', marginTop: 4, fontSize: 12.5 },
  label: { color: '#374151', marginBottom: 6, fontWeight: '700' },
  input: { height: 44, borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, paddingHorizontal: 12, backgroundColor: '#fff' },
  fileBox: { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, padding: 12, backgroundColor: '#F9FAFB' },
  fileRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  pdfIcon: { width: 42, height: 42, borderRadius: 10, backgroundColor: '#EB0D0D', alignItems: 'center', justifyContent: 'center' },
  fileName: { color: '#111827', fontWeight: '800' },
  fileMeta: { color: '#6B7280', marginTop: 2, fontSize: 12.5 },
  removeText: { color: '#EB0D0D', fontWeight: '700' },
  uploadState: { alignItems: 'center', paddingVertical: 10 },
  uploadTitle: { color: '#111827', fontWeight: '700', marginTop: 8 },
  uploadMeta: { color: '#6B7280', marginTop: 4, fontSize: 12.5 },
  actionRow: { flexDirection: 'row', gap: 10, marginHorizontal: 14 },
  secondaryBtn: { flex: 1, height: 46, borderRadius: 12, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  secondaryText: { color: '#374151', fontWeight: '600' },
  primaryBtn: { flex: 1, height: 46, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  primaryText: { color: '#fff', fontWeight: '600' },
});
