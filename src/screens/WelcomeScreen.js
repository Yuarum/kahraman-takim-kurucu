import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../components/AppButton';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { STAT_LABELS, TEAM_CAPACITY, WEIGHTED_STAT } from '../utils/teamRules';

export default function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Arka plan dekoratif kizil isilti katmanlari */}
        <View style={styles.glowTop} />
        <View style={styles.glowBottom} />

        <View style={styles.centerContent}>
          <View style={styles.logoOuter}>
            <View style={styles.logoInner}>
              <Text style={styles.logoSymbol}>⚔️</Text>
            </View>
          </View>

          <Text style={styles.badgeText}>DOT311 · RPG TAKIM KURUCU</Text>
          <Text style={styles.title}>Kahraman Takım Kurucu</Text>
          <Text style={styles.subtitle}>
            Kahramanları keşfet, özelliklerini karşılaştır ve en güçlü ekibini
            oluştur.
          </Text>

          <View style={styles.ruleCard}>
            <View style={styles.ruleItem}>
              <Text style={styles.ruleLabel}>Kapasite</Text>
              <Text style={styles.ruleValue}>{TEAM_CAPACITY} Kahraman</Text>
            </View>
            <View style={styles.ruleDivider} />
            <View style={styles.ruleItem}>
              <Text style={styles.ruleLabel}>Ağırlıklı Stat</Text>
              <Text style={styles.ruleValueHighlight}>
                {STAT_LABELS[WEIGHTED_STAT]} (2x)
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <AppButton
            title="Takımını Kur"
            onPress={() => navigation.replace('MainTabs')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xl,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  glowTop: {
    position: 'absolute',
    top: -120,
    right: -80,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: COLORS.primaryDark,
    opacity: 0.22,
  },
  glowBottom: {
    position: 'absolute',
    bottom: -140,
    left: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: COLORS.primary,
    opacity: 0.14,
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoOuter: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: COLORS.dangerBg,
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xl,
  },
  logoInner: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoSymbol: {
    fontSize: 38,
  },
  badgeText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.xs,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: SPACING.sm,
  },
  title: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.md,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SPACING.xl,
  },
  ruleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    width: '100%',
  },
  ruleItem: {
    flex: 1,
    alignItems: 'center',
  },
  ruleDivider: {
    width: 1,
    height: 32,
    backgroundColor: COLORS.border,
  },
  ruleLabel: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    marginBottom: 4,
  },
  ruleValue: {
    color: COLORS.text,
    fontSize: FONT_SIZES.sm,
    fontWeight: 'bold',
  },
  ruleValueHighlight: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.sm,
    fontWeight: 'bold',
  },
  footer: {
    width: '100%',
  },
});
