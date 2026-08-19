import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import DestinationModal from '../components/DestinationModal';

interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

interface Destination {
  id: number;
  title: string;
  location: string;
  tag: string;
  image: string;
  duration: string;
  groupSize: string;
  tourType: string;
  highlights: string[];
  itinerary: ItineraryDay[];
}

const destinations: Destination[] = [
  {
    id: 1,
    title: 'Dubai',
    location: 'Dubai UAE',
    tag: 'Iconic Luxury',
    image: '/pics/dubai.jpeg',
    duration: '5 Nights 6 Days',
    groupSize: 'Unlimited',
    tourType: 'Group',
    highlights: [
      'Burj Khalifa Observation Deck access',
      'Desert Safari with BBQ dinner & show',
      'Guided city tour of modern & historic Dubai',
      'Premium Marina Dhow Cruise with buffet',
      'Day trip to Miracle Garden & Global Village'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Sharjah / Dubai',
        description: 'Upon arrival at the Sharjah International Airport, our tour manager will welcome and guide you to Dubai. Check into the hotel and spend the rest of the morning relaxing. Spend the evening with a dhow cruise on the Dubai Marina. The experience includes dining, live music, and sightseeing from the cruise.'
      },
      {
        day: 2,
        title: 'Dubai City Tour',
        description: 'Today, after breakfast, you will head out for a city tour. You will visit most of the city\'s top attractions, including the Dubai Frame, the Dubai Miracle Garden, the Dubai Mall, Ski Dubai, the Dubai Museum of the Future, and the Jumeirah Mosque. The highlight of the day is a visit to Burj Khalifa, the tallest manmade structure in the world. Don\'t miss the view from the observation deck on the 124th floor.'
      },
      {
        day: 3,
        title: 'Desert Safari',
        description: 'Today is dedicated to desert safari. An experienced safari driver will take you on a 4x4 for some dune bashing. Enjoy a range of adventurous activities, including sand-skiing, sandboarding, camel riding, and hot-air balloon riding. Spend the night stargazing on a desert camp and enjoy dinner with the local Bedouins.'
      },
      {
        day: 4,
        title: 'Leisure & Shopping',
        description: 'Explore the modern shopping hubs of Dubai at your own pace. Spend the day buying souvenirs at the Gold Souk or enjoying the luxury brands at Mall of the Emirates.'
      },
      {
        day: 5,
        title: 'Departure',
        description: 'Check out from the hotel. Based on your flight timings, transfer to the airport for your departure flight back home with wonderful memories.'
      }
    ]
  },
  {
    id: 2,
    title: 'Sharjah',
    location: 'Sharjah UAE',
    tag: 'Cultural Heritage',
    image: '/pics/sharjah.jpeg',
    duration: '3 Nights 4 Days',
    groupSize: 'Unlimited',
    tourType: 'Group',
    highlights: [
      'Sharjah Museum of Islamic Civilization',
      'Explore the historic Heart of Sharjah',
      'Traditional Souk Al Arsah shopping',
      'Experience the Rain Room art installation',
      'Mleiha Archaeological Center desert tour'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Sharjah',
        description: 'Arrive at Sharjah Airport and transfer to your hotel. In the evening, visit the Al Majaz Waterfront to witness the beautiful fountain show and stroll along the scenic Khalid Lagoon.'
      },
      {
        day: 2,
        title: 'Culture & Museum Tour',
        description: 'Visit the Sharjah Museum of Islamic Civilization, housing thousands of rare Islamic artifacts. Later, explore the Heart of Sharjah heritage area, walking through ancient architecture and traditional souks like Souk Al Arsah.'
      },
      {
        day: 3,
        title: 'Rain Room & Mleiha Desert',
        description: 'Experience the unique Rain Room installation where you walk through rain without getting wet. In the afternoon, take a 4x4 excursion to the Mleiha Archaeological Center to see ancient tombs and enjoy a desert sunset.'
      },
      {
        day: 4,
        title: 'Departure',
        description: 'Enjoy a relaxed breakfast at the hotel, check out, and transfer back to Sharjah International Airport for your return flight.'
      }
    ]
  },
  {
    id: 3,
    title: 'Abu Dhabi',
    location: 'Abu Dhabi UAE',
    tag: 'Grand Leisure',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=900',
    duration: '4 Nights 5 Days',
    groupSize: 'Unlimited',
    tourType: 'Group',
    highlights: [
      'Sheikh Zayed Grand Mosque tour',
      'Admission to Louvre Abu Dhabi Museum',
      'Thrill rides at Ferrari World Abu Dhabi',
      'Scenic drive along the Corniche',
      'Presidential Palace (Qasr Al Watan) tour'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Abu Dhabi',
        description: 'Arrive in the capital city of UAE. Transfer to your luxury hotel, check in, and spend the evening enjoying a premium dining experience overlooking the Arabian Gulf.'
      },
      {
        day: 2,
        title: 'Grand Mosque & Louvre Museum',
        description: 'Explore the architectural masterpiece that is the Sheikh Zayed Grand Mosque. In the afternoon, visit the iconic Louvre Abu Dhabi on Saadiyat Island, marveling at its spectacular floating dome architecture and global art collection.'
      },
      {
        day: 3,
        title: 'Ferrari World & Yas Island',
        description: 'Spend an action-packed day at Yas Island. Ride the world\'s fastest roller coaster at Ferrari World Abu Dhabi and explore Yas Mall for premium luxury shopping.'
      },
      {
        day: 4,
        title: 'Qasr Al Watan Palace',
        description: 'Visit Qasr Al Watan, the magnificent working Presidential Palace. Walk through its grand halls and libraries to learn about the nation\'s governing heritage.'
      },
      {
        day: 5,
        title: 'Departure',
        description: 'After checkout, enjoy some free time on the Corniche Beach before transferring to Abu Dhabi International Airport for your departure.'
      }
    ]
  },
  {
    id: 4,
    title: 'Saudi Arabia',
    location: 'Saudi Arabia',
    tag: 'Sacred & Ancient',
    image: '/pics/saudi.jpeg',
    duration: '6 Nights 7 Days',
    groupSize: 'Unlimited',
    tourType: 'Group',
    highlights: [
      'UNESCO heritage site of Al-Ula tour',
      'Explore historic Diriyah in Riyadh',
      'Kingdom Centre tower sky bridge visit',
      'Jeddah Al-Balad historic district walk',
      'Guided desert stargazing excursion'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Riyadh',
        description: 'Arrive in the vibrant capital of Saudi Arabia. Transfer to your hotel and visit the Kingdom Centre tower in the evening to walk across the Sky Bridge for panoramic views.'
      },
      {
        day: 2,
        title: 'Historic Diriyah & Masmak Fort',
        description: 'Tour Diriyah, the birthplace of the Saudi state, and explore the ancient mud-brick city of At-Turaif. Later, visit the historic Al Masmak Fortress in old Riyadh.'
      },
      {
        day: 3,
        title: 'Fly to Al-Ula',
        description: 'Take a short flight to Al-Ula. Check into your desert resort and watch the spectacular sunset over Elephant Rock.'
      },
      {
        day: 4,
        title: 'Hegra UNESCO Sites',
        description: 'Spend the day exploring Hegra, Saudi Arabia\'s first UNESCO World Heritage site, featuring remarkably preserved monumental tombs carved into sandstone cliffs.'
      },
      {
        day: 5,
        title: 'Fly to Jeddah',
        description: 'Arrive in Jeddah, the bride of the Red Sea. Wander through the historical district of Al-Balad, marveling at the traditional coral stone architecture.'
      },
      {
        day: 6,
        title: 'Jeddah Corniche & Mosque',
        description: 'Walk along the Jeddah Corniche, view the King Fahd\'s Fountain, and visit the iconic floating Al Rahma Mosque.'
      },
      {
        day: 7,
        title: 'Departure',
        description: 'Check out from your hotel and transfer to Jeddah International Airport for your flight back home.'
      }
    ]
  },
  {
    id: 5,
    title: 'Malaysia',
    location: 'Malaysia',
    tag: 'Tropical Splendor',
    image: '/pics/malasia.jpeg',
    duration: '5 Nights 6 Days',
    groupSize: 'Unlimited',
    tourType: 'Group',
    highlights: [
      'Petronas Twin Towers visit in KL',
      'Batu Caves temples guided walk',
      'Genting Highlands cable car ride',
      'Sunset beach trip in Langkawi',
      'George Town Penang street art tour'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Kuala Lumpur',
        description: 'Arrive at KLIA and transfer to your hotel. In the evening, visit the Petronas Twin Towers skybridge and experience the bustling street food at Jalan Alor.'
      },
      {
        day: 2,
        title: 'Batu Caves & Genting Highlands',
        description: 'Climb the colorful steps of Batu Caves temple. Then head to Genting Highlands, riding the Awana SkyWay cable car over the ancient rainforest to the mountain peak resort.'
      },
      {
        day: 3,
        title: 'Fly to Langkawi Island',
        description: 'Take a domestic flight to Langkawi. Check into your beach resort and spend the afternoon relaxing on the pristine white sands of Pantai Cenang.'
      },
      {
        day: 4,
        title: 'Langkawi Island Hopping',
        description: 'Take a shared boat tour around the islets of Langkawi, visiting the Lake of the Pregnant Maiden and observing wild eagles feeding.'
      },
      {
        day: 5,
        title: 'Langkawi Cable Car & SkyBridge',
        description: 'Ride the Langkawi SkyCab to the top of Mount Machinchang and walk across the spectacular SkyBridge suspended above the forest canopy.'
      },
      {
        day: 6,
        title: 'Departure',
        description: 'After checkout, transfer to Langkawi Airport for your departure flight back home.'
      }
    ]
  },
  {
    id: 6,
    title: 'Singapore',
    location: 'Singapore',
    tag: 'Futuristic Garden',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=900',
    duration: '4 Nights 5 Days',
    groupSize: 'Unlimited',
    tourType: 'Group',
    highlights: [
      'Gardens by the Bay & Flower Dome',
      'Sentosa Island cable car & beach day',
      'Universal Studios Singapore ticket',
      'Singapore Zoo Night Safari tour',
      'Orchard Road shopping experience'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Singapore',
        description: 'Arrive at the award-winning Changi Airport. Transfer to your hotel and visit Gardens by the Bay in the evening to witness the spectacular Supertree Grove Light Show.'
      },
      {
        day: 2,
        title: 'City Tour & Sentosa Island',
        description: 'Take a morning city tour visiting Merlion Park, Chinatown, and Little India. In the afternoon, ride the cable car to Sentosa Island for beachside fun and the Wings of Time show.'
      },
      {
        day: 3,
        title: 'Universal Studios Singapore',
        description: 'Enjoy a full-day pass to Universal Studios Singapore on Sentosa, experiencing world-class rides, shows, and attractions themed after blockbuster films.'
      },
      {
        day: 4,
        title: 'Zoo Night Safari',
        description: 'Spend the day shopping on Orchard Road. In the evening, head to the world\'s first Night Safari to see nocturnal animals in their natural habitats.'
      },
      {
        day: 5,
        title: 'Departure',
        description: 'Check out of your hotel and transfer to Changi Airport. Arrive early to experience the Jewel Changi and its giant indoor waterfall before boarding your flight.'
      }
    ]
  },
  {
    id: 7,
    title: 'Oman',
    location: 'Sultanate of Oman',
    tag: 'Arabian Treasure',
    image: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?q=80&w=900',
    duration: '6 Nights 7 Days',
    groupSize: 'Unlimited',
    tourType: 'Group',
    highlights: [
      'Dolphin watching tour in Muscat Bay',
      'Salalah Khareef misty mountains & waterfalls',
      'Nizwa Fort & ancient souq exploration',
      'Wadi Shab canyon trekking & natural pools',
      'Khasab dhow cruise through Musandam fjords'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Muscat',
        description: 'Land at Muscat International Airport and check into your hotel. In the afternoon, visit the iconic Sultan Qaboos Grand Mosque with its magnificent chandelier and Persian carpet. Evening stroll at Mutrah Corniche.'
      },
      {
        day: 2,
        title: 'Dolphin Watching & Muscat Bay',
        description: 'Early morning boat trip into the Gulf of Oman for an unforgettable dolphin watching experience — pods of spinner and bottlenose dolphins leap alongside your boat. Afternoon visit to Mutrah Souq for silver jewellery, frankincense and Omani khanjar daggers.'
      },
      {
        day: 3,
        title: 'Nizwa Fort & Ancient Souq',
        description: 'Drive to Nizwa, the ancient capital of Oman. Explore the magnificent 17th-century Nizwa Fort and its circular tower. Browse the traditional souq famous for silver craftwork, pottery, and livestock. Continue to Bahla Fort, a UNESCO World Heritage site.'
      },
      {
        day: 4,
        title: 'Wadi Shab Canyon Trek',
        description: 'Hike through the dramatic Wadi Shab gorge with its turquoise pools and cascading waterfalls hidden between towering limestone cliffs. Swim through a cave to reach a hidden waterfall inside the mountain — a truly magical experience.'
      },
      {
        day: 5,
        title: 'Khasab — Musandam Fjords',
        description: 'Travel to Khasab, the gateway to Musandam. Board a traditional dhow cruise through Norway-of-Arabia fjords, with turquoise inlets, mountain villages, and swimming stops. Watch for dolphins along the coast and visit Telegraph Island. Evening at leisure in Khasab.'
      },
      {
        day: 6,
        title: 'Salalah — Mountains & Waterfalls',
        description: "Fly to Salalah, Oman's southern gem. During the Khareef season the mountains turn lush green with mist and waterfalls. Visit Wadi Darbat, Ayn Athum waterfall, and the Frankincense Land museum. Relax at the white sand beaches of Al Mughsayl."
      },
      {
        day: 7,
        title: 'Departure',
        description: "Return to Muscat for your international flight home, carrying memories of Oman's timeless landscapes, warm hospitality, and ancient heritage."
      }
    ]
  },
  {
    id: 8,
    title: 'Hajj Pilgrimage',
    location: 'Makkah, Saudi Arabia',
    tag: 'Spiritual Journey',
    image: '/pics/mina.jpeg',
    duration: '14 Nights 15 Days',
    groupSize: 'Unlimited',
    tourType: 'Group',
    highlights: [
      'Guided Hajj rituals with scholars',
      'Premium hotel stay near Haram',
      'Air-conditioned holy sites transit',
      'Daily gourmet buffet catering',
      '24/7 dedicated support & medical team'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Makkah & Umrah Al-Tamattu',
        description: 'Arrive in Makkah. Check into your premium hotel, perform Ghusl, and proceed to the Holy Haram with our experienced group scholars to perform your Umrah.'
      },
      {
        day: 2,
        title: 'Makkah Prayers & Prep Lectures',
        description: 'Spend the day in worship at the Haram. In the evening, attend our scholar lectures detailing the Hajj step-by-step guidelines and spiritual preparations.'
      },
      {
        day: 3,
        title: 'Ziyarah of Historical Sites',
        description: 'Visit historical sites in Makkah, including Cave Hira (Jabal al-Nour), Jabal Thawr, and the plains of Arafat and Mina to familiarize yourself with the Hajj map.'
      },
      {
        day: 4,
        title: 'Rest & Final Preparations',
        description: 'Maintain focus on prayers at the Holy Kaaba. Prepare your Hajj bags and gear for the transition to Mina.'
      },
      {
        day: 5,
        title: '8th Dhul Hijjah - Move to Mina',
        description: 'Enter state of Ihram and transfer to our air-conditioned Mina tents. Perform all five daily prayers in Mina.'
      },
      {
        day: 6,
        title: '9th Dhul Hijjah - Arafat & Muzdalifah',
        description: 'Transfer to Arafat for Wuquf (the core ritual of Hajj). Listen to the Hajj sermon. After sunset, proceed silently to Muzdalifah to collect pebbles and sleep under the open sky.'
      },
      {
        day: 7,
        title: '10th Dhul Hijjah - Jamarat & Eid',
        description: 'Return to Mina. Perform the stoning of Jamarat al-Aqabah, complete animal sacrifice (Qurbani), shave/cut hair, exit Ihram, and proceed to Haram for Tawaf al-Ifadah.'
      },
      {
        day: 8,
        title: '11th-12th Dhul Hijjah - Tashreeq Days',
        description: 'Stay in Mina tents, performing stoning of all three Jamarat after midday, engaged in constant remembrance of Allah.'
      },
      {
        day: 9,
        title: '13th Dhul Hijjah - Makkah Return',
        description: 'Complete final stoning, return to Makkah hotel, and perform Tawaf al-Wida (Farewell Tawaf).'
      },
      {
        day: 10,
        title: 'Move to Madinah Al-Munawwarah',
        description: 'Board our luxury air-conditioned coaches to travel to the Prophet\'s City, Madinah. Check into your hotel close to Masjid an-Nabawi.'
      },
      {
        day: 11,
        title: 'Prophet\'s Mosque & Rawdah Visit',
        description: 'Offer prayers at Masjid an-Nabawi. Enter the Rawdah ash-Sharifah (Garden of Paradise) to offer prayers and pay salutations to Prophet Muhammad (PBUH).'
      },
      {
        day: 12,
        title: 'Madinah Ziyarah Tour',
        description: 'Guided tour of historical locations in Madinah, including Masjid Quba (first mosque), Masjid Qiblatayn, and the Mount Uhud martyrs\' burial ground.'
      },
      {
        day: 13,
        title: 'Prayers & Self Reflection',
        description: 'Spend the day in worship and reflection at the Prophet\'s Mosque.'
      },
      {
        day: 14,
        title: 'Madinah Final Farewell',
        description: 'Offer final prayers and salutations at Rawdah. Stroll through the date markets of Madinah.'
      },
      {
        day: 15,
        title: 'Departure from Madinah Airport',
        description: 'Check out of your hotel and transfer to Madinah Airport for your return flight home, fully spiritually rejuvenated.'
      }
    ]
  },
  {
    id: 9,
    title: 'Umrah Package',
    location: 'Makkah, Saudi Arabia',
    tag: 'Divine Blessings',
    image: '/pics/makkah.jpeg',
    duration: '9 Nights 10 Days',
    groupSize: 'Unlimited',
    tourType: 'Group',
    highlights: [
      'Guided Umrah rituals assistance',
      '5-Star Makkah & Madinah hotels',
      'Haramain high-speed train tickets',
      'Ziyarah tours in both holy cities',
      'Round-the-clock local ground support'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Jeddah & Transfer to Makkah',
        description: 'Arrive at Jeddah Airport. Meet our representative, board the private transfer to Makkah, check in at your hotel, and perform your Umrah rituals under scholar guidance.'
      },
      {
        day: 2,
        title: 'Prayers in Holy Kaaba',
        description: 'Spend the day in prayers and worship at the Holy Haram. Enjoy the proximity of your hotel to the Haram gates.'
      },
      {
        day: 3,
        title: 'Makkah Ziyarah Tour',
        description: 'Explore historical sites around Makkah, including Mina, Arafat, Muzdalifah, Jabal al-Nour (Cave Hira), and Jabal Thawr.'
      },
      {
        day: 4,
        title: 'Tawaf & Spiritual Rest',
        description: 'Perform voluntary Tawaf (circumambulation) and enjoy a quiet day of reading Quran and reflection inside the Haram.'
      },
      {
        day: 5,
        title: 'Haramain Train to Madinah',
        description: 'Check out and board the ultra-modern Haramain High-Speed Rail to Madinah. Check in at your hotel directly facing the Prophet\'s Mosque (Masjid an-Nabawi).'
      },
      {
        day: 6,
        title: 'Salutations at Rawdah ash-Sharifah',
        description: 'Offer prayers at Masjid an-Nabawi. Walk into the sacred Rawdah to offer prayers and send peace upon the Holy Prophet (PBUH).'
      },
      {
        day: 7,
        title: 'Madinah Historical Tours',
        description: 'Visit Masjid Quba, Mount Uhud, and the site of the Battle of Trench. Learn about the early history of Islam.'
      },
      {
        day: 8,
        title: 'Worship in Prophet\'s Mosque',
        description: 'Devote your day to worship, Dhikr, and reflection inside the magnificent Prophet\'s Mosque.'
      },
      {
        day: 9,
        title: 'Madinah Date Markets Shopping',
        description: 'Visit the local Ajwa date farms and markets to purchase gifts and dates for family and friends.'
      },
      {
        day: 10,
        title: 'Departure from Madinah Airport',
        description: 'Complete check out and transfer to Madinah Airport for your flight back home, carrying blessed memories.'
      }
    ]
  }
];

interface DestinationsProps {
  onBookClick: (destName: string) => void;
}

export default function Destinations({ onBookClick }: DestinationsProps) {
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCardClick = (dest: Destination) => {
    setSelectedDest(dest);
    setIsModalOpen(true);
  };

  const handleBookClick = (destName: string) => {
    setIsModalOpen(false);
    setSelectedDest(null);
    onBookClick(destName);
  };

  return (
    <section id="destinations" className="py-24 bg-[#FAFAFA] border-b border-[#ECECEC]/60">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
          <div className="space-y-3">
            <span className="font-heading text-[10px] tracking-[0.25em] text-[#C8A45C] uppercase font-semibold">
              Curated Escapes
            </span>
            <h2 className="text-3xl md:text-5xl font-light font-serif tracking-tight text-[#111111] leading-tight">
              Featured Destinations
            </h2>
          </div>
          <p className="max-w-md text-xs md:text-sm text-[#666666] leading-relaxed font-sans font-light">
            Each destination has been selected for its unique culture, exclusive accommodations, and capacity to inspire your travels.
          </p>
        </div>

        {/* Destination Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest, index) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative h-[420px] rounded-[28px] overflow-hidden cursor-pointer bg-[#ECECEC] shadow-luxury"
              onClick={() => handleCardClick(dest)}
            >
              {/* Zooming Image Background */}
              <motion.div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-110"
                style={{ backgroundImage: `url('${dest.image}')` }}
              />

              {/* Dark/Gold Premium Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-black/10 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

              {/* Tag - Top Left */}
              <div className="absolute top-6 left-6 z-10">
                <span className="px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-[9px] tracking-widest uppercase font-semibold text-white">
                  {dest.tag}
                </span>
              </div>

              {/* Card Details - Bottom Left */}
              <div className="absolute bottom-8 left-8 right-8 z-10 flex items-end justify-between text-white">
                <div className="space-y-1">
                  <span className="font-heading text-[10px] tracking-widest uppercase text-[#C8A45C] font-semibold">
                    {dest.location}
                  </span>
                  <h3 className="text-2xl font-serif text-white tracking-wide">
                    {dest.title}
                  </h3>
                </div>

                {/* Micro Interaction Arrow */}
                <motion.div
                  className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all duration-300 group-hover:bg-[#C8A45C] group-hover:border-[#C8A45C]"
                  whileHover={{ scale: 1.1 }}
                >
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
                </motion.div>
              </div>

              {/* Hover Glow Light Border Effect */}
              <div className="absolute inset-0 rounded-[28px] border border-white/10 group-hover:border-[#C8A45C]/50 pointer-events-none transition-all duration-500" />
            </motion.div>
          ))}
        </div>

      </div>

      {/* Destination highlights modal */}
      <AnimatePresence>
        {isModalOpen && (
          <DestinationModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            destination={selectedDest}
            onBookClick={handleBookClick}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
