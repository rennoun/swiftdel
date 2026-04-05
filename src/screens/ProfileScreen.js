import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { LinearGradient } from 'expo-linear-gradient'
import { COLORS, SIZES, FONTS } from '../data/theme'

const menuSections = [
  {
    title: 'Mon compte',
    items: [
      { icon: 'location', label: 'Mes adresses', subtitle: '2 adresses sauvegardees', color: '#2196F3' },
      { icon: 'card', label: 'Paiement', subtitle: 'Cash a la livraison', color: '#4CAF50' },
      { icon: 'heart', label: 'Favoris', subtitle: '5 restaurants', color: '#E91E63' },
      { icon: 'time', label: 'Historique', subtitle: '12 commandes', color: '#FF9800' },
    ],
  },
  {
    title: 'Recompenses',
    items: [
      { icon: 'gift', label: 'Inviter des amis', subtitle: 'Gagnez 20 DH par invitation', color: '#9C27B0' },
      { icon: 'star', label: 'SwiftDel Points', subtitle: '340 points disponibles', color: '#FFB800' },
    ],
  },
  {
    title: 'Parametres',
    items: [
      { icon: 'notifications', label: 'Notifications', subtitle: 'Activees', color: '#FF6B35' },
      { icon: 'settings', label: 'Parametres', subtitle: 'Langue, theme', color: '#607D8B' },
      { icon: 'help-circle', label: 'Aide & Support', subtitle: 'FAQ, contact', color: '#00BCD4' },
    ],
  },
]

export default function ProfileScreen() {
  const insets = useSafeAreaInsets()

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <LinearGradient
            colors={[COLORS.primary, COLORS.primaryLight]}
            style={styles.avatar}
          >
            <Ionicons name="person" size={28} color="#fff" />
          </LinearGradient>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Youssef Alami</Text>
            <Text style={styles.profilePhone}>+212 6 12 34 56 78</Text>
          </View>
          <TouchableOpacity style={styles.editProfileBtn}>
            <Text style={styles.editProfileText}>Modifier</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Commandes</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>340</Text>
            <Text style={styles.statLabel}>Points</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Favoris</Text>
          </View>
        </View>

        {/* Promo Banner */}
        <TouchableOpacity activeOpacity={0.8}>
          <LinearGradient
            colors={[COLORS.primary, COLORS.primaryLight]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={styles.promoBanner}
          >
            <View style={styles.promoContent}>
              <Ionicons name="gift" size={28} color="rgba(255,255,255,0.9)" />
              <View>
                <Text style={styles.promoBannerTitle}>Invitez vos amis</Text>
                <Text style={styles.promoBannerSub}>Gagnez 20 DH pour chaque ami inscrit</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={18} color="rgba(255,255,255,0.8)" />
          </LinearGradient>
        </TouchableOpacity>

        {/* Menu Sections */}
        {menuSections.map((section) => (
          <View key={section.title} style={styles.menuSection}>
            <Text style={styles.menuSectionTitle}>{section.title}</Text>
            <View style={styles.menuCard}>
              {section.items.map((item, i) => (
                <TouchableOpacity
                  key={i}
                  style={[styles.menuItem, i === section.items.length - 1 && { borderBottomWidth: 0 }]}
                  activeOpacity={0.6}
                >
                  <View style={[styles.menuItemIcon, { backgroundColor: item.color + '15' }]}>
                    <Ionicons name={item.icon} size={18} color={item.color} />
                  </View>
                  <View style={styles.menuItemContent}>
                    <Text style={styles.menuItemLabel}>{item.label}</Text>
                    <Text style={styles.menuItemSub}>{item.subtitle}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={COLORS.textTertiary} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={18} color={COLORS.danger} />
          <Text style={styles.logoutText}>Se deconnecter</Text>
        </TouchableOpacity>

        <Text style={styles.version}>SwiftDel v1.0.0 - Made in Morocco</Text>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bgSecondary },

  profileHeader: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    margin: 16, padding: 20, backgroundColor: COLORS.bgCard, borderRadius: SIZES.radiusLg,
  },
  avatar: {
    width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center',
  },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 18, color: COLORS.textPrimary, ...FONTS.bold },
  profilePhone: { fontSize: 13, color: COLORS.textSecondary },
  editProfileBtn: {
    paddingHorizontal: 14, paddingVertical: 6, borderRadius: SIZES.radiusFull,
    backgroundColor: COLORS.primaryBg,
  },
  editProfileText: { fontSize: 13, color: COLORS.primary, ...FONTS.semibold },

  statsRow: {
    flexDirection: 'row', gap: 10, paddingHorizontal: 16, marginBottom: 16,
  },
  statCard: {
    flex: 1, alignItems: 'center', gap: 2, paddingVertical: 16,
    backgroundColor: COLORS.bgCard, borderRadius: SIZES.radiusMd,
  },
  statNumber: { fontSize: 22, color: COLORS.primary, ...FONTS.extrabold },
  statLabel: { fontSize: 12, color: COLORS.textSecondary, ...FONTS.medium },

  promoBanner: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    marginHorizontal: 16, padding: 16, borderRadius: SIZES.radiusLg, marginBottom: 8,
  },
  promoContent: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  promoBannerTitle: { fontSize: 15, color: '#fff', ...FONTS.bold },
  promoBannerSub: { fontSize: 12, color: 'rgba(255,255,255,0.9)' },

  menuSection: { paddingHorizontal: 16, marginTop: 8 },
  menuSectionTitle: {
    fontSize: 13, color: COLORS.textTertiary, ...FONTS.semibold,
    textTransform: 'uppercase', letterSpacing: 0.5, marginVertical: 12, marginLeft: 4,
  },
  menuCard: { backgroundColor: COLORS.bgCard, borderRadius: SIZES.radiusLg },
  menuItem: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    padding: 14, borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  menuItemIcon: {
    width: 36, height: 36, borderRadius: SIZES.radiusMd,
    alignItems: 'center', justifyContent: 'center',
  },
  menuItemContent: { flex: 1 },
  menuItemLabel: { fontSize: 14, color: COLORS.textPrimary, ...FONTS.semibold },
  menuItemSub: { fontSize: 12, color: COLORS.textTertiary },

  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    marginHorizontal: 16, marginTop: 16, padding: 14,
    borderRadius: SIZES.radiusLg, backgroundColor: COLORS.dangerBg,
  },
  logoutText: { fontSize: 15, color: COLORS.danger, ...FONTS.semibold },

  version: {
    textAlign: 'center', fontSize: 12, color: COLORS.textTertiary,
    paddingVertical: 16,
  },
})
