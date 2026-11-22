import { StyleSheet } from 'react-native';

export const favouritesStyles = (COLORS) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  pageTitle: {
    marginTop: 4,
    color: COLORS.favorite,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
});
