import { StyleSheet } from 'react-native';

const COLORS = {
  white: '#FFFFFF',
  blue: '#1D9BF0',
  lightGreyButton: '#444444',
};

export const styles = StyleSheet.create({
  container: {
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerEnabled: {
    backgroundColor: COLORS.blue,
  },
  containerDisabled: {
    backgroundColor: COLORS.lightGreyButton,
  },
  text: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});