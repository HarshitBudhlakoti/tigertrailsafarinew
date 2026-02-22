const gallery = [
  // Tigers
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1615963244664-5b845b2025ee?w=800&q=80",
    alt: "Royal Bengal Tiger walking through tall grass in golden morning light",
    category: "Tigers",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1549480017-d76466a4b7e8?w=800&q=80",
    alt: "Tiger resting on a rocky outcrop in the forest shade",
    category: "Tigers",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1615963244664-5b845b2025ee?w=800&q=80",
    alt: "Close-up portrait of a Bengal Tiger with intense amber eyes",
    category: "Tigers",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?w=800&q=80",
    alt: "Tiger cooling off in a forest waterhole during a hot afternoon",
    category: "Tigers",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1477764250597-dffe9f601ae8?w=800&q=80",
    alt: "Young tiger cub peering curiously from behind dense undergrowth",
    category: "Tigers",
  },
  // Elephants
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800&q=80",
    alt: "Wild Asian elephant herd crossing a shallow river in Corbett",
    category: "Elephants",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80",
    alt: "Solitary tusker elephant walking along a forest trail at dawn",
    category: "Elephants",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1551316679-9c6ae9dec224?w=800&q=80",
    alt: "Elephant mother and calf grazing at the edge of a sal forest",
    category: "Elephants",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1585468274952-66591eb14165?w=800&q=80",
    alt: "Elephant herd bathing and playing in the Ramganga River",
    category: "Elephants",
  },
  // Birds
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=800&q=80",
    alt: "Great Hornbill perched on a fruiting fig tree in the canopy",
    category: "Birds",
  },
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1555169062-013468b47731?w=800&q=80",
    alt: "Crested Serpent Eagle scanning for prey from a high perch",
    category: "Birds",
  },
  {
    id: 12,
    src: "https://images.unsplash.com/photo-1579019163248-e7761241d85a?w=800&q=80",
    alt: "Vibrant kingfisher diving into the Kosi River to catch fish",
    category: "Birds",
  },
  {
    id: 13,
    src: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800&q=80",
    alt: "Indian Peafowl displaying its spectacular plumage in the forest clearing",
    category: "Birds",
  },
  {
    id: 14,
    src: "https://images.unsplash.com/photo-1543549790-8b5f4a028cfb?w=800&q=80",
    alt: "Spotted Owlet sitting in a tree hollow staring at the camera",
    category: "Birds",
  },
  // Leopards & Predators
  {
    id: 15,
    src: "https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=800&q=80",
    alt: "Indian leopard resting on a tree branch in dappled sunlight",
    category: "Leopards & Predators",
  },
  {
    id: 16,
    src: "https://images.unsplash.com/photo-1504006833117-8886a355efbf?w=800&q=80",
    alt: "Leopard prowling through dry grassland at dusk",
    category: "Leopards & Predators",
  },
  {
    id: 17,
    src: "https://images.unsplash.com/photo-1504006833117-8886a355efbf?w=800&q=80",
    alt: "Golden jackal standing alert in an open meadow at sunset",
    category: "Leopards & Predators",
  },
  {
    id: 18,
    src: "https://images.unsplash.com/photo-1605092676920-8ac5ae40c7c8?w=800&q=80",
    alt: "Wild boar family foraging at the edge of a forest clearing",
    category: "Leopards & Predators",
  },
  // Deer & Herbivores
  {
    id: 19,
    src: "https://images.unsplash.com/photo-1484406566174-9da000fda645?w=800&q=80",
    alt: "Herd of spotted deer (chital) grazing on the Dhikala grasslands",
    category: "Deer & Herbivores",
  },
  {
    id: 20,
    src: "https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=800&q=80",
    alt: "Sambar deer stag with magnificent antlers standing in a stream",
    category: "Deer & Herbivores",
  },
  {
    id: 21,
    src: "https://images.unsplash.com/photo-1485201543483-f06c8d2a8fb4?w=800&q=80",
    alt: "Barking deer alert and frozen at the edge of the sal forest",
    category: "Deer & Herbivores",
  },
  {
    id: 22,
    src: "https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?w=800&q=80",
    alt: "Nilgai (blue bull) standing in open scrubland near Jhirna zone",
    category: "Deer & Herbivores",
  },
  {
    id: 23,
    src: "https://images.unsplash.com/photo-1484406566174-9da000fda645?w=800&q=80",
    alt: "Hog deer feeding in the tall grasslands near the river",
    category: "Deer & Herbivores",
  },
  // Landscapes
  {
    id: 24,
    src: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80",
    alt: "Misty morning view of the dense sal forest canopy in Corbett",
    category: "Landscapes",
  },
  {
    id: 25,
    src: "https://images.unsplash.com/photo-1511497584788-876760111969?w=800&q=80",
    alt: "Ramganga River winding through the forested valley at sunrise",
    category: "Landscapes",
  },
  {
    id: 26,
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80",
    alt: "Golden sunset over the vast Dhikala grasslands with Shivalik hills in the background",
    category: "Landscapes",
  },
  {
    id: 27,
    src: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80",
    alt: "Monsoon clouds rolling over the green forested hills of Corbett",
    category: "Landscapes",
  },
  {
    id: 28,
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
    alt: "Sunlight streaming through a cathedral of tall sal trees along a forest trail",
    category: "Landscapes",
  },
  // Safari Experience
  {
    id: 29,
    src: "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?w=800&q=80",
    alt: "Safari jeep driving through the dusty forest trail at golden hour",
    category: "Safari Experience",
  },
  {
    id: 30,
    src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
    alt: "Tourists in an open safari vehicle photographing wildlife",
    category: "Safari Experience",
  },
  {
    id: 31,
    src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
    alt: "Camping tents set up along the riverside near Jim Corbett",
    category: "Safari Experience",
  },
  {
    id: 32,
    src: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&q=80",
    alt: "Wildlife photographer with a telephoto lens waiting patiently in a jeep",
    category: "Safari Experience",
  },
  // Reptiles
  {
    id: 33,
    src: "https://images.unsplash.com/photo-1585095595205-e68428a9e205?w=800&q=80",
    alt: "Mugger crocodile basking on a sandy riverbank in the afternoon sun",
    category: "Reptiles",
  },
  {
    id: 34,
    src: "https://images.unsplash.com/photo-1578950435899-d1c1bf932ab2?w=800&q=80",
    alt: "Indian monitor lizard climbing a tree trunk in the forest",
    category: "Reptiles",
  },
  {
    id: 35,
    src: "https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=800&q=80",
    alt: "King cobra coiled in the leaf litter on the forest floor",
    category: "Reptiles",
  },
  {
    id: 36,
    src: "https://images.unsplash.com/photo-1531400158697-004a3a06fd3f?w=800&q=80",
    alt: "Indian rock python resting on a warm boulder near the river",
    category: "Reptiles",
  },
];

export default gallery;
