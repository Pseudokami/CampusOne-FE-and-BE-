import React, { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Footer from "./Footer";
import ProfilePage from "./ProfilePage";
import CardApplicationPage from "./CardApplicationPage";
import DocumentRequestPage from "./DocumentRequestPage";
import ClearanceTrackerPage from "./ClearanceTrackerPage";
import { AppTheme } from "./theme";

type DashboardTab = "home" | "card" | "documents" | "clearance" | "profile";

type DashboardPageProps = {
  isDarkMode: boolean;
  theme: AppTheme;
  onToggleDarkMode: (value: boolean) => void;
  onSignOut: () => void;
  userName?: string;
  userFullName?: string;
  userEmail?: string;
  userInitials?: string;
};

export default function DashboardPage({
  isDarkMode,
  theme,
  onToggleDarkMode,
  onSignOut,
  userName = "John",
  userFullName = "John Doe",
  userEmail = "jertznaval57@gmail.com",
  userInitials = "JD",
}: DashboardPageProps): React.JSX.Element {
  const [activeTab, setActiveTab] = useState<DashboardTab>("home");
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const searchItems: SearchItem[] = [
    { title: "Overview", subtitle: "Dashboard summary and alumni statistics" },
    {
      title: "Apply for Alumni Card",
      subtitle: "Quick action for alumni card requests",
      onPress: () => {
        setActiveTab("card");
        setSearchOpen(false);
        setSearchQuery("");
      },
    },
    {
      title: "Request Documents",
      subtitle: "Quick action for transcripts and certificates",
      onPress: () => {
        setActiveTab("documents");
        setSearchOpen(false);
        setSearchQuery("");
      },
    },
    {
      title: "Clearance Tracker",
      subtitle: "View live sign-off statuses from offices",
      onPress: () => {
        setActiveTab("clearance");
        setSearchOpen(false);
        setSearchQuery("");
      },
    },
    { title: "Recent Activity", subtitle: "Latest account activity and updates" },
    {
      title: "Profile",
      subtitle: "Open your full profile and settings",
      onPress: () => {
        setActiveTab("profile");
        setSearchOpen(false);
        setSearchQuery("");
      },
    },
  ];

  const filteredItems = searchItems.filter((item) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return false;
    }

    return `${item.title} ${item.subtitle}`.toLowerCase().includes(query);
  });

  const toggleSearch = (): void => {
    setSearchOpen((prev) => !prev);
    setSearchQuery("");
  };

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.pageBackground }]}>
      <View style={[styles.phoneFrame, { backgroundColor: theme.phoneFrameBackground }]}>
        {activeTab === "profile" ? (
          <ProfilePage
            onBack={() => setActiveTab("home")}
            isDarkMode={isDarkMode}
            theme={theme}
            onToggleDarkMode={onToggleDarkMode}
            onSignOut={onSignOut}
            userFullName={userFullName}
            userEmail={userEmail}
          />
        ) : activeTab === "card" ? (
          <CardApplicationPage
            theme={theme}
            onBack={() => setActiveTab("home")}
            userFullName={userFullName}
            userEmail={userEmail}
          />
        ) : activeTab === "documents" ? (
          <DocumentRequestPage theme={theme} onBack={() => setActiveTab("home")} />
        ) : activeTab === "clearance" ? (
          <ClearanceTrackerPage theme={theme} onBack={() => setActiveTab("home")} />
        ) : (
          <>
            <View style={[styles.topNav, { backgroundColor: theme.topBarBackground }]}>
              <Pressable hitSlop={8}>
                <MaterialCommunityIcons name="menu" size={24} color={theme.topBarText} />
              </Pressable>

              <View style={styles.topNavCenter}>
                <Text style={[styles.topNavTitle, { color: theme.topBarAccent }]}>DASHBOARD</Text>
                <Text style={[styles.topNavSub, { color: theme.topBarText }]}>Alumni Portal</Text>
              </View>

              <View style={styles.topNavRight}>
                <Pressable hitSlop={8} onPress={toggleSearch}>
                  <MaterialCommunityIcons name="magnify" size={22} color={theme.topBarText} />
                </Pressable>
                <Pressable hitSlop={8} style={styles.bellWrap}>
                  <MaterialCommunityIcons name="bell-outline" size={22} color={theme.topBarText} />
                  <View style={[styles.bellBadge, { backgroundColor: theme.topBarAccent }]} />
                </Pressable>
              </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {searchOpen ? (
                <View style={[styles.searchWrap, { backgroundColor: theme.sectionBackground }]}>
                  <View style={[styles.searchInputWrap, { backgroundColor: theme.sectionCardBackground, borderColor: theme.divider }]}>
                    <MaterialCommunityIcons name="magnify" size={18} color={theme.textMuted} />
                    <TextInput
                      value={searchQuery}
                      onChangeText={setSearchQuery}
                      placeholder="Search dashboard features"
                      placeholderTextColor={theme.textMuted}
                      style={[styles.searchInput, { color: theme.textPrimary }]}
                    />
                    {searchQuery ? (
                      <Pressable onPress={() => setSearchQuery("")} hitSlop={8}>
                        <MaterialCommunityIcons name="close-circle" size={18} color={theme.textMuted} />
                      </Pressable>
                    ) : null}
                  </View>

                  <SearchResults items={filteredItems} theme={theme} emptyLabel="No dashboard matches found." />
                </View>
              ) : null}

              <View style={[styles.heroBanner, { backgroundColor: theme.topBarAccent }]}>
                <Text style={styles.heroTitle}>Hello, {userName}!</Text>
                <Text style={styles.heroSubtitle}>
                  Welcome to your alumni dashboard. Access your services and track your activities.
                </Text>
              </View>

              <View style={[styles.content, { backgroundColor: theme.sectionBackground }]}>
                <SectionHeader title="Overview" theme={theme} />
                <View style={styles.overviewGrid}>
                  <StatCard icon="calendar-month" iconBg="#4A90D9" label="Member Since" value="2024" theme={theme} />
                  <StatCard icon="shield-star-outline" iconBg="#4CAF50" label="Services Used" value="0" theme={theme} />
                  <StatCard icon="account-group" iconBg="#9C27B0" label="Alumni Network" value="5,420" theme={theme} />
                  <StatCard icon="trending-up" iconBg={theme.topBarAccent} label="Profile Status" value="Active" theme={theme} />
                </View>

                <SectionHeader title="Quick Actions" theme={theme} />
                <View style={styles.actionsWrap}>
                  <Pressable style={styles.actionCardYellow} onPress={() => setActiveTab("card")}>
                    <View style={styles.actionIconDark}>
                      <MaterialCommunityIcons name="card-account-details-outline" size={22} color="#F5A623" />
                    </View>
                    <View style={styles.actionTextWrap}>
                      <Text style={styles.actionTitleDark}>Apply for Alumni Card</Text>
                      <Text style={styles.actionSubDark}>Get your official alumni identification</Text>
                    </View>
                  </Pressable>

                  <Pressable
                    style={[styles.actionCardDark, { backgroundColor: theme.sectionCardSecondary }]}
                    onPress={() => setActiveTab("documents")}
                  >
                    <View style={[styles.actionIconYellow, { backgroundColor: theme.topBarAccent }]}>
                      <MaterialCommunityIcons name="folder-outline" size={22} color="#111111" />
                    </View>
                    <View style={styles.actionTextWrap}>
                      <Text style={[styles.actionTitleLight, { color: theme.topBarText }]}>Request Documents</Text>
                      <Text style={[styles.actionSubLight, { color: theme.textMuted }]}>Order official transcripts and certificates</Text>
                    </View>
                  </Pressable>

                  <Pressable
                    style={[styles.actionCardDark, { backgroundColor: theme.sectionCardSecondary }]}
                    onPress={() => setActiveTab("clearance")}
                  >
                    <View style={[styles.actionIconYellow, { backgroundColor: theme.topBarAccent }]}> 
                      <MaterialCommunityIcons name="file-check-outline" size={22} color="#111111" />
                    </View>
                    <View style={styles.actionTextWrap}>
                      <Text style={[styles.actionTitleLight, { color: theme.topBarText }]}>Track Clearance Routing</Text>
                      <Text style={[styles.actionSubLight, { color: theme.textMuted }]}>Monitor Library, Finance, Dean, and Labs sign-offs</Text>
                    </View>
                  </Pressable>
                </View>

                <SectionHeader title="Recent Activity" theme={theme} />
                <View style={[styles.activityCard, { backgroundColor: theme.sectionCardBackground }]}>
                  <ActivityItem icon="account-check" iconBg="#4CAF50" label="Account Created" sub="Recently" theme={theme} />
                  <ActivityItem icon="account-circle-outline" iconBg="#4A90D9" label="Profile Completed" sub="Recently" theme={theme} />
                </View>

                <SectionHeader title="Profile" theme={theme} />
                <View style={[styles.profileCard, { backgroundColor: theme.sectionCardBackground }]}>
                  <View style={styles.profileRow}>
                    <View style={styles.avatar}>
                      <Text style={styles.avatarText}>{userInitials}</Text>
                    </View>
                    <View style={styles.profileInfo}>
                      <Text style={[styles.profileName, { color: theme.textPrimary }]}>{userFullName}</Text>
                      <Text style={[styles.profileEmail, { color: theme.textMuted }]}>{userEmail}</Text>
                    </View>
                  </View>
                  <Pressable style={[styles.profileButton, { backgroundColor: theme.sectionCardSecondary }]} onPress={() => setActiveTab("profile")}>
                    <Text style={[styles.profileButtonText, { color: theme.topBarText }]}>View Full Profile</Text>
                  </Pressable>
                </View>
              </View>

              <Footer theme={theme} />
            </ScrollView>
          </>
        )}

        <View style={[styles.tabBar, { backgroundColor: theme.tabBarBackground, borderTopColor: theme.tabBarBorder }]}>
          <TabItem icon="home" label="Home" active={activeTab === "home"} theme={theme} onPress={() => setActiveTab("home")} />
          <TabItem icon="card-account-details-outline" label="Card" active={activeTab === "card"} theme={theme} onPress={() => setActiveTab("card")} />
          <TabItem icon="file-document-outline" label="Documents" active={activeTab === "documents"} theme={theme} onPress={() => setActiveTab("documents")} />
          <TabItem icon="file-check-outline" label="Clearance" active={activeTab === "clearance"} theme={theme} onPress={() => setActiveTab("clearance")} />
          <TabItem icon="account-outline" label="Profile" active={activeTab === "profile"} theme={theme} onPress={() => setActiveTab("profile")} />
        </View>
      </View>
    </SafeAreaView>
  );
}

type SearchItem = {
  title: string;
  subtitle: string;
  onPress?: () => void;
};

function SearchResults({
  items,
  theme,
  emptyLabel,
}: {
  items: SearchItem[];
  theme: AppTheme;
  emptyLabel: string;
}): React.JSX.Element | null {
  if (!items.length) {
    return (
      <View style={[styles.searchResultsCard, { backgroundColor: theme.sectionCardBackground }]}>
        <Text style={[styles.searchEmptyText, { color: theme.textMuted }]}>{emptyLabel}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.searchResultsCard, { backgroundColor: theme.sectionCardBackground }]}>
      {items.map((item, index) => (
        <Pressable
          key={item.title}
          style={[
            styles.searchResultItem,
            index < items.length - 1 ? { borderBottomColor: theme.divider, borderBottomWidth: 1 } : null,
          ]}
          onPress={item.onPress}
        >
          <View style={styles.searchResultTextWrap}>
            <Text style={[styles.searchResultTitle, { color: theme.textPrimary }]}>{item.title}</Text>
            <Text style={[styles.searchResultSubtitle, { color: theme.textMuted }]}>{item.subtitle}</Text>
          </View>
          <MaterialCommunityIcons name="arrow-top-right" size={18} color={theme.topBarAccent} />
        </Pressable>
      ))}
    </View>
  );
}

function SectionHeader({ title, theme }: { title: string; theme: AppTheme }): React.JSX.Element {
  return (
    <View style={styles.sectionHeader}>
      <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>{title}</Text>
      <View style={[styles.sectionUnderline, { backgroundColor: theme.topBarAccent }]} />
    </View>
  );
}

type StatCardProps = {
  icon: string;
  iconBg: string;
  label: string;
  value: string;
  theme: AppTheme;
};

function StatCard({ icon, iconBg, label, value, theme }: StatCardProps): React.JSX.Element {
  return (
    <View style={[styles.statCard, { backgroundColor: theme.sectionCardBackground }]}>
      <View style={[styles.statIconWrap, { backgroundColor: iconBg }]}>
        <MaterialCommunityIcons name={icon as any} size={22} color="#FFFFFF" />
      </View>
      <Text style={[styles.statLabel, { color: theme.textMuted }]}>{label}</Text>
      <Text style={[styles.statValue, { color: theme.textPrimary }]}>{value}</Text>
    </View>
  );
}

type ActivityItemProps = {
  icon: string;
  iconBg: string;
  label: string;
  sub: string;
  theme: AppTheme;
};

function ActivityItem({ icon, iconBg, label, sub, theme }: ActivityItemProps): React.JSX.Element {
  return (
    <View style={styles.activityItem}>
      <View style={[styles.activityIconWrap, { backgroundColor: iconBg }]}>
        <MaterialCommunityIcons name={icon as any} size={20} color="#FFFFFF" />
      </View>
      <View>
        <Text style={[styles.activityLabel, { color: theme.textPrimary }]}>{label}</Text>
        <Text style={[styles.activitySub, { color: theme.textMuted }]}>{sub}</Text>
      </View>
    </View>
  );
}

type TabItemProps = {
  icon: string;
  label: string;
  active: boolean;
  theme: AppTheme;
  onPress: () => void;
};

function TabItem({ icon, label, active, theme, onPress }: TabItemProps): React.JSX.Element {
  return (
    <Pressable style={styles.tabItem} onPress={onPress}>
      <MaterialCommunityIcons name={icon as any} size={24} color={active ? theme.topBarAccent : theme.tabInactive} />
      <Text style={[styles.tabLabel, { color: active ? theme.topBarAccent : theme.tabInactive }, active && styles.tabLabelActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  phoneFrame: {
    width: 375,
    maxWidth: "95%",
    flex: 1,
    borderRadius: 40,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.3,
    shadowRadius: 30,
    elevation: 12,
  },
  topNav: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 14,
    gap: 12,
  },
  topNavCenter: {
    flex: 1,
    alignItems: "center",
  },
  topNavTitle: {
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 1,
  },
  topNavSub: {
    fontSize: 11,
    fontWeight: "600",
    marginTop: 1,
  },
  topNavRight: {
    flexDirection: "row",
    gap: 14,
    alignItems: "center",
  },
  bellWrap: {
    position: "relative",
  },
  bellBadge: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  heroBanner: {
    paddingHorizontal: 20,
    paddingVertical: 22,
  },
  searchWrap: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 2,
  },
  searchInputWrap: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    gap: 10,
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 10,
  },
  searchResultsCard: {
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 6,
  },
  searchResultItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  searchResultTextWrap: {
    flex: 1,
  },
  searchResultTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 3,
  },
  searchResultSubtitle: {
    fontSize: 12,
    lineHeight: 18,
  },
  searchEmptyText: {
    fontSize: 13,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  heroTitle: {
    color: "#111111",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 8,
  },
  heroSubtitle: {
    color: "#111111",
    fontSize: 13,
    lineHeight: 20,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 8,
  },
  sectionHeader: {
    marginBottom: 12,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
  },
  sectionUnderline: {
    width: 36,
    height: 3,
    borderRadius: 2,
    marginTop: 4,
  },
  overviewGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 20,
  },
  statCard: {
    width: "47.5%",
    borderRadius: 14,
    padding: 16,
  },
  statIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  statLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "800",
  },
  actionsWrap: {
    gap: 10,
    marginBottom: 20,
  },
  actionCardYellow: {
    backgroundColor: "#F5A623",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 14,
  },
  actionCardDark: {
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 14,
  },
  actionIconDark: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#111111",
    alignItems: "center",
    justifyContent: "center",
  },
  actionIconYellow: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
  },
  actionTextWrap: {
    flex: 1,
  },
  actionTitleDark: {
    color: "#111111",
    fontSize: 15,
    fontWeight: "700",
  },
  actionSubDark: {
    color: "#333333",
    fontSize: 12,
    marginTop: 3,
  },
  actionTitleLight: {
    fontSize: 15,
    fontWeight: "700",
  },
  actionSubLight: {
    fontSize: 12,
    marginTop: 3,
  },
  activityCard: {
    borderRadius: 14,
    padding: 16,
    gap: 14,
    marginBottom: 20,
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  activityIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
  activityLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
  activitySub: {
    fontSize: 12,
    marginTop: 2,
  },
  profileCard: {
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 16,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#F5A623",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#111111",
    fontWeight: "800",
    fontSize: 18,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 16,
    fontWeight: "700",
  },
  profileEmail: {
    fontSize: 12,
    marginTop: 2,
  },
  profileButton: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  profileButtonText: {
    fontSize: 15,
    fontWeight: "700",
  },
  tabBar: {
    flexDirection: "row",
    borderTopWidth: 1,
    paddingTop: 10,
    paddingBottom: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    gap: 3,
  },
  tabLabel: {
    fontSize: 11,
  },
  tabLabelActive: {
    fontWeight: "600",
  },
});
