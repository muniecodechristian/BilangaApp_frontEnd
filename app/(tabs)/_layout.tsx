import { Redirect, Tabs } from 'expo-router';
import React from 'react';
import { MaterialIcons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';

import { HapticTab } from '@/components/haptic-tab';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAuth } from '@clerk/clerk-expo';

export default function TabLayout() {

   //  const { isSignedIn } = useAuth();

  //if (!isSignedIn) return <Redirect href="/(auth)" />;




  const colorScheme = useColorScheme();
  const activeColor = '#4CAF50';
  const inactiveColor = 'black';

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: '#F6FFF6',
          borderTopWidth: 0,
          height: 57,
          paddingBottom: 8,
          
          
          
        },
        tabBarActiveTintColor: activeColor,
        tabBarInactiveTintColor: inactiveColor,
      }}
    >
      {/* Home */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <MaterialIcons
              name="home-filled"
              size={28}
              color={focused ? activeColor : inactiveColor}
            />
          ),
        }}
      />

      {/* Explore */}
      <Tabs.Screen
        name="explore"
        options={{
          title: 'méteo',
          tabBarIcon: ({ focused }) => (
            <MaterialCommunityIcons
              name="water"
              size={28}
              color={focused ? activeColor : inactiveColor}
            />
          ),
        }}
      />

      {/* Scanner */}
      <Tabs.Screen
        name="scanner"
        options={{
          title: 'prendre une photo',
          tabBarIcon: ({ focused }) => (
            <FontAwesome5
              name="camera"
              size={28}
              color={focused ? activeColor : inactiveColor}
            />
          ),
        }}
      />

      {/* Communauté */}
      <Tabs.Screen
        name="community"
        options={{
          title: 'communauté',
          tabBarIcon: ({ focused }) => (
            <MaterialCommunityIcons
              name="account-group"
              size={28}
              color={focused ? activeColor : inactiveColor}
            />
          ),
        }}
      />

      {/* Profil */}
      <Tabs.Screen
        name="profile"
        options={{
          title: 'moi',
          tabBarIcon: ({ focused }) => (
            <FontAwesome5
              name="user"
              size={26}
              color={focused ? activeColor : inactiveColor}
            />
          ),
        }}
      />


{/* Publier */}
<Tabs.Screen
  name="publish"
  options={{
    title: 'publish',
    href: null, // Désactive navigation auto, agit comme un bouton
    tabBarIcon: ({ focused }) => (
      <MaterialCommunityIcons
        name="plus-circle-outline"
        size={32}
        color={focused ? activeColor : inactiveColor}
      />
    ),
  }}
/>








    </Tabs>

    
  );
}
