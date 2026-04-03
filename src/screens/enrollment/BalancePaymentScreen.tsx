import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "../../theme/colors";
const colors = theme.colors;
import { getFontStyle } from "../../theme/fonts";
import TopBar from '../../components/TopBar';
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";

type Transaction = {
  id: string;
  fee_type: string;
  amount: number;
  payment_method: string;
  payment_status: string;
  transaction_reference: string | null;
  payment_date: string | null;
};

export default function BalancePaymentScreen() {
  const { profile } = useAuth();
  const [transactions, setTransactions] = React.useState<Transaction[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (!profile?.applicantId) { setLoading(false); return; }
    const fetch = async () => {
      const { data } = await supabase
        .from('payment_transactions')
        .select('id, fee_type, amount, payment_method, payment_status, transaction_reference, payment_date')
        .eq('applicant_id', profile.applicantId)
        .order('payment_date', { ascending: false });
      if (data) setTransactions(data as Transaction[]);
      setLoading(false);
    };
    fetch();
  }, [profile?.applicantId]);

  const totalPaid = transactions
    .filter(t => t.payment_status === 'completed')
    .reduce((s, t) => s + t.amount, 0);

  const formatAmount = (n: number) =>
    '₱' + n.toLocaleString('en-PH', { minimumFractionDigits: 2 });

  const formatDate = (iso: string | null) => {
    if (!iso) return '—';
    return new Date(iso).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <View style={styles.page}>
      <TopBar />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.pageTitle}>Balance Payment</Text>

        {loading ? (
          <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 40 }} />
        ) : (
          <>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Payment Summary</Text>
              <View style={styles.summaryCard}>
                <View style={styles.summaryHeader}>
                  <Ionicons name="cash-outline" size={24} color="#FFFFFF" />
                  <Text style={styles.summaryHeaderText}>Account Summary</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Total Paid</Text>
                  <Text style={styles.summaryPaid}>{formatAmount(totalPaid)}</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Transactions</Text>
                  <Text style={styles.summaryValue}>{transactions.length}</Text>
                </View>
              </View>

              {transactions.length === 0 ? (
                <Text style={{ textAlign: 'center', color: '#6B7280', paddingVertical: 20 }}>No payment records found.</Text>
              ) : (
                <View style={styles.breakdownCard}>
                  <Text style={styles.breakdownTitle}>Transaction History</Text>
                  {transactions.map((t) => (
                    <View key={t.id} style={styles.breakdownRow}>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.breakdownLabel}>{t.fee_type} — {t.payment_method.replace('_', ' ')}</Text>
                        <Text style={{ color: '#9CA3AF', fontSize: 12, marginTop: 2 }}>{formatDate(t.payment_date)}</Text>
                        {t.transaction_reference && <Text style={{ color: '#9CA3AF', fontSize: 11 }}>{t.transaction_reference}</Text>}
                      </View>
                      <View style={{ alignItems: 'flex-end' }}>
                        <Text style={styles.breakdownValue}>{formatAmount(t.amount)}</Text>
                        <View style={{ backgroundColor: t.payment_status === 'completed' ? '#DCFCE7' : '#FEF3C7', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2, marginTop: 4 }}>
                          <Text style={{ fontSize: 11, fontWeight: '700', color: t.payment_status === 'completed' ? '#16A34A' : '#D97706' }}>{t.payment_status}</Text>
                        </View>
                      </View>
                    </View>
                  ))}
                </View>
              )}

              <TouchableOpacity style={styles.payButton} activeOpacity={0.9}>
                <Ionicons name="card-outline" size={20} color="#FFFFFF" />
                <Text style={styles.payButtonText}>Pay Balance</Text>
              </TouchableOpacity>
              <Text style={styles.noteText}>You can pay online using credit card, debit card, or online banking.</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Payment Options</Text>
              <View style={styles.optionCard}>
                <View style={[styles.optionIconWrap, { backgroundColor: "#3B82F6" }]}><Ionicons name="card-outline" size={22} color="#FFFFFF" /></View>
                <View style={styles.optionTextWrap}><Text style={styles.optionTitle}>Credit/Debit Card</Text><Text style={styles.optionSubtitle}>Visa, Mastercard, JCB</Text></View>
              </View>
              <View style={styles.optionCard}>
                <View style={[styles.optionIconWrap, { backgroundColor: "#22C55E" }]}><Ionicons name="cash-outline" size={22} color="#FFFFFF" /></View>
                <View style={styles.optionTextWrap}><Text style={styles.optionTitle}>Online Banking</Text><Text style={styles.optionSubtitle}>BPI, BDO, Metrobank, UnionBank</Text></View>
              </View>
              <View style={styles.optionCard}>
                <View style={[styles.optionIconWrap, { backgroundColor: "#EAB308" }]}><Ionicons name="cash-outline" size={22} color="#FFFFFF" /></View>
                <View style={styles.optionTextWrap}><Text style={styles.optionTitle}>Over-the-Counter</Text><Text style={styles.optionSubtitle}>7-Eleven, Cebuana, MLhuillier</Text></View>
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#E5E7EB" },
  topBar: { height: 56, backgroundColor: "#0B0F14", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 14 },
  topTitle: { fontSize: 14, ...getFontStyle('semiBold') },
  topAccent: { color: colors.primary },
  topWhite: { color: "#FFFFFF" },
  container: { padding: 16, paddingBottom: 28 },
  pageTitle: { fontSize: 20, ...getFontStyle('semiBold'), color: "#111827", marginBottom: 14 },
  card: { backgroundColor: "#FFFFFF", borderRadius: 20, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: "#D1D5DB", shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  sectionTitle: { fontSize: 16, ...getFontStyle('semiBold'), color: "#111827", marginBottom: 16 },
  summaryCard: { backgroundColor: "#374151", borderRadius: 18, padding: 20, marginBottom: 16 },
  summaryHeader: { flexDirection: "row", alignItems: "center", marginBottom: 20, gap: 10 },
  summaryHeaderText: { color: "#FFFFFF", fontSize: 16, ...getFontStyle('semiBold') },
  summaryRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 14 },
  summaryLabel: { color: "#F3F4F6", fontSize: 15, ...getFontStyle('semiBold') },
  summaryValue: { color: "#FFFFFF", fontSize: 15, ...getFontStyle('semiBold') },
  summaryPaid: { color: "#22C55E", fontSize: 15, ...getFontStyle('semiBold') },
  balanceLabel: { color: "#FFFFFF", fontSize: 16, ...getFontStyle('semiBold') },
  balanceValue: { color: "#FFFFFF", fontSize: 18, ...getFontStyle('semiBold') },
  divider: { height: 1, backgroundColor: "rgba(255,255,255,0.18)" },
  dueDateCard: { backgroundColor: "#FEF3C7", borderWidth: 1, borderColor: "#F59E0B", borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14, flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 16 },
  dueDateText: { color: "#374151", fontSize: 15, ...getFontStyle('semiBold') },
  dueDateBold: { ...getFontStyle('semiBold'), color: "#111827" },
  breakdownCard: { backgroundColor: "#F9FAFB", borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 16, padding: 16, marginBottom: 16 },
  breakdownTitle: { fontSize: 15, ...getFontStyle('semiBold'), color: "#111827", marginBottom: 16 },
  breakdownRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 10 },
  breakdownLabel: { color: "#6B7280", fontSize: 15, ...getFontStyle('semiBold') },
  breakdownValue: { color: "#111827", fontSize: 15, ...getFontStyle('semiBold') },
  payButton: { backgroundColor: "#F59E0B", borderRadius: 16, height: 58, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 14 },
  payButtonText: { color: "#FFFFFF", fontSize: 16, ...getFontStyle('semiBold') },
  noteText: { textAlign: "center", color: "#6B7280", fontSize: 14, lineHeight: 20, ...getFontStyle('semiBold') },
  optionCard: { backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 16, padding: 16, flexDirection: "row", alignItems: "center", gap: 14, marginBottom: 12 },
  optionIconWrap: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  optionTextWrap: { flex: 1 },
  optionTitle: { color: "#111827", fontSize: 15, ...getFontStyle('semiBold'), marginBottom: 2 },
  optionSubtitle: { color: "#6B7280", fontSize: 14, ...getFontStyle('semiBold') },
});