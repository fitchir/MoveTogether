import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { Gym, gyms } from "../data/gyms";
import {
  colors,
  radius,
  shadows,
  spacing,
} from "../theme";

type GymWithDistance = Gym & {
  distance?: number;
};

function calculateDistance(
  firstLatitude: number,
  firstLongitude: number,
  secondLatitude: number,
  secondLongitude: number
) {
  const radians = Math.PI / 180;

  const longitudeDifference =
    (secondLongitude - firstLongitude) *
    radians *
    Math.cos(
      ((firstLatitude + secondLatitude) *
        radians) /
        2
    );

  const latitudeDifference =
    (secondLatitude - firstLatitude) * radians;

  return (
    6371 *
    Math.hypot(
      longitudeDifference,
      latitudeDifference
    )
  );
}

export default function ChooseGymScreen() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const [position, setPosition] =
    useState<Location.LocationObjectCoords | null>(
      null
    );

  const [selectedGym, setSelectedGym] =
    useState<Gym | null>(null);

  const [loadingPosition, setLoadingPosition] =
    useState(false);

  const [information, setInformation] = useState(
    "Recherchez une salle par ville ou utilisez votre position."
  );

  const useCurrentPosition = async () => {
    try {
      setLoadingPosition(true);

      setInformation(
        "Recherche de votre position..."
      );

      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (!permission.granted) {
        setInformation(
          "Position refusée. Vous pouvez toujours rechercher une salle par ville."
        );
        return;
      }

      const currentPosition =
        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

      setPosition(currentPosition.coords);

      setInformation(
        "Position obtenue. Les salles sont classées par proximité."
      );
    } catch (error) {
      console.error(error);

      setInformation(
        "Impossible d’obtenir votre position. Recherchez une salle manuellement."
      );
    } finally {
      setLoadingPosition(false);
    }
  };

  const displayedGyms = useMemo((): GymWithDistance[] => {
    const normalizedSearch = search
      .trim()
      .toLowerCase();

    const filteredGyms = gyms.filter(
      (gym) =>
        gym.name
          .toLowerCase()
          .includes(normalizedSearch) ||
        gym.city
          .toLowerCase()
          .includes(normalizedSearch) ||
        gym.address
          .toLowerCase()
          .includes(normalizedSearch)
    );

    if (!position) {
      return filteredGyms;
    }

    return filteredGyms
      .map((gym) => ({
        ...gym,
        distance: calculateDistance(
          position.latitude,
          position.longitude,
          gym.latitude,
          gym.longitude
        ),
      }))
      .sort(
        (firstGym, secondGym) =>
          (firstGym.distance ?? 0) -
          (secondGym.distance ?? 0)
      );
  }, [position, search]);

  const confirmGym = (gym: Gym) => {
    setSelectedGym(gym);

    setInformation(
      `${gym.name} a été sélectionnée.`
    );
  };

  const validateGym = () => {
    if (!selectedGym) {
      setInformation(
        "Choisissez une salle avant de continuer."
      );
      return;
    }

    router.replace({
      pathname: "/(tabs)/profil",
      params: {
        gym: selectedGym.name,
      },
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.introduction}>
        <Ionicons
          name="location-outline"
          size={34}
          color={colors.secondary}
        />

        <View style={styles.introductionText}>
          <Text style={styles.title}>
            Choisir une salle
          </Text>

          <Text style={styles.subtitle}>
            Recherchez une salle ou utilisez votre
            position.
          </Text>
        </View>
      </View>

      <TextInput
        style={styles.input}
        value={search}
        onChangeText={setSearch}
        placeholder="Ville ou nom de la salle"
        placeholderTextColor={colors.placeholder}
        autoCapitalize="words"
      />

      <Pressable
        style={[
          styles.positionButton,
          loadingPosition &&
            styles.disabledButton,
        ]}
        onPress={useCurrentPosition}
        disabled={loadingPosition}
      >
        {loadingPosition ? (
          <ActivityIndicator color={colors.white} />
        ) : (
          <>
            <Ionicons
              name="navigate-outline"
              size={20}
              color={colors.white}
            />

            <Text style={styles.positionButtonText}>
              Utiliser ma position
            </Text>
          </>
        )}
      </Pressable>

      <View style={styles.informationContainer}>
        <Ionicons
          name="information-circle-outline"
          size={21}
          color={colors.primary}
        />

        <Text style={styles.informationText}>
          {information}
        </Text>
      </View>

      {position && (
        <View style={styles.coordinates}>
          <Text style={styles.coordinateText}>
            Latitude :{" "}
            {position.latitude.toFixed(5)}
          </Text>

          <Text style={styles.coordinateText}>
            Longitude :{" "}
            {position.longitude.toFixed(5)}
          </Text>

          <Text style={styles.coordinateText}>
            Précision :{" "}
            {Math.round(position.accuracy ?? 0)} m
          </Text>
        </View>
      )}

      {selectedGym && (
        <Pressable
          style={styles.validateButton}
          onPress={validateGym}
        >
          <Ionicons
            name="checkmark-circle-outline"
            size={21}
            color={colors.white}
          />

          <Text style={styles.validateButtonText}>
            Valider {selectedGym.name}
          </Text>
        </Pressable>
      )}

      <Text style={styles.sectionTitle}>
        Salles disponibles
      </Text>

      <FlatList
        data={displayedGyms}
        keyExtractor={(gym) => gym.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name="search-outline"
              size={42}
              color={colors.textMuted}
            />

            <Text style={styles.emptyText}>
              Aucune salle ne correspond à votre
              recherche.
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const isSelected =
            selectedGym?.id === item.id;

          return (
            <View
              style={[
                styles.gymCard,
                isSelected &&
                  styles.selectedGymCard,
              ]}
            >
              <View style={styles.gymHeader}>
                <View style={styles.gymIcon}>
                  <Ionicons
                    name="barbell-outline"
                    size={23}
                    color={colors.secondary}
                  />
                </View>

                <View style={styles.gymInformation}>
                  <Text style={styles.gymName}>
                    {item.name}
                  </Text>

                  <Text style={styles.gymCity}>
                    {item.city}
                  </Text>
                </View>

                {isSelected && (
                  <Ionicons
                    name="checkmark-circle"
                    size={27}
                    color={colors.secondary}
                  />
                )}
              </View>

              <Text style={styles.gymAddress}>
                {item.address}
              </Text>

              {item.distance !== undefined && (
                <Text style={styles.distance}>
                  {item.distance.toFixed(1)} km à vol
                  d’oiseau
                </Text>
              )}

              <Pressable
                style={[
                  styles.selectButton,
                  isSelected &&
                    styles.selectedButton,
                ]}
                onPress={() => confirmGym(item)}
              >
                <Text style={styles.selectButtonText}>
                  {isSelected
                    ? "Salle sélectionnée"
                    : "Choisir cette salle"}
                </Text>
              </Pressable>
            </View>
          );
        }}
      />

      {Platform.OS === "web" && (
        <Text style={styles.webInformation}>
          Sur le Web, la position dépend des
          autorisations du navigateur.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },

  introduction: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: radius.xl,
    padding: spacing.xl,
    marginBottom: spacing.xl,
    ...shadows.floating,
  },

  introductionText: {
    flex: 1,
    marginLeft: 12,
  },

  title: {
    color: colors.white,
    fontSize: 27,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#DDEAF7",
    fontSize: 15,
    lineHeight: 21,
    marginTop: 4,
  },

  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: 15,
    paddingVertical: 13,
    color: colors.text,
    fontSize: 16,
    marginBottom: 12,
    ...shadows.card,
  },

  positionButton: {
    minHeight: 50,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    gap: 8,
  },

  disabledButton: {
    opacity: 0.6,
  },

  positionButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
  },

  informationContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: colors.primaryLight,
    borderRadius: radius.md,
    padding: 12,
    marginTop: 14,
  },

  informationText: {
    flex: 1,
    color: colors.primary,
    lineHeight: 20,
    marginLeft: 8,
  },

  coordinates: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: 12,
    marginTop: 12,
  },

  coordinateText: {
    color: colors.textMuted,
    fontSize: 14,
    marginVertical: 2,
  },

  sectionTitle: {
    color: colors.primary,
    fontSize: 19,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 12,
  },

  list: {
    paddingBottom: 35,
  },

  gymCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: 16,
    marginBottom: 13,
    ...shadows.card,
  },

  selectedGymCard: {
    borderWidth: 2,
    borderColor: colors.secondary,
  },

  gymHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  gymIcon: {
    width: 45,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.secondaryLight,
    borderRadius: 23,
  },

  gymInformation: {
    flex: 1,
    marginLeft: 12,
  },

  gymName: {
    color: colors.primary,
    fontSize: 17,
    fontWeight: "bold",
  },

  gymCity: {
    color: colors.textMuted,
    marginTop: 3,
  },

  gymAddress: {
    color: colors.textMuted,
    marginTop: 13,
  },

  distance: {
    color: colors.secondaryDark,
    fontWeight: "600",
    marginTop: 7,
  },

  selectButton: {
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: radius.round,
    paddingVertical: 11,
    marginTop: 14,
  },

  selectedButton: {
    backgroundColor: colors.secondary,
  },

  selectButtonText: {
    color: colors.white,
    fontWeight: "bold",
  },

  emptyContainer: {
    alignItems: "center",
    paddingVertical: 40,
  },

  emptyText: {
    color: colors.textMuted,
    textAlign: "center",
    marginTop: 10,
  },

  webInformation: {
    color: colors.textMuted,
    fontSize: 12,
    textAlign: "center",
    paddingBottom: 8,
  },

  validateButton: {
    minHeight: 50,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    backgroundColor: colors.secondary,
    borderRadius: radius.lg,
    marginTop: 14,
  },

  validateButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
  },
});
