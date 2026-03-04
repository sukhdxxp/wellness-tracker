import React from 'react';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';
import { colors, fonts } from '@/config/theme';

function TabIcon({ name, color, size }: { name: string; color: string; size: number }) {
  // Simple SVG-free tab icons using unicode/emoji
  const icons: Record<string, string> = {
    today: '📋',
    audhd: '🧠',
    body: '💪',
    analytics: '📊',
    gym: '🏋️',
    profile: '👤',
  };
  return (
    <span style={{ fontSize: size - 4 }}>{icons[name] || '•'}</span>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.teal,
        tabBarInactiveTintColor: colors.textLight,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          height: Platform.OS === 'web' ? 60 : 80,
          paddingBottom: Platform.OS === 'web' ? 8 : 24,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontFamily: fonts.bodyMedium,
          fontSize: 10,
        },
        headerStyle: {
          backgroundColor: colors.cream,
        },
        headerTitleStyle: {
          fontFamily: fonts.heading,
          fontSize: 20,
          color: colors.text,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Today',
          tabBarIcon: ({ color, size }) => <TabIcon name="today" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="audhd"
        options={{
          title: 'AuDHD',
          tabBarActiveTintColor: colors.purple,
          tabBarIcon: ({ color, size }) => <TabIcon name="audhd" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="body"
        options={{
          title: 'Body',
          tabBarIcon: ({ color, size }) => <TabIcon name="body" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="analytics"
        options={{
          title: 'Analytics',
          tabBarIcon: ({ color, size }) => <TabIcon name="analytics" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="gym"
        options={{
          title: 'Gym',
          tabBarActiveTintColor: colors.green,
          tabBarIcon: ({ color, size }) => <TabIcon name="gym" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <TabIcon name="profile" color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
