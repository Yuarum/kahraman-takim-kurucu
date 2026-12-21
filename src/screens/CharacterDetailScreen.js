import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import StatBar from '../components/StatBar';
import {
  COLORS,
  FONT_SIZES,
  getDifficultyColor,
  RADIUS,
  SPACING,
  STAT_COLORS,
} from '../constants/theme';
import { useCharacters } from '../context/CharacterContext';
import { useTeam } from '../context/TeamContext';
import {
  getCharacterStats,
  STAT_KEYS,
  STAT_LABELS,
} from '../utils/teamRules';

export default function CharacterDetailScreen({ route, navigation }) {
  // Detay ekranina yalnizca id parametresi gelir; yeni fetch atilmaz
  const { id } = route.params || {};
  const { getCharacterById } = useCharacters();
  const {
    team,
    teamCapacity,
    weightedStat,
    isTeamFull,
    isInTeam,
    addToTeam,
    removeFromTeam,
  } = useTeam();

  const character = getCharacterById(id);

  if (!character) {
    return (
      <View style={styles.centered}>
        <Text style={styles.notFoundTitle}>Karakter Bulunamadı</Text>
        <Text style={styles.notFoundText}>
          İstenen kahraman mevcut veri listesinde yer almıyor.
        </Text>
        <AppButton
          title="Listeye Dön"
          variant="secondary"
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        />
      </View>
    );
  }

  const stats = getCharacterStats(character);
  const inTeam = isInTeam(character.id);
  const isAddDisabled = !inTeam && isTeamFull;
  const difficultyColor = getDifficultyColor(character.difficulty);

  const baseStatSum =
    stats.power + stats.defense + stats.magic + stats.speed;
  const weightedContribution = baseStatSum + (stats[weightedStat] || 0);

  function handleToggleTeam() {
    if (inTeam) {
      removeFromTeam(character.id);
    } else {
      addToTeam(character);
    }
  }

  const buttonTitle = inTeam
    ? 'Takımdan Çıkar'
    : isAddDisabled
      ? `Takım Dolu (${team.length}/${teamCapacity})`
      : 'Takıma Ekle';

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Kahraman ust gorsel ve kimlik karti */}
        <View style={styles.heroCard}>
          {character.image ? (
            <Image source={{ uri: character.image }} style={styles.heroImage} />
          ) : (
            <View style={[styles.heroImage, styles.imagePlaceholder]}>
              <Text style={styles.placeholderLetter}>
                {character.name ? character.name[0] : '?'}
              </Text>
            </View>
          )}

          <View style={styles.heroInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{character.name}</Text>
              {inTeam ? (
                <View style={styles.teamBadge}>
                  <Text style={styles.teamBadgeText}>Takımda</Text>
                </View>
              ) : null}
            </View>

            <View style={styles.tagsRow}>
              <View style={styles.roleTag}>
                <Text style={styles.roleTagText}>{character.role}</Text>
              </View>
              {character.difficulty ? (
                <View
                  style={[
                    styles.difficultyTag,
                    { borderColor: difficultyColor },
                  ]}
                >
                  <Text
                    style={[
                      styles.difficultyTagText,
                      { color: difficultyColor },
                    ]}
                  >
                    {character.difficulty}
                  </Text>
                </View>
              ) : null}
            </View>

            {character.description ? (
              <Text style={styles.description}>{character.description}</Text>
            ) : null}
          </View>
        </View>

        {/* Renkli stat barlari paneli */}
        <View style={styles.statsCard}>
          <View style={styles.statsHeader}>
            <Text style={styles.sectionTitle}>Özellikler</Text>
            <Text style={styles.scoreBadge}>
              Takım Katkısı: +{weightedContribution}
            </Text>
          </View>

          {STAT_KEYS.map((statKey) => (
            <StatBar
              key={statKey}
              label={STAT_LABELS[statKey]}
              value={stats[statKey]}
              color={STAT_COLORS[statKey]}
              isWeighted={statKey === weightedStat}
            />
          ))}
        </View>
      </ScrollView>

      {/* Sabit alt aksiyon alani */}
      <View style={styles.footer}>
        {isAddDisabled ? (
          <Text style={styles.fullHint}>
            Takımın dolu ({team.length}/{teamCapacity}). Yeni kahraman eklemek
            için önce Takımım sekmesinden birini çıkar.
          </Text>
        ) : null}
        <AppButton
          title={buttonTitle}
          variant={inTeam ? 'danger' : 'primary'}
          disabled={isAddDisabled}
          onPress={handleToggleTeam}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  centered: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  notFoundTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    marginBottom: SPACING.sm,
  },
  notFoundText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  backButton: {
    minWidth: 160,
  },
  heroCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    marginBottom: SPACING.lg,
  },
  heroImage: {
    width: '100%',
    height: 220,
    backgroundColor: COLORS.surfaceElevated,
  },
  imagePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderLetter: {
    color: COLORS.primary,
    fontSize: 48,
    fontWeight: 'bold',
  },
  heroInfo: {
    padding: SPACING.lg,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  name: {
    flex: 1,
    color: COLORS.text,
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
  },
  teamBadge: {
    backgroundColor: COLORS.successBg,
    borderWidth: 1,
    borderColor: COLORS.success,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  teamBadgeText: {
    color: COLORS.success,
    fontSize: FONT_SIZES.xs,
    fontWeight: 'bold',
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  roleTag: {
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  roleTagText: {
    color: COLORS.text,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  difficultyTag: {
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  difficultyTagText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: 'bold',
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    lineHeight: 20,
  },
  statsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
  },
  statsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
  },
  scoreBadge: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.xs,
    fontWeight: 'bold',
  },
  footer: {
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  fullHint: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
});
