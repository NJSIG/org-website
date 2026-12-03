import { Font, StyleSheet } from '@react-pdf/renderer';
import path from 'path';

const basePath = path.join(process.cwd(), 'src', 'fonts');

Font.register({
  family: 'EB Garamond',
  fonts: [
    {
      src: path.join(basePath, 'EBGaramond', 'EBGaramond-Regular.ttf'),
      fontWeight: '400',
      fontStyle: 'normal',
    },
    {
      src: path.join(basePath, 'EBGaramond', 'EBGaramond-Bold.ttf'),
      fontWeight: '700',
      fontStyle: 'normal',
    },
  ],
});

export const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 11,
    lineHeight: 1.6,
    color: '#07090E',
  },
  letterhead: {
    fontFamily: 'EB Garamond',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    textAlign: 'right',
  },
  title: {
    fontFamily: 'EB Garamond',
    fontSize: 16,
    fontWeight: 700,
  },
});
