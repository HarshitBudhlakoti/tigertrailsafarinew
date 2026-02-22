export const byAir = [
  {
    name: "Pantnagar Airport (PGH)",
    distance: "Approximately 80 km from Ramnagar",
    description:
      "Pantnagar Airport is the nearest airport to Jim Corbett National Park. It is a small domestic airport located in the Udham Singh Nagar district of Uttarakhand. While flight frequency is limited, it offers the most convenient air access to the park. From the airport, the scenic drive to Ramnagar takes around two hours through the agricultural plains and foothills of the Terai.",
    connections: [
      "Daily flights from Delhi (seasonal — check current schedules)",
      "Flights operated primarily by regional carriers",
      "Pre-arranged taxi or resort pickup is the best onward transport option",
      "The airport has limited facilities — plan accordingly",
    ],
  },
  {
    name: "Indira Gandhi International Airport, Delhi (DEL)",
    distance: "Approximately 260 km from Ramnagar",
    description:
      "Delhi's international airport is the most commonly used air gateway for Corbett-bound travellers, especially those flying in from other parts of India or internationally. Although it is a five to six hour drive from Corbett, the excellent road connectivity via national highways makes this a smooth and scenic journey. Most visitors combine the drive with a stop in Moradabad or simply enjoy the transition from city to wilderness.",
    connections: [
      "Connected to all major Indian cities and international destinations",
      "Domestic terminals handle dozens of daily flights from Mumbai, Bangalore, Kolkata, Chennai, and more",
      "Pre-booked taxi or private car is the recommended onward transport",
      "Luxury coach services are available from Delhi to Ramnagar",
    ],
  },
  {
    name: "Jolly Grant Airport, Dehradun (DED)",
    distance: "Approximately 230 km from Ramnagar",
    description:
      "Dehradun's Jolly Grant Airport is an alternative option, particularly for visitors who wish to combine their Corbett trip with a visit to Mussoorie, Rishikesh, or Haridwar. The drive from Dehradun to Corbett passes through scenic Uttarakhand landscapes and takes approximately five to six hours. This route is less commonly used but offers a beautiful journey through the heart of the state.",
    connections: [
      "Daily flights from Delhi, Mumbai, Bangalore, and other major cities",
      "Well-connected domestic airport with modern facilities",
      "The road journey to Ramnagar passes through Haridwar and the Kumaon foothills",
      "Can be combined with a Rishikesh or Haridwar stopover",
    ],
  },
];

export const byTrain = [
  {
    name: "Ramnagar Railway Station (RMR)",
    distance: "The railway station is in Ramnagar town, the gateway to Jim Corbett National Park",
    description:
      "Ramnagar Railway Station is the nearest railhead to Jim Corbett and is well connected to Delhi and other cities in northern India. Arriving by train is one of the most convenient and atmospheric ways to reach Corbett — the journey from Delhi takes you through the Indo-Gangetic plains before the landscape shifts to the forested foothills of the Shivaliks. The station is compact and manageable, and most resorts arrange pickup from here.",
    keyTrains: [
      {
        name: "Ranikhet Express",
        route: "Delhi (Old Delhi Station) to Ramnagar",
        frequency: "Daily",
        note: "The most popular train for Corbett visitors. Departs late evening and arrives early morning — perfect timing for a morning safari.",
      },
      {
        name: "Corbett Link Express",
        route: "Delhi to Ramnagar (via Moradabad)",
        frequency: "Runs on select days",
        note: "Another convenient option with good connectivity from Delhi.",
      },
      {
        name: "Kathgodam-bound trains (change at Lalkuan)",
        route: "Various cities to Kathgodam, connecting to Ramnagar",
        frequency: "Multiple daily services",
        note: "If direct trains are full, take any train to Kathgodam or Lalkuan and connect via local transport to Ramnagar (approximately 60-90 minutes by road).",
      },
    ],
    connections: [
      "Direct trains from Delhi (Old Delhi and Delhi Junction stations)",
      "Connecting services via Moradabad junction",
      "Kathgodam and Lalkuan junctions offer alternative rail connections",
      "Auto-rickshaws and taxis are available at Ramnagar station for onward travel",
    ],
  },
];

export const byRoad = [
  {
    from: "Delhi",
    distance: "Approximately 260 km",
    duration: "5-6 hours",
    route: "Delhi → Hapur → Moradabad → Kashipur → Ramnagar",
    description:
      "The most popular road route to Corbett, this drive takes you from the capital through the bustling towns of western Uttar Pradesh before entering the green expanses of the Terai. The NH9 and connecting state highways are well-maintained for most of the journey. The last stretch from Kashipur to Ramnagar is particularly scenic as the road winds through mango orchards and sal forests with the Shivalik hills rising ahead.",
  },
  {
    from: "Lucknow",
    distance: "Approximately 430 km",
    duration: "8-9 hours",
    route: "Lucknow → Bareilly → Rudrapur → Kashipur → Ramnagar",
    description:
      "Visitors from eastern UP and beyond can reach Corbett via the Bareilly route. The drive passes through the flat agricultural heartland of Uttar Pradesh before entering the Terai. Breaking the journey at Bareilly for a meal is recommended. The road quality is generally good with national highway standard for most of the distance.",
  },
  {
    from: "Nainital",
    distance: "Approximately 65 km",
    duration: "2-2.5 hours",
    route: "Nainital → Kaladhungi → Ramnagar",
    description:
      "This short and beautiful drive connects two of Uttarakhand's top destinations. The descent from Nainital through Kaladhungi — where Jim Corbett's winter home (now a museum) is located — is steeped in history. The road winds through forested hills before reaching the plains at Ramnagar. This makes for an excellent combined itinerary of hill station and jungle.",
  },
  {
    from: "Dehradun / Haridwar",
    distance: "Approximately 230 km (from Dehradun) / 180 km (from Haridwar)",
    duration: "5-6 hours from Dehradun / 4-5 hours from Haridwar",
    route: "Dehradun/Haridwar → Kotdwar → Lansdowne → Ramnagar (scenic route) or via Najibabad",
    description:
      "This route traverses some of Uttarakhand's most scenic landscapes, especially if you take the Lansdowne route through the Pauri Garhwal hills. The alternative route via Najibabad is faster but less scenic. Either way, the drive offers a beautiful introduction to the Kumaon foothills and can be combined with stops at Haridwar or Rishikesh.",
  },
  {
    from: "Agra",
    distance: "Approximately 370 km",
    duration: "7-8 hours",
    route: "Agra → Aligarh → Moradabad → Kashipur → Ramnagar",
    description:
      "Visitors combining the Golden Triangle (Delhi-Agra-Jaipur) with a Corbett safari can drive from Agra through the central UP plains. The route joins the Delhi-Ramnagar highway at Moradabad. While it is a long drive, it is entirely on decent national and state highways and can be comfortably done in a day with an early start.",
  },
];

export const seasons = [
  {
    name: "Winter Season",
    months: "November to February",
    description:
      "Winter is widely considered the best time to visit Jim Corbett National Park. The deciduous forests shed their leaves, dramatically improving visibility into the undergrowth where tigers and leopards hide. Animals congregate around diminishing water sources, making sightings more predictable and frequent. The crisp morning air, golden light, and cool afternoons create ideal conditions for both wildlife viewing and photography.",
    highlights: [
      "Best visibility due to fallen leaves and dry undergrowth",
      "Animals concentrate around waterholes and rivers",
      "Migratory birds arrive in large numbers",
      "Most comfortable weather for safaris and outdoor activities",
      "Peak season for tiger and leopard sightings",
      "Excellent photography light throughout the day",
    ],
    recommended: true,
  },
  {
    name: "Summer Season",
    months: "March to June",
    description:
      "Summer intensifies the wildlife experience as water becomes increasingly scarce, forcing animals to visit the remaining water sources with greater frequency. The sal forests are in full canopy, but the grasslands dry out and thin, revealing animals that would be invisible in other seasons. While the midday heat can be intense, the morning and late afternoon safari windows are extraordinarily productive for tiger sightings.",
    highlights: [
      "Highest probability of tiger sightings as animals gather at water sources",
      "Grasslands dry out, making wildlife easier to spot",
      "All park zones are open and fully operational",
      "Mating season for many species — interesting animal behaviour",
      "Fewer tourists than the peak winter months",
      "Longer daylight hours for extended safari windows",
    ],
    recommended: true,
  },
  {
    name: "Monsoon Season",
    months: "July to September",
    description:
      "The monsoon transforms Corbett into a lush, emerald paradise, but most of the park's core zones close during this period due to flooding and trail damage. The Jhirna and Sitabani zones remain accessible, and the buffer areas take on a magical quality with waterfalls, swollen rivers, and an explosion of green. This is the most adventurous time to visit — fewer tourists, dramatic landscapes, and a raw, untamed energy to the forest.",
    highlights: [
      "The forest is at its most lush and beautiful",
      "Jhirna zone and Sitabani buffer remain open",
      "Waterfalls and streams come alive across the landscape",
      "Excellent for bird watching — breeding plumage and courtship displays",
      "Virtually no crowds — a very exclusive experience",
      "Dramatic skies and moody light for atmospheric photography",
    ],
    recommended: false,
  },
  {
    name: "Post-Monsoon / Autumn",
    months: "October",
    description:
      "October is a transitional month when the park reopens its core zones after the monsoon closure. The forests are still green and fresh from the rains, water sources are full, and the air has a clean, renewed quality. This is an excellent time for a visit — the landscape is at its most photogenic, the crowds have not yet arrived, and animals are active and well-fed. It offers a unique combination of post-rain beauty and pre-winter wildlife activity.",
    highlights: [
      "Core zones begin reopening after monsoon closure",
      "Lush, green forests with full water sources",
      "Animals are healthy and active after the monsoon abundance",
      "Fewer visitors than the November-February peak season",
      "Pleasant weather — not too hot, not too cold",
      "A beautiful time for landscape and nature photography",
    ],
    recommended: true,
  },
];

export const entryGates = [
  {
    name: "Amdanda Gate",
    zone: "Dhikala Zone",
    description:
      "The Amdanda Gate (also known as Dhangari Gate) is the entrance to Corbett's most iconic and sought-after zone — Dhikala. Located about 18 km from Ramnagar, this gate opens into a 30+ km drive through prime tiger habitat before reaching the legendary Dhikala plains. The journey from gate to lodge is itself one of India's greatest wildlife drives, passing through dense sal forests, river crossings, and open meadows.",
  },
  {
    name: "Bijrani Gate",
    zone: "Bijrani Zone",
    description:
      "The Bijrani Gate provides access to one of Corbett's most popular and wildlife-rich zones. Located close to Ramnagar town, it offers excellent chances of tiger, leopard, and elephant sightings in a landscape of mixed forests and grasslands. This is the most recommended zone for first-time visitors due to its accessibility and consistently high wildlife density.",
  },
  {
    name: "Jhirna Gate",
    zone: "Jhirna Zone",
    description:
      "The Jhirna Gate leads into the only core zone that remains open year-round, including during the monsoon months when all other zones are closed. Located south of Ramnagar, the Jhirna zone features drier, more open terrain that is particularly good for spotting sloth bears, elephants, and a variety of deer species.",
  },
  {
    name: "Durga Devi Gate",
    zone: "Durga Devi Zone",
    description:
      "The Durga Devi Gate, located in the northeastern corner of the park near the town of Lohachaur, opens into Corbett's most pristine and least-visited core zone. The hilly, densely forested terrain along the Ramganga River is a birdwatcher's paradise and home to healthy populations of tiger, leopard, and the elusive Himalayan black bear. This zone is not for casual visitors — it rewards patience and a deep appreciation for wild landscapes.",
  },
  {
    name: "Dhela Gate",
    zone: "Dhela Zone",
    description:
      "The Dhela Gate provides entry to the newest and most recently opened zone of the park, added to give visitors more options and reduce pressure on the older zones. The Dhela zone covers an eco-tourism area with a mix of forests and agricultural fringe habitats. While tiger sightings are less frequent here, it is an excellent zone for elephants, birds, and a relaxed safari experience.",
  },
  {
    name: "Sitabani Gate",
    zone: "Sitabani Buffer Zone",
    description:
      "The Sitabani Gate leads into a buffer zone area that does not require a park entry permit, making it the most flexible and accessible option for Corbett visitors. While it is not part of the core tiger reserve, Sitabani's forests are rich with leopards, elephants, deer, and exceptional birdlife. It is also a site of mythological significance — local legend holds that Goddess Sita entered the earth here during the Ramayana.",
  },
];

export const permitInfo = {
  overview:
    "Entry into Jim Corbett National Park requires a valid permit issued by the Uttarakhand Forest Department. Permits are zone-specific and time-specific — you must book for a particular zone and a particular safari slot. The permit system exists to regulate visitor numbers and minimise disturbance to wildlife, ensuring a sustainable tourism model for one of India's most important tiger reserves.",
  bookingProcess: [
    "Permits are booked online through the official Uttarakhand Forest Department website.",
    "Booking typically opens 45 days in advance for Indian nationals and 90 days in advance for foreign nationals.",
    "You will need to provide identity proof details (Aadhaar, passport, or other valid government ID) for all visitors at the time of booking.",
    "Vehicle details and guide allocation are handled as part of the permit process.",
    "Payment is made online at the time of booking — carry a printout or digital copy of your confirmed permit.",
  ],
  importantNotes: [
    "Dhikala zone permits are the most sought-after and sell out fastest — book as early as possible.",
    "Foreign nationals pay a higher permit fee than Indian nationals, as per government regulations.",
    "Children below a certain age may be exempt from permit fees, but they must still be listed on the booking.",
    "Permits are non-transferable — the name on the permit must match the visitor's identity proof.",
    "Safari timings printed on permits are fixed and must be strictly followed.",
    "Our team at Tiger Trail Safari can handle the entire permit booking process for you — contact us for hassle-free arrangements.",
  ],
  cancellation:
    "Cancellation and refund policies are governed by the forest department and vary from time to time. Generally, cancellations made well in advance receive a partial refund, while last-minute cancellations may not be refunded. We recommend checking the current policy at the time of booking or contacting our team for guidance.",
};
