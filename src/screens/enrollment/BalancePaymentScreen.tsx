import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Pressable,
} from "react-native";
import { useNavigation, DrawerActions } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "../../theme/colors";
const colors = theme.colors;

export default function BalancePaymentScreen() {
  const nav = useNavigation<any>();

  return (
    <View style={styles.page}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <Pressable onPress={() => nav.dispatch(DrawerActions.openDrawer())}>
          <Ionicons name="menu" size={22} color="#FFFFFF" />
        </Pressable>

        <Text style={styles.topTitle}>
          <Text style={styles.topAccent}>CAMPUS</Text>{" "}
          <Text style={styles.topWhite}>Portal</Text>
        </Text>

        <Ionicons name="notifications-outline" size={20} color="#FFFFFF" />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.pageTitle}>Balance Payment</Text>

        {/* Main card */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Tuition Balance</Text>

          {/* Account summary */}
          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <Ionicons name="cash-outline" size={24} color="#FFFFFF" />
              <Text style={styles.summaryHeaderText}>Account Summary</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Tuition</Text>
              <Text style={styles.summaryValue}>₱45,000.00</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Amount Paid</Text>
              <Text style={styles.summaryPaid}>-₱25,000.00</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.summaryRow}>
              <Text style={styles.balanceLabel}>Outstanding Balance</Text>
              <Text style={styles.balanceValue}>₱20,000.00</Text>
            </View>
          </View>

          {/* Due date */}
          <View style={styles.dueDateCard}>
            <Ionicons name="calendar-outline" size={20} color="#F59E0B" />
            <Text style={styles.dueDateText}>
              <Text style={styles.dueDateBold}>Due Date:</Text> March 30, 2026
            </Text>
          </View>

          {/* Breakdown */}
          <View style={styles.breakdownCard}>
            <Text style={styles.breakdownTitle}>Breakdown</Text>

            <View style={styles.breakdownRow}>
              <Text style={styles.breakdownLabel}>Tuition Fee</Text>
              <Text style={styles.breakdownValue}>₱35,000.00</Text>
            </View>

            <View style={styles.breakdownRow}>
              <Text style={styles.breakdownLabel}>Laboratory Fee</Text>
              <Text style={styles.breakdownValue}>₱5,000.00</Text>
            </View>

            <View style={styles.breakdownRow}>
              <Text style={styles.breakdownLabel}>Miscellaneous Fee</Text>
              <Text style={styles.breakdownValue}>₱3,000.00</Text>
            </View>

            <View style={styles.breakdownRow}>
              <Text style={styles.breakdownLabel}>Library Fee</Text>
              <Text style={styles.breakdownValue}>₱2,000.00</Text>
            </View>
          </View>

          {/* Pay button */}
          <TouchableOpacity style={styles.payButton} activeOpacity={0.9}>
            <Ionicons name="card-outline" size={20} color="#FFFFFF" />
            <Text style={styles.payButtonText}>Pay Balance</Text>
          </TouchableOpacity>

          <Text style={styles.noteText}>
            You can pay online using credit card, debit card, or online banking.
          </Text>
        </View>

        {/* Payment options */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Payment Options</Text>

          <View style={styles.optionCard}>
            <View style={[styles.optionIconWrap, { backgroundColor: "#3B82F6" }]}>
              <Ionicons name="card-outline" size={22} color="#FFFFFF" />
            </View>
            <View style={styles.optionTextWrap}>
              <Text style={styles.optionTitle}>Credit/Debit Card</Text>
              <Text style={styles.optionSubtitle}>Visa, Mastercard, JCB</Text>
            </View>
          </View>

          <View style={styles.optionCard}>
            <View style={[styles.optionIconWrap, { backgroundColor: "#22C55E" }]}>
              <Ionicons name="cash-outline" size={22} color="#FFFFFF" />
            </View>
            <View style={styles.optionTextWrap}>
              <Text style={styles.optionTitle}>Online Banking</Text>
              <Text style={styles.optionSubtitle}>BPI, BDO, Metrobank, UnionBank</Text>
            </View>
          </View>

          <View style={styles.optionCard}>
            <View style={[styles.optionIconWrap, { backgroundColor: "#EAB308" }]}>
              <Ionicons name="cash-outline" size={22} color="#FFFFFF" />
            </View>
            <View style={styles.optionTextWrap}>
              <Text style={styles.optionTitle}>Over-the-Counter</Text>
              <Text style={styles.optionSubtitle}>7-Eleven, Cebuana, MLhuillier</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#E5E7EB",
  },

  topBar: {
    height: 56,
    backgroundColor: "#0B0F14",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
  },
  topTitle: {
    fontSize: 14,
    fontWeight: "900",
  },
  topAccent: {
    color: colors.primary,
  },
  topWhite: {
    color: "#FFFFFF",
  },

  container: {
    padding: 16,
    paddingBottom: 28,
  },

  pageTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#111827",
    marginBottom: 14,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 16,
  },

  summaryCard: {
    backgroundColor: "#374151",
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
  },
  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    gap: 10,
  },
  summaryHeaderText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
  },
  summaryLabel: {
    color: "#F3F4F6",
    fontSize: 15,
    fontWeight: "500",
  },
  summaryValue: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  summaryPaid: {
    color: "#22C55E",
    fontSize: 15,
    fontWeight: "900",
  },

  balanceLabel: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  balanceValue: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "900",
  },

  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.18)",
  },

  dueDateCard: {
    backgroundColor: "#FEF3C7",
    borderWidth: 1,
    borderColor: "#F59E0B",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },
  dueDateText: {
    color: "#374151",
    fontSize: 15,
  },
  dueDateBold: {
    fontWeight: "800",
    color: "#111827",
  },

  breakdownCard: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  breakdownTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 16,
  },
  breakdownRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  breakdownLabel: {
    color: "#6B7280",
    fontSize: 15,
  },
  breakdownValue: {
    color: "#111827",
    fontSize: 15,
    fontWeight: "800",
  },

  payButton: {
    backgroundColor: "#F59E0B",
    borderRadius: 16,
    height: 58,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginBottom: 14,
  },
  payButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  noteText: {
    textAlign: "center",
    color: "#6B7280",
    fontSize: 14,
    lineHeight: 20,
  },

  optionCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 12,
  },
  optionIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  optionTextWrap: {
    flex: 1,
  },
  optionTitle: {
    color: "#111827",
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 2,
  },
  optionSubtitle: {
    color: "#6B7280",
    fontSize: 14,
  },
});