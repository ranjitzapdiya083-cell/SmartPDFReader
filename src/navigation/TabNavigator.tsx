import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Text, View, StyleSheet} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTheme} from '../theme/ThemeContext';
import {MainTabParamList} from './types';

import HomeScreen from '../screens/HomeScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import RecentScreen from '../screens/RecentScreen';
import ToolsScreen from '../screens/ToolsScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TabIcon: React.FC<{icon: string; focused: boolean; color: string}> = ({icon, focused, color}) => (
  <View style={styles.iconContainer}>
    <Text style={[styles.icon, {color, opacity: focused ? 1 : 0.7}]}>{icon}</Text>
    {focused && <View style={[styles.indicator, {backgroundColor: color}]} />}
  </View>
);

export const TabNavigator: React.FC = () => {
  const {colors} = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {backgroundColor: colors.card, borderTopColor: colors.border, borderTopWidth: 1, height: 60 + insets.bottom, paddingBottom: insets.bottom, paddingTop: 8},
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarLabelStyle: {fontSize: 11, fontWeight: '500'},
      }}>
      <Tab.Screen name="Home" component={HomeScreen} options={{tabBarLabel: 'Home', tabBarIcon: ({color, focused}) => <TabIcon icon="🏠" focused={focused} color={color} />}} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} options={{tabBarLabel: 'Favorites', tabBarIcon: ({color, focused}) => <TabIcon icon="⭐" focused={focused} color={color} />}} />
      <Tab.Screen name="Recent" component={RecentScreen} options={{tabBarLabel: 'Recent', tabBarIcon: ({color, focused}) => <TabIcon icon="🕐" focused={focused} color={color} />}} />
      <Tab.Screen name="Tools" component={ToolsScreen} options={{tabBarLabel: 'Tools', tabBarIcon: ({color, focused}) => <TabIcon icon="🛠️" focused={focused} color={color} />}} />
      <Tab.Screen name="SettingsTab" component={SettingsScreen} options={{tabBarLabel: 'Settings', tabBarIcon: ({color, focused}) => <TabIcon icon="⚙️" focused={focused} color={color} />}} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  iconContainer: {alignItems: 'center'},
  icon: {fontSize: 22},
  indicator: {width: 4, height: 4, borderRadius: 2, marginTop: 4},
});