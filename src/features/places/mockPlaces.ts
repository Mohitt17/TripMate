export type PlaceCategory =
  | 'Hotels'
  | 'Restaurants'
  | 'Cafes'
  | 'Attractions'
  | 'Parks'
  | 'Museums';

export type Place = {
  id: string;
  name: string;
  category: PlaceCategory;
  location: string;
  icon: string;
  imageColor: string;
};

export const categories = [
  'All',
  'Hotels',
  'Restaurants',
  'Cafes',
  'Attractions',
  'Parks',
  'Museums',
] as const;

export type Category = (typeof categories)[number];

export const mockPlaces: Place[] = [
  {
    id: 'place-001',
    name: 'The Grand Heritage',
    category: 'Hotels',
    location: 'Jaipur, Rajasthan',
    icon: '🏨',
    imageColor: '#E8DCCB',
  },
  {
    id: 'place-002',
    name: 'Spice Garden',
    category: 'Restaurants',
    location: 'Jaipur, Rajasthan',
    icon: '🍽️',
    imageColor: '#F4D9C6',
  },
  {
    id: 'place-003',
    name: 'Brew & Bean',
    category: 'Cafes',
    location: 'Civil Lines, Jaipur',
    icon: '☕',
    imageColor: '#E6D5C5',
  },
  {
    id: 'place-004',
    name: 'Amber Fort',
    category: 'Attractions',
    location: 'Amer, Jaipur',
    icon: '🏰',
    imageColor: '#E9D1A8',
  },
  {
    id: 'place-005',
    name: 'Central Park',
    category: 'Parks',
    location: 'Jaipur, Rajasthan',
    icon: '🌳',
    imageColor: '#D5E5D1',
  },
  {
    id: 'place-006',
    name: 'Albert Hall Museum',
    category: 'Museums',
    location: 'Ram Niwas Garden, Jaipur',
    icon: '🏛️',
    imageColor: '#D9DCE8',
  },
  {
    id: 'place-007',
    name: 'Lakeview Retreat',
    category: 'Hotels',
    location: 'Udaipur, Rajasthan',
    icon: '🏨',
    imageColor: '#D1E4E8',
  },
  {
    id: 'place-008',
    name: 'The Royal Kitchen',
    category: 'Restaurants',
    location: 'Udaipur, Rajasthan',
    icon: '🍴',
    imageColor: '#F0D9C9',
  },
  {
    id: 'place-009',
    name: 'Mountain Brew',
    category: 'Cafes',
    location: 'Manali, Himachal Pradesh',
    icon: '☕',
    imageColor: '#D9E5D7',
  },
  {
    id: 'place-010',
    name: 'City Palace',
    category: 'Attractions',
    location: 'Udaipur, Rajasthan',
    icon: '🏰',
    imageColor: '#E8D9BC',
  },
  {
    id: 'place-011',
    name: 'Sukhna Lake Park',
    category: 'Parks',
    location: 'Chandigarh',
    icon: '🌲',
    imageColor: '#D5E8DF',
  },
  {
    id: 'place-012',
    name: 'National Museum',
    category: 'Museums',
    location: 'New Delhi',
    icon: '🏛️',
    imageColor: '#DFD9E8',
  },
];