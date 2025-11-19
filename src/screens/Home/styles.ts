import { StyleSheet } from 'react-native';

const COLORS = {
  black: '#000000',
  white: '#FFFFFF',
  grey: '#555',
  lightGrey: '#BBB',
  blue: '#1D9BF0',
};

export const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    height: 50,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileAvatar: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
  },
  headerMiddle: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  headerLogo: {
    width: 45,
    height: 45,
    resizeMode: 'contain',
  },
  headerRight: {
    width: 35,
  },
  tabSelector: {
    flexDirection: 'row',
    height: 50,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grey,
  },
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabText: {
    color: COLORS.lightGrey,
    fontSize: 16,
    fontWeight: 'bold',
  },
  activeTabText: {
    color: COLORS.white,
  },
  activeTabIndicator: {
    position: 'absolute',
    bottom: 0,
    height: 4,
    width: 60,
    backgroundColor: COLORS.blue,
    borderRadius: 2,
  },
  list: {
    flex: 1,
  },
  fabButton: {
    position: 'absolute',
    bottom: 15,
    right: 20,
    backgroundColor: COLORS.blue,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  fabText: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: 'bold',
    lineHeight: 30,
  },
});