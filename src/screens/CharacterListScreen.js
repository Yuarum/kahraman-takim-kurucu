import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import AppButton from '../components/AppButton';
import CharacterCard from '../components/CharacterCard';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { useCharacters } from '../context/CharacterContext';
import { useTeam } from '../context/TeamContext';

export default function CharacterListScreen({ navigation }) {
  const { characters, loading, error, reloadCharacters } = useCharacters();
  const { team, teamCapacity, isInTeam } = useTeam();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('Tümü');

  // Roller API'den gelen veriden dinamik olusturulur
  const roles = [
    'Tümü',
    ...Array.from(new Set(characters.map((item) => item.role).filter(Boolean))),
  ];

  // Arama ve rol filtresi birlikte calisir
  const filteredCharacters = characters.filter((item) => {
    const roleMatches = selectedRole === 'Tümü' || item.role === selectedRole;
    const nameMatches = item.name
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    return roleMatches && nameMatches;
  });

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.statusText}>Yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorTitle}>Veriler Yüklenemedi</Text>
        <Text style={styles.errorText}>{error}</Text>
        <AppButton
          title="Tekrar Dene"
          onPress={reloadCharacters}
          style={styles.retryButton}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Arama kutusu */}
      <View style={styles.searchWrapper}>
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Kahraman ara..."
          placeholderTextColor={COLORS.textSecondary}
          style={styles.searchInput}
        />
        {searchQuery.length > 0 ? (
          <Pressable
            onPress={() => setSearchQuery('')}
            style={styles.clearButton}
          >
            <Text style={styles.clearButtonText}>×</Text>
          </Pressable>
        ) : null}
      </View>

      {/* Rol filtre butonlari */}
      <View style={styles.rolesWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.rolesContainer}
        >
          {roles.map((role) => {
            const isActive = selectedRole === role;
            return (
              <Pressable
                key={role}
                onPress={() => setSelectedRole(role)}
                style={[styles.roleChip, isActive && styles.roleChipActive]}
              >
                <Text
                  style={[
                    styles.roleChipText,
                    isActive && styles.roleChipTextActive,
                  ]}
                >
                  {role}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Ozet sayac satiri */}
      <View style={styles.summaryRow}>
        <Text style={styles.summaryText}>
          {filteredCharacters.length} kahraman listeleniyor
        </Text>
        <Text style={styles.teamCounter}>
          Takım: {team.length} / {teamCapacity}
        </Text>
      </View>

      {/* Karakter FlatList */}
      <FlatList
        data={filteredCharacters}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <CharacterCard
            character={item}
            inTeam={isInTeam(item.id)}
            onPress={() =>
              navigation.navigate('CharacterDetail', { id: item.id })
            }
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Sonuç Bulunamadı</Text>
            <Text style={styles.emptyText}>
              Arama kelimesini veya seçili rol filtresini değiştirmeyi dene.
            </Text>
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
  centered: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  statusText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.md,
    marginTop: SPACING.md,
  },
  errorTitle: {
    color: COLORS.dangerText,
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    marginBottom: SPACING.sm,
  },
  errorText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  retryButton: {
    minWidth: 160,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
  },
  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: FONT_SIZES.md,
    paddingVertical: 12,
  },
  clearButton: {
    paddingLeft: SPACING.sm,
    paddingVertical: 4,
  },
  clearButtonText: {
    color: COLORS.textSecondary,
    fontSize: 22,
    fontWeight: 'bold',
  },
  rolesWrapper: {
    marginVertical: SPACING.md,
  },
  rolesContainer: {
    gap: SPACING.sm,
    paddingRight: SPACING.sm,
  },
  roleChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  roleChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  roleChipText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  roleChipTextActive: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  summaryText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
  },
  teamCounter: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.xs,
    fontWeight: 'bold',
  },
  listContent: {
    paddingBottom: SPACING.xl,
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 48,
    paddingHorizontal: SPACING.lg,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    marginBottom: SPACING.xs,
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    textAlign: 'center',
  },
});
