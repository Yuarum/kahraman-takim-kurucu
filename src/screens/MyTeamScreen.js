import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import CharacterCard from '../components/CharacterCard';
import {
  COLORS,
  FONT_SIZES,
  RADIUS,
  SPACING,
  STAT_COLORS,
} from '../constants/theme';
import { useTeam } from '../context/TeamContext';
import {
  getCharacterStats,
  STAT_KEYS,
  STAT_LABELS,
} from '../utils/teamRules';

export default function MyTeamScreen({ navigation }) {
  const {
    team,
    teamCapacity,
    teamScore,
    weightedStat,
    removeFromTeam,
  } = useTeam();

  // Takimin 4 stat bazinda ozet toplamlari
  const statTotals = STAT_KEYS.reduce((acc, key) => {
    acc[key] = team.reduce(
      (sum, member) => sum + getCharacterStats(member)[key],
      0
    );
    return acc;
  }, {});

  return (
    <View style={styles.container}>
      {/* Takim ozeti ve puan karti */}
      <View style={styles.summaryCard}>
        <View style={styles.summaryTopRow}>
          <View>
            <Text style={styles.scoreLabel}>TAKIM PUANI</Text>
            <Text style={styles.scoreValue}>{teamScore}</Text>
          </View>

          <View style={styles.capacityBadge}>
            <Text style={styles.capacityText}>
              {team.length} / {teamCapacity} Kahraman
            </Text>
          </View>
        </View>

        <Text style={styles.ruleText}>
          Kişisel Kural: 4 stat toplamı + {STAT_LABELS[weightedStat]} (2x)
        </Text>

        {/* 4 stat mini ozeti */}
        <View style={styles.miniStatsRow}>
          {STAT_KEYS.map((key) => (
            <View key={key} style={styles.miniStatBox}>
              <Text
                style={[
                  styles.miniStatLabel,
                  key === weightedStat && { color: COLORS.primary },
                ]}
              >
                {STAT_LABELS[key]}
                {key === weightedStat ? ' ★' : ''}
              </Text>
              <Text style={[styles.miniStatValue, { color: STAT_COLORS[key] }]}>
                {statTotals[key]}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Takimdaki karakterler listesi */}
      <FlatList
        data={team}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={
          team.length === 0 ? styles.emptyListContent : styles.listContent
        }
        renderItem={({ item }) => (
          <CharacterCard
            character={item}
            inTeam={false}
            onPress={() =>
              navigation.navigate('CharacterDetail', { id: item.id })
            }
            rightAction={
              <Pressable
                onPress={() => removeFromTeam(item.id)}
                style={({ pressed }) => [
                  styles.removeButton,
                  pressed && styles.removeButtonPressed,
                ]}
              >
                <Text style={styles.removeButtonText}>Çıkar</Text>
              </Pressable>
            }
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>🛡️</Text>
            <Text style={styles.emptyTitle}>Takımın Henüz Boş</Text>
            <Text style={styles.emptyText}>
              Kahramanlar sekmesinden en fazla {teamCapacity} kahraman seçerek
              kendi takımını oluşturabilirsin.
            </Text>
            <AppButton
              title="Kahramanlara Git"
              onPress={() => navigation.navigate('Characters')}
              style={styles.emptyButton}
            />
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  summaryCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.primaryDark,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  summaryTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  scoreLabel: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  scoreValue: {
    color: COLORS.primary,
    fontSize: 34,
    fontWeight: 'bold',
    marginTop: 2,
  },
  capacityBadge: {
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
  },
  capacityText: {
    color: COLORS.text,
    fontSize: FONT_SIZES.xs,
    fontWeight: 'bold',
  },
  ruleText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    marginTop: SPACING.sm,
    marginBottom: SPACING.md,
  },
  miniStatsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  miniStatBox: {
    flex: 1,
    backgroundColor: COLORS.surfaceElevated,
    borderRadius: RADIUS.sm,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
  },
  miniStatLabel: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 2,
  },
  miniStatValue: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
  },
  listContent: {
    paddingBottom: SPACING.xl,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: SPACING.xl,
  },
  removeButton: {
    backgroundColor: COLORS.dangerBg,
    borderWidth: 1,
    borderColor: COLORS.danger,
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    borderRadius: RADIUS.sm,
  },
  removeButtonPressed: {
    opacity: 0.75,
  },
  removeButtonText: {
    color: COLORS.dangerText,
    fontSize: FONT_SIZES.xs,
    fontWeight: 'bold',
  },
  emptyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.xl,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    marginBottom: SPACING.sm,
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: SPACING.lg,
  },
  emptyButton: {
    width: '100%',
  },
});
