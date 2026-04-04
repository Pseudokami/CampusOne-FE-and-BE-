import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { colors } from '../../theme/colors';
import { getFontStyle } from '../../theme/fonts';
import TopBar from '../../components/TopBar';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabase';

type DocRow = { id: string; doc_type: string; file_name: string | null; status: string; created_at: string };

export default function RequirementChecklistScreen() {
  const { profile } = useAuth();
  const [docs, setDocs] = useState<DocRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!profile?.id) { setLoading(false); return; }
    const load = async () => {
      const { data } = await supabase
        .from('documents')
        .select('id, doc_type, file_name, status, created_at')
        .eq('profile_id', profile.id)
        .order('created_at', { ascending: true });
      if (data) setDocs(data as DocRow[]);
      setLoading(false);
    };
    load();
  }, [profile?.id]);

  const completeCount = docs.filter((d) => d.status === 'approved').length;
  const progress = docs.length > 0 ? Math.round((completeCount / docs.length) * 100) : 0;

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <View style={styles.page}>
      <TopBar />
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={styles.card}>
          <Text style={styles.title}>Requirement Checklist</Text>
          {loading ? (
            <ActivityIndicator size="large" color={colors.primary} style={{ marginVertical: 30 }} />
          ) : docs.length === 0 ? (
            <Text style={{ color: '#6B7280', textAlign: 'center', paddingVertical: 20 }}>No documents submitted yet.</Text>
          ) : (
            <>
              <Text style={styles.progressLabel}>{completeCount} of {docs.length} requirements completed</Text>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${progress}%` }]} />
              </View>
              <Text style={styles.progressValue}>{progress}%</Text>
            </>
          )}
        </View>

        {docs.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.titleSmall}>Document Status</Text>
            {docs.map((doc) => (
              <View key={doc.id} style={styles.reqRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.reqName}>{doc.doc_type}</Text>
                  <Text style={styles.reqDate}>{doc.file_name ?? 'No file'} • {formatDate(doc.created_at)}</Text>
                </View>
                <StatusBadge status={doc.status} />
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { bg: string; fg: string; label: string }> = {
    approved: { bg: '#22C55E', fg: '#fff', label: 'Approved' },
    pending:  { bg: '#F59E0B', fg: '#fff', label: 'Pending' },
    rejected: { bg: '#EF4444', fg: '#fff', label: 'Rejected' },
  };
  const s = map[status] ?? { bg: '#374151', fg: '#fff', label: status };
  return (
    <View style={[styles.badge, { backgroundColor: s.bg }]}>
      <Text style={[styles.badgeText, { color: s.fg }]}>{s.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#E5E7EB' },
  card: { backgroundColor: '#fff', marginHorizontal: 14, marginTop: 14, borderRadius: 14, padding: 14, elevation: 4 },
  title: { fontSize: 18, ...getFontStyle('semiBold'), color: '#111827' },
  progressLabel: { color: '#6B7280', marginTop: 8, ...getFontStyle('semiBold') },
  progressBar: { height: 10, backgroundColor: '#E5E7EB', borderRadius: 999, marginTop: 12, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#22C55E' },
  progressValue: { color: '#111827', ...getFontStyle('semiBold'), marginTop: 8 },
  titleSmall: { fontSize: 16, ...getFontStyle('semiBold'), color: '#111827', marginBottom: 10 },
  reqRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, borderTopWidth: 1, borderTopColor: '#F3F4F6' },
  reqName: { color: '#111827', ...getFontStyle('semiBold') },
  reqDate: { color: '#6B7280', marginTop: 4, fontSize: 12.5 },
  badge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 },
  badgeText: { ...getFontStyle('semiBold'), fontSize: 12 },
});
