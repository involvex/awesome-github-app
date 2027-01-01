import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "../../lib/theme";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  const theme = useAppTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.subtle,
        tabBarStyle: {
          backgroundColor: theme.isGlass
            ? theme.scheme === "dark"
              ? "rgba(10, 18, 32, 0.72)"
              : "rgba(255, 255, 255, 0.72)"
            : theme.surface,
          borderTopColor: theme.border,
        },
      }}
    >
      <Tabs.Screen
        name="feed"
        options={{
          title: "Feed",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="home"
              size={size}
              color={typeof color === "string" ? color : theme.primary}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="compass"
              size={size}
              color={typeof color === "string" ? color : theme.primary}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: "Notifications",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="notifications"
              size={size}
              color={typeof color === "string" ? color : theme.primary}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="repos"
        options={{
          title: "Repos",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="git-branch"
              size={size}
              color={typeof color === "string" ? color : theme.primary}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="person"
              size={size}
              color={typeof color === "string" ? color : theme.primary}
            />
          ),
        }}
      />
    </Tabs>
  );
}
