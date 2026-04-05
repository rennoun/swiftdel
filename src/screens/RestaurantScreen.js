import { useState, useMemo } from 'react'
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Image,
  StatusBar, Dimensions,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { menuItems } from '../data/mockData'
import { useCart } from '../context/CartContext'
import { COLORS, SIZES, FONTS } from '../data/theme'

const { width } = Dimensions.get('window')

export default function RestaurantScreen({ route, navigation }) {
  const { restaurant } = route.params
  const insets = useSafeAreaInsets()
  const items = menuItems[restaurant.id] || []
  const { addItem, removeItem, items: cartItems, totalItems, totalPrice } = useCart()
  const [liked, setLiked] = useState(false)
  const [activeCategory, setActiveCategory] = useState('Tout')

  const menuCategories = useMemo(() => {
    return ['Tout', ...new Set(items.map(i => i.category))]
  }, [items])

  const filteredItems = activeCategory === 'Tout'
    ? items : items.filter(i => i.category === activeCategory)

  const getQty = (id) => {
    const item = cartItems.find(i => i.id === id)
    return item ? item.quantity : 0
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: totalItems > 0 ? 100 : 40 }}>
        {/* Hero */}
        <View style={styles.hero}>
          <Image source={{ uri: restaurant.image }} style={styles.heroImage} />
          <View style={styles.heroOverlay} />
          <View style={[styles.heroActions, { top: insets.top + 8 }]}>
            <TouchableOpacity style={styles.heroBtn} onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.heroBtn} onPress={() => setLiked(!liked)}>
              <Ionicons name={liked ? 'heart' : 'heart-outline'} size={22} color={liked ? COLORS.primary : COLORS.textPrimary} />
            </TouchableOpacity>
          </View>
          {restaurant.promo && (
            <View style={styles.heroPromo}>
              <Text style={styles.heroPromoText}>{restaurant.promo}</Text>
            </View>
          )}
        </View>

        {/* Info */}
        <View style={styles.info}>
          <Text style={styles.infoName}>{restaurant.name}</Text>
          <Text style={styles.infoCuisine}>{restaurant.cuisine}</Text>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Ionicons name="star" size={14} color={COLORS.star} />
              <Text style={styles.statBold}>{restaurant.rating}</Text>
              <Text style={styles.statSub}>({restaurant.reviews})</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Ionicons name="time-outline" size={14} color={COLORS.textSecondary} />
              <Text style={styles.statText}>{restaurant.deliveryTime} min</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Ionicons name="bicycle-outline" size={14} color={COLORS.textSecondary} />
              <Text style={styles.statText}>{restaurant.deliveryFee} DH</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Ionicons name="location-outline" size={14} color={COLORS.textSecondary} />
              <Text style={styles.statText}>{restaurant.distance}</Text>
            </View>
          </View>

          <View style={styles.minOrder}>
            <Text style={styles.minOrderText}>
              Commande minimum: <Text style={styles.minOrderBold}>{restaurant.minOrder} DH</Text>
            </Text>
          </View>
        </View>

        {/* Menu Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.menuCats}>
          {menuCategories.map(cat => (
            <TouchableOpacity
              key={cat}
              style={[styles.menuCatChip, activeCategory === cat && styles.menuCatChipActive]}
              onPress={() => setActiveCategory(cat)}
            >
              <Text style={[styles.menuCatText, activeCategory === cat && styles.menuCatTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Menu Items */}
        <View style={styles.menuList}>
          {filteredItems.map((item) => {
            const qty = getQty(item.id)
            return (
              <View key={item.id} style={styles.menuItem}>
                <View style={styles.menuItemInfo}>
                  <View style={styles.menuItemHeader}>
                    <Text style={styles.menuItemName}>{item.name}</Text>
                    {item.popular && (
                      <View style={styles.popularBadge}>
                        <Text style={styles.popularText}>Populaire</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.menuItemDesc} numberOfLines={2}>{item.description}</Text>
                  <Text style={styles.menuItemPrice}>{item.price} DH</Text>
                </View>
                <View style={styles.menuItemRight}>
                  <Image source={{ uri: item.image }} style={styles.menuItemImage} />
                  <View style={styles.qtyRow}>
                    {qty > 0 && (
                      <TouchableOpacity style={styles.qtyBtnRemove} onPress={() => removeItem(item.id)}>
                        <Ionicons name="remove" size={16} color={COLORS.textSecondary} />
                      </TouchableOpacity>
                    )}
                    {qty > 0 && <Text style={styles.qtyCount}>{qty}</Text>}
                    <TouchableOpacity
                      style={styles.qtyBtnAdd}
                      onPress={() => addItem(item, restaurant.id, restaurant.name)}
                    >
                      <Ionicons name="add" size={16} color="#fff" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )
          })}
        </View>
      </ScrollView>

      {/* Cart Footer */}
      {totalItems > 0 && (
        <View style={[styles.cartFooter, { paddingBottom: insets.bottom + 12 }]}>
          <TouchableOpacity style={styles.cartBtn} onPress={() => navigation.navigate('OrdersTab')} activeOpacity={0.8}>
            <View style={styles.cartBtnCount}>
              <Ionicons name="bag-handle" size={18} color="#fff" />
              <Text style={styles.cartBtnCountText}>{totalItems}</Text>
            </View>
            <Text style={styles.cartBtnLabel}>Voir le panier</Text>
            <Text style={styles.cartBtnTotal}>{totalPrice} DH</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  hero: { height: 230, position: 'relative' },
  heroImage: { width: '100%', height: '100%' },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  heroActions: {
    position: 'absolute', left: 12, right: 12,
    flexDirection: 'row', justifyContent: 'space-between',
  },
  heroBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.9)', alignItems: 'center', justifyContent: 'center',
  },
  heroPromo: {
    position: 'absolute', bottom: 12, left: 12,
    backgroundColor: COLORS.primary, paddingHorizontal: 14, paddingVertical: 6,
    borderRadius: SIZES.radiusFull,
  },
  heroPromoText: { fontSize: 13, color: '#fff', ...FONTS.bold },

  info: { padding: 20 },
  infoName: { fontSize: 24, color: COLORS.textPrimary, ...FONTS.extrabold },
  infoCuisine: { fontSize: 14, color: COLORS.textSecondary, marginTop: 4, marginBottom: 14 },
  statsRow: { flexDirection: 'row', alignItems: 'center', gap: 12, flexWrap: 'wrap' },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statBold: { fontSize: 13, color: COLORS.textPrimary, ...FONTS.bold },
  statSub: { fontSize: 12, color: COLORS.textTertiary },
  statText: { fontSize: 13, color: COLORS.textSecondary },
  statDivider: { width: 4, height: 4, borderRadius: 2, backgroundColor: COLORS.borderHover },
  minOrder: {
    marginTop: 14, padding: 12, backgroundColor: COLORS.bgSecondary, borderRadius: SIZES.radiusMd,
  },
  minOrderText: { fontSize: 13, color: COLORS.textSecondary },
  minOrderBold: { color: COLORS.textPrimary, ...FONTS.bold },

  menuCats: { paddingHorizontal: 16, gap: 8, marginBottom: 8 },
  menuCatChip: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: SIZES.radiusFull,
    backgroundColor: COLORS.bgSecondary,
  },
  menuCatChipActive: { backgroundColor: COLORS.textPrimary },
  menuCatText: { fontSize: 13, color: COLORS.textSecondary, ...FONTS.semibold },
  menuCatTextActive: { color: '#fff' },

  menuList: { paddingHorizontal: 16 },
  menuItem: {
    flexDirection: 'row', gap: 12, paddingVertical: 16,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  menuItemInfo: { flex: 1 },
  menuItemHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  menuItemName: { fontSize: 15, color: COLORS.textPrimary, ...FONTS.semibold },
  popularBadge: {
    backgroundColor: COLORS.primaryBg, paddingHorizontal: 8, paddingVertical: 2,
    borderRadius: SIZES.radiusFull,
  },
  popularText: { fontSize: 10, color: COLORS.primary, ...FONTS.bold },
  menuItemDesc: { fontSize: 12, color: COLORS.textTertiary, lineHeight: 17, marginTop: 4, marginBottom: 8 },
  menuItemPrice: { fontSize: 15, color: COLORS.textPrimary, ...FONTS.bold },
  menuItemRight: { alignItems: 'center', gap: 8 },
  menuItemImage: { width: 80, height: 80, borderRadius: SIZES.radiusMd },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qtyBtnRemove: {
    width: 30, height: 30, borderRadius: 15, backgroundColor: COLORS.bgSecondary,
    borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center',
  },
  qtyBtnAdd: {
    width: 30, height: 30, borderRadius: 15, backgroundColor: COLORS.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  qtyCount: { fontSize: 14, color: COLORS.textPrimary, ...FONTS.bold, minWidth: 20, textAlign: 'center' },

  cartFooter: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    paddingHorizontal: 16, paddingTop: 12,
    backgroundColor: 'rgba(255,255,255,0.95)',
  },
  cartBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: COLORS.primary, paddingVertical: 14, paddingHorizontal: 20,
    borderRadius: SIZES.radiusLg,
  },
  cartBtnCount: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: SIZES.radiusFull,
  },
  cartBtnCountText: { fontSize: 13, color: '#fff', ...FONTS.bold },
  cartBtnLabel: { fontSize: 15, color: '#fff', ...FONTS.bold },
  cartBtnTotal: { fontSize: 15, color: '#fff', ...FONTS.bold },
})
