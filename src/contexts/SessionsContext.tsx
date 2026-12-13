import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import { subscribeToSessions } from "../services/sessionService";
import { TrainingSession } from "../types/session";
import { useAuth } from "./AuthContext";

type SessionsContextValue = {
  sessions: TrainingSession[];
  loading: boolean;
  error: string;
};

const SessionsContext =
  createContext<SessionsContextValue | undefined>(
    undefined
  );

export function SessionsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { user } = useAuth();
  const [sessions, setSessions] = useState<
    TrainingSession[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      setSessions([]);
      setLoading(false);
      setError("");
      return;
    }

    setLoading(true);
    setError("");

    return subscribeToSessions(
      user.uid,
      (newSessions) => {
        setSessions(newSessions);
        setLoading(false);
      },
      (subscriptionError) => {
        console.error(subscriptionError);
        setError(
          "Impossible de charger les séances."
        );
        setLoading(false);
      }
    );
  }, [user]);

  return (
    <SessionsContext.Provider
      value={{ sessions, loading, error }}
    >
      {children}
    </SessionsContext.Provider>
  );
}

export function useSessions() {
  const context = useContext(SessionsContext);

  if (!context) {
    throw new Error(
      "useSessions doit être utilisé dans SessionsProvider"
    );
  }

  return context;
}
