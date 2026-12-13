import { Ionicons } from "@expo/vector-icons";
import {
  useLocalSearchParams,
  useRouter,
} from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { getMemberById } from "../../services/memberService";
import {
  colors,
  radius,
  shadows,
  spacing,
} from "../../theme";
import { Member } from "../../types/member";

export default function MemberDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{
    id: string | string[];
  }>();

  const [member, setMember] = useState<Member | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const memberId = Array.isArray(id) ? id[0] : id;

  useEffect(() => {
    async function loadMember() {
      if (!memberId) {
        setError("Identifiant du membre manquant.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const firestoreMember =
          await getMemberById(memberId);

        if (!firestoreMember) {
          setError("Membre introuvable.");
          return;
        }

        setMember(firestoreMember);
      } catch (loadError) {
        console.error(loadError);
        setError(
          "Impossible de charger le profil du membre."
        );
      } finally {
        setLoading(false);
      }
    }

    loadMember();
  }, [memberId]);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator
          size="large"
          color="#22C55E"
        />

        <Text style={styles.loadingText}>
          Chargement du profil...
        </Text>
      </View>
    );
  }

  if (error !== "" || !member) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>
          {error || "Membre introuvable."}
        </Text>

        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>Retour</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.hero}>
        <View style={styles.heroDecoration} />
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {member.name.charAt(0).toUpperCase()}
          </Text>
        </View>

        <Text style={styles.title}>{member.name}</Text>

        <View style={styles.activityBadge}>
          <Ionicons name="barbell-outline" size={16} color={colors.secondary} />
          <Text style={styles.activity}>{member.activity}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Profil sportif</Text>
        {[
          ["trending-up-outline", "Niveau", member.level],
          ["location-outline", "Salle", member.gym],
          ["time-outline", "Disponibilité", member.availability],
          ["flag-outline", "Objectif", member.goal],
        ].map(([icon, label, value]) => (
          <View style={styles.detailRow} key={label}>
            <View style={styles.detailIcon}>
              <Ionicons
                name={icon as keyof typeof Ionicons.glyphMap}
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.detailInformation}>
              <Text style={styles.label}>{label}</Text>
              <Text style={styles.value}>{value}</Text>
            </View>
          </View>
        ))}
      </View>

      <Pressable
        style={styles.requestButton}
        onPress={() =>
          router.push({
            pathname: "/request/[id]",
            params: {
              id: member.id,
            },
          })
        }
      >
        <Ionicons name="calendar-outline" size={20} color={colors.white} />
        <Text style={styles.buttonText}>
          Proposer une séance
        </Text>
      </Pressable>

      <Pressable
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Ionicons name="arrow-back" size={19} color={colors.primary} />
        <Text style={styles.backButtonText}>Retour</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  container: {
    padding: spacing.xl,
    paddingBottom: spacing.xxxl,
  },

  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
    padding: spacing.xxl,
  },

  hero: {
    position: "relative",
    overflow: "hidden",
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: radius.xl,
    padding: spacing.xxl,
    ...shadows.floating,
  },

  heroDecoration: {
    position: "absolute",
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: "rgba(255,255,255,0.06)",
    right: -55,
    top: -70,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.secondary,
    borderWidth: 4,
    borderColor: "rgba(255,255,255,0.25)",
  },

  avatarText: {
    color: colors.white,
    fontSize: 38,
    fontWeight: "bold",
  },

  title: {
    color: colors.white,
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 16,
  },

  activityBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: radius.round,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    marginTop: spacing.sm,
  },

  activity: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 6,
  },

  card: {
    width: "100%",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.xl,
    marginTop: spacing.xl,
    ...shadows.card,
  },

  cardTitle: {
    color: colors.primary,
    fontSize: 19,
    fontWeight: "800",
    marginBottom: spacing.sm,
  },

  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },

  detailIcon: {
    width: 42,
    height: 42,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.primaryLight,
    borderRadius: radius.md,
  },

  detailInformation: {
    flex: 1,
    marginLeft: spacing.md,
  },

  label: {
    color: colors.textMuted,
    fontSize: 14,
  },

  value: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "500",
    marginTop: 3,
  },

  requestButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.secondary,
    borderRadius: radius.round,
    paddingVertical: 14,
    marginTop: spacing.xl,
  },

  backButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radius.round,
    paddingHorizontal: 30,
    paddingVertical: 13,
    marginTop: 15,
  },

  buttonText: {
    color: colors.white,
    fontWeight: "bold",
    marginLeft: spacing.sm,
  },

  backButtonText: {
    color: colors.primary,
    fontWeight: "bold",
    marginLeft: spacing.sm,
  },

  loadingText: {
    color: colors.textMuted,
    fontSize: 16,
    marginTop: 12,
  },

  errorText: {
    color: colors.danger,
    fontSize: 17,
    textAlign: "center",
  },
});
