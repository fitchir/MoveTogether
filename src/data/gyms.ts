export type Gym = {
  id: string;
  name: string;
  city: string;
  address: string;
  latitude: number;
  longitude: number;
};

export const gyms: Gym[] = [
  {
    id: "1",
    name: "Campus Gym SQY",
    city: "Guyancourt",
    address: "Saint-Quentin-en-Yvelines",
    latitude: 48.77,
    longitude: 2.08,
  },
  {
    id: "2",
    name: "Move Fitness Paris",
    city: "Paris",
    address: "Centre de Paris",
    latitude: 48.86,
    longitude: 2.35,
  },
  {
    id: "3",
    name: "Fitness Boulogne",
    city: "Boulogne-Billancourt",
    address: "Boulogne-Billancourt",
    latitude: 48.8352,
    longitude: 2.2411,
  },
];

