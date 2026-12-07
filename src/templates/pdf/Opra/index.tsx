import { OpraRequest } from '@/payload-types';
import { Document, Link, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { Letterhead } from '../shared/Letterhead';
import { styles } from '../shared/styles';

const opraStyles = StyleSheet.create({
  box: {
    marginVertical: 5,
    padding: 5,
    borderWidth: 1,
    borderColor: '#51575D',
  },
});

export const OPRARequest = (data: OpraRequest) => (
  <Document
    title={`OPRA Request ${data.id}`}
    subject="OPRA Request"
    creationDate={new Date(data.createdAt)}
  >
    <Page size="LETTER" style={styles.page}>
      <Letterhead />
      <View style={{ textAlign: 'center' }}>
        <Text style={styles.title}>OPEN PUBLIC RECORDS ACT REQUEST FORM</Text>
        <Text>
          OPRA Custodian: Jill Deitch, Esq. • Custodian Email:{' '}
          <Link src="mailto:oprarequest@njsig.org">oprarequest@njsig.org</Link>
        </Text>
      </View>
      <View style={[opraStyles.box, { textAlign: 'center' }]}>
        <Text style={{ fontWeight: 700 }}>Important Notice</Text>
        <Text>
          The last page of this form contains important information related to your rights
          concerning government records. Please read it carefully.
        </Text>
      </View>
      <View style={{ display: 'flex', gap: 5 }}>
        <View>
          <Text style={{ fontWeight: 700 }}>Requester Information - Please Print</Text>
        </View>
      </View>
    </Page>
  </Document>
);
