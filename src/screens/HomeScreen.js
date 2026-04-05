import { useState, useRef } from 'react'
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Image,
  FlatList, Dimensions, StatusBar, TextInput, Animated,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { LinearGradient } from 'expo-linear-gradient'
import { categories, promotions, restaurants, cuisineFilters } from '../data/mockData'
import { COLORS, SIZES, FONTS, SHADOWS } from '../data/theme'

const { width } = Dimensions.get('window')

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets()
  const [activeFilter, setActiveFilter] = useState('Tout')
  const scrollY = useRef(new Animated.Value(0)).current

  const filteredRestaurants = activeFilter === 'Tout'
    ? restaurants
    : restaurants.filter(r => r.tags.some(t => t.toLowerCase().includes(activeFilter.toLowerCase())))

  const featuredRestaurants = restaurants.filter(r => r.featured)

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 80],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  })

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <Animated.View style={[styles.header, { borderBottomColor: scrollY.interpolate({ inputRange: [0, 80], outputRange: ['transparent', COLORS.border], extrapolate: 'clamp' }) }]}>
        <TouchableOpacity style={styles.locationBtn}>
          <View style={styles.locationIcon}>
            <Ionicons name="location" size={18} color={COLORS.primary} />
          </View>
          <View>
            <Text style={styles.locationLabel}>Livrer a</Text>
            <View style={styles.locationRow}>
              <Text style={styles.locationAddress}>Casablanca, Maarif</Text>
              <Ionicons name="chevron-down" size={14} color={COLORS.textPrimary} />
            </View>
          </View>
        </TouchableOpacity>
        <Text style={styles.logo}>
          <Text style={styles.logoSwift}>Swift</Text>
          <Text style={styles.logoDel}>Del</Text>
        </Text>
      </Animated.View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Search Bar */}
        <TouchableOpacity style={styles.searchBar} onPress={() => navigation.navigate('Search')} activeOpacity={0.7}>
          <Ionicons name="search" size={18} color={COLORS.textTertiary} />
          <Text style={styles.searchPlaceholder}>Que souhaitez-vous commander ?</Text>
        </TouchableOpacity>

        {/* Promotions */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.promoScroll} contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}>
          {promotions.map((promo) => (
            <LinearGradient key={promo.id} colors={promo.colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.promoCard}>
              <View style={styles.promoCircle} />
              <Ionicons name={promo.icon} size={28} color="rgba(255,255,255,0.9)" style={styles.promoIcon} />
              <Text style={styles.promoTitle}>{promo.title}</Text>
              <Text style={styles.promoSubtitle}>{promo.subtitle}</Text>
            </LinearGradient>
          ))}
        </ScrollView>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <View style={styles.categoriesGrid}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={styles.categoryItem}
                onPress={() => navigation.navigate('Search', { category: cat.name })}
                activeOpacity={0.7}
              >
                <View style={[styles.categoryIcon, { backgroundColor: cat.bg }]}>
                  <Ionicons name={cat.icon} size={24} color={cat.color} />
                </View>
                <Text style={styles.categoryName}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Featured */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="sparkles" size={18} color={COLORS.primary} />
              <Text style={styles.sectionTitle}>Les meilleurs</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('Search')}>
              <Text style={styles.seeAll}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 14 }}>
            {featuredRestaurants.map((r) => (
              <TouchableOpacity
                key={r.id}
                style={styles.featuredCard}
                onPress={() => navigation.navigate('Restaurant', { restaurant: r })}
                activeOpacity={0.8}
              >
                <View style={styles.featuredImageWrapper}>
                  <Image source={{ uri: r.image }} style={styles.featuredImage} />
                  {r.promo && (
                    <View style={styles.featuredPromo}>
                      <Text style={styles.featuredPromoText}>{r.promo}</Text>
                    </View>
                  )}
                  <View style={styles.featuredTime}>
                    <Ionicons name="time-outline" size={12} color={COLORS.textPrimary} />
                    <Text style={styles.featuredTimeText}>{r.deliveryTime} min</Text>
                  </View>
                </View>
                <View style={styles.featuredInfo}>
                  <Text style={styles.featuredName}>{r.name}</Text>
                  <Text style={styles.featuredCuisine}>{r.cuisine}</Text>
                  <View style={styles.featuredMeta}>
                    <Ionicons name="star" size={12} color={COLORS.star} />
                    <Text style={styles.featuredRating}>{r.rating}</Text>
                    <Text style={styles.featuredDot}> · </Text>
                    <Ionicons name="bicycle" size={12} color={COLORS.textTertiary} />
                    <Text style={styles.featuredDelivery}> {r.deliveryFee} DH</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Filters */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { paddingHorizontal: 16 }]}>Restaurants</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}>
            {cuisineFilters.map((filter) => (
              <TouchableOpacity
                key={filter}
                style={[styles.filterChip, activeFilter === filter && styles.filterChipActive]}
                onPress={() => setActiveFilter(filter)}
                activeOpacity={0.7}
              >
                <Text style={[styles.filterText, activeFilter === filter && styles.filterTextActive]}>
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Restaurant List */}
          {filteredRestaurants.map((r) => (
            <TouchableOpacity
              key={r.id}
              style={styles.restaurantCard}
              onPress={() => navigation.navigate('Restaurant', { restaurant: r })}
              activeOpacity={0.8}
            >
              <View style={styles.restaurantImageWrapper}>
                <Image source={{ uri: r.image }} style={styles.restaurantImage} />
                {r.promo && (
                  <View style={styles.restaurantPromo}>
                    <Text style={styles.restaurantPromoText}>{r.promo}</Text>
                  </View>
                )}
              </View>
              <View style={styles.restaurantInfo}>
                <View style={styles.restaurantHeader}>
                  <Text style={styles.restaurantName} numberOfLines={1}>{r.name}</Text>
                  <View style={styles.ratingBadge}>
                    <Ionicons name="star" size={12} color={COLORS.star} />
                    <Text style={styles.ratingText}>{r.rating}</Text>
                  </View>
                </View>
                <Text style={styles.restaurantCuisine}>{r.cuisine}</Text>
                <View style={styles.restaurantMeta}>
                  <Ionicons name="time-outline" size={13} color={COLORS.textTertiary} />
                  <Text style={styles.metaText}>{r.deliveryTime} min</Text>
                  <Text style={styles.metaDot}>·</Text>
                  <Ionicons name="bicycle-outline" size={13} color={COLORS.textTertiary} />
                  <Text style={styles.metaText}>{r.deliveryFee} DH</Text>
                  <Text style={styles.metaDot}>·</Text>
                  <Text style={styles.metaText}>Min. {r.minOrder} DH</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  locationBtn: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  locationIcon: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: COLORS.primaryBg,
    alignItems: 'center', justifyContent: 'center',
  },
  locationLabel: { fontSize: 11, color: COLORS.textTertiary, ...FONTS.medium },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  locationAddress: { fontSize: 14, color: COLORS.textPrimary, ...FONTS.semibold },
  logo: { fontSize: 20 },
  logoSwift: { color: COLORS.textPrimary, ...FONTS.extrabold },
  logoDel: { color: COLORS.primary, ...FONTS.extrabold },

  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    marginHorizontal: 16, marginTop: 12, paddingHorizontal: 16, paddingVertical: 14,
    backgroundColor: COLORS.bgSecondary, borderRadius: SIZES.radiusLg,
  },
  searchPlaceholder: { fontSize: 14, color: COLORS.textTertiary },

  promoScroll: { marginTop: 20 },
  promoCard: {
    width: width * 0.7, borderRadius: SIZES.radiusLg, padding: 20, overflow: 'hidden',
  },
  promoCircle: {
    position: 'absolute', top: -20, right: -20, width: 80, height: 80,
    borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.15)',
  },
  promoIcon: { marginBottom: 8 },
  promoTitle: { fontSize: 16, color: '#fff', ...FONTS.bold, marginBottom: 4 },
  promoSubtitle: { fontSize: 13, color: 'rgba(255,255,255,0.9)' },

  section: { marginTop: 24 },
  sectionHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, marginBottom: 14,
  },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  sectionTitle: { fontSize: 18, color: COLORS.textPrimary, ...FONTS.bold, marginBottom: 14 },
  seeAll: { fontSize: 13, color: COLORS.primary, ...FONTS.semibold },

  categoriesGrid: {
    flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 8,
  },
  categoryItem: {
    width: '25%', alignItems: 'center', paddingVertical: 8,
  },
  categoryIcon: {
    width: 52, height: 52, borderRadius: SIZES.radiusLg,
    alignItems: 'center', justifyContent: 'center', marginBottom: 6,
  },
  categoryName: { fontSize: 12, color: COLORS.textPrimary, ...FONTS.semibold, textAlign: 'center' },

  featuredCard: { width: 220 },
  featuredImageWrapper: {
    borderRadius: SIZES.radiusLg, overflow: 'hidden', aspectRatio: 16 / 10,
  },
  featuredImage: { width: '100%', height: '100%' },
  featuredPromo: {
    position: 'absolute', top: 8, left: 8, backgroundColor: COLORS.primary,
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: SIZES.radiusFull,
  },
  featuredPromoText: { fontSize: 12, color: '#fff', ...FONTS.bold },
  featuredTime: {
    position: 'absolute', bottom: 8, right: 8, backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: 8, paddingVertical: 4, borderRadius: SIZES.radiusFull,
    flexDirection: 'row', alignItems: 'center', gap: 4,
  },
  featuredTimeText: { fontSize: 11, color: COLORS.textPrimary, ...FONTS.semibold },
  featuredInfo: { paddingTop: 10, paddingHorizontal: 4 },
  featuredName: { fontSize: 15, color: COLORS.textPrimary, ...FONTS.bold },
  featuredCuisine: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  featuredMeta: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  featuredRating: { fontSize: 12, color: COLORS.textPrimary, ...FONTS.semibold, marginLeft: 3 },
  featuredDot: { fontSize: 12, color: COLORS.textTertiary },
  featuredDelivery: { fontSize: 12, color: COLORS.textSecondary },

  filterScroll: { marginBottom: 16 },
  filterChip: {
    paddingHorizontal: 18, paddingVertical: 8, borderRadius: SIZES.radiusFull,
    backgroundColor: COLORS.bgSecondary, borderWidth: 1.5, borderColor: 'transparent',
  },
  filterChipActive: { backgroundColor: COLORS.primaryBg, borderColor: COLORS.primary },
  filterText: { fontSize: 13, color: COLORS.textSecondary, ...FONTS.semibold },
  filterTextActive: { color: COLORS.primary },

  restaurantCard: {
    flexDirection: 'row', gap: 12, padding: 12, marginHorizontal: 16, marginBottom: 10,
    backgroundColor: COLORS.bgCard, borderRadius: SIZES.radiusLg,
    borderWidth: 1, borderColor: COLORS.border,
  },
  restaurantImageWrapper: {
    width: 100, height: 100, borderRadius: SIZES.radiusMd, overflow: 'hidden',
  },
  restaurantImage: { width: '100%', height: '100%' },
  restaurantPromo: {
    position: 'absolute', top: 6, left: 6, backgroundColor: COLORS.primary,
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: SIZES.radiusFull,
  },
  restaurantPromoText: { fontSize: 10, color: '#fff', ...FONTS.bold },
  restaurantInfo: { flex: 1, justifyContent: 'center' },
  restaurantHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  restaurantName: { fontSize: 15, color: COLORS.textPrimary, ...FONTS.bold, flex: 1 },
  ratingBadge: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  ratingText: { fontSize: 13, color: COLORS.textPrimary, ...FONTS.semibold },
  restaurantCuisine: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  restaurantMeta: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8 },
  metaText: { fontSize: 12, color: COLORS.textTertiary },
  metaDot: { fontSize: 12, color: COLORS.borderHover },
})
