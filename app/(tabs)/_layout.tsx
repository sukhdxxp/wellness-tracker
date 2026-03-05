import React from 'react';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';
import { ClipboardList, Brain, Dumbbell, Scale, BarChart2, User } from 'lucide-react-native';
import { colors, fonts } from '@/config/theme';

function TabIcon({ name, color, size }: { name: string; color: string; size: number }) {
  const iconSize = size - 4;
  const props = { size: iconSize, color, strokeWidth: 1.8 };

  switch (name) {
    case 'home': return <ClipboardList {...props} />;
    case 'audhd': return <Brain {...props} />;
    case 'body': return <Scale {...props} />;
    case 'analytics': return <BarChart2 {...props} />;
    case 'gym': return <Dumbbell {...props} />;
    case 'profile': return <User {...props} />;
    default: return <ClipboardList {...props} />;
  }
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.teal,
        tabBarInactiveTintColor: colors.textLight,
        tabBarStyle: {
          backgroundColor: colors.cream,
          borderTopWidth: 0,
          height: Platform.OS === 'web' ? 68 : 88,
          paddingBottom: Platform.OS === 'web' ? 10 : 26,
          paddingTop: 8,
          shadowColor: '#1a1a1a',
          shadowOffset: { width: 0, height: -1 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
          elevation: 4,
        },
        tabBarLabelStyle: {
          fontFamily: fonts.bodyMedium,
          fontSize: 10,
        },
        headerStyle: {
          backgroundColor: colors.cream,
          shadowColor: 'transparent',
          elevation: 0,
        },
        headerTitleStyle: {
          fontFamily: fonts.heading,
          fontSize: 22,
          color: colors.text,
          letterSpacing: -0.5,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <TabIcon name="home" color={color} size={size} />,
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
