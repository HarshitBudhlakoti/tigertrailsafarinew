const birds = [
  {
    id: 1,
    name: "Great Hornbill",
    scientificName: "Buceros bicornis",
    image: "https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=800",
    description:
      "The Great Hornbill is the largest and most spectacular bird in Jim Corbett, its massive yellow-and-black casque and thunderous wingbeats — audible from hundreds of metres away — making it unmistakable in flight above the forest canopy. Corbett's mature sal and mixed forests in the Dhikala and Durga Devi zones support a healthy breeding population, and pairs are often seen at fruiting fig trees where they gorge on ripe fruit before gliding back to their nest cavities in towering old-growth trees.",
    bestZones: ["Dhikala", "Durga Devi", "Bijrani"],
    bestMonths: "November to March",
    rpiority: "must-see",
  },
  {
    id: 2,
    name: "Crested Serpent Eagle",
    scientificName: "Spilornis cheela",
    image: "https://images.unsplash.com/photo-1555169062-013468b47731?w=800",
    description:
      "The Crested Serpent Eagle is the most frequently encountered raptor in Jim Corbett, a medium-large eagle with a distinctive crest, boldly barred wings, and a piercing two-note whistle that rings out across the forest canopy throughout the day. True to its name, this specialist predator feeds primarily on snakes and lizards, soaring on broad wings above the forest or perching alertly on exposed branches before dropping down to seize its reptilian prey from the forest floor.",
    bestZones: ["Bijrani", "Dhikala", "Jhirna", "Durga Devi"],
    bestMonths: "Year-round",
    rpiority: "common",
  },
  {
    id: 3,
    name: "Pallas's Fish Eagle",
    scientificName: "Haliaeetus leucoryphus",
    image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800",
    description:
      "Pallas's Fish Eagle is a globally endangered raptor and one of the rarest breeding birds in Corbett, a magnificent large eagle with a distinctive dark belly band and pale head that patrols the Ramganga Reservoir in the Dhikala zone. Seeing this powerful eagle stoop from height to snatch a mahseer from the river surface with its enormous talons is one of the most thrilling ornithological spectacles in the Indian subcontinent.",
    bestZones: ["Dhikala"],
    bestMonths: "November to April",
    rpiority: "rare",
  },
  {
    id: 4,
    name: "Wallcreeper",
    scientificName: "Tichodroma muraria",
    image: "https://images.unsplash.com/photo-1555169062-013468b47731?w=800",
    description:
      "The Wallcreeper is a winter jewel of the Durga Devi zone — a small, butterfly-like bird with crimson wing patches that it flicks open and closed as it creeps up sheer rock faces and cliff walls probing for insects with its long, curved bill. This high-altitude specialist descends to Corbett's river gorges only during the colder months, making it a prized sighting for visiting birders who scan the Ramganga valley cliffs in hopes of catching its distinctive fluttering flight.",
    bestZones: ["Durga Devi"],
    bestMonths: "November to February",
    rpiority: "rare",
  },
  {
    id: 5,
    name: "Himalayan Rubythroat",
    scientificName: "Calliope pectoralis",
    image: "https://images.unsplash.com/photo-1555169062-013468b47731?w=800",
    description:
      "The Himalayan Rubythroat is a stunning winter visitor to Corbett, the male adorned with a glittering ruby-red throat patch bordered by a black-and-white moustachial pattern that makes it one of the most photogenic small birds in the park. It skulks in dense scrub and tall grass in the Durga Devi and Dhikala zones, singing a complex, melodious warble at dawn that betrays its presence long before it is seen.",
    bestZones: ["Durga Devi", "Dhikala"],
    bestMonths: "November to March",
    rpiority: "rare",
  },
  {
    id: 6,
    name: "Hodgson's Bushchat",
    scientificName: "Saxicola insignis",
    image: "https://images.unsplash.com/photo-1555169062-013468b47731?w=800",
    description:
      "Hodgson's Bushchat is a globally vulnerable and highly sought-after winter visitor that favours the extensive grasslands of the Dhikala chaur, where it perches on tall grass stems and low shrubs surveying the ground for insects. Corbett's Patli Dun grasslands are one of the most reliable sites on Earth for this increasingly rare species, making it a powerful draw for international birding tours visiting the park between November and March.",
    bestZones: ["Dhikala"],
    bestMonths: "November to March",
    rpiority: "rare",
  },
  {
    id: 7,
    name: "Red Junglefowl",
    scientificName: "Gallus gallus",
    image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800",
    description:
      "The Red Junglefowl is the wild ancestor of all domestic chickens, and seeing a resplendent cock bird in its natural jungle habitat — iridescent green-black plumage, fiery orange hackles, and a scarlet comb — is a surprisingly moving experience that connects visitors to one of humanity's oldest animal partnerships. In Corbett, junglefowl are common across all zones, particularly in forest clearings and along track edges at dawn and dusk, where males crow from exposed perches just as their barnyard descendants do.",
    bestZones: ["Bijrani", "Jhirna", "Dhikala", "Sitabani", "Dhela"],
    bestMonths: "Year-round",
    rpiority: "common",
  },
  {
    id: 8,
    name: "Black-chinned Babbler",
    scientificName: "Stachyridopsis pyrrhops",
    image: "https://images.unsplash.com/photo-1555169062-013468b47731?w=800",
    description:
      "The Black-chinned Babbler is a tiny, restless bird of Corbett's dense understorey, travelling in noisy mixed-species flocks that forage through tangles of vines, bamboo, and scrub with ceaseless energy. Though not colourful, its distinctive black chin and rufous cap, combined with its confiding nature — often approaching within arm's length of quiet observers — make it a favourite among birders exploring the Durga Devi and Bijrani zones.",
    bestZones: ["Durga Devi", "Bijrani", "Jhirna"],
    bestMonths: "Year-round",
    rpiority: "common",
  },
  {
    id: 9,
    name: "Tawny Fish Owl",
    scientificName: "Ketupa flavipes",
    image: "https://images.unsplash.com/photo-1543549790-8b5f4a028cfb?w=800",
    description:
      "The Tawny Fish Owl is one of the most prized bird sightings in all of Corbett — a large, powerfully built owl with striking horizontal streaking and enormous yellow eyes that hunts fish and crabs along the rocky streams and river bends of the Durga Devi zone. Locating this owl requires patience and a knowledgeable guide, as it roosts motionlessly on shaded boulders or overhanging branches during the day, perfectly camouflaged against the dappled riverbank.",
    bestZones: ["Durga Devi"],
    bestMonths: "November to May",
    rpiority: "must-see",
  },
  {
    id: 10,
    name: "Brown Fish Owl",
    scientificName: "Ketupa zeylonensis",
    image: "https://images.unsplash.com/photo-1543549790-8b5f4a028cfb?w=800",
    description:
      "The Brown Fish Owl is the more widespread of Corbett's two fish owl species, a large, rufous-brown owl with prominent ear tufts and bare, scaly tarsi adapted for gripping slippery fish. It inhabits well-wooded streams, rivers, and even the edges of the Ramganga Reservoir across multiple zones, and its deep, booming hoot echoing across the water at dusk is one of Corbett's most atmospheric night sounds.",
    bestZones: ["Dhikala", "Bijrani", "Durga Devi"],
    bestMonths: "Year-round",
    rpiority: "must-see",
  },
  {
    id: 11,
    name: "Spotted Owlet",
    scientificName: "Athene brama",
    image: "https://images.unsplash.com/photo-1543549790-8b5f4a028cfb?w=800",
    description:
      "The Spotted Owlet is the most commonly seen owl in Jim Corbett, a small, flat-headed, and endearingly fierce little bird that roosts in tree hollows, old walls, and rock crevices, often bobbing and glaring irritably at passing safari vehicles with its bright yellow eyes. Pairs are resident year-round across all zones and are particularly easy to find near forest rest houses and gate areas where old trees with cavities abound.",
    bestZones: ["Bijrani", "Jhirna", "Dhikala", "Sitabani", "Dhela"],
    bestMonths: "Year-round",
    rpiority: "common",
  },
  {
    id: 12,
    name: "Indian Pitta",
    scientificName: "Pitta brachyura",
    image: "https://images.unsplash.com/photo-1555169062-013468b47731?w=800",
    description:
      "The Indian Pitta is a dazzling ground-dwelling bird that arrives in Corbett with the monsoon rains, its plumage a riot of green, blue, orange, buff, and black that seems impossibly vivid against the dark, rain-soaked forest floor. Despite its brilliant colours, the pitta is heard far more often than seen — its clear, loud double whistle ringing through the dripping forest in the early monsoon months, usually from the dense undergrowth of Bijrani and Jhirna zones.",
    bestZones: ["Bijrani", "Jhirna", "Dhela"],
    bestMonths: "June to September",
    rpiority: "must-see",
  },
  {
    id: 13,
    name: "Maroon Oriole",
    scientificName: "Oriolus traillii",
    image: "https://images.unsplash.com/photo-1555169062-013468b47731?w=800",
    description:
      "The Maroon Oriole is a Himalayan specialty that inhabits the tall broadleaf canopy of Corbett's Durga Devi zone, the male resplendent in deep maroon-crimson and black plumage with a pale bluish bill. Its rich, fluty song descending from the upper canopy is one of the characteristic sounds of Durga Devi's montane forests, though actually laying eyes on this canopy-dweller requires patient scanning with binoculars at fruiting trees.",
    bestZones: ["Durga Devi"],
    bestMonths: "March to October",
    rpiority: "rare",
  },
  {
    id: 14,
    name: "Long-tailed Broadbill",
    scientificName: "Psarisomus dalhousiae",
    image: "https://images.unsplash.com/photo-1555169062-013468b47731?w=800",
    description:
      "The Long-tailed Broadbill is an electrifying flash of green, blue, yellow, and black with an absurdly wide gape and a long, graduated tail that streams behind it as it sallies out from canopy perches to snatch insects in mid-air. In Corbett, this Southeast Asian specialty is restricted to the dense, humid forests of the Durga Devi zone, where small flocks move through the mid-canopy with their distinctive shrill, piercing calls.",
    bestZones: ["Durga Devi"],
    bestMonths: "March to September",
    rpiority: "rare",
  },
  {
    id: 15,
    name: "Ibisbill",
    scientificName: "Ibidorhyncha struthersii",
    image: "https://images.unsplash.com/photo-1555169062-013468b47731?w=800",
    description:
      "The Ibisbill is a unique and enigmatic wading bird found nowhere else on Earth outside the central Asian highlands and their foothills — Corbett's Ramganga riverbed in the Durga Devi zone is one of the most accessible sites in India to see this remarkable species. With its striking black face mask, crimson down-curved bill, and grey-brown plumage that perfectly matches river gravel, the ibisbill is a master of camouflage that can stand motionless on a boulder-strewn river channel and remain almost invisible until it moves.",
    bestZones: ["Durga Devi"],
    bestMonths: "November to March",
    rpiority: "rare",
  },
  {
    id: 16,
    name: "Common Kingfisher",
    scientificName: "Alcedo atthis",
    image: "https://images.unsplash.com/photo-1579019163248-e7761241d85a?w=800",
    description:
      "The Common Kingfisher is a jewel-bright streak of electric blue and fiery orange that darts low over Corbett's rivers, streams, and marshes before hovering momentarily and plunging headfirst into the water to emerge with a wriggling fish clasped in its dagger-like bill. Found across all zones wherever clean water exists, this diminutive bird is most easily observed along the Ramganga and its tributaries, where it perches on overhanging roots and low branches scanning the shallows.",
    bestZones: ["Dhikala", "Bijrani", "Durga Devi", "Jhirna"],
    bestMonths: "Year-round",
    rpiority: "common",
  },
  {
    id: 17,
    name: "Stork-billed Kingfisher",
    scientificName: "Pelargopsis capensis",
    image: "https://images.unsplash.com/photo-1555169062-013468b47731?w=800",
    description:
      "The Stork-billed Kingfisher is the largest kingfisher in Corbett, a robust and colourful bird with a massive red bill, blue wings, and a rich buff-orange head and underparts that make it unmistakable when it launches from a riverside perch with a harsh, cackling call. It prefers the slower stretches and backwaters of the Ramganga and is often seen in the Dhikala zone, where its size and boldness allow it to take not just fish but also crabs, frogs, and even small rodents.",
    bestZones: ["Dhikala", "Durga Devi"],
    bestMonths: "Year-round",
    rpiority: "common",
  },
  {
    id: 18,
    name: "Great Barbet",
    scientificName: "Psilopogon virens",
    image: "https://images.unsplash.com/photo-1555169062-013468b47731?w=800",
    description:
      "The Great Barbet is a large, colourful bird of the upper canopy whose loud, repetitive pioh-pioh call is one of the most persistent and recognisable sounds of Corbett's hill forests, heard continuously from dawn to dusk in the Durga Devi zone. Despite its vivid plumage — blue head, green body, yellow bill, and red undertail — this barbet is notoriously difficult to spot as it sits motionless high in fruiting trees, and locating it requires patience and careful scanning with binoculars.",
    bestZones: ["Durga Devi", "Dhikala"],
    bestMonths: "Year-round",
    rpiority: "common",
  },
];

export default birds;
