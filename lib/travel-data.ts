export interface TravelDestination {
  name: string
  country: string
  coordinates: {
    lat: number
    lng: number
  }
  history: {
    title: string
    content: string
    established: string
    highlights: string[]
  }
  popularAttractions: {
    name: string
    type: string
    rating: number
    description: string
    googleMapsUrl: string
  }[]
  nearbyPlaces: {
    name: string
    distance: string
    type: string
    description: string
  }[]
  weather: {
    temperature: number
    condition: string
    humidity: number
    windSpeed: number
    icon: string
  }
  bestTimeToVisit: {
    months: string[]
    season: string
    reason: string
  }
  budget: {
    level: "low" | "medium" | "high"
    dailyEstimate: {
      min: number
      max: number
    }
    currency: string
    breakdown: {
      accommodation: string
      food: string
      transport: string
      activities: string
    }
  }
  travelScore: {
    overall: number
    weather: number
    budget: number
    safety: number
    seasonal: number
    conditions: number
  }
  recommendation: {
    summary: string
    highlights: string[]
  }
  safety: {
    level: "safe" | "moderate" | "caution"
    advisory: string
    tips: string[]
  }
  transport: {
    options: {
      type: string
      available: boolean
      estimatedCost: string
      duration: string
    }[]
  }
  stays: {
    name: string
    type: string
    priceRange: string
    rating: number
  }[]
  detailedSuggestion: {
    title: string
    overview: string
    itinerary: {
      day: number
      title: string
      activities: string[]
    }[]
    packingList: string[]
    localTips: string[]
    bestExperiences: string[]
    foodRecommendations: string[]
    budgetTips: string[]
  }
}

export const mockDestinations: Record<string, TravelDestination> = {
  goa: {
    name: "Goa",
    country: "India",
    coordinates: {
      lat: 15.2993,
      lng: 74.1240
    },
    history: {
      title: "The Portuguese Legacy of Goa",
      content: "Goa's history is a fascinating tapestry woven over millennia. Originally ruled by the Maurya Empire, it later came under various dynasties including the Kadambas, Chalukyas, and the Bahmani Sultanate. The Portuguese arrived in 1510 under Afonso de Albuquerque, beginning 450 years of colonial rule that profoundly shaped Goa's culture, architecture, and cuisine. The blend of Indian and Portuguese influences created a unique Goan identity - visible in its churches, forts, and the famous Goan Catholic community. Goa was liberated and merged with India in 1961, becoming a state in 1987.",
      established: "Prehistoric times, Portuguese colonial era from 1510-1961",
      highlights: [
        "Over 450 years of Portuguese rule shaped unique Indo-Portuguese culture",
        "Home to UNESCO World Heritage churches from the 16th century",
        "Ancient temples predate Portuguese arrival by centuries",
        "Liberation in 1961 marked end of European colonialism in India"
      ]
    },
    popularAttractions: [
      {
        name: "Basilica of Bom Jesus",
        type: "UNESCO Heritage",
        rating: 4.7,
        description: "16th-century church housing the mortal remains of St. Francis Xavier",
        googleMapsUrl: "https://www.google.com/maps/place/Basilica+of+Bom+Jesus"
      },
      {
        name: "Fort Aguada",
        type: "Historical Fort",
        rating: 4.5,
        description: "17th-century Portuguese fort with lighthouse and stunning sea views",
        googleMapsUrl: "https://www.google.com/maps/place/Fort+Aguada"
      },
      {
        name: "Calangute Beach",
        type: "Beach",
        rating: 4.3,
        description: "The 'Queen of Beaches' - Goa's largest and most popular beach",
        googleMapsUrl: "https://www.google.com/maps/place/Calangute+Beach"
      },
      {
        name: "Dudhsagar Falls",
        type: "Natural Wonder",
        rating: 4.6,
        description: "Majestic four-tiered waterfall on the Mandovi River",
        googleMapsUrl: "https://www.google.com/maps/place/Dudhsagar+Falls"
      }
    ],
    nearbyPlaces: [
      { name: "Hampi", distance: "340 km", type: "UNESCO Heritage", description: "Ancient Vijayanagara Empire ruins" },
      { name: "Gokarna", distance: "140 km", type: "Beach Town", description: "Pristine beaches and temples" },
      { name: "Belgaum", distance: "125 km", type: "Historical City", description: "Fort and temples" },
      { name: "Karwar", distance: "100 km", type: "Coastal Town", description: "Naval base with beautiful beaches" }
    ],
    weather: {
      temperature: 32,
      condition: "Sunny",
      humidity: 75,
      windSpeed: 12,
      icon: "sun",
    },
    bestTimeToVisit: {
      months: ["November", "December", "January", "February"],
      season: "Winter",
      reason:
        "Pleasant weather with low humidity, perfect for beach activities and nightlife",
    },
    budget: {
      level: "medium",
      dailyEstimate: { min: 2500, max: 5000 },
      currency: "INR",
      breakdown: {
        accommodation: "₹1,500-3,000/night",
        food: "₹500-1,000/day",
        transport: "₹300-600/day",
        activities: "₹500-1,500/day",
      },
    },
    travelScore: {
      overall: 8.4,
      weather: 9,
      budget: 8,
      safety: 8,
      seasonal: 9,
      conditions: 8,
    },
    recommendation: {
      summary:
        "Great time to visit with pleasant weather and vibrant beach culture!",
      highlights: [
        "Perfect beach weather",
        "Vibrant nightlife season",
        "Water sports available",
        "Festival season",
      ],
    },
    safety: {
      level: "safe",
      advisory:
        "Goa is generally safe for tourists. Exercise normal precautions.",
      tips: [
        "Keep valuables secure on beaches",
        "Use registered taxis",
        "Stay hydrated",
        "Beware of strong currents while swimming",
      ],
    },
    transport: {
      options: [
        {
          type: "Flight",
          available: true,
          estimatedCost: "₹3,000-8,000",
          duration: "2-3 hours",
        },
        {
          type: "Train",
          available: true,
          estimatedCost: "₹800-2,500",
          duration: "10-14 hours",
        },
        {
          type: "Bus",
          available: true,
          estimatedCost: "₹600-1,200",
          duration: "12-16 hours",
        },
      ],
    },
    stays: [
      { name: "Beach Resort", type: "Resort", priceRange: "₹3,000-6,000", rating: 4.5 },
      { name: "Heritage Guesthouse", type: "Homestay", priceRange: "₹1,200-2,500", rating: 4.2 },
      { name: "Beach Hostel", type: "Hostel", priceRange: "₹500-900", rating: 4.0 },
    ],
    detailedSuggestion: {
      title: "Your Perfect Goa Getaway",
      overview: "Goa is the ultimate destination for beach lovers, party enthusiasts, and those seeking a blend of Portuguese heritage with Indian culture. With its golden beaches, vibrant nightlife, delicious seafood, and laid-back vibe, Goa offers an unforgettable experience for every type of traveler.",
      itinerary: [
        {
          day: 1,
          title: "North Goa Beach Exploration",
          activities: [
            "Start at Calangute Beach - the 'Queen of Beaches'",
            "Visit Aguada Fort for sunset views",
            "Explore Baga Beach and try water sports",
            "Evening at Tito's Lane for nightlife"
          ]
        },
        {
          day: 2,
          title: "Heritage & Culture Day",
          activities: [
            "Visit Old Goa's UNESCO churches - Basilica of Bom Jesus",
            "Explore Se Cathedral and Church of St. Francis",
            "Lunch at a traditional Goan restaurant",
            "Evening cruise on Mandovi River"
          ]
        },
        {
          day: 3,
          title: "South Goa Serenity",
          activities: [
            "Relax at Palolem Beach - one of the most beautiful beaches",
            "Visit Cabo de Rama Fort",
            "Try kayaking or dolphin spotting",
            "Beachside dinner with fresh seafood"
          ]
        }
      ],
      packingList: [
        "Sunscreen SPF 50+",
        "Light cotton clothes",
        "Swimwear and flip-flops",
        "Sunglasses and hat",
        "Waterproof phone pouch",
        "Mosquito repellent"
      ],
      localTips: [
        "Rent a scooter for easy beach-hopping (₹300-400/day)",
        "Visit beaches early morning to avoid crowds",
        "Bargain at flea markets - start at 50% of asking price",
        "Try local 'feni' responsibly - it's Goa's signature drink"
      ],
      bestExperiences: [
        "Watch sunset at Chapora Fort (Dil Chahta Hai fame)",
        "Take a spice plantation tour",
        "Attend a beach party at Curlies",
        "Try parasailing or jet skiing"
      ],
      foodRecommendations: [
        "Fish Curry Rice - the quintessential Goan meal",
        "Bebinca - layered Goan dessert",
        "Prawn Balchao - spicy prawn pickle",
        "Poi bread with Goan chorizo"
      ],
      budgetTips: [
        "Stay in North Goa for budget options, South for luxury",
        "Eat at beach shacks for authentic, affordable food",
        "Visit during shoulder season (Sep-Oct) for lower prices",
        "Use local buses for very cheap travel between beaches"
      ]
    }
  },
  manali: {
    name: "Manali",
    country: "India",
    coordinates: {
      lat: 32.2396,
      lng: 77.1887
    },
    history: {
      title: "Valley of the Gods - Ancient Manali",
      content: "Manali derives its name from 'Manu-Alaya' meaning 'the abode of Manu', the mythological character who survived the great flood and recreated human life. According to Hindu mythology, Manu stepped off his ark in Manali to recreate life after a great flood destroyed the world. The Kullu Valley has been inhabited for thousands of years, with ancient temples dedicated to various gods. The region was part of the Kullu Kingdom and later came under British influence. The town developed as a hill station during British rule and has since become one of India's most beloved mountain destinations.",
      established: "Ancient mythological origins, developed as hill station in British era",
      highlights: [
        "Named after Manu, the legendary first man in Hindu mythology",
        "Hadimba Temple dates back to 1553 AD",
        "Part of the ancient Kullu Kingdom for centuries",
        "Developed as British hill station in early 20th century"
      ]
    },
    popularAttractions: [
      {
        name: "Hadimba Devi Temple",
        type: "Ancient Temple",
        rating: 4.6,
        description: "16th-century cave temple dedicated to Hadimba, wife of Bhima",
        googleMapsUrl: "https://www.google.com/maps/place/Hadimba+Devi+Temple"
      },
      {
        name: "Rohtang Pass",
        type: "Mountain Pass",
        rating: 4.7,
        description: "High mountain pass at 3,978m with stunning snow views",
        googleMapsUrl: "https://www.google.com/maps/place/Rohtang+Pass"
      },
      {
        name: "Solang Valley",
        type: "Adventure Spot",
        rating: 4.5,
        description: "Adventure sports hub with skiing, paragliding, and zorbing",
        googleMapsUrl: "https://www.google.com/maps/place/Solang+Valley"
      },
      {
        name: "Old Manali",
        type: "Heritage Area",
        rating: 4.4,
        description: "Charming village with cafes, guest houses, and river views",
        googleMapsUrl: "https://www.google.com/maps/place/Old+Manali"
      }
    ],
    nearbyPlaces: [
      { name: "Kullu", distance: "40 km", type: "Valley Town", description: "Famous for Dussehra festival" },
      { name: "Kasol", distance: "75 km", type: "Hippie Village", description: "Israeli cafes and trekking base" },
      { name: "Manikaran", distance: "80 km", type: "Pilgrimage", description: "Hot springs and Sikh gurudwara" },
      { name: "Spiti Valley", distance: "200 km", type: "High Altitude", description: "Cold desert mountain valley" }
    ],
    weather: {
      temperature: 15,
      condition: "Partly Cloudy",
      humidity: 60,
      windSpeed: 8,
      icon: "cloud-sun",
    },
    bestTimeToVisit: {
      months: ["March", "April", "May", "June", "October"],
      season: "Spring/Summer",
      reason:
        "Clear skies, snow-capped mountains visible, perfect for trekking and adventure sports",
    },
    budget: {
      level: "medium",
      dailyEstimate: { min: 2000, max: 4500 },
      currency: "INR",
      breakdown: {
        accommodation: "₹1,200-2,500/night",
        food: "₹400-800/day",
        transport: "₹300-500/day",
        activities: "₹500-1,500/day",
      },
    },
    travelScore: {
      overall: 8.1,
      weather: 8,
      budget: 8,
      safety: 9,
      seasonal: 8,
      conditions: 8,
    },
    recommendation: {
      summary:
        "Excellent destination for nature lovers and adventure seekers!",
      highlights: [
        "Stunning mountain views",
        "Adventure sports available",
        "Pleasant weather",
        "Scenic road trips",
      ],
    },
    safety: {
      level: "safe",
      advisory:
        "Manali is safe for tourists. Be cautious during monsoon season.",
      tips: [
        "Acclimatize before high altitude treks",
        "Carry warm clothes",
        "Book activities through registered operators",
        "Check weather before treks",
      ],
    },
    transport: {
      options: [
        {
          type: "Flight",
          available: true,
          estimatedCost: "₹4,000-10,000",
          duration: "1.5 hrs + 4 hrs drive",
        },
        {
          type: "Bus",
          available: true,
          estimatedCost: "₹800-1,500",
          duration: "12-14 hours",
        },
        {
          type: "Car",
          available: true,
          estimatedCost: "₹5,000-8,000",
          duration: "10-12 hours",
        },
      ],
    },
    stays: [
      { name: "Mountain View Hotel", type: "Hotel", priceRange: "₹2,500-4,500", rating: 4.3 },
      { name: "Riverside Cottage", type: "Cottage", priceRange: "₹1,800-3,000", rating: 4.5 },
      { name: "Backpacker Hostel", type: "Hostel", priceRange: "₹400-800", rating: 4.1 },
    ],
    detailedSuggestion: {
      title: "Your Mountain Adventure in Manali",
      overview: "Manali is a paradise for adventure seekers and nature lovers nestled in the Kullu Valley. From snow-capped peaks to rushing rivers, ancient temples to thrilling activities, Manali offers the perfect escape from city life with its pristine beauty and cool mountain air.",
      itinerary: [
        {
          day: 1,
          title: "Acclimatization & Local Exploration",
          activities: [
            "Visit Hadimba Devi Temple - ancient cave temple",
            "Explore Mall Road and local markets",
            "Walk along Manalsu River",
            "Evening at Old Manali cafes"
          ]
        },
        {
          day: 2,
          title: "Solang Valley Adventure",
          activities: [
            "Drive to Solang Valley (13 km)",
            "Try paragliding or skiing (seasonal)",
            "Zorbing and rope activities",
            "Visit Anjani Mahadev Temple"
          ]
        },
        {
          day: 3,
          title: "Rohtang Pass Excursion",
          activities: [
            "Early morning drive to Rohtang Pass",
            "Play in snow and enjoy views",
            "Hot lunch at local dhaba",
            "Return via Rahala Falls"
          ]
        }
      ],
      packingList: [
        "Warm layers - temperatures can drop quickly",
        "Comfortable trekking shoes",
        "Rain jacket or windcheater",
        "Sunscreen and lip balm",
        "Power bank - charging points limited in mountains",
        "Basic medicines for altitude sickness"
      ],
      localTips: [
        "Book Rohtang Pass permits online in advance",
        "Acclimatize for a day before high-altitude activities",
        "Carry cash - ATMs can be unreliable",
        "Start early to avoid traffic on mountain roads"
      ],
      bestExperiences: [
        "Sunrise trek to Jogini Waterfall",
        "River rafting in Beas River",
        "Mountain biking to Naggar Castle",
        "Camping under the stars at Sethan"
      ],
      foodRecommendations: [
        "Siddu - local steamed bread with poppy seeds",
        "Trout fish - fresh from mountain streams",
        "Dham - traditional Himachali feast",
        "Apple cider and fresh apple products"
      ],
      budgetTips: [
        "Stay in Old Manali for budget-friendly options",
        "Share taxis to Rohtang with other tourists",
        "Eat at local dhabas instead of tourist restaurants",
        "Book activities directly, not through hotel"
      ]
    }
  },
  ooty: {
    name: "Ooty",
    country: "India",
    coordinates: {
      lat: 11.4102,
      lng: 76.6950
    },
    history: {
      title: "Queen of Hill Stations - Colonial Ooty",
      content: "Ooty, officially Udhagamandalam, was originally inhabited by the Toda tribe, indigenous people of the Nilgiri Hills. The British 'discovered' the region in the early 19th century, with John Sullivan establishing it as a summer retreat in 1819. The British transformed it into a quintessential hill station with colonial architecture, botanical gardens, and the famous Nilgiri Mountain Railway. The name 'Ooty' is an anglicization of 'Uthakai Mandalam'. The region's mild climate made it the 'summer capital' of the Madras Presidency, and its tea plantations established by the British continue to thrive today.",
      established: "Toda tribal land, British development from 1819",
      highlights: [
        "Indigenous Toda tribe inhabited the Nilgiris for centuries",
        "Founded as British hill station by John Sullivan in 1819",
        "Nilgiri Mountain Railway built in 1908, now UNESCO Heritage",
        "Tea plantations established by British continue to flourish"
      ]
    },
    popularAttractions: [
      {
        name: "Botanical Gardens",
        type: "Garden",
        rating: 4.5,
        description: "22-hectare garden with over 650 species of plants",
        googleMapsUrl: "https://www.google.com/maps/place/Government+Botanical+Gardens+Ooty"
      },
      {
        name: "Doddabetta Peak",
        type: "Viewpoint",
        rating: 4.4,
        description: "Highest peak in Nilgiris at 2,637m with telescope house",
        googleMapsUrl: "https://www.google.com/maps/place/Doddabetta+Peak"
      },
      {
        name: "Ooty Lake",
        type: "Lake",
        rating: 4.2,
        description: "Artificial lake offering boating and beautiful views",
        googleMapsUrl: "https://www.google.com/maps/place/Ooty+Lake"
      },
      {
        name: "Nilgiri Mountain Railway",
        type: "UNESCO Heritage",
        rating: 4.8,
        description: "Historic rack railway through stunning mountain scenery",
        googleMapsUrl: "https://www.google.com/maps/place/Nilgiri+Mountain+Railway"
      }
    ],
    nearbyPlaces: [
      { name: "Coonoor", distance: "19 km", type: "Hill Station", description: "Quieter hill station with tea estates" },
      { name: "Kotagiri", distance: "31 km", type: "Hill Station", description: "Oldest hill station in Nilgiris" },
      { name: "Mudumalai", distance: "67 km", type: "Wildlife", description: "Tiger reserve with elephants and wildlife" },
      { name: "Wayanad", distance: "105 km", type: "Hill District", description: "Spice plantations and wildlife" }
    ],
    weather: {
      temperature: 18,
      condition: "Misty",
      humidity: 70,
      windSpeed: 10,
      icon: "cloud-fog",
    },
    bestTimeToVisit: {
      months: ["March", "April", "May", "September", "October", "November"],
      season: "Summer/Post-Monsoon",
      reason:
        "Cool weather, blooming gardens, and clear views of the Nilgiri hills",
    },
    budget: {
      level: "low",
      dailyEstimate: { min: 1500, max: 3500 },
      currency: "INR",
      breakdown: {
        accommodation: "₹800-2,000/night",
        food: "₹300-600/day",
        transport: "₹200-400/day",
        activities: "₹300-800/day",
      },
    },
    travelScore: {
      overall: 7.8,
      weather: 8,
      budget: 9,
      safety: 9,
      seasonal: 7,
      conditions: 7,
    },
    recommendation: {
      summary:
        "Perfect hill station escape with colonial charm and natural beauty!",
      highlights: [
        "Pleasant cool climate",
        "Beautiful botanical gardens",
        "Scenic toy train ride",
        "Tea plantations",
      ],
    },
    safety: {
      level: "safe",
      advisory:
        "Very safe destination. Popular with families and solo travelers.",
      tips: [
        "Carry layers for temperature changes",
        "Book toy train tickets in advance",
        "Watch for leeches during monsoon",
        "Drive carefully on mountain roads",
      ],
    },
    transport: {
      options: [
        {
          type: "Train + Toy Train",
          available: true,
          estimatedCost: "₹500-1,500",
          duration: "8-10 hours",
        },
        {
          type: "Bus",
          available: true,
          estimatedCost: "₹400-900",
          duration: "7-9 hours",
        },
        {
          type: "Car",
          available: true,
          estimatedCost: "₹3,000-5,000",
          duration: "5-7 hours",
        },
      ],
    },
    stays: [
      { name: "Colonial Bungalow", type: "Heritage", priceRange: "₹2,500-5,000", rating: 4.6 },
      { name: "Lake View Resort", type: "Resort", priceRange: "₹1,500-3,000", rating: 4.2 },
      { name: "Budget Inn", type: "Hotel", priceRange: "₹600-1,200", rating: 3.8 },
    ],
    detailedSuggestion: {
      title: "Serene Escape to the Nilgiris",
      overview: "Ooty, the 'Queen of Hill Stations', offers a perfect blend of colonial charm, misty mountains, and lush tea gardens. This enchanting destination in Tamil Nadu provides a refreshing retreat with its botanical gardens, scenic toy train, and pleasant year-round weather.",
      itinerary: [
        {
          day: 1,
          title: "Gardens & Lake Day",
          activities: [
            "Morning visit to Botanical Gardens",
            "Boating at Ooty Lake",
            "Walk through Rose Garden (seasonal blooms)",
            "Evening stroll at Charing Cross"
          ]
        },
        {
          day: 2,
          title: "Tea Plantations & Viewpoints",
          activities: [
            "Visit Doddabetta Peak - highest point",
            "Tea Museum and factory tour",
            "Explore Sim's Park in Coonoor",
            "Sunset at Dolphin's Nose viewpoint"
          ]
        },
        {
          day: 3,
          title: "Heritage Toy Train Experience",
          activities: [
            "Ride the UNESCO Nilgiri Mountain Railway",
            "Photography at Wellington station",
            "Visit Lamb's Rock",
            "Local market shopping"
          ]
        }
      ],
      packingList: [
        "Light sweaters and jackets",
        "Comfortable walking shoes",
        "Umbrella or rain poncho",
        "Camera for scenic shots",
        "Warm socks for cold evenings",
        "Binoculars for viewpoints"
      ],
      localTips: [
        "Book toy train tickets 2-3 weeks in advance",
        "Mornings are clearest for viewpoints",
        "Carry snacks - restaurants close early",
        "Visit during flower show (May) for best gardens"
      ],
      bestExperiences: [
        "Sunrise at Doddabetta Peak",
        "Tea tasting at a plantation",
        "Heritage walk through colonial buildings",
        "Trek to hidden waterfalls"
      ],
      foodRecommendations: [
        "Homemade chocolates - Ooty specialty",
        "Fresh varkey (crispy snack)",
        "Hot samosas with chai",
        "Local honey and eucalyptus products"
      ],
      budgetTips: [
        "Visit in shoulder season for lower hotel rates",
        "Use shared jeeps to nearby attractions",
        "Pack lunch for day trips",
        "Buy chocolates from local makers, not tourist shops"
      ]
    }
  },
  hyderabad: {
    name: "Hyderabad",
    country: "India",
    coordinates: {
      lat: 17.3850,
      lng: 78.4867
    },
    history: {
      title: "City of Pearls - Nizami Heritage",
      content: "Hyderabad was founded in 1591 by Muhammad Quli Qutb Shah, who built the iconic Charminar to commemorate the end of a plague. The city flourished under the Qutb Shahi dynasty and later the Nizams of Hyderabad, who ruled from 1724 to 1948, making it one of the wealthiest princely states. The Nizams were known for their fabulous wealth, including the famous Nizam's jewels and the Jacob Diamond. The city earned the name 'City of Pearls' for its pearl trade. After Indian independence, Hyderabad was integrated into India in 1948 and has since become a major IT hub while preserving its rich heritage.",
      established: "Founded in 1591 by Qutb Shahi dynasty",
      highlights: [
        "Charminar built in 1591 to celebrate end of plague",
        "Ruled by wealthy Nizams for over 200 years",
        "One of the largest princely states in British India",
        "Known worldwide for pearls, diamonds, and biryani"
      ]
    },
    popularAttractions: [
      {
        name: "Charminar",
        type: "Monument",
        rating: 4.5,
        description: "Iconic 16th-century mosque with four minarets",
        googleMapsUrl: "https://www.google.com/maps/place/Charminar"
      },
      {
        name: "Golconda Fort",
        type: "Historical Fort",
        rating: 4.6,
        description: "13th-century fort famous for its acoustics and diamond mines",
        googleMapsUrl: "https://www.google.com/maps/place/Golconda+Fort"
      },
      {
        name: "Hussain Sagar Lake",
        type: "Lake",
        rating: 4.3,
        description: "Heart-shaped lake with 18m Buddha statue",
        googleMapsUrl: "https://www.google.com/maps/place/Hussain+Sagar"
      },
      {
        name: "Salar Jung Museum",
        type: "Museum",
        rating: 4.4,
        description: "One of the largest one-man collections in the world",
        googleMapsUrl: "https://www.google.com/maps/place/Salar+Jung+Museum"
      }
    ],
    nearbyPlaces: [
      { name: "Ramoji Film City", distance: "30 km", type: "Entertainment", description: "World's largest film studio complex" },
      { name: "Nagarjuna Sagar", distance: "150 km", type: "Dam & Museum", description: "Massive dam with Buddhist museum" },
      { name: "Warangal", distance: "145 km", type: "Heritage City", description: "Kakatiya dynasty temples and fort" },
      { name: "Bidar", distance: "140 km", type: "Historical", description: "Bahmani Sultanate architecture" }
    ],
    weather: {
      temperature: 35,
      condition: "Hot",
      humidity: 45,
      windSpeed: 15,
      icon: "sun",
    },
    bestTimeToVisit: {
      months: ["October", "November", "December", "January", "February"],
      season: "Winter",
      reason:
        "Mild temperatures perfect for exploring historic monuments and street food",
    },
    budget: {
      level: "low",
      dailyEstimate: { min: 1500, max: 3000 },
      currency: "INR",
      breakdown: {
        accommodation: "₹800-1,800/night",
        food: "₹300-600/day",
        transport: "₹200-400/day",
        activities: "₹200-500/day",
      },
    },
    travelScore: {
      overall: 7.5,
      weather: 6,
      budget: 9,
      safety: 8,
      seasonal: 7,
      conditions: 8,
    },
    recommendation: {
      summary:
        "Rich heritage city with amazing food and historic monuments!",
      highlights: [
        "Iconic Charminar",
        "World-famous biryani",
        "Historic Golconda Fort",
        "Budget-friendly destination",
      ],
    },
    safety: {
      level: "safe",
      advisory:
        "Generally safe metropolitan city. Normal urban precautions apply.",
      tips: [
        "Use metro or registered cabs",
        "Stay hydrated in summer",
        "Keep valuables secure in crowded areas",
        "Try street food from popular vendors",
      ],
    },
    transport: {
      options: [
        {
          type: "Flight",
          available: true,
          estimatedCost: "₹2,500-6,000",
          duration: "1-2 hours",
        },
        {
          type: "Train",
          available: true,
          estimatedCost: "₹600-2,000",
          duration: "8-12 hours",
        },
        {
          type: "Bus",
          available: true,
          estimatedCost: "₹500-1,000",
          duration: "10-14 hours",
        },
      ],
    },
    stays: [
      { name: "Heritage Hotel", type: "Hotel", priceRange: "₹2,000-4,000", rating: 4.4 },
      { name: "Business Hotel", type: "Hotel", priceRange: "₹1,200-2,500", rating: 4.0 },
      { name: "Budget Stay", type: "Guest House", priceRange: "₹500-1,000", rating: 3.9 },
    ],
    detailedSuggestion: {
      title: "Heritage & Flavors of Hyderabad",
      overview: "Hyderabad, the City of Pearls, seamlessly blends Nizami heritage with modern IT culture. From the iconic Charminar to world-famous biryani, ancient forts to bustling bazaars, Hyderabad offers a rich tapestry of history, culture, and culinary delights that captivates every visitor.",
      itinerary: [
        {
          day: 1,
          title: "Old City Heritage Trail",
          activities: [
            "Start at Charminar - the iconic monument",
            "Explore Laad Bazaar for bangles and pearls",
            "Visit Mecca Masjid",
            "Evening at Chowmahalla Palace"
          ]
        },
        {
          day: 2,
          title: "Golconda & Museums",
          activities: [
            "Morning at Golconda Fort (arrive early)",
            "Light and sound show in evening",
            "Visit Salar Jung Museum",
            "Dinner in Banjara Hills"
          ]
        },
        {
          day: 3,
          title: "Modern Hyderabad",
          activities: [
            "Visit Hussain Sagar Lake and Buddha statue",
            "Explore Ramoji Film City",
            "Shopping at GVK One Mall",
            "End with authentic Hyderabadi biryani"
          ]
        }
      ],
      packingList: [
        "Light, breathable cotton clothes",
        "Comfortable walking shoes",
        "Hat and sunglasses",
        "Water bottle - stay hydrated",
        "Small backpack for day trips",
        "Camera for heritage sites"
      ],
      localTips: [
        "Use Metro for convenient travel in the city",
        "Visit Charminar early morning to avoid crowds",
        "Bargain hard at Laad Bazaar",
        "Book Golconda sound & light show tickets online"
      ],
      bestExperiences: [
        "Sunrise at Hussain Sagar Lake",
        "Pearl shopping at authentic stores",
        "Sunset from Golconda Fort ramparts",
        "Street food walk in Old City"
      ],
      foodRecommendations: [
        "Hyderabadi Biryani - Paradise or Bawarchi",
        "Haleem - especially during Ramadan",
        "Irani Chai with Osmania biscuits",
        "Double ka Meetha - bread pudding dessert"
      ],
      budgetTips: [
        "Metro is the cheapest way to travel",
        "Eat biryani at local joints, not fancy restaurants",
        "Visit monuments on government holidays for free entry",
        "Buy pearls from certified shops for authenticity"
      ]
    }
  },
  jaipur: {
    name: "Jaipur",
    country: "India",
    coordinates: {
      lat: 26.9124,
      lng: 75.7873
    },
    history: {
      title: "The Pink City - Rajput Glory",
      content: "Jaipur was founded in 1727 by Maharaja Sawai Jai Singh II, making it one of India's first planned cities. Designed by the visionary architect Vidyadhar Bhattacharya, the city follows the ancient Hindu Vastu Shastra principles of architecture. The city earned its famous 'Pink City' title in 1876 when it was painted pink to welcome Prince Albert and Queen Victoria. The color pink symbolizes hospitality. Jaipur was the capital of the Kachwaha Rajputs and remains the capital of Rajasthan. The city's magnificent forts, palaces, and temples reflect the glory and grandeur of the Rajput era.",
      established: "Founded in 1727 by Maharaja Sawai Jai Singh II",
      highlights: [
        "One of India's first planned cities based on Vastu Shastra",
        "Painted pink in 1876 to welcome British royalty",
        "Capital of the Kachwaha Rajput dynasty for centuries",
        "Part of the Golden Triangle tourist circuit"
      ]
    },
    popularAttractions: [
      {
        name: "Amber Fort",
        type: "UNESCO Heritage",
        rating: 4.7,
        description: "Magnificent hilltop fort with stunning architecture",
        googleMapsUrl: "https://www.google.com/maps/place/Amber+Fort"
      },
      {
        name: "Hawa Mahal",
        type: "Palace",
        rating: 4.5,
        description: "Iconic 'Palace of Winds' with 953 windows",
        googleMapsUrl: "https://www.google.com/maps/place/Hawa+Mahal"
      },
      {
        name: "City Palace",
        type: "Royal Palace",
        rating: 4.6,
        description: "Sprawling palace complex with museums and courtyards",
        googleMapsUrl: "https://www.google.com/maps/place/City+Palace+Jaipur"
      },
      {
        name: "Jantar Mantar",
        type: "UNESCO Heritage",
        rating: 4.4,
        description: "18th-century astronomical observation site",
        googleMapsUrl: "https://www.google.com/maps/place/Jantar+Mantar+Jaipur"
      }
    ],
    nearbyPlaces: [
      { name: "Ajmer", distance: "135 km", type: "Pilgrimage", description: "Dargah Sharif and Pushkar Lake" },
      { name: "Ranthambore", distance: "180 km", type: "Wildlife", description: "Famous tiger reserve" },
      { name: "Pushkar", distance: "150 km", type: "Holy Town", description: "Sacred lake and camel fair" },
      { name: "Sariska", distance: "110 km", type: "Wildlife", description: "Tiger reserve with ancient temples" }
    ],
    weather: {
      temperature: 28,
      condition: "Clear",
      humidity: 35,
      windSpeed: 12,
      icon: "sun",
    },
    bestTimeToVisit: {
      months: ["October", "November", "December", "January", "February", "March"],
      season: "Winter",
      reason:
        "Perfect weather for exploring forts, palaces, and vibrant markets",
    },
    budget: {
      level: "medium",
      dailyEstimate: { min: 2000, max: 4000 },
      currency: "INR",
      breakdown: {
        accommodation: "₹1,200-2,500/night",
        food: "₹400-700/day",
        transport: "₹300-500/day",
        activities: "₹400-1,000/day",
      },
    },
    travelScore: {
      overall: 8.6,
      weather: 9,
      budget: 8,
      safety: 8,
      seasonal: 9,
      conditions: 9,
    },
    recommendation: {
      summary:
        "The Pink City offers royal heritage and vibrant culture at its best!",
      highlights: [
        "Majestic Amber Fort",
        "Stunning Hawa Mahal",
        "Colorful bazaars",
        "Royal Rajasthani cuisine",
      ],
    },
    safety: {
      level: "safe",
      advisory:
        "Popular tourist destination. Safe with normal precautions.",
      tips: [
        "Bargain at local markets",
        "Stay hydrated",
        "Book guides through official channels",
        "Beware of gem scams",
      ],
    },
    transport: {
      options: [
        {
          type: "Flight",
          available: true,
          estimatedCost: "₹3,000-7,000",
          duration: "1-2 hours",
        },
        {
          type: "Train",
          available: true,
          estimatedCost: "₹500-1,800",
          duration: "4-6 hours",
        },
        {
          type: "Bus",
          available: true,
          estimatedCost: "₹400-800",
          duration: "5-7 hours",
        },
      ],
    },
    stays: [
      { name: "Heritage Haveli", type: "Heritage", priceRange: "₹3,000-6,000", rating: 4.7 },
      { name: "Boutique Hotel", type: "Hotel", priceRange: "₹1,800-3,500", rating: 4.3 },
      { name: "Traveler Hostel", type: "Hostel", priceRange: "₹500-1,000", rating: 4.2 },
    ],
    detailedSuggestion: {
      title: "Royal Journey Through the Pink City",
      overview: "Jaipur, the magnificent Pink City, is a gateway to Rajasthan's royal heritage. With its stunning forts, opulent palaces, vibrant bazaars, and rich cultural traditions, Jaipur offers an immersive experience into India's regal past while showcasing the warmth of Rajasthani hospitality.",
      itinerary: [
        {
          day: 1,
          title: "Fort & Palace Day",
          activities: [
            "Morning visit to Amber Fort (take elephant/jeep ride up)",
            "Explore Jal Mahal from the shore",
            "Lunch at traditional Rajasthani thali restaurant",
            "Evening at Nahargarh Fort for sunset"
          ]
        },
        {
          day: 2,
          title: "City Palace & Hawa Mahal",
          activities: [
            "Start early at Hawa Mahal - best photos in morning light",
            "Explore City Palace complex",
            "Visit Jantar Mantar observatory",
            "Shopping at Johari Bazaar"
          ]
        },
        {
          day: 3,
          title: "Culture & Shopping",
          activities: [
            "Visit Albert Hall Museum",
            "Explore Birla Temple",
            "Block printing workshop experience",
            "Evening shopping at Bapu Bazaar"
          ]
        }
      ],
      packingList: [
        "Modest clothing for temple visits",
        "Comfortable walking shoes",
        "Sunscreen and sunglasses",
        "Scarf or dupatta for covering head",
        "Reusable water bottle",
        "Small denominations for shopping"
      ],
      localTips: [
        "Hire an official guide at forts for best experience",
        "Visit Amber Fort early to beat the heat and crowds",
        "Always negotiate prices at markets",
        "Carry your own water bottles"
      ],
      bestExperiences: [
        "Hot air balloon ride over the city",
        "Traditional Rajasthani dinner with folk dance",
        "Sunrise view from Nahargarh Fort",
        "Elephant ride to Amber Fort"
      ],
      foodRecommendations: [
        "Dal Baati Churma - signature Rajasthani dish",
        "Laal Maas - spicy mutton curry",
        "Ghewar - traditional sweet",
        "Pyaaz Kachori - crispy onion snack"
      ],
      budgetTips: [
        "Buy composite ticket for multiple monuments",
        "Eat at local dhabas for authentic, cheap food",
        "Use shared autos for short distances",
        "Visit markets in evening for better deals"
      ]
    }
  },
  kerala: {
    name: "Kerala",
    country: "India",
    coordinates: {
      lat: 9.4981,
      lng: 76.3388
    },
    history: {
      title: "God's Own Country - Spice Coast Legacy",
      content: "Kerala's history spans over 3,000 years, with evidence of spice trade with ancient civilizations including Romans, Arabs, and Chinese. The region was known as the 'Spice Coast' and attracted traders from across the world seeking pepper, cardamom, and other spices. Kerala saw the arrival of Christianity with St. Thomas in 52 AD, Judaism, and Islam, creating a uniquely diverse culture. The region was ruled by various dynasties including Cheras, Zamorins of Calicut, and later came under Portuguese, Dutch, and British influence. Kerala was formed in 1956 by merging Malabar, Cochin, and Travancore.",
      established: "Ancient spice trade history, state formed in 1956",
      highlights: [
        "3,000+ years of documented spice trade history",
        "St. Thomas arrived in 52 AD, establishing Christianity",
        "Chinese fishing nets introduced by traders centuries ago",
        "Highest literacy rate and human development in India"
      ]
    },
    popularAttractions: [
      {
        name: "Alleppey Backwaters",
        type: "Natural Wonder",
        rating: 4.8,
        description: "Serene network of lagoons and canals for houseboat cruises",
        googleMapsUrl: "https://www.google.com/maps/place/Alleppey+Backwaters"
      },
      {
        name: "Munnar Tea Gardens",
        type: "Hill Station",
        rating: 4.7,
        description: "Rolling hills covered with tea plantations",
        googleMapsUrl: "https://www.google.com/maps/place/Munnar"
      },
      {
        name: "Fort Kochi",
        type: "Heritage Area",
        rating: 4.5,
        description: "Colonial architecture and Chinese fishing nets",
        googleMapsUrl: "https://www.google.com/maps/place/Fort+Kochi"
      },
      {
        name: "Periyar Wildlife Sanctuary",
        type: "Wildlife",
        rating: 4.4,
        description: "Tiger reserve with boat safaris on Periyar Lake",
        googleMapsUrl: "https://www.google.com/maps/place/Periyar+Tiger+Reserve"
      }
    ],
    nearbyPlaces: [
      { name: "Kovalam", distance: "From Trivandrum", type: "Beach", description: "Famous lighthouse beach" },
      { name: "Thekkady", distance: "From Kochi 190km", type: "Wildlife", description: "Spice plantations and Periyar" },
      { name: "Varkala", distance: "From Trivandrum 50km", type: "Beach & Cliff", description: "Cliff-top beach and temple" },
      { name: "Kumarakom", distance: "From Kochi 80km", type: "Backwaters", description: "Bird sanctuary and houseboats" }
    ],
    weather: {
      temperature: 29,
      condition: "Tropical",
      humidity: 80,
      windSpeed: 10,
      icon: "cloud-sun",
    },
    bestTimeToVisit: {
      months: ["September", "October", "November", "December", "January", "February"],
      season: "Post-Monsoon/Winter",
      reason: "Pleasant weather, lush green landscapes, and ideal for backwater cruises",
    },
    budget: {
      level: "medium",
      dailyEstimate: { min: 2500, max: 5500 },
      currency: "INR",
      breakdown: {
        accommodation: "₹1,500-3,500/night",
        food: "₹500-900/day",
        transport: "₹400-700/day",
        activities: "₹600-1,500/day",
      },
    },
    travelScore: {
      overall: 8.8,
      weather: 8,
      budget: 8,
      safety: 9,
      seasonal: 9,
      conditions: 9,
    },
    recommendation: {
      summary: "God's Own Country awaits with backwaters, beaches, and ayurveda!",
      highlights: [
        "Serene backwater houseboats",
        "Pristine beaches",
        "Ayurvedic treatments",
        "Wildlife sanctuaries",
      ],
    },
    safety: {
      level: "safe",
      advisory: "Very safe and tourist-friendly state with high literacy.",
      tips: [
        "Respect local customs and dress modestly",
        "Book houseboats through reputed operators",
        "Carry rain gear during monsoon",
        "Use certified ayurveda centers",
      ],
    },
    transport: {
      options: [
        { type: "Flight", available: true, estimatedCost: "₹4,000-10,000", duration: "2-3 hours" },
        { type: "Train", available: true, estimatedCost: "₹800-2,500", duration: "12-18 hours" },
        { type: "Bus", available: true, estimatedCost: "₹700-1,500", duration: "14-20 hours" },
      ],
    },
    stays: [
      { name: "Houseboat Stay", type: "Unique", priceRange: "₹6,000-15,000", rating: 4.8 },
      { name: "Beach Resort", type: "Resort", priceRange: "₹3,000-6,000", rating: 4.5 },
      { name: "Homestay", type: "Homestay", priceRange: "₹1,200-2,500", rating: 4.4 },
    ],
    detailedSuggestion: {
      title: "Divine Experience in God's Own Country",
      overview: "Kerala offers an unparalleled journey through tranquil backwaters, misty hill stations, pristine beaches, and rich cultural heritage. From houseboat cruises to ayurvedic rejuvenation, Kerala provides a perfect blend of relaxation, nature, and cultural immersion.",
      itinerary: [
        {
          day: 1,
          title: "Kochi Heritage Walk",
          activities: [
            "Explore Fort Kochi's colonial architecture",
            "See Chinese fishing nets at sunset",
            "Visit Santa Cruz Basilica",
            "Evening Kathakali performance"
          ]
        },
        {
          day: 2,
          title: "Alleppey Backwaters",
          activities: [
            "Board a traditional houseboat",
            "Cruise through palm-fringed canals",
            "Fresh Kerala meals on boat",
            "Overnight stay on houseboat"
          ]
        },
        {
          day: 3,
          title: "Munnar Tea Gardens",
          activities: [
            "Drive through scenic tea estates",
            "Visit Tea Museum",
            "Trek to Echo Point",
            "Sunset at Top Station"
          ]
        }
      ],
      packingList: [
        "Light cotton clothes",
        "Mosquito repellent",
        "Rain jacket or umbrella",
        "Comfortable walking shoes",
        "Sunscreen",
        "Binoculars for bird watching"
      ],
      localTips: [
        "Book houseboats directly for better rates",
        "Try village canoe tours for authentic experience",
        "Visit spice gardens for fresh spices",
        "Learn basic Malayalam greetings"
      ],
      bestExperiences: [
        "Overnight houseboat stay in Alleppey",
        "Kathakali dance performance",
        "Ayurvedic massage and treatment",
        "Theyyam ritual in North Kerala (seasonal)"
      ],
      foodRecommendations: [
        "Appam with Stew - breakfast staple",
        "Kerala Fish Curry with rice",
        "Banana chips and jackfruit chips",
        "Payasam - traditional dessert"
      ],
      budgetTips: [
        "Travel in groups for shared houseboat costs",
        "Eat at local 'meals' restaurants",
        "Use KSRTC buses for intercity travel",
        "Visit during shoulder season (Sep-Oct)"
      ]
    }
  },
  udaipur: {
    name: "Udaipur",
    country: "India",
    coordinates: {
      lat: 24.5854,
      lng: 73.7125
    },
    history: {
      title: "Venice of the East - Mewar Dynasty",
      content: "Udaipur was founded in 1559 by Maharana Udai Singh II after Chittorgarh fell to Mughal emperor Akbar. The city became the new capital of the Mewar Kingdom, one of Rajasthan's most prestigious princely states. The Mewar dynasty claims to be the world's oldest surviving dynasty, tracing lineage to the sun god. Udaipur's lakes were created by damming rivers, creating the stunning landscape that earned it the nickname 'Venice of the East'. The City Palace, Lake Pichola, and numerous other palaces showcase the grandeur of Mewar rulers who never bowed to Mughal supremacy.",
      established: "Founded in 1559 by Maharana Udai Singh II",
      highlights: [
        "Founded after fall of Chittorgarh to Mughals",
        "Mewar dynasty claims to be world's oldest ruling family",
        "City Palace is Rajasthan's largest palace complex",
        "James Bond's Octopussy was filmed here in 1983"
      ]
    },
    popularAttractions: [
      {
        name: "City Palace",
        type: "Royal Palace",
        rating: 4.7,
        description: "Largest palace complex in Rajasthan overlooking Lake Pichola",
        googleMapsUrl: "https://www.google.com/maps/place/City+Palace+Udaipur"
      },
      {
        name: "Lake Pichola",
        type: "Lake",
        rating: 4.8,
        description: "Romantic lake with island palaces and boat rides",
        googleMapsUrl: "https://www.google.com/maps/place/Lake+Pichola"
      },
      {
        name: "Jag Mandir",
        type: "Island Palace",
        rating: 4.5,
        description: "Stunning island palace accessible by boat",
        googleMapsUrl: "https://www.google.com/maps/place/Jag+Mandir"
      },
      {
        name: "Jagdish Temple",
        type: "Temple",
        rating: 4.4,
        description: "Indo-Aryan temple dedicated to Lord Vishnu",
        googleMapsUrl: "https://www.google.com/maps/place/Jagdish+Temple+Udaipur"
      }
    ],
    nearbyPlaces: [
      { name: "Kumbhalgarh", distance: "85 km", type: "Fort", description: "Second longest wall after Great Wall of China" },
      { name: "Ranakpur", distance: "90 km", type: "Jain Temple", description: "Exquisite marble Jain temple" },
      { name: "Chittorgarh", distance: "115 km", type: "Fort", description: "Largest fort in India with heroic history" },
      { name: "Mount Abu", distance: "165 km", type: "Hill Station", description: "Only hill station in Rajasthan" }
    ],
    weather: {
      temperature: 30,
      condition: "Sunny",
      humidity: 40,
      windSpeed: 8,
      icon: "sun",
    },
    bestTimeToVisit: {
      months: ["September", "October", "November", "December", "January", "February", "March"],
      season: "Winter",
      reason: "Perfect weather for exploring lakes, palaces, and romantic boat rides",
    },
    budget: {
      level: "medium",
      dailyEstimate: { min: 2500, max: 5000 },
      currency: "INR",
      breakdown: {
        accommodation: "₹1,500-3,500/night",
        food: "₹400-800/day",
        transport: "₹300-500/day",
        activities: "₹400-1,000/day",
      },
    },
    travelScore: {
      overall: 8.7,
      weather: 9,
      budget: 8,
      safety: 9,
      seasonal: 9,
      conditions: 8,
    },
    recommendation: {
      summary: "The City of Lakes offers romance, royalty, and timeless beauty!",
      highlights: [
        "Stunning Lake Pichola",
        "Magnificent City Palace",
        "Romantic sunset boat rides",
        "Vibrant local art scene",
      ],
    },
    safety: {
      level: "safe",
      advisory: "Very safe tourist destination with friendly locals.",
      tips: [
        "Book lake-view accommodations in advance",
        "Use official guides at palaces",
        "Carry water in summer months",
        "Negotiate auto fares before riding",
      ],
    },
    transport: {
      options: [
        { type: "Flight", available: true, estimatedCost: "₹4,000-9,000", duration: "1-2 hours" },
        { type: "Train", available: true, estimatedCost: "₹600-2,000", duration: "8-12 hours" },
        { type: "Bus", available: true, estimatedCost: "₹500-1,000", duration: "8-10 hours" },
      ],
    },
    stays: [
      { name: "Lake Palace Hotel", type: "Heritage", priceRange: "₹25,000-50,000", rating: 4.9 },
      { name: "Haveli Guesthouse", type: "Heritage", priceRange: "₹2,000-4,000", rating: 4.5 },
      { name: "Budget Hotel", type: "Hotel", priceRange: "₹800-1,500", rating: 4.0 },
    ],
    detailedSuggestion: {
      title: "Romance and Royalty in the City of Lakes",
      overview: "Udaipur, the Venice of the East, is Rajasthan's most romantic city. With its shimmering lakes, magnificent palaces, and old-world charm, Udaipur offers a fairy-tale experience that has captivated travelers, filmmakers, and royalty for centuries.",
      itinerary: [
        {
          day: 1,
          title: "Palace & Lake Exploration",
          activities: [
            "Morning at City Palace - the largest in Rajasthan",
            "Boat ride to Jag Mandir on Lake Pichola",
            "Lunch at lakeside restaurant",
            "Sunset from Ambrai Ghat"
          ]
        },
        {
          day: 2,
          title: "Temples & Art",
          activities: [
            "Sunrise at Fateh Sagar Lake",
            "Visit Jagdish Temple",
            "Explore Bagore ki Haveli museum",
            "Evening cultural show at Bagore"
          ]
        },
        {
          day: 3,
          title: "Outskirts & Culture",
          activities: [
            "Day trip to Kumbhalgarh Fort",
            "Visit Ranakpur Jain Temples",
            "Traditional Rajasthani cooking class",
            "Rooftop dinner with lake view"
          ]
        }
      ],
      packingList: [
        "Light, modest clothing",
        "Comfortable walking shoes",
        "Sun protection gear",
        "Camera for stunning views",
        "Light jacket for evenings",
        "Scarf for temple visits"
      ],
      localTips: [
        "Book sunset boat ride in advance",
        "Visit City Palace early to avoid crowds",
        "Explore old city on foot",
        "Ask locals for hidden rooftop cafes"
      ],
      bestExperiences: [
        "Sunset boat ride on Lake Pichola",
        "Dinner at Ambrai with palace views",
        "Vintage car museum visit",
        "Miniature painting workshop"
      ],
      foodRecommendations: [
        "Dal Baati Churma at Natraj",
        "Laal Maas - fiery mutton curry",
        "Kachori with sabzi for breakfast",
        "Malpua - sweet pancake dessert"
      ],
      budgetTips: [
        "Stay in old city for budget options with views",
        "Eat at local joints near Clock Tower",
        "Take shared autos to major attractions",
        "Free sunset views from many ghats"
      ]
    }
  },
  rishikesh: {
    name: "Rishikesh",
    country: "India",
    coordinates: {
      lat: 30.0869,
      lng: 78.2676
    },
    history: {
      title: "Yoga Capital of the World",
      content: "Rishikesh has been a spiritual center for thousands of years, mentioned in ancient Hindu scriptures as a place where sages and saints meditated. The town is believed to be where Lord Rama did penance for killing Ravana, and where Lakshman crossed the Ganges. Modern Rishikesh gained international fame when The Beatles visited Maharishi Mahesh Yogi's ashram in 1968, sparking global interest in yoga and meditation. Today, it's recognized as the 'Yoga Capital of the World' and a hub for spiritual seekers and adventure enthusiasts alike, with the sacred Ganges flowing through its heart.",
      established: "Ancient pilgrimage site, mentioned in Hindu scriptures",
      highlights: [
        "Ancient spiritual site mentioned in Hindu mythology",
        "Beatles visited in 1968, bringing global attention",
        "Declared Yoga Capital of the World by Indian government",
        "Starting point of Char Dham pilgrimage"
      ]
    },
    popularAttractions: [
      {
        name: "Laxman Jhula",
        type: "Suspension Bridge",
        rating: 4.5,
        description: "Iconic iron suspension bridge over Ganges",
        googleMapsUrl: "https://www.google.com/maps/place/Lakshman+Jhula"
      },
      {
        name: "Beatles Ashram",
        type: "Heritage Site",
        rating: 4.4,
        description: "Abandoned ashram with Beatles graffiti art",
        googleMapsUrl: "https://www.google.com/maps/place/Beatles+Ashram"
      },
      {
        name: "Triveni Ghat",
        type: "Holy Ghat",
        rating: 4.6,
        description: "Sacred bathing ghat with evening Ganga Aarti",
        googleMapsUrl: "https://www.google.com/maps/place/Triveni+Ghat"
      },
      {
        name: "Neelkanth Mahadev Temple",
        type: "Temple",
        rating: 4.5,
        description: "Ancient Shiva temple in the hills",
        googleMapsUrl: "https://www.google.com/maps/place/Neelkanth+Mahadev+Temple"
      }
    ],
    nearbyPlaces: [
      { name: "Haridwar", distance: "25 km", type: "Pilgrimage", description: "Holy city with Har Ki Pauri ghat" },
      { name: "Dehradun", distance: "45 km", type: "Capital City", description: "Gateway to Uttarakhand" },
      { name: "Mussoorie", distance: "75 km", type: "Hill Station", description: "Queen of Hills" },
      { name: "Tehri Dam", distance: "80 km", type: "Dam & Lake", description: "Asia's highest dam with water sports" }
    ],
    weather: {
      temperature: 25,
      condition: "Clear",
      humidity: 55,
      windSpeed: 6,
      icon: "sun",
    },
    bestTimeToVisit: {
      months: ["February", "March", "April", "May", "September", "October", "November"],
      season: "Spring/Autumn",
      reason: "Perfect for river rafting, yoga retreats, and spiritual experiences",
    },
    budget: {
      level: "low",
      dailyEstimate: { min: 1200, max: 3000 },
      currency: "INR",
      breakdown: {
        accommodation: "₹500-1,500/night",
        food: "₹300-500/day",
        transport: "₹200-400/day",
        activities: "₹500-1,500/day",
      },
    },
    travelScore: {
      overall: 8.3,
      weather: 8,
      budget: 9,
      safety: 9,
      seasonal: 8,
      conditions: 8,
    },
    recommendation: {
      summary: "Yoga capital of the world with adventure and spirituality!",
      highlights: [
        "World-class yoga ashrams",
        "Thrilling river rafting",
        "Sacred Ganga aarti",
        "Bungee jumping",
      ],
    },
    safety: {
      level: "safe",
      advisory: "Very safe spiritual town. Exercise caution during water activities.",
      tips: [
        "Book rafting with certified operators",
        "Respect ashram rules and timings",
        "Carry ID for temple visits",
        "Avoid swimming in strong currents",
      ],
    },
    transport: {
      options: [
        { type: "Flight + Drive", available: true, estimatedCost: "₹4,000-8,000", duration: "1.5 hrs + 1 hr" },
        { type: "Train + Taxi", available: true, estimatedCost: "₹500-1,500", duration: "6-8 hours" },
        { type: "Bus", available: true, estimatedCost: "₹400-800", duration: "6-7 hours" },
      ],
    },
    stays: [
      { name: "Yoga Ashram", type: "Ashram", priceRange: "₹500-2,000", rating: 4.3 },
      { name: "Riverside Resort", type: "Resort", priceRange: "₹2,500-5,000", rating: 4.5 },
      { name: "Backpacker Hostel", type: "Hostel", priceRange: "₹300-700", rating: 4.2 },
    ],
    detailedSuggestion: {
      title: "Spiritual Adventure in Rishikesh",
      overview: "Rishikesh, nestled in the Himalayan foothills along the sacred Ganges, offers a unique blend of spirituality and adventure. Whether you seek inner peace through yoga or an adrenaline rush from rafting and bungee jumping, Rishikesh delivers transformative experiences.",
      itinerary: [
        {
          day: 1,
          title: "Spiritual Immersion",
          activities: [
            "Early morning yoga session at an ashram",
            "Walk across Laxman Jhula bridge",
            "Visit Parmarth Niketan ashram",
            "Evening Ganga Aarti ceremony"
          ]
        },
        {
          day: 2,
          title: "Adventure Day",
          activities: [
            "River rafting on Grade 3-4 rapids",
            "Cliff jumping (optional)",
            "Lunch at beachside camp",
            "Explore Beatles Ashram"
          ]
        },
        {
          day: 3,
          title: "Exploration & Relaxation",
          activities: [
            "Sunrise meditation by the Ganga",
            "Trek to Neer Garh Waterfall",
            "Ayurvedic massage",
            "Cafe hopping in Tapovan"
          ]
        }
      ],
      packingList: [
        "Quick-dry clothes for rafting",
        "Yoga mat (or rent locally)",
        "Water shoes or sandals",
        "Modest clothing for ashrams",
        "Sunscreen and insect repellent",
        "Small backpack for day trips"
      ],
      localTips: [
        "Book rafting for morning - less crowded",
        "Attend free yoga classes at ashrams",
        "Rishikesh is vegetarian and alcohol-free",
        "Respect the holy nature of the Ganges"
      ],
      bestExperiences: [
        "Sunrise yoga by the Ganges",
        "16km river rafting expedition",
        "Bungee jumping at Mohan Chatti",
        "Sound healing meditation session"
      ],
      foodRecommendations: [
        "Chole Bhature at local shops",
        "Fresh fruit smoothie bowls",
        "Organic cafe meals in Tapovan",
        "Traditional sattvic ashram food"
      ],
      budgetTips: [
        "Stay in ashrams for cheapest accommodation",
        "Eat at local dhabas near Ram Jhula",
        "Walk between attractions - it's scenic",
        "Join group rafting for lower rates"
      ]
    }
  },
  varanasi: {
    name: "Varanasi",
    country: "India",
    coordinates: {
      lat: 25.3176,
      lng: 82.9739
    },
    history: {
      title: "World's Oldest Living City",
      content: "Varanasi, also known as Kashi and Benaras, is considered one of the oldest continuously inhabited cities in the world, with a history spanning over 5,000 years. The city is mentioned in the Rigveda, Ramayana, and Mahabharata. Lord Buddha gave his first sermon at nearby Sarnath in 528 BCE. Varanasi has been a center of learning, art, music, and spirituality for millennia. Mark Twain famously said, 'Benaras is older than history, older than tradition, older even than legend, and looks twice as old as all of them put together.' The city is the spiritual capital of Hinduism, where death leads to moksha (liberation).",
      established: "Over 5,000 years old, mentioned in ancient scriptures",
      highlights: [
        "One of the world's oldest continuously inhabited cities",
        "Buddha gave first sermon at Sarnath nearby",
        "Spiritual capital of Hinduism - death here grants moksha",
        "Center of learning, music, and Banarasi silk weaving"
      ]
    },
    popularAttractions: [
      {
        name: "Dashashwamedh Ghat",
        type: "Holy Ghat",
        rating: 4.7,
        description: "Main ghat with spectacular daily Ganga Aarti",
        googleMapsUrl: "https://www.google.com/maps/place/Dashashwamedh+Ghat"
      },
      {
        name: "Kashi Vishwanath Temple",
        type: "Temple",
        rating: 4.8,
        description: "One of the most sacred Shiva temples in India",
        googleMapsUrl: "https://www.google.com/maps/place/Kashi+Vishwanath+Temple"
      },
      {
        name: "Sarnath",
        type: "Buddhist Site",
        rating: 4.5,
        description: "Where Buddha gave his first sermon",
        googleMapsUrl: "https://www.google.com/maps/place/Sarnath"
      },
      {
        name: "Manikarnika Ghat",
        type: "Cremation Ghat",
        rating: 4.3,
        description: "Sacred cremation ground burning for thousands of years",
        googleMapsUrl: "https://www.google.com/maps/place/Manikarnika+Ghat"
      }
    ],
    nearbyPlaces: [
      { name: "Sarnath", distance: "10 km", type: "Buddhist", description: "Buddha's first sermon site" },
      { name: "Allahabad (Prayagraj)", distance: "125 km", type: "Pilgrimage", description: "Triveni Sangam confluence" },
      { name: "Bodhgaya", distance: "250 km", type: "Buddhist", description: "Buddha's enlightenment site" },
      { name: "Ayodhya", distance: "200 km", type: "Pilgrimage", description: "Birthplace of Lord Rama" }
    ],
    weather: {
      temperature: 32,
      condition: "Warm",
      humidity: 50,
      windSpeed: 10,
      icon: "sun",
    },
    bestTimeToVisit: {
      months: ["October", "November", "December", "January", "February", "March"],
      season: "Winter",
      reason: "Pleasant weather for ghat walks and spiritual experiences",
    },
    budget: {
      level: "low",
      dailyEstimate: { min: 1000, max: 2500 },
      currency: "INR",
      breakdown: {
        accommodation: "₹500-1,200/night",
        food: "₹200-400/day",
        transport: "₹150-300/day",
        activities: "₹200-600/day",
      },
    },
    travelScore: {
      overall: 8.0,
      weather: 7,
      budget: 9,
      safety: 7,
      seasonal: 8,
      conditions: 8,
    },
    recommendation: {
      summary: "The spiritual heart of India - oldest living city in the world!",
      highlights: [
        "Mesmerizing Ganga Aarti",
        "Ancient ghats and temples",
        "Silk weaving heritage",
        "Street food paradise",
      ],
    },
    safety: {
      level: "moderate",
      advisory: "Generally safe but stay alert in crowded areas.",
      tips: [
        "Hire official guides at ghats",
        "Be cautious of touts and scams",
        "Keep valuables secure",
        "Drink only bottled water",
      ],
    },
    transport: {
      options: [
        { type: "Flight", available: true, estimatedCost: "₹3,000-7,000", duration: "1.5-2 hours" },
        { type: "Train", available: true, estimatedCost: "₹400-1,500", duration: "8-12 hours" },
        { type: "Bus", available: true, estimatedCost: "₹500-900", duration: "10-14 hours" },
      ],
    },
    stays: [
      { name: "Heritage Haveli", type: "Heritage", priceRange: "₹2,000-4,500", rating: 4.4 },
      { name: "Ghat View Hotel", type: "Hotel", priceRange: "₹1,000-2,000", rating: 4.1 },
      { name: "Backpacker Hostel", type: "Hostel", priceRange: "₹300-600", rating: 4.0 },
    ],
    detailedSuggestion: {
      title: "Spiritual Awakening in the Eternal City",
      overview: "Varanasi, one of the world's oldest continuously inhabited cities, is the spiritual capital of India. The city's ancient ghats, timeless rituals, winding lanes, and profound spiritual energy offer an experience that transforms and stays with you forever.",
      itinerary: [
        {
          day: 1,
          title: "Ghat Exploration",
          activities: [
            "Sunrise boat ride on the Ganges",
            "Walk along Dashashwamedh to Assi Ghat",
            "Visit Kashi Vishwanath Temple",
            "Evening Ganga Aarti at Dashashwamedh"
          ]
        },
        {
          day: 2,
          title: "Heritage & Culture",
          activities: [
            "Morning yoga session at a ghat",
            "Explore Sarnath - Buddha's first sermon site",
            "Visit silk weaving workshops",
            "Evening walk through old city lanes"
          ]
        },
        {
          day: 3,
          title: "Local Experiences",
          activities: [
            "Early morning temple visits",
            "Classical music concert (if available)",
            "Street food tour",
            "Shopping for Banarasi silk"
          ]
        }
      ],
      packingList: [
        "Modest, comfortable clothing",
        "Slip-on shoes for temples",
        "Small flashlight for ghat walks",
        "Hand sanitizer",
        "Light scarf for temple visits",
        "Stomach medicine as precaution"
      ],
      localTips: [
        "Hire a local guide for first ghat walk",
        "Wake up for sunrise - it's magical",
        "Remove shoes at temples and ghats",
        "Be respectful of cremation rituals"
      ],
      bestExperiences: [
        "Sunrise boat ride with chai",
        "Ganga Aarti from a boat",
        "Lost in the old city lanes",
        "Authentic Banarasi paan"
      ],
      foodRecommendations: [
        "Kachori Sabzi at Kashi Chat Bhandar",
        "Banarasi Paan - must try",
        "Malaiyo - winter specialty",
        "Lassi at Blue Lassi Shop"
      ],
      budgetTips: [
        "Share boat rides with other tourists",
        "Eat at local street food stalls",
        "Walk the ghats instead of taking rickshaws",
        "Buy silk directly from weavers in Sarai Mohana"
      ]
    }
  },
}

export function getDestination(query: string): TravelDestination | null {
  const normalized = query.toLowerCase().trim()
  return mockDestinations[normalized] || null
}

export function searchDestinations(query: string): string[] {
  const normalized = query.toLowerCase().trim()
  return Object.keys(mockDestinations).filter((key) =>
    key.includes(normalized) || mockDestinations[key].name.toLowerCase().includes(normalized)
  )
}
