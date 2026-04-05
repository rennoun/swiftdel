import { useState, useMemo } from 'react'
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, TextInput,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { restaurants, categories } from '../data/mockData'
import { COLORS, SIZES, FONTS } from '../data/theme'

const trendingSearches = ['Tajine', 'Burger', 'Pizza', 'Sushi', 'Tacos', 'Poulet']

export default function SearchScreen({ route, navigation }) {
  const insets = useSafeAreaInsets()
  const initialCat = route.params?.category || ''
  const [query, setQuery] = useState(initialCat)

  const results = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()
    return restaurants.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.cuisine.toLowerCase().includes(q) ||
      r.tags.some(t => t.toLowerCase().includes(q))
    )
  }, [query])

  const showResults = query.trim().length > 0

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Search Input */}
      <View style={styles.searchRow}>
        <View style={styles.searchInputWrapper}>
          <Ionicons name="search" size={18} color={COLORS.textTertiary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Restaurant, cuisine, plat..."
            placeholderTextColor={COLORS.textTertiary}
            value={query}
            onChangeText={setQuery}
            autoFocus
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')} style={styles.clearBtn}>
              <Ionicons name="close-circle" size={18} color={COLORS.textTertiary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {!showResults ? (
          <>
            {/* Trending */}
            <View style={styles.section}>
              <View style={styles.sectionTitleRow}>
                <Ionicons name="trending-up" size={16} color={COLORS.primary} />
                <Text style={styles.sectionTitle}>Recherches populaires</Text>
              </View>
              <View style={styles.trendingList}>
                {trendingSearches.map(term => (
                  <TouchableOpacity key={term} style={styles.trendingChip} onPress={() => setQuery(term)}>
                    <Text style={styles.trendingText}>{term}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Categories */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Explorer par categorie</Text>
              <View style={styles.catGrid}>
                {categories.map(cat => (
                  <TouchableOpacity key={cat.id} style={styles.catItem} onPress={() => setQuery(cat.name)}>
                    <View style={[styles.catIcon, { backgroundColor: cat.bg }]}>
                      <Ionicons name={cat.icon} size={20} color={cat.color} />
                    </View>
                    <Text style={styles.catName}>{cat.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </>
        ) : (
          <View style={styles.results}>
            <Text style={styles.resultsCount}>{results.length} resultat{results.length !== 1 ? 's' : ''}</Text>
            {results.length === 0 ? (
              <View style={styles.noResults}>
                <Ionicons name="search" size={48} color={COLORS.border} />
                <Text style={styles.noResultsTitle}>Aucun resultat</Text>
                <Text style={styles.noResultsText}>Essayez avec d'autres mots-cles</Text>
              </View>
            ) : (
              results.map(r => (
                <TouchableOpacity
                  key={r.id}
                  style={styles.resultCard}
                  onPress={() => navigation.navigate('Restaurant', { restaurant: r })}
                  activeOpacity={0.8}
                >
                  <Image source={{ uri: r.image }} style={styles.resultImg} />
                  <View style={styles.resultInfo}>
                    <Text style={styles.resultName}>{r.name}</Text>
                    <Text style={styles.resultCuisine}>{r.cuisine}</Text>
                    <View style={styles.resultMeta}>
                      <Ionicons name="star" size={12} color={COLORS.star} />
                      <Text style={styles.resultMetaText}> {r.rating}</Text>
                      <Text style={styles.resultDot}> · </Text>
                      <Ionicons name="time-outline" size={12} color={COLORS.textTertiary} />
                      <Text style={styles.resultMetaText}> {r.deliveryTime} min</Text>
                      <Text style={styles.resultDot}> · </Text>
                      <Ionicons name="bicycle-outline" size={12} color={COLORS.textTertiary} />
                      <Text style={styles.resultMetaText}> {r.deliveryFee} DH</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))
            )}
          </View>
        )}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  searchRow: { paddingHorizontal: 16, paddingVertical: 12 },
  searchInputWrapper: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: COLORS.bgSecondary, borderRadius: SIZES.radiusLg,
    paddingHorizontal: 14, borderWidth: 2, borderColor: COLORS.primary,
  },
  searchInput: { flex: 1, paddingVertical: 14, fontSize: 15, color: COLORS.textPrimary },
  clearBtn: { padding: 4 },

  section: { paddingHorizontal: 16, marginTop: 24 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 14 },
  sectionTitle: { fontSize: 15, color: COLORS.textPrimary, ...FONTS.bold, marginBottom: 14 },
  trendingList: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  trendingChip: {
    paddingHorizontal: 18, paddingVertical: 10, borderRadius: SIZES.radiusFull,
    backgroundColor: COLORS.bgSecondary,
  },
  trendingText: { fontSize: 14, color: COLORS.textPrimary, ...FONTS.medium },

  catGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  catItem: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    width: '47%', padding: 14, backgroundColor: COLORS.bgSecondary,
    borderRadius: SIZES.radiusMd,
  },
  catIcon: {
    width: 40, height: 40, borderRadius: SIZES.radiusMd,
    alignItems: 'center', justifyContent: 'center',
  },
  catName: { fontSize: 14, color: COLORS.textPrimary, ...FONTS.semibold },

  results: { padding: 16 },
  resultsCount: { fontSize: 13, color: COLORS.textTertiary, marginBottom: 12 },
  resultCard: {
    flexDirection: 'row', gap: 12, padding: 12, marginBottom: 8,
    backgroundColor: COLORS.bgCard, borderRadius: SIZES.radiusLg,
    borderWidth: 1, borderColor: COLORS.border,
  },
  resultImg: { width: 80, height: 80, borderRadius: SIZES.radiusMd },
  resultInfo: { flex: 1, justifyContent: 'center' },
  resultName: { fontSize: 15, color: COLORS.textPrimary, ...FONTS.bold },
  resultCuisine: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  resultMeta: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  resultMetaText: { fontSize: 12, color: COLORS.textTertiary },
  resultDot: { fontSize: 12, color: COLORS.textTertiary },
  noResults: { alignItems: 'center', paddingTop: 60, gap: 8 },
  noResultsTitle: { fontSize: 18, color: COLORS.textPrimary, ...FONTS.bold },
  noResultsText: { fontSize: 14, color: COLORS.textTertiary },
})
