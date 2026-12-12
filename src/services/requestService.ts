import {
    addDoc,
    collection,
    doc,
    DocumentData,
    onSnapshot,
    query,
    QuerySnapshot,
    serverTimestamp,
    writeBatch,
    where,
} from "firebase/firestore";

import {
    RequestStatus,
    TrainingRequest,
} from "../types/trainingRequest";
import { db } from "./firebase";

type RequestWithoutId = Omit<
  TrainingRequest,
  "id"
>;

export async function createTrainingRequest(
  request: RequestWithoutId
) {
  await addDoc(collection(db, "requests"), {
    ...request,
    createdAt: serverTimestamp(),
  });
}

export async function changeRequestStatus(
  request: TrainingRequest,
  status: RequestStatus
) {
  const batch = writeBatch(db);

  const requestReference = doc(
    db,
    "requests",
    request.id
  );

  batch.update(requestReference, { status });

  if (status === "accepted") {
    const participantIds = [
      request.senderId,
      request.receiverId,
    ].sort();

    const relationshipId =
      participantIds.join("_");

    const relationshipReference = doc(
      db,
      "relationships",
      relationshipId
    );

    const sessionReference = doc(
      db,
      "sessions",
      request.id
    );

    batch.set(
      relationshipReference,
      {
        participantIds,
        latestRequestId: request.id,
        updatedAt: serverTimestamp(),
        createdAt: serverTimestamp(),
      },
      { merge: true }
    );

    batch.set(sessionReference, {
      requestId: request.id,
      relationshipId,
      participantIds,
      senderId: request.senderId,
      senderName: request.senderName,
      receiverId: request.receiverId,
      receiverName: request.receiverName,
      activity: request.activity,
      date: request.date,
      startTime: request.startTime,
      endTime: request.endTime,
      message: request.message,
      status: "planned",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  await batch.commit();
}

function convertSnapshot(
  snapshot: QuerySnapshot<DocumentData>
): TrainingRequest[] {
  return snapshot.docs.map((requestDocument) => {
    const data = requestDocument.data();

    return {
      id: requestDocument.id,
      senderId: data.senderId,
      senderName: data.senderName,
      receiverId: data.receiverId,
      receiverName: data.receiverName,
      activity: data.activity,
      date: data.date,
      startTime: data.startTime,
      endTime: data.endTime,
      message: data.message ?? "",
      status: data.status,
    };
  });
}

export function subscribeToSentRequests(
  userId: string,
  callback: (requests: TrainingRequest[]) => void,
  onError: (error: Error) => void
) {
  const requestQuery = query(
    collection(db, "requests"),
    where("senderId", "==", userId)
  );

  return onSnapshot(
    requestQuery,
    (snapshot) => callback(convertSnapshot(snapshot)),
    onError
  );
}

export function subscribeToReceivedRequests(
  userId: string,
  callback: (requests: TrainingRequest[]) => void,
  onError: (error: Error) => void
) {
  const requestQuery = query(
    collection(db, "requests"),
    where("receiverId", "==", userId)
  );

  return onSnapshot(
    requestQuery,
    (snapshot) => callback(convertSnapshot(snapshot)),
    onError
  );
}
