import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Modal, TextInput, Alert, ActivityIndicator, Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { theme } from '../../theme/colors';
const colors = theme.colors;
import Card from '../../components/Card';
import TopBar from '../../components/TopBar';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabase';

export default function ProfileScreen() {
  const nav = useNavigation<any>();
  const { profile, refreshSession } = useAuth();
  const [editVisible, setEditVisible] = useState(false);

  const formatDate = (iso: string | null) => {
    if (!iso) return '—';
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <View style={styles.page}>
      <TopBar />

      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <Card style={styles.centerCard}>
          <View style={styles.avatarWrap}>
            {profile?.avatar_url ? (
              <Image source={{ uri: profile.avatar_url }} style={styles.avatarImg} />
            ) : (
              <View style={styles.avatar}>
                <Ionicons name="person" size={54} color="white" />
              </View>
            )}
          </View>
          <Text style={styles.title}>Student Profile</Text>
          <Info icon="person-outline" label="Full Name" value={profile?.full_name ?? '—'} />
          <Info icon="mail-outline" label="Email" value={profile?.email ?? '—'} />
          <Info icon="call-outline" label="Contact Number" value={profile?.contact_number ?? '—'} />
          <Info icon="location-outline" label="Address" value={profile?.address ?? '—'} />
          <Info icon="calendar-outline" label="Date of Birth" value={formatDate(profile?.date_of_birth ?? null)} />
          <TouchableOpacity style={styles.editBtn} onPress={() => setEditVisible(true)}>
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>
        </Card>
      </ScrollView>

      <EditModal
        visible={editVisible}
        onClose={() => setEditVisible(false)}
        onSaved={() => { setEditVisible(false); refreshSession(); }}
        profile={profile}
      />
    </View>
  );
}

type EditModalProps = {
  visible: boolean;
  onClose: () => void;
  onSaved: () => void;
  profile: any;
};

function EditModal({ visible, onClose, onSaved, profile }: EditModalProps) {
  const [fullName, setFullName] = useState(profile?.full_name ?? '');
  const [contactNumber, setContactNumber] = useState(profile?.contact_number ?? '');
  const [address, setAddress] = useState(profile?.address ?? '');
  const [dateOfBirth, setDateOfBirth] = useState(profile?.date_of_birth ?? '');
  const [avatarUri, setAvatarUri] = useState<string | null>(profile?.avatar_url ?? null);
  const [saving, setSaving] = useState(false);

  React.useEffect(() => {
    setFullName(profile?.full_name ?? '');
    setContactNumber(profile?.contact_number ?? '');
    setAddress(profile?.address ?? '');
    setDateOfBirth(profile?.date_of_birth ?? '');
    setAvatarUri(profile?.avatar_url ?? null);
  }, [profile, visible]);

  const pickPhoto = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please allow access to your photo library.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled && result.assets[0]) setAvatarUri(result.assets[0].uri);
  };

  const handleSave = async () => {
    if (!profile?.id) return;
    setSaving(true);
    try {
      let uploadedUrl = profile?.avatar_url ?? null;

      if (avatarUri && avatarUri !== profile?.avatar_url) {
        const ext = avatarUri.split('.').pop() ?? 'jpg';
        const fileName = `${profile.id}.${ext}`;
        const response = await fetch(avatarUri);
        const blob = await response.blob();
        const arrayBuffer = await new Response(blob).arrayBuffer();
        const { error: uploadError } = await supabase.storage
          .from('avatars')
          .upload(fileName, arrayBuffer, { contentType: `image/${ext}`, upsert: true });
        if (uploadError) { Alert.alert('Upload failed', uploadError.message); setSaving(false); return; }
        const { data: urlData } = supabase.storage.from('avatars').getPublicUrl(fileName);
        uploadedUrl = urlData.publicUrl;
      }

      const { error } = await supabase.from('profiles').update({
        full_name: fullName.trim(),
        contact_number: contactNumber.trim(),
        address: address.trim(),
        date_of_birth: dateOfBirth.trim() || null,
        avatar_url: uploadedUrl,
      }).eq('id', profile.id);

      if (error) Alert.alert('Save failed', error.message);
      else onSaved();
    } catch (e: any) {
      Alert.alert('Error', e?.message ?? 'Something went wrong.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={modal.overlay}>
        <View style={modal.sheet}>
          <View style={modal.header}>
            <Text style={modal.headerTitle}>Edit Profile</Text>
            <TouchableOpacity onPress={onClose} hitSlop={10}>
              <Ionicons name="close" size={22} color="#111827" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
            <View style={modal.avatarSection}>
              {avatarUri ? (
                <Image source={{ uri: avatarUri }} style={modal.avatarPreview} />
              ) : (
                <View style={modal.avatarPlaceholder}>
                  <Ionicons name="person" size={48} color="white" />
                </View>
              )}
              <TouchableOpacity style={modal.photoBtn} onPress={pickPhoto}>
                <Ionicons name="image-outline" size={16} color="#111827" />
                <Text style={modal.photoBtnText}>Change Photo</Text>
              </TouchableOpacity>
            </View>

            <Field label="Full Name" value={fullName} onChangeText={setFullName} placeholder="Enter full name" />
            <Field label="Contact Number" value={contactNumber} onChangeText={setContactNumber} placeholder="+63 9XX XXX XXXX" keyboardType="phone-pad" />
            <Field label="Address" value={address} onChangeText={setAddress} placeholder="Enter address" multiline />
            <Field label="Date of Birth" value={dateOfBirth} onChangeText={setDateOfBirth} placeholder="YYYY-MM-DD" keyboardType="numeric" />

            <TouchableOpacity
              style={[modal.saveBtn, saving && { opacity: 0.7 }]}
              onPress={handleSave}
              disabled={saving}
              activeOpacity={0.9}
            >
              {saving ? (
                <ActivityIndicator size="small" color="#111827" />
              ) : (
                <Text style={modal.saveBtnText}>Save Changes</Text>
              )}
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

function Field({ label, value, onChangeText, placeholder, keyboardType, multiline }: any) {
  return (
    <View style={modal.field}>
      <Text style={modal.fieldLabel}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        keyboardType={keyboardType ?? 'default'}
        multiline={multiline}
        style={[modal.fieldInput, multiline && { height: 80, textAlignVertical: 'top' }]}
      />
    </View>
  );
}

function Info({ icon, label, value }: { icon: keyof typeof Ionicons.glyphMap; label: string; value: string }) {
  return (
    <View style={styles.infoCard}>
      <Ionicons name={icon} size={18} color="#6B7280" />
      <View style={{ flex: 1 }}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#E5E7EB' },
  topBar: { height: 56, backgroundColor: '#0B0F14', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14 },
  topTitle: { color: 'white', fontWeight: '800' },
  campusText: { color: colors.primary },
  centerCard: { margin: 14 },
  avatarWrap: { alignSelf: 'center', marginBottom: 12 },
  avatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarImg: { width: 100, height: 100, borderRadius: 50 },
  title: { textAlign: 'center', fontSize: 20, fontWeight: '700', color: '#181818', marginBottom: 12 },
  infoCard: { flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, padding: 12, marginBottom: 10 },
  infoLabel: { color: '#6B7280' },
  infoValue: { color: '#111827', fontWeight: '700', marginTop: 2 },
  editBtn: { marginTop: 8, height: 46, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  editText: { color: '#fff', fontWeight: '600' },
});

const modal = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, maxHeight: '92%' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#111827' },
  avatarSection: { alignItems: 'center', marginBottom: 20 },
  avatarPlaceholder: { width: 90, height: 90, borderRadius: 45, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarPreview: { width: 90, height: 90, borderRadius: 45 },
  photoBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10, backgroundColor: '#F3F4F6', borderWidth: 1, borderColor: '#E5E7EB', marginTop: 12 },
  photoBtnText: { fontSize: 13, fontWeight: '600', color: '#111827' },
  field: { marginBottom: 14 },
  fieldLabel: { fontSize: 12.5, fontWeight: '600', color: '#111827', marginBottom: 6 },
  fieldInput: { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 13.5, color: '#111827', backgroundColor: '#F9FAFB' },
  saveBtn: { marginTop: 6, height: 48, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  saveBtnText: { fontWeight: '700', color: '#111827', fontSize: 14 },
});
