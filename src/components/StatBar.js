import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';

export default function StatBar({
  label,
  value,
  maxValue = 100,
  color = COLORS.primary,
  isWeighted = false,
}) {
  const safeValue = Number(value) || 0;
  const percent = Math.min(100, Math.max(0, (safeValue / maxValue) * 100));

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={[styles.label, isWeighted && styles.weightedLabel]}>
          {label}
          {isWeighted ? ' ★ (2x)' : ''}
        </Text>
        <Text style={styles.value}>{safeValue}</Text>
      </View>

      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            { width: `${percent}%`, backgroundColor: color },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  weightedLabel: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  value: {
    color: COLORS.text,
    fontSize: FONT_SIZES.sm,
    fontWeight: 'bold',
  },
  track: {
    height: 10,
    backgroundColor: COLORS.surfaceElevated,
    borderRadius: RADIUS.pill,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: RADIUS.pill,
  },
});
