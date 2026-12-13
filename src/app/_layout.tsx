import * as Notifications from "expo-notifications";
import {
  router,
  Stack,
} from "expo-router";
import {
  useEffect,
  useState,
} from "react";
import { Platform } from "react-native";

import {
  AuthProvider,
  useAuth,
} from "../contexts/AuthContext";
import { RequestsProvider } from "../contexts/RequestsContext";
import { SessionsProvider } from "../contexts/SessionsContext";

type NotificationData = {
  sessionId?: unknown;
  type?: unknown;
};

function AppNavigator() {
  const { user, loading } = useAuth();

  const [pendingSessionId, setPendingSessionId] =
    useState<string | null>(null);

  /*
   * Récupère l’identifiant de la séance contenu
   * dans la notification.
   */
  const handleNotificationData = (
    data: NotificationData | undefined
  ) => {
    if (
      data?.type !== "session-reminder" ||
      typeof data.sessionId !== "string" ||
      data.sessionId.trim() === ""
    ) {
      return;
    }

    setPendingSessionId(data.sessionId);
  };

  useEffect(() => {
    /*
     * expo-notifications ne permet pas de lire
     * les réponses aux notifications sur le Web.
     */
    if (Platform.OS === "web") {
      return;
    }

    let isMounted = true;

    const checkLastNotification = async () => {
      try {
        const response =
          await Notifications
            .getLastNotificationResponseAsync();

        if (!isMounted || !response) {
          return;
        }

        const data =
          response.notification.request.content
            .data as NotificationData;

        handleNotificationData(data);
      } catch (error) {
        console.error(
          "Impossible de lire la notification :",
          error
        );
      }
    };

    checkLastNotification();

    const subscription =
      Notifications
        .addNotificationResponseReceivedListener(
          (response) => {
            const data =
              response.notification.request.content
                .data as NotificationData;

            handleNotificationData(data);
          }
        );

    return () => {
      isMounted = false;
      subscription.remove();
    };
  }, []);

  /*
   * Attend la restauration de la connexion Firebase
   * avant d’ouvrir la séance.
   */
  useEffect(() => {
    if (
      loading ||
      !user ||
      !pendingSessionId
    ) {
      return;
    }

    const sessionId = pendingSessionId;

    setPendingSessionId(null);

    router.push({
      pathname: "/session/[id]",
      params: {
        id: sessionId,
      },
    });

    /*
     * Cette méthode n’existe pas sur le Web.
     */
    if (Platform.OS !== "web") {
      Notifications
        .clearLastNotificationResponseAsync()
        .catch((error) => {
          console.warn(
            "La notification n’a pas pu être effacée :",
            error
          );
        });
    }
  }, [
    loading,
    user,
    pendingSessionId,
  ]);

  return (
    <RequestsProvider>
      <SessionsProvider>
        <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="login" />

        <Stack.Screen name="register" />

        <Stack.Screen name="(tabs)" />

        <Stack.Screen
          name="member/[id]"
          options={{
            headerShown: true,
            title: "Profil du membre",
            headerStyle: {
              backgroundColor: "#12355B",
            },
            headerTintColor: "#FFFFFF",
          }}
        />

        <Stack.Screen
          name="request/[id]"
          options={{
            headerShown: true,
            title: "Proposer une séance",
            headerStyle: {
              backgroundColor: "#12355B",
            },
            headerTintColor: "#FFFFFF",
          }}
        />

        <Stack.Screen
          name="chat/[id]"
          options={{
            headerShown: true,
            title: "Conversation",
            headerStyle: {
              backgroundColor: "#12355B",
            },
            headerTintColor: "#FFFFFF",
          }}
        />

        <Stack.Screen
          name="session/[id]"
          options={{
            headerShown: true,
            title: "Détails de la séance",
            headerStyle: {
              backgroundColor: "#12355B",
            },
            headerTintColor: "#FFFFFF",
          }}
        />
        </Stack>
      </SessionsProvider>
    </RequestsProvider>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}
