import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, DrawerActions } from "@react-navigation/native";
import { colors } from "../../theme/colors";
import Card from "../../components/Card";

type Notif = {
  id: string;
  title: string;
  body: string;
  age: string;
  dotColor: "green" | "red" | "orange" | "gray";
};

const initial: Notif[] = [
  { id: "1", title: "Enrollment Opens", body: "Subject enrollment for Spring 2026 is now open. Secure your slots early.", age: "2 hours ago", dotColor: "green" },
  { id: "2", title: "Limited Slots", body: "CS401 Software Engineering 2 has only 5 slots remaining.", age: "5 hours ago", dotColor: "red" },
  { id: "3", title: "Payment Reminder", body: "Your tuition payment for the current semester is due in 5 days.", age: "2 days ago", dotColor: "orange" },
  { id: "4", title: "Grade Posted", body: "Your final grade for MATH301 has been posted. Check your grades.", age: "2 days ago", dotColor: "gray" },
  { id: "5", title: "Schedule Change", body: "ENG401 class schedule has been moved to Room B204.", age: "3 days ago", dotColor: "gray" },
  { id: "6", title: "System Maintenance", body: "The portal will be under maintenance on Feb 24, 2026 from 2–4 AM.", age: "5 days ago", dotColor: "gray" },
];

export default function NotificationsScreen() {
  const nav = useNavigation<any>();
  const [unread, setUnread] = useState(3);

  return (
    <View style={styles.page}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => nav.dispatch(DrawerActions.openDrawer())}>
          <Ionicons name="menu" size={22} color="white" />
        </TouchableOpacity>

        <Text style={styles.topTitle}>Notifications</Text>

        <View style={styles.unreadPill}>
          <Text style={styles.unreadText}>{unread}</Text>
        </View>
      </View>

      <View style={{ padding: 14, flex: 1 }}>
        <Card style={{ flex: 1, paddingVertical: 8 }}>
          <Text style={styles.unreadLabel}>{unread} unread notifications</Text>

          <FlatList
            data={initial}
            keyExtractor={(x) => x.id}
            renderItem={({ item }) => <NotifRow item={item} />}
            contentContainerStyle={{ paddingBottom: 10 }}
          />

          <TouchableOpacity
            style={styles.markAll}
            onPress={() => setUnread(0)}
            activeOpacity={0.9}
          >
            <Text style={styles.markAllText}>Mark all as read</Text>
          </TouchableOpacity>
        </Card>
      </View>
    </View>
  );
}

function NotifRow({ item }: { item: Notif }) {
  const dot =
    item.dotColor === "green"
      ? "#10B981"
      : item.dotColor === "red"
      ? "#EF4444"
      : item.dotColor === "orange"
      ? "#F59E0B"
      : "#9CA3AF";

  return (
    <View style={styles.row}>
      <View style={[styles.dot, { backgroundColor: dot }]} />

      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.body}>{item.body}</Text>
        <View style={styles.ageRow}>
          <Ionicons name="time-outline" size={12} color="#9CA3AF" />
          <Text style={styles.ageText}>{item.age}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#F3F4F6" },

  topBar: {
    height: 56,
    backgroundColor: "#0B0F14",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
  },
  topTitle: { color: "white", fontWeight: "900" },

  unreadPill: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    minWidth: 22,
    height: 22,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  unreadText: { fontWeight: "900", color: "#111827", fontSize: 12 },

  unreadLabel: { paddingHorizontal: 10, paddingVertical: 8, color: "#6B7280", fontWeight: "700" },

  row: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 10,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  dot: { width: 10, height: 10, borderRadius: 5, marginTop: 4 },

  title: { fontWeight: "900", color: "#111827" },
  body: { marginTop: 4, color: "#374151", fontSize: 12.5, lineHeight: 18 },

  ageRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 6 },
  ageText: { color: "#9CA3AF", fontSize: 12 },

  markAll: {
    marginTop: 8,
    marginHorizontal: 10,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  markAllText: { fontWeight: "900", color: colors.primary },
});

