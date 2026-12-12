import { Member } from "../types/member";

export const members: Member[] = [
  {
    id: "1",
    name: "Sami",
    city: "Guyancourt",
    activity: "Musculation",
    sports: ["Musculation", "Cardio"],
    level: "Intermédiaire",
    availability: "Demain à 18 h",
    gym: "Campus Gym SQY",
    goal: "Progresser régulièrement avec un partenaire",
  },
  {
    id: "2",
    name: "Amine",
    city: "Versailles",
    activity: "Remise en forme",
    sports: ["Remise en forme", "Fitness"],
    level: "Débutant",
    availability: "Samedi à 10 h",
    gym: "Campus Gym SQY",
    goal: "Reprendre une activité à un rythme modéré",
  },
  {
    id: "3",
    name: "Lina",
    city: "Montigny-le-Bretonneux",
    activity: "Cardio",
    sports: ["Cardio", "Course"],
    level: "Confirmé",
    availability: "Dimanche à 15 h",
    gym: "Campus Gym SQY",
    goal: "Partager des séances dynamiques et régulières",
  },
];
