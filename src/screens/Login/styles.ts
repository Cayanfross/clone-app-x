import { StyleSheet } from 'react-native';

export const COLORS = {
  black: '#000000',
  white: '#FFFFFF',
  grey: '#555',
  placeholder: '#888',
};

export const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 10,
    height: 60,
  },
  cancelButtonText: {
    color: COLORS.white,
    fontSize: 17,
  },
  headerLogo: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
    paddingHorizontal: 30,
    paddingTop: 40,
  },
  title: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  input: {
    width: '100%',
    height: 55,
    backgroundColor: COLORS.black,
    borderColor: COLORS.grey,
    borderBottomWidth: 1,
    paddingHorizontal: 5,
    color: COLORS.white,
    fontSize: 18,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
    height: 80,
  },
  forgotPasswordText: {
    color: COLORS.white,
    fontSize: 16,
  },
});