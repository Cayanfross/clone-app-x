import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, View } from 'react-native';

import { Home } from '../../screens/Home';
import { styles, COLORS } from './styles';

const SearchScreen = () => <View style={styles.screenContainer} />;
const GrokScreen = () => <View style={styles.screenContainer} />;
const NotificationsScreen = () => <View style={styles.screenContainer} />;
const MessagesScreen = () => <View style={styles.screenContainer} />;

export type BottomTabParamList = {
  HomeTab: undefined;
  Search: undefined;
  Grok: undefined;
  Notifications: undefined;
  Messages: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

export function BottomTabs() {
  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        tabBarIconStyle: {
          paddingTop: 10,
        },
        tabBarInactiveTintColor: COLORS.inactiveIcon,
        tabBarActiveTintColor: COLORS.white,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={Home}
        options={{
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Image
              source={require('../../assets/logo-home.png')}
              style={{ width: size, height: size, tintColor: color }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Image
              source={require('../../assets/logo-busca.png')}
              style={{ width: size, height: size, tintColor: color }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Grok"
        component={GrokScreen}
        options={{
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Image
              source={require('../../assets/logo-grok.png')}
              style={{ width: size, height: size, tintColor: color }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Image
              source={require('../../assets/logo-bell.png')}
              style={{ width: size, height: size, tintColor: color }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Messages"
        component={MessagesScreen}
        options={{
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Image
              source={require('../../assets/logo-message.png')}
              style={{ width: size, height: size, tintColor: color }}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}