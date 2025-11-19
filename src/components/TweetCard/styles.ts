import { StyleSheet } from 'react-native';

const COLORS = {
  black: '#000000',
  white: '#FFFFFF',
  grey: '#555',
  lightGrey: '#BBB',
  blue: '#1D9BF0',
};

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grey,
    backgroundColor: COLORS.black,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  contentContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userName: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  userHandle: {
    color: COLORS.lightGrey,
    fontSize: 15,
    marginLeft: 5,
  },
  tweetText: {
    color: COLORS.white,
    fontSize: 15,
    lineHeight: 20,
  },
  tweetImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginTop: 10,
  },
  actionsContainer: {
    flexDirection: 'row',
    marginTop: 15,
  },
  actionsPrimary: {
    flex: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    maxWidth: '80%',
  },
  actionsSecondary: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 15,
    paddingRight: 5,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 45,
  },
  actionIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.lightGrey,
  },
  actionText: {
    color: COLORS.lightGrey,
    fontSize: 13,
    marginLeft: 5,
  },
  tweetOptionsIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.lightGrey,
  },
});