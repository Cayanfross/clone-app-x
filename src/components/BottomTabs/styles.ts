import { StyleSheet } from 'react-native';

export const COLORS = {
  black: '#000000',
  white: '#FFFFFF',
  inactiveIcon: '#888888',
  tabBarBorder: '#333333',
};

export const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.black,
    borderTopColor: COLORS.tabBarBorder,
    height: 95,
  },
  screenContainer: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
});