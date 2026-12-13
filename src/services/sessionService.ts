import {
  collection,
  DocumentData,
  onSnapshot,
  query,
  QuerySnapshot,
  where,
} from "firebase/firestore";

import {
  SessionStatus,
  TrainingSession,
} from "../types/session";
import { db } from "./firebase";

function convertSessions(
  snapshot: QuerySnapshot<DocumentData>
): TrainingSession[] {
  return snapshot.docs.map((sessionDocument) => {
    const data = sessionDocument.data();

    return {
      id: sessionDocument.id,
      requestId: data.requestId ?? sessionDocument.id,
      relationshipId: data.relationshipId ?? "",
      participantIds: Array.isArray(data.participantIds)
        ? data.participantIds
        : [],
      senderId: data.senderId ?? "",
      senderName: data.senderName ?? "Utilisateur",
      receiverId: data.receiverId ?? "",
      receiverName:
        data.receiverName ?? "Utilisateur",
      activity: data.activity ?? "",
      date: data.date ?? "",
      startTime: data.startTime ?? "",
      endTime: data.endTime ?? "",
      message: data.message ?? "",
      status: (data.status ?? "planned") as SessionStatus,
    };
  });
}

export function subscribeToSessions(
  userId: string,
  callback: (sessions: TrainingSession[]) => void,
  onError: (error: Error) => void
) {
  const sessionsQuery = query(
    collection(db, "sessions"),
    where("participantIds", "array-contains", userId)
  );

  return onSnapshot(
    sessionsQuery,
    (snapshot) => callback(convertSessions(snapshot)),
    onError
  );
}
