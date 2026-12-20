import { StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kahraman Takım Kurucu</Text>
      <Text style={styles.subtitle}>
        4 kahramanını seç, takım gücünü zirveye taşı.
      </Text>
      <AppButton
        title="Takımını Kur"
        onPress={() => navigation.replace('MainTabs')}
        style={styles.button}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  title: {
    color: COLORS.text,
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  button: {
    width: '100%',
  },
});
