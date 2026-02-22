const nearbyAttractions = [
  {
    id: 1,
    name: "Garjia Devi Temple",
    description:
      "Garjia Devi Temple is one of the most revered Hindu shrines in the Kumaon region, perched dramatically atop a massive rock formation in the middle of the Kosi River approximately 14 kilometres from Ramnagar. Dedicated to Goddess Garjia — a manifestation of Goddess Parvati — the temple is reached by climbing a flight of steep stone steps from the riverbank, and the panoramic view from the top encompasses the rushing river, forested hills, and the distant Himalayan foothills. The temple is particularly significant during the Kartik Poornima festival (November), when thousands of devotees gather for a vibrant fair and ritual bathing in the Kosi. For wildlife travellers, the temple's riverside location also offers excellent birdwatching — plumbeous water redstarts, river lapwings, and brown dippers are commonly seen on the rocks below.",
    distance: "~14 km from Ramnagar",
    image: "https://images.unsplash.com/photo-1544006659-f0b21884ce1d?w=800",
    highlights: [
      "Ancient hilltop temple perched on a massive boulder in the Kosi River",
      "Stunning panoramic views of the river valley and Himalayan foothills",
      "Kartik Poornima festival draws thousands of devotees each November",
      "Excellent riverine birdwatching from the temple approach",
      "Peaceful early-morning visit recommended to avoid crowds",
    ],
  },
  {
    id: 2,
    name: "Corbett Museum, Kaladhungi",
    description:
      "The Corbett Museum is housed in the original winter home of Jim Corbett himself — the legendary hunter-turned-conservationist whose efforts led to the creation of India's first national park in 1936. Located in the small town of Kaladhungi approximately 30 kilometres from Ramnagar, this modest colonial-era bungalow has been preserved largely as Corbett left it, with period furniture, hunting memorabilia, original photographs, personal letters, and the writing desk where he penned his famous books including 'Man-Eaters of Kumaon'. The museum provides an intimate and deeply moving portrait of a man whose transformation from big-game hunter to passionate wildlife protector mirrored a broader shift in India's conservation consciousness. Walking through the rooms and garden where Corbett lived with his sister Maggie, surrounded by the very forests that shaped his life, is an experience that adds profound historical depth to any visit to the national park that bears his name.",
    distance: "~30 km from Ramnagar",
    image: "https://images.unsplash.com/photo-1572953109213-3be62398eb95?w=800",
    highlights: [
      "Original winter residence of Jim Corbett, preserved as a heritage museum",
      "Personal artefacts including Corbett's writing desk, rifles, camera, and letters",
      "Photographs and maps documenting Corbett's man-eater hunts and conservation work",
      "Beautiful colonial bungalow set in a quiet garden with old-growth trees",
      "Essential context for understanding the history behind India's Project Tiger",
    ],
  },
  {
    id: 3,
    name: "Corbett Waterfall",
    description:
      "Corbett Waterfall is a picturesque cascade hidden within a dense pocket of forest approximately 25 kilometres from Ramnagar on the Kaladhungi road, easily combined with a visit to the Corbett Museum for a rewarding half-day excursion. The waterfall drops around 20 metres over a series of moss-covered rocky ledges into a small, clear pool surrounded by lush vegetation, ferns, and overhanging trees that create a cool, shaded microclimate even during the hottest months. The short forest trail leading to the falls is itself a pleasant nature walk, with opportunities to spot butterflies, woodland birds, and occasionally langur troops in the canopy overhead. The waterfall is at its most impressive during and immediately after the monsoon season (July to October), when the increased flow transforms the gentle cascade into a thundering torrent — though the approach trail can be slippery during this period.",
    distance: "~25 km from Ramnagar",
    image: "https://images.unsplash.com/photo-1494472155656-f34e81b17ddc?w=800",
    highlights: [
      "Scenic 20-metre waterfall set within dense, shaded forest",
      "Pleasant forest trail with butterfly and bird sighting opportunities",
      "Most impressive during monsoon season (July-October) with powerful water flow",
      "Easily combined with a visit to the Corbett Museum in Kaladhungi",
      "Natural pool at the base — refreshing stop on a hot day",
    ],
  },
  {
    id: 4,
    name: "Sitabani Temple and Forest",
    description:
      "The ancient Sitabani Temple lies deep within the Sitabani buffer forest south of the national park, a site steeped in mythology as the place where Goddess Sita is believed to have meditated during her exile in the Ramayana epic. The temple ruins, partially reclaimed by the forest and draped in creeping figs and moss, have a hauntingly beautiful atmosphere — especially at dawn when mist threads through the sal trees and the only sounds are bird calls and the distant trumpet of elephants. Beyond its spiritual significance, the Sitabani forest is one of the most accessible wildlife areas near Ramnagar, as it does not require a national park permit and allows visitors to explore on foot — a rare privilege in the Corbett landscape. The forest is home to leopards, elephants, sloth bears, wild boar, and over 200 bird species, making it an ideal half-day excursion for visitors who want to combine cultural heritage with a genuine jungle experience.",
    distance: "~15 km from Ramnagar",
    image: "https://images.unsplash.com/photo-1440342359743-84fcb8c21f21?w=800",
    highlights: [
      "Ancient temple ruins linked to the Ramayana legend of Goddess Sita",
      "No national park permit required — walking safaris possible on foot",
      "Strong leopard and elephant presence in the surrounding buffer forest",
      "Atmospheric dawn visits with mist, bird calls, and forest sounds",
      "Over 200 bird species recorded in the Sitabani forest area",
    ],
  },
  {
    id: 5,
    name: "Girija Devi Temple",
    description:
      "Girija Devi Temple is an ancient and highly revered Hindu shrine located on the banks of the Kosi River near the town of Ramnagar, dedicated to Goddess Girija — another name for Goddess Parvati, consort of Lord Shiva. The temple's stone architecture, riverside ghats, and towering old-growth trees create a serene and timeless atmosphere that contrasts strikingly with the bustling town nearby. Local legend holds that the temple was established centuries ago by a sage who meditated at the confluence point, and it remains an important pilgrimage site for devotees from across the Kumaon and Garhwal regions. The riverside setting provides a peaceful spot for contemplation and photography, and the temple's proximity to Ramnagar makes it an easy visit before or after a safari — particularly beautiful during the evening aarti ceremony when oil lamps are floated on the Kosi.",
    distance: "~3 km from Ramnagar",
    image: "https://images.unsplash.com/photo-1544006659-f0b21884ce1d?w=800",
    highlights: [
      "Ancient riverside temple dedicated to Goddess Girija (Parvati)",
      "Scenic location on the banks of the Kosi River with old-growth trees",
      "Evening aarti ceremony with floating oil lamps on the river",
      "Easy walking distance from Ramnagar town centre",
      "Important pilgrimage site for Kumaon and Garhwal devotees",
    ],
  },
  {
    id: 6,
    name: "Kosi River",
    description:
      "The Kosi River is the lifeline of the Corbett landscape, a clear, fast-flowing Himalayan river that originates in the Shivalik hills and flows through the heart of the region, providing water to the national park's wildlife, the town of Ramnagar, and the surrounding agricultural communities. The river's boulder-strewn stretches near Ramnagar are popular for catch-and-release mahseer fishing — the golden mahseer being one of the most prized freshwater game fish in the world — and the riverbanks offer excellent birdwatching with species like the brown dipper, plumbeous water redstart, crested kingfisher, and the rare ibisbill frequenting exposed gravel banks during winter. Several riverside camps and lodges along the Kosi offer a tranquil base for Corbett visitors, where the sound of rushing water and the sight of the forested hills create a deeply restorative environment. The river crossing points and bridge viewpoints between Ramnagar and the park gates are also excellent spots for landscape photography, particularly during the golden hours.",
    distance: "~0 km (flows through Ramnagar town)",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800",
    highlights: [
      "Lifeline river of the Corbett ecosystem flowing from the Shivalik hills",
      "Renowned catch-and-release mahseer fishing stretches near Ramnagar",
      "Outstanding riverine birdwatching — ibisbill, dippers, kingfishers, and redstarts",
      "Scenic riverside camps and lodges offering peaceful accommodation",
      "Bridge viewpoints ideal for landscape and sunset photography",
    ],
  },
  {
    id: 7,
    name: "Dhangarhi Museum",
    description:
      "The Dhangarhi Museum is located at the Dhangarhi Gate — the main entry point to the prized Dhikala safari zone — and serves as an essential orientation stop for visitors entering the deep interior of Jim Corbett National Park. The museum houses a well-curated collection of preserved wildlife specimens, taxidermy displays, skeletal remains, and informational exhibits on the park's ecology, conservation history, and the behaviour of key species including the Royal Bengal Tiger, Asian Elephant, gharial, and various snake species. Large maps and dioramas illustrate the park's different habitat zones, seasonal water flow patterns, and tiger territory distributions, providing invaluable context that enriches the safari experience ahead. Built in the colonial-era forest department style, the museum building itself is a charming relic, and the surrounding forest at the Dhangarhi Gate area is often productive for wildlife sightings — langurs, peacocks, and sambar are regularly seen in the car park even before the safari officially begins.",
    distance: "~18 km from Ramnagar (at Dhangarhi Gate entrance to Dhikala zone)",
    image: "https://images.unsplash.com/photo-1572953109213-3be62398eb95?w=800",
    highlights: [
      "Located at the iconic Dhangarhi Gate entrance to the Dhikala zone",
      "Taxidermy displays, skeletal specimens, and ecological dioramas of Corbett's wildlife",
      "Maps showing tiger territories, habitat zones, and seasonal water patterns",
      "Colonial-era building with historical photographs of the park's founding",
      "Wildlife sightings possible in the surrounding forest even before entering the park",
    ],
  },
  {
    id: 8,
    name: "Ramganga River and Reservoir",
    description:
      "The Ramganga River is the primary waterway flowing through the heart of Jim Corbett National Park, and the massive Kalagarh Dam built across it in the 1970s created the Ramganga Reservoir — a vast, glittering water body visible from the Dhikala highlands that has fundamentally shaped the park's modern ecosystem. The reservoir supports thriving populations of gharial, mugger crocodile, smooth-coated otter, and the mighty golden mahseer, while its marshy fringes and exposed mudflats during the dry season attract enormous congregations of waterfowl, wading birds, and raptors including the endangered Pallas's fish eagle. The views from the Dhikala forest lodge across the reservoir, with the Himalayan foothills rising behind and elephants wading through the shallows, constitute what many consider the single most beautiful vista in Indian wildlife. The reservoir's creation also fundamentally altered water availability in the park, ensuring year-round supply in an area that previously experienced severe dry-season water stress.",
    distance: "~35 km from Ramnagar (within Dhikala zone, inside the park)",
    image: "https://images.unsplash.com/photo-1504006833117-8886a355efbf?w=800",
    highlights: [
      "Vast reservoir created by Kalagarh Dam, now integral to the Corbett ecosystem",
      "Home to gharial, mugger crocodile, otters, and mahseer populations",
      "Panoramic views from Dhikala highlands — among the finest in Indian wildlife",
      "Critical winter habitat for migratory waterfowl and the endangered Pallas's fish eagle",
      "Year-round water source ensuring wildlife concentration even in peak summer",
    ],
  },
];

export default nearbyAttractions;
