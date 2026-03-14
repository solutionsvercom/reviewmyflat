export interface Colony {
  id: string;
  name: string;
  city: string;
  area: string;
  type: string;
  overallRating: number;
  totalReviews: number;
  priceRange: string;
  bhkTypes: string[];
  image: string;
  featured?: boolean;
  ratings: {
    construction: number;
    maintenance: number;
    amenities: number;
    security: number;
    utilities: number;
    connectivity: number;
    valueForMoney: number;
    neighbourhood: number;
    womenSafety: number;
    familyFriendly: number;
  };
  scorecard: {
    connectivity: number;
    safety: number;
    nearbySchools: number;
    nearbyHospitals: number;
    publicTransport: number;
    dailyNeeds: number;
    parksSpaces: number;
    pollutionLevel: number;
  };
  pricePerSqft: number;
  rentalTrend: Array<{ month: string; price: number }>;
  demandLevel: 'High' | 'Medium' | 'Low';
  investmentScore: number;
  amenitiesList: string[];
  isPetFriendly: boolean;
  nearMetro: boolean;
  gatedSociety: boolean;
}

export interface Review {
  id: string;
  colonyId: string;
  userName: string;
  userType: 'Owner' | 'Tenant' | 'Visitor';
  verified: boolean;
  rating: number;
  title: string;
  content: string;
  pros: string[];
  cons: string[];
  images: string[];
  videos?: string[];
  date: string;
  helpful: number;
  categoryRatings: {
    construction: number;
    maintenance: number;
    amenities: number;
    security: number;
    utilities: number;
    connectivity: number;
    valueForMoney: number;
    neighbourhood: number;
    womenSafety: number;
    familyFriendly: number;
  };
}

export interface Question {
  id: string;
  colonyId: string;
  userName: string;
  question: string;
  date: string;
  upvotes: number;
  answers: Answer[];
}

export interface Answer {
  id: string;
  userName: string;
  answer: string;
  date: string;
  upvotes: number;
  isBest: boolean;
  verified: boolean;
}

export const mockColonies: Colony[] = [
  {
    id: '1',
    name: 'DLF Phase 3',
    city: 'Gurgaon',
    area: 'Sector 24',
    type: 'Gated Community',
    overallRating: 4.5,
    totalReviews: 248,
    priceRange: '₹80L - ₹2.5Cr',
    bhkTypes: ['2BHK', '3BHK', '4BHK'],
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    featured: true,
    ratings: {
      construction: 4.6,
      maintenance: 4.4,
      amenities: 4.7,
      security: 4.8,
      utilities: 4.3,
      connectivity: 4.5,
      valueForMoney: 4.2,
      neighbourhood: 4.6,
      womenSafety: 4.7,
      familyFriendly: 4.8,
    },
    scorecard: {
      connectivity: 92,
      safety: 95,
      nearbySchools: 88,
      nearbyHospitals: 90,
      publicTransport: 85,
      dailyNeeds: 94,
      parksSpaces: 87,
      pollutionLevel: 65,
    },
    pricePerSqft: 8500,
    rentalTrend: [
      { month: 'Aug', price: 35000 },
      { month: 'Sep', price: 36000 },
      { month: 'Oct', price: 37000 },
      { month: 'Nov', price: 38000 },
      { month: 'Dec', price: 39000 },
      { month: 'Jan', price: 40000 },
    ],
    demandLevel: 'High',
    investmentScore: 8.5,
    amenitiesList: ['Swimming Pool', 'Gym', 'Kids Play Area', 'Club House', 'Parks', 'Power Backup', '24/7 Security'],
    isPetFriendly: true,
    nearMetro: true,
    gatedSociety: true,
  },
  {
    id: '2',
    name: 'Prestige Lakeside Habitat',
    city: 'Bangalore',
    area: 'Varthur',
    type: 'Apartment Complex',
    overallRating: 4.3,
    totalReviews: 187,
    priceRange: '₹60L - ₹1.8Cr',
    bhkTypes: ['2BHK', '3BHK'],
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    featured: true,
    ratings: {
      construction: 4.5,
      maintenance: 4.2,
      amenities: 4.4,
      security: 4.3,
      utilities: 4.1,
      connectivity: 4.0,
      valueForMoney: 4.3,
      neighbourhood: 4.4,
      womenSafety: 4.5,
      familyFriendly: 4.6,
    },
    scorecard: {
      connectivity: 78,
      safety: 88,
      nearbySchools: 85,
      nearbyHospitals: 82,
      publicTransport: 75,
      dailyNeeds: 90,
      parksSpaces: 92,
      pollutionLevel: 58,
    },
    pricePerSqft: 6200,
    rentalTrend: [
      { month: 'Aug', price: 28000 },
      { month: 'Sep', price: 28500 },
      { month: 'Oct', price: 29000 },
      { month: 'Nov', price: 30000 },
      { month: 'Dec', price: 31000 },
      { month: 'Jan', price: 32000 },
    ],
    demandLevel: 'High',
    investmentScore: 7.8,
    amenitiesList: ['Swimming Pool', 'Gym', 'Jogging Track', 'Basketball Court', 'Community Hall', 'Power Backup'],
    isPetFriendly: true,
    nearMetro: false,
    gatedSociety: true,
  },
  {
    id: '3',
    name: 'Hiranandani Estate',
    city: 'Mumbai',
    area: 'Thane',
    type: 'Township',
    overallRating: 4.6,
    totalReviews: 312,
    priceRange: '₹95L - ₹3.2Cr',
    bhkTypes: ['2BHK', '3BHK', '4BHK', '5BHK'],
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
    featured: true,
    ratings: {
      construction: 4.7,
      maintenance: 4.6,
      amenities: 4.8,
      security: 4.9,
      utilities: 4.5,
      connectivity: 4.4,
      valueForMoney: 4.3,
      neighbourhood: 4.7,
      womenSafety: 4.8,
      familyFriendly: 4.9,
    },
    scorecard: {
      connectivity: 88,
      safety: 96,
      nearbySchools: 94,
      nearbyHospitals: 92,
      publicTransport: 90,
      dailyNeeds: 96,
      parksSpaces: 95,
      pollutionLevel: 62,
    },
    pricePerSqft: 11500,
    rentalTrend: [
      { month: 'Aug', price: 45000 },
      { month: 'Sep', price: 46000 },
      { month: 'Oct', price: 47000 },
      { month: 'Nov', price: 48500 },
      { month: 'Dec', price: 50000 },
      { month: 'Jan', price: 52000 },
    ],
    demandLevel: 'High',
    investmentScore: 9.2,
    amenitiesList: ['Swimming Pool', 'Multiple Gyms', 'Sports Complex', 'Shopping Complex', 'School', 'Hospital', 'Parks', 'Club House'],
    isPetFriendly: true,
    nearMetro: true,
    gatedSociety: true,
  },
  {
    id: '4',
    name: 'Godrej Meridien',
    city: 'Bangalore',
    area: 'Sector 106',
    type: 'Residential Complex',
    overallRating: 4.1,
    totalReviews: 145,
    priceRange: '₹55L - ₹1.5Cr',
    bhkTypes: ['2BHK', '3BHK'],
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80',
    ratings: {
      construction: 4.2,
      maintenance: 4.0,
      amenities: 4.1,
      security: 4.2,
      utilities: 4.0,
      connectivity: 3.9,
      valueForMoney: 4.3,
      neighbourhood: 4.1,
      womenSafety: 4.3,
      familyFriendly: 4.4,
    },
    scorecard: {
      connectivity: 72,
      safety: 84,
      nearbySchools: 78,
      nearbyHospitals: 75,
      publicTransport: 70,
      dailyNeeds: 82,
      parksSpaces: 80,
      pollutionLevel: 55,
    },
    pricePerSqft: 5800,
    rentalTrend: [
      { month: 'Aug', price: 22000 },
      { month: 'Sep', price: 22500 },
      { month: 'Oct', price: 23000 },
      { month: 'Nov', price: 23500 },
      { month: 'Dec', price: 24000 },
      { month: 'Jan', price: 25000 },
    ],
    demandLevel: 'Medium',
    investmentScore: 7.2,
    amenitiesList: ['Gym', 'Kids Play Area', 'Club House', 'Parking', 'Power Backup'],
    isPetFriendly: false,
    nearMetro: false,
    gatedSociety: true,
  },
  {
    id: '5',
    name: 'Purvanchal Royal Park',
    city: 'Noida',
    area: 'Sector 137',
    type: 'Gated Community',
    overallRating: 4.4,
    totalReviews: 203,
    priceRange: '₹65L - ₹2Cr',
    bhkTypes: ['2BHK', '3BHK', '4BHK'],
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    ratings: {
      construction: 4.4,
      maintenance: 4.3,
      amenities: 4.5,
      security: 4.6,
      utilities: 4.2,
      connectivity: 4.3,
      valueForMoney: 4.4,
      neighbourhood: 4.5,
      womenSafety: 4.6,
      familyFriendly: 4.7,
    },
    scorecard: {
      connectivity: 86,
      safety: 90,
      nearbySchools: 88,
      nearbyHospitals: 85,
      publicTransport: 82,
      dailyNeeds: 89,
      parksSpaces: 91,
      pollutionLevel: 60,
    },
    pricePerSqft: 7200,
    rentalTrend: [
      { month: 'Aug', price: 30000 },
      { month: 'Sep', price: 31000 },
      { month: 'Oct', price: 32000 },
      { month: 'Nov', price: 33000 },
      { month: 'Dec', price: 34000 },
      { month: 'Jan', price: 35000 },
    ],
    demandLevel: 'High',
    investmentScore: 8.1,
    amenitiesList: ['Swimming Pool', 'Gym', 'Tennis Court', 'Kids Play Area', 'Amphitheatre', 'Security'],
    isPetFriendly: true,
    nearMetro: true,
    gatedSociety: true,
  },
  {
    id: '6',
    name: 'Sobha Dream Acres',
    city: 'Bangalore',
    area: 'Varthur Road',
    type: 'Apartment Complex',
    overallRating: 4.2,
    totalReviews: 167,
    priceRange: '₹70L - ₹2.2Cr',
    bhkTypes: ['2BHK', '3BHK', '4BHK'],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    ratings: {
      construction: 4.3,
      maintenance: 4.1,
      amenities: 4.2,
      security: 4.3,
      utilities: 4.0,
      connectivity: 3.8,
      valueForMoney: 4.2,
      neighbourhood: 4.3,
      womenSafety: 4.4,
      familyFriendly: 4.5,
    },
    scorecard: {
      connectivity: 74,
      safety: 86,
      nearbySchools: 82,
      nearbyHospitals: 80,
      publicTransport: 72,
      dailyNeeds: 85,
      parksSpaces: 88,
      pollutionLevel: 57,
    },
    pricePerSqft: 6800,
    rentalTrend: [
      { month: 'Aug', price: 26000 },
      { month: 'Sep', price: 27000 },
      { month: 'Oct', price: 27500 },
      { month: 'Nov', price: 28000 },
      { month: 'Dec', price: 29000 },
      { month: 'Jan', price: 30000 },
    ],
    demandLevel: 'Medium',
    investmentScore: 7.5,
    amenitiesList: ['Swimming Pool', 'Gym', 'Badminton Court', 'Jogging Track', 'Library', 'Club House'],
    isPetFriendly: true,
    nearMetro: false,
    gatedSociety: true,
  },
];

export const mockReviews: Review[] = [
  {
    id: 'r1',
    colonyId: '1',
    userName: 'Rajesh Kumar',
    userType: 'Tenant',
    verified: true,
    rating: 4.5,
    title: 'Excellent society with great amenities',
    content: 'Living in DLF Phase 3 for the past 2 years has been a wonderful experience. The society is well-maintained, security is top-notch, and the location is perfect with everything nearby. The only downside is the high maintenance cost.',
    pros: ['Great location', 'Excellent security', 'Well maintained', 'Good amenities'],
    cons: ['High maintenance', 'Traffic during peak hours'],
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=400&q=80'
    ],
    date: '2026-01-15',
    helpful: 24,
    categoryRatings: {
      construction: 4.5,
      maintenance: 4.3,
      amenities: 4.7,
      security: 4.8,
      utilities: 4.2,
      connectivity: 4.6,
      valueForMoney: 4.0,
      neighbourhood: 4.5,
      womenSafety: 4.7,
      familyFriendly: 4.8,
    }
  },
  {
    id: 'r2',
    colonyId: '1',
    userName: 'Priya Sharma',
    userType: 'Owner',
    verified: true,
    rating: 4.8,
    title: 'Perfect for families',
    content: 'We moved here 5 years ago and it has been the best decision. The neighbourhood is very friendly, kids have plenty of space to play, and women safety is excellent. Highly recommended for families.',
    pros: ['Family friendly', 'Safe for women', 'Good schools nearby', 'Active community'],
    cons: ['Expensive'],
    images: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&q=80'
    ],
    date: '2026-01-10',
    helpful: 31,
    categoryRatings: {
      construction: 4.7,
      maintenance: 4.5,
      amenities: 4.8,
      security: 4.9,
      utilities: 4.4,
      connectivity: 4.5,
      valueForMoney: 4.3,
      neighbourhood: 4.8,
      womenSafety: 4.9,
      familyFriendly: 4.9,
    }
  },
  {
    id: 'r3',
    colonyId: '2',
    userName: 'Amit Patel',
    userType: 'Tenant',
    verified: false,
    rating: 4.0,
    title: 'Good value for money',
    content: 'Decent apartment complex with good facilities. The lake view is beautiful and the amenities are well-maintained. However, the traffic situation on Varthur road can be challenging.',
    pros: ['Lake view', 'Good amenities', 'Affordable', 'Spacious apartments'],
    cons: ['Traffic congestion', 'Far from metro'],
    images: [],
    date: '2026-01-20',
    helpful: 12,
    categoryRatings: {
      construction: 4.0,
      maintenance: 4.0,
      amenities: 4.2,
      security: 4.1,
      utilities: 3.9,
      connectivity: 3.5,
      valueForMoney: 4.4,
      neighbourhood: 4.2,
      womenSafety: 4.3,
      familyFriendly: 4.4,
    }
  },
];

export const mockQuestions: Question[] = [
  {
    id: 'q1',
    colonyId: '1',
    userName: 'Neha Gupta',
    question: 'Is parking space adequate in DLF Phase 3?',
    date: '2026-02-01',
    upvotes: 15,
    answers: [
      {
        id: 'a1',
        userName: 'Vikram Singh',
        answer: 'Yes, parking is quite good. Each flat gets 2 covered parking slots and there is additional visitor parking as well.',
        date: '2026-02-02',
        upvotes: 12,
        isBest: true,
        verified: true,
      },
      {
        id: 'a2',
        userName: 'Suresh Kumar',
        answer: 'Parking is adequate but can get crowded during festivals and weekends when visitors come.',
        date: '2026-02-03',
        upvotes: 5,
        isBest: false,
        verified: false,
      }
    ]
  },
  {
    id: 'q2',
    colonyId: '1',
    userName: 'Ankit Mehta',
    question: 'How is the water supply? Any issues with water quality?',
    date: '2026-02-05',
    upvotes: 8,
    answers: [
      {
        id: 'a3',
        userName: 'Rajesh Kumar',
        answer: 'Water supply is 24/7 and quality is good. They have water treatment plant and regular testing is done.',
        date: '2026-02-06',
        upvotes: 6,
        isBest: true,
        verified: true,
      }
    ]
  },
];
