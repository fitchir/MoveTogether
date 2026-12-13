import {
    doc,
    getDoc,
    serverTimestamp,
    setDoc,
} from "firebase/firestore";

import { db } from "./firebase";

export type ProfileData = {
  firstname: string;
  email: string;
  photoUrl: string;
  city: string;
  activity: string;
  sports: string[];
  level: string;
  goal: string;
  availability: string;
  gym: string;
};

export async function saveUserProfile(
  userId: string,
  profile: ProfileData
) {
  const profileReference = doc(db, "users", userId);
  const existingProfile = await getDoc(profileReference);

  await setDoc(
    profileReference,
    {
      ...profile,

      updatedAt: serverTimestamp(),

      ...(existingProfile.exists()
        ? {}
        : {
            createdAt: serverTimestamp(),
          }),
    },
    {
      merge: true,
    }
  );
}

export async function getUserProfile(
  userId: string
): Promise<ProfileData | null> {
  const profileReference = doc(db, "users", userId);
  const profileSnapshot = await getDoc(profileReference);

  if (!profileSnapshot.exists()) {
    return null;
  }

  const data = profileSnapshot.data();
  const activity =
    typeof data.activity === "string"
      ? data.activity
      : "";

  return {
    firstname:
      typeof data.firstname === "string"
        ? data.firstname
        : "",
    email:
      typeof data.email === "string"
        ? data.email
        : "",
    photoUrl:
      typeof data.photoUrl === "string"
        ? data.photoUrl
        : "",
    city:
      typeof data.city === "string"
        ? data.city
        : "",
    activity,
    sports: Array.isArray(data.sports)
      ? data.sports.filter(
          (sport): sport is string =>
            typeof sport === "string"
        )
      : activity
        ? [activity]
        : [],
    level:
      typeof data.level === "string"
        ? data.level
        : "",
    goal:
      typeof data.goal === "string"
        ? data.goal
        : "",
    availability:
      typeof data.availability === "string"
        ? data.availability
        : "",
    gym:
      typeof data.gym === "string"
        ? data.gym
        : "",
  };
}
