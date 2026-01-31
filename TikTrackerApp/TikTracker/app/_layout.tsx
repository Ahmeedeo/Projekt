import { Tabs } from 'expo-router';
import { Home, BarChart2, PieChart, User } from 'lucide-react-native';
import { Text } from 'react-native';

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#000',
          borderTopWidth: 0,
          height: 60,
        },
        tabBarActiveTintColor: '#36cfc9',
        tabBarInactiveTintColor: '#888',
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="(tabs)/home"
        options={{
          title: 'Hem',
          tabBarIcon: ({ color }) => <Home color={color} size={22} />,
        }}
      />
      <Tabs.Screen
        name="(tabs)/stats"
        options={{
          title: 'Cirkeldiagram',
          tabBarIcon: ({ color }) => <PieChart color={color} size={22} />,
        }}
      />
      <Tabs.Screen
        name="(tabs)/bar-stats"
        options={{
          title: 'Staplar',
          tabBarIcon: ({ color }) => <BarChart2 color={color} size={22} />,
        }}
      />
      <Tabs.Screen
        name="(tabs)/profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color }) => <User color={color} size={22} />,
        }}
      />
    </Tabs>
  );
}