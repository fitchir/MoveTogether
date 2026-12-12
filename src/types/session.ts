export type SessionStatus =
  | "planned"
  | "completed"
  | "cancelled";

export type TrainingSession = {
  id: string;
  requestId: string;
  relationshipId: string;
  participantIds: string[];
  senderId: string;
  senderName: string;
  receiverId: string;
  receiverName: string;
  activity: string;
  date: string;
  startTime: string;
  endTime: string;
  message: string;
  status: SessionStatus;
};
