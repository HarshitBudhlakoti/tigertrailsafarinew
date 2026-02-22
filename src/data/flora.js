const flora = [
  {
    id: 1,
    name: "Sal",
    scientificName: "Shorea robusta",
    description:
      "Sal is the dominant and defining tree species of Jim Corbett National Park, covering an estimated 73% of the park's total forest area and forming dense, towering stands that create the park's characteristic cathedral-like canopy. These majestic trees can reach heights of 35 metres with straight, cylindrical trunks, and their semi-deciduous nature — shedding leaves briefly in spring before flushing with brilliant copper-red new growth — creates one of the most beautiful seasonal transformations in the Indian jungle. Sal forests are the primary habitat for Corbett's tigers, elephants, sambar, and langurs, and the deep leaf litter supports a rich invertebrate community that sustains the forest's food chain from the ground up.",
    significance:
      "Ecologically foundational — sal forests form the backbone of the Corbett ecosystem, providing food, shelter, and nesting sites for the majority of the park's wildlife. The resin (sal dhoop) has been used in traditional rituals for centuries, and the timber is among the most valued hardwoods in India.",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800",
  },
  {
    id: 2,
    name: "Khair",
    scientificName: "Senegalia catechu",
    description:
      "Khair, also known as the Cutch Tree, is a thorny, deciduous tree commonly found along Corbett's riverbeds, dry scrubland, and open forest edges, where its deep root system allows it to thrive in the sandy, well-drained soils that other trees avoid. Easily recognised by its rough, dark bark, feathery bipinnate leaves, and cylindrical spikes of creamy-yellow flowers, khair is a pioneer species that colonises disturbed ground and riverbanks. The heartwood yields katha and cutch — traditional extracts used in paan (betel leaf), ayurvedic medicine, and natural dyeing — making it one of the most culturally significant trees in the Corbett landscape.",
    significance:
      "Produces katha and cutch used in traditional medicine and paan preparation. Plays a vital ecological role in riverbank stabilisation and nitrogen fixation through its leguminous root nodules, enriching the soil for surrounding vegetation.",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=800",
  },
  {
    id: 3,
    name: "Sissoo (Shisham)",
    scientificName: "Dalbergia sissoo",
    description:
      "Sissoo, also known as Shisham or North Indian Rosewood, is a fast-growing deciduous tree that lines the banks of the Ramganga River and its tributaries throughout Corbett, its spreading canopy providing crucial shade and shelter for wildlife along water corridors. The tree is easily identified by its compound leaves with distinctive rounded leaflets that flutter in the slightest breeze, giving entire riverside stretches a shimmering, restless quality. Sissoo wood is highly prized for fine furniture and carving, and its dense root network plays a critical role in preventing erosion along Corbett's riverbanks during the powerful monsoon floods.",
    significance:
      "Premier timber species used for high-quality furniture and construction. Ecologically essential for riverbank stabilisation in flood-prone zones and provides important browse for elephants and shelter for nesting birds along Corbett's waterways.",
    image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=800",
  },
  {
    id: 4,
    name: "Rohini",
    scientificName: "Mallotus philippensis",
    description:
      "Rohini is a small to medium-sized evergreen tree widely distributed across Corbett's mixed forests, instantly recognisable by the rusty-red glandular powder (kamala) that coats its ripe fruit capsules, giving entire branches a warm, coppery glow during the fruiting season. The tree is a vital food source for Corbett's frugivorous birds, langurs, and other primates, and its dense, branching habit provides nesting habitat for a variety of smaller bird species. Kamala powder extracted from the fruit has been used for centuries as a natural dye for silk and wool, and in traditional medicine as an anti-parasitic and skin treatment.",
    significance:
      "Source of kamala, a traditional natural dye and anti-parasitic medicine used in ayurveda. Provides important food for frugivorous wildlife and nesting substrate for birds in the forest understorey and mid-canopy layers.",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=800",
  },
  {
    id: 5,
    name: "Pipal (Sacred Fig)",
    scientificName: "Ficus religiosa",
    description:
      "The Pipal tree is one of the most culturally revered and ecologically important trees in the Jim Corbett landscape, a large, spreading fig with distinctive heart-shaped leaves that quiver and rustle in the faintest breeze due to their long, flexible petioles. As a keystone species, pipal trees produce enormous quantities of tiny figs that sustain hornbills, barbets, pigeons, bats, langurs, and dozens of other species during lean months when other food sources are scarce. Ancient pipal trees with buttressed trunks and aerial roots are found near temples, rest houses, and watercourses throughout the park, and many are several centuries old — living landmarks in a constantly changing forest.",
    significance:
      "A keystone fig species critical to forest food webs — its year-round fruiting sustains over 100 species of birds and mammals. Sacred in Hindu, Buddhist, and Jain traditions, pipal trees near Corbett's temple ruins are often the oldest living organisms in the landscape.",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800",
  },
  {
    id: 6,
    name: "Banyan (Bar)",
    scientificName: "Ficus benghalensis",
    description:
      "The Banyan tree is India's national tree and a magnificent presence in Corbett's lowland forests and village edges, where individual specimens can spread across an astonishing area through their network of aerial prop roots that descend from branches and take root in the soil, eventually forming what appears to be a small forest from a single organism. Like its close relative the pipal, the banyan is a prolific producer of small figs that attract a wide array of wildlife, and its dense, multi-trunked canopy provides roosting sites for fruit bats, nesting platforms for raptors, and shade for deer herds during the scorching pre-monsoon months. Several ancient banyans near Corbett's periphery are local landmarks, their hollow interiors large enough to shelter a standing person.",
    significance:
      "National tree of India and a keystone fig species providing food and habitat for hundreds of species. Its unique growth habit — spreading through aerial roots — makes it one of the largest living organisms by canopy area. Culturally central to Indian village life as a gathering place and sacred site.",
    image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=800",
  },
  {
    id: 7,
    name: "Bamboo",
    scientificName: "Dendrocalamus strictus (Solid Bamboo)",
    description:
      "Bamboo thickets are a vital structural element of Jim Corbett's forest understorey, forming dense, impenetrable stands along streambeds, ravines, and forest clearings that provide critical cover for wildlife ranging from tigers and leopards to barking deer and jungle fowl. Dendrocalamus strictus, the solid or male bamboo, is the dominant species in Corbett, its tall, clumping culms growing to 15 metres and producing a distinctive creaking, groaning sound in the wind that is one of the forest's most atmospheric auditory signatures. Bamboo undergoes a dramatic mass flowering event every 30-45 years, after which the entire stand dies simultaneously — an event that temporarily transforms the forest structure and triggers a boom in rodent populations that in turn attracts predators.",
    significance:
      "Provides critical habitat structure and cover for numerous wildlife species. Used extensively in local construction, basket-weaving, and tool-making. Mass bamboo flowering events are major ecological events that ripple through the forest food web for years afterward.",
    image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=800",
  },
  {
    id: 8,
    name: "Teak",
    scientificName: "Tectona grandis",
    description:
      "Teak trees in Jim Corbett are found primarily in the park's drier western and southern fringes, where well-drained soils and lower rainfall suit this quintessential tropical hardwood. Easily identified by its enormous leaves — the largest of any tree in the Corbett forest, reaching 60 cm in length — teak is deciduous, shedding its foliage in the dry season and creating open, sun-dappled forest floors that attract grazing deer and basking reptiles. Though less dominant here than in the teak forests of central and southern India, Corbett's teak plantations — some dating to the British colonial era — add diversity to the forest mosaic and provide valuable browse and nesting habitat.",
    significance:
      "One of the world's most valuable timber species, prized for its durability, water resistance, and beauty. In Corbett, teak plantations established during colonial forest management now form part of the park's ecological heritage, supporting unique wildlife assemblages adapted to deciduous forest habitats.",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800",
  },
  {
    id: 9,
    name: "Amaltas (Indian Laburnum)",
    scientificName: "Cassia fistula",
    description:
      "Amaltas, or the Golden Shower Tree, transforms the Corbett landscape each spring when its bare branches erupt into cascading racemes of bright golden-yellow flowers that can reach a metre in length, creating one of the most spectacular floral displays in the Indian jungle. This medium-sized deciduous tree is common along roadsides, forest edges, and clearings throughout the park, and its flowering coincides with the peak summer safari season, providing a stunning photographic backdrop for wildlife encounters. The long, dark seed pods that follow the flowers are eaten by bears and langurs, and the pulp has been used in traditional medicine as a gentle laxative for millennia.",
    significance:
      "One of the most visually stunning flowering trees in the Indian forest, signalling the arrival of the hot season. Fruit pulp is widely used in ayurvedic and folk medicine. The species is culturally important as the state flower of Kerala and a symbol of the Vishu festival.",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=800",
  },
  {
    id: 10,
    name: "Harad (Chebulic Myrobalan)",
    scientificName: "Terminalia chebula",
    description:
      "Harad is one of the most important medicinal trees in the Corbett forest, a large deciduous species whose ribbed, oval fruits have been a cornerstone of Ayurvedic medicine for over 3,000 years as one of the three ingredients in the famed Triphala formulation. In Corbett, harad trees grow in the mixed deciduous forests of the Jhirna and Bijrani zones, their spreading canopies attracting langurs and hornbills that feed on the ripe fruits during autumn. The bark is deeply fissured and dark, and the small, yellowish-white flowers appear in spikes that are inconspicuous but produce the heavy fruit crop that has made this tree one of the most harvested non-timber forest products in India.",
    significance:
      "One of the most revered medicinal plants in Ayurveda — the dried fruit (haritaki) is used in Triphala, digestive remedies, and anti-inflammatory preparations. Sustainably harvested by local communities in Corbett's buffer zones as an important non-timber forest product and livelihood source.",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=800",
  },
  {
    id: 11,
    name: "Bahera",
    scientificName: "Terminalia bellirica",
    description:
      "Bahera is the second of the three Triphala trees found abundantly in Jim Corbett, a tall, deciduous tree with a characteristic buttressed trunk, large leathery leaves, and round, grey-green fruits that ripen to a distinctive stone-like hardness. The tree is common throughout Corbett's mixed and moist deciduous forests, where its seasonal fruit drop provides an important food source for sambar deer, wild boar, and numerous bird species that crack or swallow the nutrient-rich seeds. During the dry season, bahera trees lose their leaves and their pale, smooth-barked branches stand out strikingly against the evergreen sal canopy — an easy identification marker for visitors learning to read the forest.",
    significance:
      "Second Triphala ingredient (bibhitaki in Sanskrit) — the dried fruit is extensively used in Ayurvedic medicine for respiratory ailments, digestive health, and hair care. The tannin-rich bark has traditional applications in dyeing and leather tanning.",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=800",
  },
  {
    id: 12,
    name: "Kusum",
    scientificName: "Schleichera oleosa",
    description:
      "Kusum is a large, semi-evergreen tree found along Corbett's watercourses and moist forest pockets, valued for its dense, spreading canopy that provides deep shade in the hottest months and its oil-rich seeds that have been used in traditional lamp-lighting, soap-making, and hair care for centuries. The tree produces small, inconspicuous flowers followed by fleshy, berry-like fruits that are eagerly consumed by hornbills, barbets, and civets, making fruiting kusum trees excellent birdwatching stations. The young leaves flush in a striking deep red-bronze before turning green, and this brief but vivid colour change in early spring is one of the subtle seasonal markers that experienced naturalists watch for in the Corbett forest.",
    significance:
      "Seeds yield kusum oil used in traditional soap-making, hair oil, and lamp fuel. Host tree for the lac insect (Kerria lacca), making it economically important for lac production. The hard, durable timber is used locally for agricultural implements and construction.",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800",
  },
  {
    id: 13,
    name: "Senegalia (Babool)",
    scientificName: "Vachellia nilotica",
    description:
      "Babool is a thorny, drought-resistant acacia that colonises the drier, open scrublands and riverbed margins of Corbett's buffer zones, its distinctive flat-topped silhouette and paired white thorns making it instantly recognisable against the grassland horizon. The tree produces fragrant, bright-yellow pom-pom flowers followed by curved seed pods rich in tannins, which are browsed by nilgai, chital, and wild boar. Babool gum, harvested from natural exudations on the bark, has been used in traditional medicine, food preparation, and as a natural adhesive for centuries, and the tree's ability to thrive in harsh, degraded soils makes it an important species for the ecological restoration of buffer-zone habitats around Corbett.",
    significance:
      "Pioneer species essential for restoration of degraded lands and buffer zones. Produces gum arabic used in food, medicine, and industry. Nitrogen-fixing root nodules enrich impoverished soils, facilitating succession by other tree species.",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=800",
  },
  {
    id: 14,
    name: "Lantana (Invasive)",
    scientificName: "Lantana camara",
    description:
      "Lantana camara is an aggressive invasive shrub originally from Central America that has colonised significant areas of Jim Corbett's forest understorey, forming dense, impenetrable thickets that suppress native vegetation, reduce ground-level visibility, and alter habitat quality for ground-nesting birds and small mammals. Despite its clusters of cheerful pink, yellow, and orange flowers, lantana is considered one of the most serious ecological threats to Corbett's native flora, and the park management conducts regular removal drives to control its spread. Interestingly, some studies suggest that dense lantana patches may provide temporary cover for smaller prey species and nesting sites for certain birds, creating a complex ecological debate about the pace and method of its eradication.",
    significance:
      "Major invasive threat to native forest understory and biodiversity. Subject of ongoing removal and habitat restoration programmes by the Corbett Tiger Reserve management. A cautionary example of how introduced ornamental species can devastate native ecosystems when left unchecked.",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800",
  },
];

export const parkFloraStats = {
  totalPlantSpecies: 488,
  totalTreeSpecies: 110,
  totalShrubSpecies: 51,
  totalHerbSpecies: 102,
  totalGrassSpecies: 27,
  totalClimberSpecies: 33,
  totalFernSpecies: 20,
  totalOrchidSpecies: 22,
  dominantForestType: "Northern Tropical Moist Deciduous (Champion & Seth Classification 3C/C2)",
  salForestCoverage: "73% of total park area",
  medicinalPlantSpecies: 75,
  invasiveSpeciesOfConcern: [
    "Lantana camara",
    "Parthenium hysterophorus",
    "Ageratum conyzoides",
    "Cassia tora",
  ],
  notableFloralEvents: [
    "Sal leaf flush (March-April) — forest canopy turns copper-red",
    "Amaltas golden flowering (April-May) — cascading yellow blooms across the park",
    "Bamboo mass flowering (30-45 year cycle) — last recorded in select stands around 2007",
    "Monsoon wildflower bloom (July-September) — forest floor carpeted with ground orchids, balsams, and ferns",
  ],
};

export default flora;
