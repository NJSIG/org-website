import { Link, Text, View } from '@react-pdf/renderer';
import { Logo } from './Logo';
import { styles } from './styles';

export const Letterhead = () => (
  <View style={styles.letterhead}>
    <Logo></Logo>
    <View>
      <Text>New Jersey Schools Insurance Group</Text>
      <Text>6000 Midlantic Drive, Suite 300 North</Text>
      <Text>Mount Laurel, New Jersey, 08054</Text>
      <Text>
        <Link src="https://www.njsig.org">www.njsig.org</Link>
      </Text>
    </View>
  </View>
);
