import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Image,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useCart } from '../context/CartContext'
import { COLORS, SIZES, FONTS } from '../data/theme'

const orderSteps = [
  { icon: 'checkmark-circle', label: 'Confirmee', time: '14:30' },
  { icon: 'cube', label: 'En preparation', time: '14:32' },
  { icon: 'bicycle', label: 'En livraison', time: '~14:50' },
  { icon: 'location', label: 'Livree', time: '~15:00' },
]

export default function OrdersScreen({ navigation }) {
  const insets = useSafeAreaInsets()
  const { items, totalItems, totalPrice, restaurantName, addItem, removeItem, clearCart, activeOrder, setOrder, clearOrder } = useCart()
  const deliveryFee = 10

  const handleCheckout = () => {
    const order = {
      id: Math.random().toString(36).slice(2, 8).toUpperCase(),
      items: [...items],
      restaurantName,
      total: totalPrice + deliveryFee,
      status: 1,
    }
    setOrder(order)
    clearCart()
  }

  // Active order tracking
  if (activeOrder) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20 }}>
          <View style={styles.trackingHeader}>
            <View style={styles.trackingCheck}>
              <Ionicons name="checkmark-circle" size={36} color={COLORS.accent} />
            </View>
            <Text style={styles.trackingTitle}>Commande confirmee !</Text>
            <Text style={styles.trackingId}>#{activeOrder.id}</Text>
          </View>

          <View style={styles.trackingRestaurant}>
            <Ionicons name="bag-handle" size={16} color={COLORS.primary} />
            <Text style={styles.trackingRestaurantText}>{activeOrder.restaurantName}</Text>
          </View>

          {/* Steps */}
          <View style={styles.steps}>
            {orderSteps.map((step, i) => {
              const isActive = i <= activeOrder.status
              const isCurrent = i === activeOrder.status
              return (
                <View key={i} style={styles.step}>
                  <View style={styles.stepIconCol}>
                    <View style={[styles.stepIcon, isActive && styles.stepIconActive, isCurrent && styles.stepIconCurrent]}>
                      <Ionicons name={step.icon} size={18} color={isCurrent ? '#fff' : isActive ? COLORS.accent : COLORS.textTertiary} />
                    </View>
                    {i < orderSteps.length - 1 && (
                      <View style={[styles.stepLine, isActive && styles.stepLineActive]} />
                    )}
                  </View>
                  <View style={styles.stepInfo}>
                    <Text style={styles.stepLabel}>{step.label}</Text>
                    <Text style={styles.stepTime}>{step.time}</Text>
                  </View>
                </View>
              )
            })}
          </View>

          {/* Summary */}
          <View style={styles.trackingSummary}>
            <Text style={styles.summaryTitle}>Resume</Text>
            {activeOrder.items.map(item => (
              <View key={item.id} style={styles.summaryItem}>
                <Text style={styles.summaryQty}>{item.quantity}x</Text>
                <Text style={styles.summaryName}>{item.name}</Text>
                <Text style={styles.summaryPrice}>{item.price * item.quantity} DH</Text>
              </View>
            ))}
            <View style={styles.summaryTotal}>
              <Text style={styles.summaryTotalLabel}>Total</Text>
              <Text style={styles.summaryTotalValue}>{activeOrder.total} DH</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.primaryBtn} onPress={clearOrder}>
            <Text style={styles.primaryBtnText}>Termine</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    )
  }

  // Empty cart
  if (items.length === 0) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Ionicons name="bag-handle" size={48} color={COLORS.primary} />
          </View>
          <Text style={styles.emptyTitle}>Votre panier est vide</Text>
          <Text style={styles.emptyText}>Explorez nos restaurants et ajoutez des plats delicieux</Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.navigate('HomeTab')}>
            <Text style={styles.primaryBtnText}>Explorer les restaurants</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <View style={styles.cartHeader}>
          <Text style={styles.cartTitle}>Votre panier</Text>
          <TouchableOpacity style={styles.clearBtn} onPress={clearCart}>
            <Ionicons name="trash-outline" size={16} color={COLORS.danger} />
            <Text style={styles.clearText}>Vider</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.cartRestaurant}>
          <Ionicons name="bag-handle" size={16} color={COLORS.primary} />
          <Text style={styles.cartRestaurantText}>{restaurantName}</Text>
          <Ionicons name="chevron-forward" size={14} color={COLORS.textTertiary} style={{ marginLeft: 'auto' }} />
        </View>

        {/* Items */}
        {items.map(item => (
          <View key={item.id} style={styles.cartItem}>
            <Image source={{ uri: item.image }} style={styles.cartItemImg} />
            <View style={styles.cartItemInfo}>
              <Text style={styles.cartItemName} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.cartItemPrice}>{item.price} DH</Text>
            </View>
            <View style={styles.cartItemControls}>
              <TouchableOpacity style={styles.qtyBtnRemove} onPress={() => removeItem(item.id)}>
                <Ionicons name="remove" size={14} color={COLORS.textSecondary} />
              </TouchableOpacity>
              <Text style={styles.qtyCount}>{item.quantity}</Text>
              <TouchableOpacity style={styles.qtyBtnAdd} onPress={() => addItem(item, item.restaurantId, item.restaurantName)}>
                <Ionicons name="add" size={14} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Delivery Info */}
        <View style={styles.checkoutSection}>
          <View style={styles.checkoutRow}>
            <Ionicons name="location" size={18} color={COLORS.textSecondary} />
            <View style={styles.checkoutInfo}>
              <Text style={styles.checkoutLabel}>Adresse de livraison</Text>
              <Text style={styles.checkoutValue}>Casablanca, Maarif</Text>
            </View>
            <Text style={styles.editBtn}>Modifier</Text>
          </View>
          <View style={styles.checkoutRow}>
            <Ionicons name="time" size={18} color={COLORS.textSecondary} />
            <View style={styles.checkoutInfo}>
              <Text style={styles.checkoutLabel}>Temps estime</Text>
              <Text style={styles.checkoutValue}>25-35 min</Text>
            </View>
          </View>
          <View style={[styles.checkoutRow, { borderBottomWidth: 0 }]}>
            <Ionicons name="card" size={18} color={COLORS.textSecondary} />
            <View style={styles.checkoutInfo}>
              <Text style={styles.checkoutLabel}>Paiement</Text>
              <Text style={styles.checkoutValue}>Paiement a la livraison</Text>
            </View>
            <Text style={styles.editBtn}>Modifier</Text>
          </View>
        </View>

        {/* Price Summary */}
        <View style={styles.priceSummary}>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Sous-total</Text>
            <Text style={styles.priceValue}>{totalPrice} DH</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Frais de livraison</Text>
            <Text style={styles.priceValue}>{deliveryFee} DH</Text>
          </View>
          <View style={[styles.priceRow, styles.priceTotal]}>
            <Text style={styles.priceTotalLabel}>Total</Text>
            <Text style={styles.priceTotalValue}>{totalPrice + deliveryFee} DH</Text>
          </View>
        </View>
      </ScrollView>

      {/* Checkout */}
      <View style={[styles.checkoutFooter, { paddingBottom: insets.bottom + 12 }]}>
        <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout} activeOpacity={0.8}>
          <Text style={styles.checkoutBtnText}>Commander · {totalPrice + deliveryFee} DH</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },

  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 12 },
  emptyIcon: {
    width: 88, height: 88, borderRadius: 44, backgroundColor: COLORS.primaryBg,
    alignItems: 'center', justifyContent: 'center', marginBottom: 8,
  },
  emptyTitle: { fontSize: 20, color: COLORS.textPrimary, ...FONTS.bold },
  emptyText: { fontSize: 14, color: COLORS.textSecondary, textAlign: 'center', maxWidth: 240 },
  primaryBtn: {
    marginTop: 8, paddingVertical: 14, paddingHorizontal: 28,
    backgroundColor: COLORS.primary, borderRadius: SIZES.radiusLg, width: '100%', alignItems: 'center',
  },
  primaryBtnText: { fontSize: 15, color: '#fff', ...FONTS.bold },

  cartHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 16,
  },
  cartTitle: { fontSize: 22, color: COLORS.textPrimary, ...FONTS.extrabold },
  clearBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: SIZES.radiusFull,
    backgroundColor: COLORS.dangerBg,
  },
  clearText: { fontSize: 13, color: COLORS.danger, ...FONTS.semibold },

  cartRestaurant: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    marginHorizontal: 16, padding: 12, backgroundColor: COLORS.bgSecondary,
    borderRadius: SIZES.radiusMd, marginBottom: 8,
  },
  cartRestaurantText: { fontSize: 14, color: COLORS.textPrimary, ...FONTS.semibold },

  cartItem: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingVertical: 12, paddingHorizontal: 16,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  cartItemImg: { width: 56, height: 56, borderRadius: SIZES.radiusMd },
  cartItemInfo: { flex: 1 },
  cartItemName: { fontSize: 14, color: COLORS.textPrimary, ...FONTS.semibold },
  cartItemPrice: { fontSize: 14, color: COLORS.primary, ...FONTS.bold, marginTop: 2 },
  cartItemControls: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtnRemove: {
    width: 30, height: 30, borderRadius: 15, backgroundColor: COLORS.bgSecondary,
    borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center',
  },
  qtyBtnAdd: {
    width: 30, height: 30, borderRadius: 15, backgroundColor: COLORS.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  qtyCount: { fontSize: 14, color: COLORS.textPrimary, ...FONTS.bold, minWidth: 20, textAlign: 'center' },

  checkoutSection: {
    margin: 16, borderWidth: 1, borderColor: COLORS.border, borderRadius: SIZES.radiusLg,
  },
  checkoutRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    padding: 14, borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  checkoutInfo: { flex: 1 },
  checkoutLabel: { fontSize: 11, color: COLORS.textTertiary },
  checkoutValue: { fontSize: 14, color: COLORS.textPrimary, ...FONTS.semibold },
  editBtn: { fontSize: 13, color: COLORS.primary, ...FONTS.semibold },

  priceSummary: {
    marginHorizontal: 16, padding: 16, backgroundColor: COLORS.bgSecondary, borderRadius: SIZES.radiusLg,
  },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  priceLabel: { fontSize: 14, color: COLORS.textSecondary },
  priceValue: { fontSize: 14, color: COLORS.textSecondary },
  priceTotal: { borderTopWidth: 1, borderTopColor: COLORS.border, marginTop: 8, paddingTop: 12 },
  priceTotalLabel: { fontSize: 17, color: COLORS.textPrimary, ...FONTS.extrabold },
  priceTotalValue: { fontSize: 17, color: COLORS.textPrimary, ...FONTS.extrabold },

  checkoutFooter: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    paddingHorizontal: 16, paddingTop: 12, backgroundColor: 'rgba(255,255,255,0.95)',
  },
  checkoutBtn: {
    backgroundColor: COLORS.primary, paddingVertical: 16, borderRadius: SIZES.radiusLg,
    alignItems: 'center',
  },
  checkoutBtnText: { fontSize: 16, color: '#fff', ...FONTS.bold },

  // Tracking
  trackingHeader: { alignItems: 'center', marginBottom: 24 },
  trackingCheck: {
    width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.accentBg,
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
  },
  trackingTitle: { fontSize: 22, color: COLORS.textPrimary, ...FONTS.extrabold },
  trackingId: { fontSize: 14, color: COLORS.textTertiary, ...FONTS.semibold, marginTop: 4 },
  trackingRestaurant: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    padding: 12, backgroundColor: COLORS.bgSecondary, borderRadius: SIZES.radiusMd, marginBottom: 24,
  },
  trackingRestaurantText: { fontSize: 14, color: COLORS.primary, ...FONTS.semibold },

  steps: { marginBottom: 24 },
  step: { flexDirection: 'row', gap: 16 },
  stepIconCol: { alignItems: 'center' },
  stepIcon: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.bgSecondary,
    alignItems: 'center', justifyContent: 'center',
  },
  stepIconActive: { backgroundColor: COLORS.accentBg },
  stepIconCurrent: { backgroundColor: COLORS.accent },
  stepLine: { width: 2, height: 32, backgroundColor: COLORS.border },
  stepLineActive: { backgroundColor: COLORS.accent },
  stepInfo: { paddingVertical: 8, paddingBottom: 24 },
  stepLabel: { fontSize: 14, color: COLORS.textPrimary, ...FONTS.semibold },
  stepTime: { fontSize: 12, color: COLORS.textTertiary },

  trackingSummary: {
    borderWidth: 1, borderColor: COLORS.border, borderRadius: SIZES.radiusLg, padding: 16, marginBottom: 24,
  },
  summaryTitle: { fontSize: 15, color: COLORS.textPrimary, ...FONTS.bold, marginBottom: 12 },
  summaryItem: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8 },
  summaryQty: { fontSize: 14, color: COLORS.primary, ...FONTS.bold, minWidth: 28 },
  summaryName: { flex: 1, fontSize: 14 },
  summaryPrice: { fontSize: 14, ...FONTS.semibold },
  summaryTotal: {
    flexDirection: 'row', justifyContent: 'space-between',
    borderTopWidth: 1, borderTopColor: COLORS.border, marginTop: 8, paddingTop: 12,
  },
  summaryTotalLabel: { fontSize: 16, color: COLORS.textPrimary, ...FONTS.extrabold },
  summaryTotalValue: { fontSize: 16, color: COLORS.textPrimary, ...FONTS.extrabold },
})
