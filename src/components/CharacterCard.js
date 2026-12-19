import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import {
  COLORS,
  FONT_SIZES,
  getDifficultyColor,
  RADIUS,
  SPACING,
} from '../constants/theme';

export default function CharacterCard({
  character,
  inTeam = false,
  onPress,
  rightAction = null,
}) {
  const imageUri = character?.image || character?.avatar || character?.imageUrl;
  const difficultyColor = getDifficultyColor(character?.difficulty);

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.card,
        inTeam && styles.cardInTeam,
        pressed && onPress && styles.pressed,
      ]}
    >
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.avatar} />
      ) : (
        <View style={[styles.avatar, styles.avatarPlaceholder]}>
          <Text style={styles.avatarLetter}>
            {character?.name ? character.name[0] : '?'}
          </Text>
        </View>
      )}

      <View style={styles.info}>
        <View style={styles.topRow}>
          <Text style={styles.name} numberOfLines={1}>
            {character?.name}
          </Text>
          {inTeam ? (
            <View style={styles.teamBadge}>
              <Text style={styles.teamBadgeText}>Takımda</Text>
            </View>
          ) : null}
        </View>

        <Text style={styles.role} numberOfLines={1}>
          {character?.role}
        </Text>

        {character?.difficulty ? (
          <View style={styles.metaRow}>
            <View
              style={[
                styles.difficultyBadge,
                { borderColor: difficultyColor },
              ]}
            >
              <Text
                style={[styles.difficultyText, { color: difficultyColor }]}
              >
                {character.difficulty}
              </Text>
            </View>
          </View>
        ) : null}
      </View>

      {rightAction ? <View style={styles.rightAction}>{rightAction}</View> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  cardInTeam: {
    borderColor: COLORS.primaryDark,
  },
  pressed: {
    opacity: 0.85,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceElevated,
    marginRight: SPACING.md,
  },
  avatarPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
  },
  info: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  name: {
    flex: 1,
    color: COLORS.text,
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
  },
  teamBadge: {
    backgroundColor: COLORS.successBg,
    borderWidth: 1,
    borderColor: COLORS.success,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
  },
  teamBadgeText: {
    color: COLORS.success,
    fontSize: FONT_SIZES.xs,
    fontWeight: 'bold',
  },
  role: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    marginTop: SPACING.sm,
  },
  difficultyBadge: {
    borderWidth: 1,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
  },
  difficultyText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: 'bold',
  },
  rightAction: {
    marginLeft: SPACING.sm,
  },
});
