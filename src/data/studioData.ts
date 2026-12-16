export interface MaterialSwatch {
  name: string;
  finish: string;
  swatchStyle: string;
}

export interface GalleryPlate {
  url: string;
  space: string;
  caption: string;
}

export interface MaterialSpec {
  material: string;
  specification: string;
}

export interface StudioProject {
  id: string;
  slug: string;
  title: string;
  location: string;
  zone: string;
  propertyType: 'Apartment / Penthouse' | 'Independent Villa' | 'Commercial / BKC Studio';
  area: string;
  completionYear: string;
  duration: string;
  investmentBand: string;
  featuredIn?: string;
  photographer?: string;
  scope: string;
  scopeTags: string[];
  imageUrl: string;
  summary: string;
  challenge: string;
  architecturalSolution: string;
  civilAndMillworkSpecs: string[];
  materialsPalette: MaterialSpec[];
  swatches: MaterialSwatch[];
  gallery: GalleryPlate[];
}

export interface InstagramDispatch {
  id: string;
  handle: string;
  projectTitle: string;
  location: string;
  category: string;
  caption: string;
  materialsNote: string;
  imageUrl: string;
  linkedProjectSlug: string;
  pressCredit?: string;
}

export interface ExecutionPillar {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface ProcessPhase {
  step: string;
  title: string;
  duration: string;
  description: string;
  clientMilestone: string;
}

export interface BenchmarkTier {
  tier: string;
  typicalArea: string;
  investmentPerSqFt: string;
  duration: string;
  includes: string;
}

export interface MumbaiZone {
  id: string;
  zone: string;
  subLocations: string;
  typicalScale: string;
  architecturalFocus: string;
  localLogistics: string;
  filterZone: string;
}

export interface StudioFaq {
  id: string;
  category:
    | 'Investment & Cost'
    | 'Timelines & Execution'
    | 'Mumbai Society & Civil'
    | 'Materials & Warranty';
  question: string;
  directAnswer: string;
  detail: string;
}

export const STUDIO_DATA = {
  name: 'STUDIO KREATE',
  displayName: 'Studio Kreate',
  principalName: 'Ar. Sejal Shah',
  principalBio:
    'An alumna of L.S. Raheja School of Architecture, Mumbai (Class of 1999) and visiting faculty at L.S. Raheja and Rachana Sansad, Ar. Sejal Shah founded Studio Kreate to focus intimately on interior architecture—transforming shells into warm, tactile, deeply personal spaces.',
  tagline: 'Interior Architecture & Design by Sejal Shah',
  city: 'Mumbai, Maharashtra',
  address: 'Juhu & Western Suburbs Studio, Mumbai 400049',
  websiteUrl: 'https://www.studiokreate.in',
  instagramHandle: '@studio_kreate',
  instagramUrl: 'https://www.instagram.com/studio_kreate/?hl=en',
  email: 'connect@studiokreate.in',
  phoneDisplay: '+91 98200 00000',
  whatsappNumber: '919820000000',
  defaultMessage:
    'Hello Sejal & Studio Kreate team, I would like to discuss a residential or commercial interior project in Mumbai.',
  studioHours: 'Mon – Sat · 10:30 AM – 6:30 PM IST (Studio & Site Visits by Appointment)',
  foundedYear: 'Mumbai · Est. Practice',
  principalNote:
    'Guided by a Louis Kahn ethos, Studio Kreate rejects the "theory of sameness"—interpreting each homeowner’s unspoken lifestyle into curved arches, woven cane, natural wood, stone, and tailored color.',
  craftImageUrl: '/src/assets/images/sk_material_atelier_1797427042534.jpg',

  hero: {
    statement: 'Warm, Tactile Architecture Beyond Sameness',
    substatement:
      'Studio Kreate by Ar. Sejal Shah · Mumbai Residential & Commercial Interiors',
    ctaLabel: 'Book a Private Consultation',
  },

  pressMentions: [
    {
      publication: 'ELLE DECOR India',
      year: 'Nov 2025',
      headline: 'Studio Kreate uses arches and textures galore in a Mumbai home',
      note: 'Photographed by Yadnyesh Joshi · Soft plaster arches, Nexion stone floors, Flexstone accents, rattan & cane.',
    },
    {
      publication: 'Luxebook India',
      year: 'Feature',
      headline: 'Vibrant yet minimalistic, this Juhu flat is a study in elegant living',
      note: 'Photographed by Pulkit Sehgal · 1,250 sq. ft. home featuring grey suede, a boho den & mandala kitchen shutter.',
    },
    {
      publication: 'Dress Your Home',
      year: 'Feature',
      headline: 'A timeless 2,400 sq. ft. Juhu apartment layered in herringbone oak',
      note: 'Photographed by Ira Gosalia · Multi-generational 4-BHK in mid-century teal, green, mustard & Havwoods oak.',
    },
  ],

  instagramDispatches: [
    {
      id: 'ig-01',
      handle: '@studio_kreate',
      projectTitle: 'Soft Plaster Arches & Cane Banquette',
      location: 'Mumbai Residence',
      category: 'ELLE DECOR India Feature',
      caption:
        'A sculptural lime-plaster arch carves out an intimate dining banquette—paired with exposed timber ceiling beams, rattan-backed seating, and cool Nexion stone flooring.',
      materialsNote: 'Lime Plaster · Nexion Stone · Rattan & Cane · Exposed Timber',
      imageUrl: '/src/assets/images/sk_arches_living_1797427043325.jpg',
      linkedProjectSlug: 'the-arched-mumbai-residence',
      pressCredit: 'As featured in ELLE DECOR India · Shot by Yadnyesh Joshi',
    },
    {
      id: 'ig-02',
      handle: '@studio_kreate',
      projectTitle: 'Balcony Threshold & Tropical Pocket',
      location: 'Mumbai Apartment',
      category: 'Spatial Transition',
      caption:
        'Curved plaster portals soften structural beams and frame lush balcony palms, anchored by a custom cane-front oak credenza and hand-thrown ceramics.',
      materialsNote: 'Curved Plaster Portal · Woven Cane · Natural Teak',
      imageUrl: '/src/assets/images/sk_dining_arch_detail_1797427045258.jpg',
      linkedProjectSlug: 'the-arched-mumbai-residence',
      pressCredit: '@studio_kreate Material Archive',
    },
    {
      id: 'ig-03',
      handle: '@studio_kreate',
      projectTitle: 'Juhu Family Home in Herringbone Oak',
      location: 'Juhu, Mumbai',
      category: '2,400 Sq. Ft. · 4-BHK',
      caption:
        'Real wood Havwoods herringbone flooring grounds a multi-generational living room layered in sage chenille, mustard accents, and curated contemporary art.',
      materialsNote: 'Havwoods Herringbone · Chenille · Mid-Century Teak',
      imageUrl: '/src/assets/images/sk_juhu_herringbone_1797427042557.jpg',
      linkedProjectSlug: 'juhu-herringbone-residence',
      pressCredit: 'Shot by Ira Gosalia',
    },
    {
      id: 'ig-04',
      handle: '@studio_kreate',
      projectTitle: 'The Boho Den & Mandala Pass-Through',
      location: 'Juhu, Mumbai',
      category: '1,250 Sq. Ft. Compact Home',
      caption:
        'A cozy grey suede living setup opens into a kitchen pass-through framed by a hand-painted mandala wooden shutter and an adjacent sunlit daybed lounge.',
      materialsNote: 'Grey Suede · Carved Mandala Wood · Lived-In Linen',
      imageUrl: '/src/assets/images/sk_juhu_boho_den_1797427041837.jpg',
      linkedProjectSlug: 'juhu-vibrant-minimal-flat',
      pressCredit: 'As featured in Luxebook India · Shot by Pulkit Sehgal',
    },
    {
      id: 'ig-05',
      handle: '@studio_kreate',
      projectTitle: 'Fluted Walnut & Curved Plaster Studio',
      location: 'BKC, Mumbai',
      category: 'Commercial Workspace',
      caption:
        'Calm architectural clarity for an executive workspace—fluted walnut wall paneling, a monolithic travertine reception plinth, and acoustic vaulted ceilings.',
      materialsNote: 'Fluted Walnut · Honed Travertine · Woven Cane',
      imageUrl: '/src/assets/images/sk_bkc_workspace_1797427044037.jpg',
      linkedProjectSlug: 'bkc-executive-workspace',
      pressCredit: 'Commercial Portfolio · Studio Kreate',
    },
    {
      id: 'ig-06',
      handle: '@studio_kreate',
      projectTitle: 'Studio Materiality & Tactile Moodboard',
      location: 'Mumbai Studio Desk',
      category: 'Craft & Specification',
      caption:
        'Every commission begins on the studio table—pairing woven natural cane, fluted Burma teak, honed limestone, solid brass pulls, and breathable mineral lime plaster.',
      materialsNote: 'Natural Cane · Burma Teak · Limestone · Brushed Brass',
      imageUrl: '/src/assets/images/sk_material_atelier_1797427042534.jpg',
      linkedProjectSlug: 'the-arched-mumbai-residence',
      pressCredit: 'Studio Kreate Material Library',
    },
  ] as InstagramDispatch[],

  projects: [
    {
      id: '01',
      slug: 'the-arched-mumbai-residence',
      title: 'The Arched Sanctuary',
      location: 'Juhu / Western Mumbai',
      zone: 'Juhu',
      propertyType: 'Apartment / Penthouse',
      area: '2,800 Sq. Ft.',
      completionYear: '2025',
      duration: '7 Months Turnkey',
      investmentBand: '₹1.15 Cr – ₹1.40 Cr',
      featuredIn: 'ELLE DECOR India (Nov 2025)',
      photographer: 'Yadnyesh Joshi',
      scope: 'Arched Plaster Architecture · Cane & Rattan Millwork · Stone Surfaces',
      scopeTags: ['Plaster Arches', 'Custom Joinery', 'ELLE DECOR Feature'],
      imageUrl: '/src/assets/images/sk_arches_living_1797427043325.jpg',
      summary:
        'Featured in ELLE DECOR India, this sunlit Mumbai apartment replaces rigid corridors with soft curved plaster arches, exposed wooden ceiling beams, cool Nexion stone tiles, Flexstone accents, and warm rattan and cane craft.',
      challenge:
        'An orthodox rectilinear floor plate felt overly segmented and clinical, lacking a tactile sense of warmth or smooth transition between the dining banquette, main salon, and planted balcony.',
      architecturalSolution:
        'Sejal Shah introduced custom-proportioned plaster arches to embrace the curved dining banquette and frame the greenery-filled balcony pocket. Exposed timber beams overhead anchor the cool grey Nexion stone floor, while Flexstone wall textures, rattan chairs, and cane-front credenzas layer earthy warmth.',
      civilAndMillworkSpecs: [
        'Hand-finished curved lime-plaster archways framing custom upholstered banquette seating and balcony portals',
        'Large-format honed grey stone-finish Nexion tile flooring paired with Flexstone textured accent surfaces',
        'Custom teakwood and woven natural cane sideboards with solid brass hardware and concealed storage',
        'Exposed solid timber ceiling beams integrated with warm 2700K indirect grazing and acoustic dampening',
      ],
      materialsPalette: [
        {
          material: 'Nexion Stone-Finish Tiles',
          specification: 'Cool matte large-format honed grey stone surface',
        },
        {
          material: 'Flexstone & Lime Plaster',
          specification: 'Hand-troweled soft arches and layered tactile wall surfaces',
        },
        {
          material: 'Natural Rattan & Woven Cane',
          specification: 'Custom rattan dining chairs and cane-paneled timber credenzas',
        },
        {
          material: 'Exposed Timber Beams',
          specification: 'Warm stained hardwood ceiling rhythms with recessed lighting',
        },
      ],
      swatches: [
        {
          name: 'Mineral Lime Plaster',
          finish: 'Curved Arch Matte',
          swatchStyle: 'radial-gradient(circle at 30% 35%, #EFE9DF 0%, #DFD6C7 62%, #CEC3B2 100%)',
        },
        {
          name: 'Nexion Honed Stone',
          finish: 'Cool Grey Matte',
          swatchStyle: 'linear-gradient(135deg, #8B8E8F 0%, #737678 52%, #5D6062 100%)',
        },
        {
          name: 'Woven Cane & Teak',
          finish: 'Natural Oil Craft',
          swatchStyle:
            'repeating-linear-gradient(45deg, #C7A474 0px, #C7A474 3px, #A57F4F 3px, #A57F4F 6px)',
        },
      ],
      gallery: [
        {
          url: '/src/assets/images/sk_arches_living_1797427043325.jpg',
          space: 'Arched Dining & Living Salon',
          caption:
            'Featured in ELLE DECOR India: curved plaster arch framing the dining banquette, exposed timber beams, and Nexion stone flooring.',
        },
        {
          url: '/src/assets/images/sk_dining_arch_detail_1797427045258.jpg',
          space: 'Balcony Arch & Cane Credenza',
          caption:
            'Soft archway leading into a lush balcony pocket with woven cane credenza and artisanal ceramics.',
        },
        {
          url: '/src/assets/images/sk_material_atelier_1797427042534.jpg',
          space: 'Material Specification Board',
          caption:
            'Woven rattan, fluted teak, honed limestone, brushed brass, and hand-troweled lime plaster.',
        },
      ],
    },
    {
      id: '02',
      slug: 'juhu-herringbone-residence',
      title: 'The Juhu Family Residence',
      location: 'Juhu, Mumbai',
      zone: 'Juhu',
      propertyType: 'Apartment / Penthouse',
      area: '2,400 Sq. Ft.',
      completionYear: '2024',
      duration: '6.5 Months Turnkey',
      investmentBand: '₹95 L – ₹1.20 Cr',
      featuredIn: 'Dress Your Home Feature',
      photographer: 'Ira Gosalia',
      scope: '4-BHK Family Home · Havwoods Herringbone · Mid-Century Layering',
      scopeTags: ['4-BHK Residence', 'Herringbone Oak', 'Mid-Century Warmth'],
      imageUrl: '/src/assets/images/sk_juhu_herringbone_1797427042557.jpg',
      summary:
        'A 2,400 sq. ft. four-bedroom family apartment in Juhu crafted for multi-generational living, anchored by real wood Havwoods herringbone flooring, sage chenille upholstery, and expressive room-by-room palettes.',
      challenge:
        'Balancing a cohesive architectural language across a large multi-generational household—parents, daughter, and master suite—without making any bedroom feel generic or disconnected.',
      architecturalSolution:
        'Studio Kreate laid continuous real oak herringbone flooring through the main living volume and balanced it with tailored mid-century color moments in sage green, deep teal, warm mustard, and soft beige. A long gallery passage transitions smoothly into distinct private suites, including a master bedroom with a custom walk-in wardrobe.',
      civilAndMillworkSpecs: [
        'Authentic engineered oak herringbone wood flooring (Havwoods) across the formal living and dining pavilion',
        'Custom four-bedroom spatial zoning including parents’ suite, daughter’s suite, den/TV lounge, and master walk-in wardrobe',
        'Curated upholstery and drapery palette pairing D Décor and Cottons & Satins textiles with chenille and velvet seating',
        'Custom Jotun mineral-matte wall finishes and bespoke mid-century teak consoles for art and vinyl display',
      ],
      materialsPalette: [
        {
          material: 'Havwoods Oak Herringbone',
          specification: 'Real wood engineered parquet in warm brushed natural oak',
        },
        {
          material: 'Sage Chenille & Velvet',
          specification: 'Custom-proportioned living seating with mustard accents',
        },
        {
          material: 'Cottons & Satins / D Décor',
          specification: 'Sheer coastal linen drapery & hand-woven wool rugs',
        },
        {
          material: 'Jotun Matte Wall Finishes',
          specification: 'Mid-century blue, green, warm beige & ochre accents',
        },
      ],
      swatches: [
        {
          name: 'Havwoods Herringbone',
          finish: 'Brushed Natural Oak',
          swatchStyle: 'linear-gradient(135deg, #B58756 0%, #9A6D40 52%, #7D552E 100%)',
        },
        {
          name: 'Sage Chenille',
          finish: 'Tactile Upholstery',
          swatchStyle: 'linear-gradient(135deg, #7C927A 0%, #637862 55%, #4D604C 100%)',
        },
        {
          name: 'Ochre & Teak Accent',
          finish: 'Mid-Century Warmth',
          swatchStyle: 'linear-gradient(135deg, #C7953E 0%, #A97727 55%, #875C1B 100%)',
        },
      ],
      gallery: [
        {
          url: '/src/assets/images/sk_juhu_herringbone_1797427042557.jpg',
          space: 'Formal Living Salon',
          caption:
            'Havwoods oak herringbone flooring paired with sage chenille sofa, mustard accents, and coastal sheer drapery.',
        },
        {
          url: '/src/assets/images/sk_dining_arch_detail_1797427045258.jpg',
          space: 'Sunlit Threshold & Console',
          caption:
            'Warm timber craftsmanship meeting indoor palms and natural textured rugs.',
        },
      ],
    },
    {
      id: '03',
      slug: 'juhu-vibrant-minimal-flat',
      title: 'The Juhu Compact Loft',
      location: 'Juhu, Mumbai',
      zone: 'Juhu',
      propertyType: 'Apartment / Penthouse',
      area: '1,250 Sq. Ft.',
      completionYear: '2024',
      duration: '5 Months Turnkey',
      investmentBand: '₹52 L – ₹68 L',
      featuredIn: 'Luxebook India Feature',
      photographer: 'Pulkit Sehgal',
      scope: 'Compact Living · Mandala Pass-Through · Boho-Chic Den',
      scopeTags: ['Compact Luxury', 'Custom Carpentry', 'Luxebook Feature'],
      imageUrl: '/src/assets/images/sk_juhu_boho_den_1797427041837.jpg',
      summary:
        'Featured in Luxebook India, this 1,250 sq. ft. Juhu home proves compact footprints can feel vibrant and generous—uniting a grey suede living room, a hand-painted mandala kitchen shutter, and an intimate boho daybed den.',
      challenge:
        'Maximizing openness, daylight, and personality inside a 1,250 sq. ft. footprint where an enclosed kitchen isolated the host from guests in the living and lounge zones.',
      architecturalSolution:
        'Sejal Shah opened a carved timber service window between the kitchen and living room, crowned with a bespoke mandala shutter hand-painted by the client’s daughter. Adjacent to the grey suede salon, a casual boho den with a low wooden daybed and layered cushions doubles as a sunlit reading lounge and guest retreat.',
      civilAndMillworkSpecs: [
        'Bespoke solid wood kitchen pass-through frame fitted with a collaborative hand-painted mandala folding shutter',
        'Custom grey suede modular seating paired with monochrome statement accent chairs and warm jute carpeting',
        'Convertible boho-chic den featuring a low teak daybed, ground seating cushions, and built-in window bookshelves',
        'Personalized bedroom palettes: soft sage & blue glass pendants in the master, aquamarine & tan dresser in the daughter’s suite',
      ],
      materialsPalette: [
        {
          material: 'Carved Burma Teak',
          specification: 'Custom pass-through shutter & low daybed frame',
        },
        {
          material: 'Matte Grey Suede',
          specification: 'Deep lounge upholstery with indigo & terracotta pillows',
        },
        {
          material: 'Lived-In Block-Printed Linen',
          specification: 'Handcrafted throws, cushions & bolster layering',
        },
        {
          material: 'Aquamarine & Sage Enamels',
          specification: 'Custom bedroom joinery and glass pendant accents',
        },
      ],
      swatches: [
        {
          name: 'Soft Grey Suede',
          finish: 'Plush Matte Weave',
          swatchStyle: 'linear-gradient(135deg, #8B8D8E 0%, #717375 55%, #5A5C5E 100%)',
        },
        {
          name: 'Carved Mandala Teak',
          finish: 'Hand-Rubbed Oil',
          swatchStyle: 'linear-gradient(135deg, #8D5C38 0%, #6F4527 55%, #54331B 100%)',
        },
        {
          name: 'Aquamarine & Indigo',
          finish: 'Textile & Glass Accent',
          swatchStyle: 'linear-gradient(135deg, #527B88 0%, #375866 55%, #263E4A 100%)',
        },
      ],
      gallery: [
        {
          url: '/src/assets/images/sk_juhu_boho_den_1797427041837.jpg',
          space: 'Living Salon & Boho Daybed Den',
          caption:
            'Featured in Luxebook India: grey suede sofa beneath the carved mandala kitchen shutter opening toward the sunlit daybed corner.',
        },
        {
          url: '/src/assets/images/sk_material_atelier_1797427042534.jpg',
          space: 'Tactile Studio Selections',
          caption:
            'Natural wood, woven cane, mineral plaster, and brass hardware selected for warm everyday durability.',
        },
      ],
    },
    {
      id: '04',
      slug: 'bkc-executive-workspace',
      title: 'BKC Executive Studio',
      location: 'Bandra Kurla Complex, Mumbai',
      zone: 'BKC',
      propertyType: 'Commercial / BKC Studio',
      area: '3,200 Sq. Ft.',
      completionYear: '2025',
      duration: '5.5 Months Turnkey',
      investmentBand: '₹1.25 Cr – ₹1.55 Cr',
      featuredIn: 'Studio Kreate Commercial Portfolio',
      scope: 'Corporate Architecture · Acoustic Vaults · Fluted Walnut Joinery',
      scopeTags: ['Commercial Interiors', 'Fluted Walnut', 'BKC Workspace'],
      imageUrl: '/src/assets/images/sk_bkc_workspace_1797427044037.jpg',
      summary:
        'A serene BKC commercial studio that trades cold corporate glass corridors for curved acoustic plaster vaults, vertical fluted walnut paneling, a monolithic travertine reception plinth, and woven cane meeting chairs.',
      challenge:
        'Designing a high-focus Mumbai corporate headquarters in BKC that projects architectural authority while retaining the tactile warmth and acoustic calm of a private residence.',
      architecturalSolution:
        'Studio Kreate wrapped the structural core in rhythmic fluted walnut veneer and sculpted a vaulted plaster ceiling that conceals linear lighting and HVAC slots. Acoustic glass cabins with slim bronze-toned frames allow BKC daylight to flood the floor plate while keeping client boardrooms hushed.',
      civilAndMillworkSpecs: [
        'Vaulted acoustic mineral-plaster ceiling concealing VRV linear diffusers and 3000K architectural cove illumination',
        'Floor-to-ceiling vertical fluted American walnut paneling over acoustic mineral-wool backing',
        'Monolithic honed travertine reception plinth with brushed brass linear suspension luminaire',
        'Custom oak and woven cane executive chairs pairing hospitality comfort with all-day ergonomics',
      ],
      materialsPalette: [
        {
          material: 'Fluted American Walnut',
          specification: 'CNC-profiled acoustic slats in dead-matte lacquer',
        },
        {
          material: 'Honed Vein-Cut Travertine',
          specification: 'Mitered monolithic reception desk plinth',
        },
        {
          material: 'Terrazzo-Aggregate Floor',
          specification: 'Seamless low-sheen poured mineral floor',
        },
        {
          material: 'Brushed Champagne Brass',
          specification: 'Custom architectural linear pendant & signage inlays',
        },
      ],
      swatches: [
        {
          name: 'Fluted Walnut',
          finish: 'Dead-Matte Veneer',
          swatchStyle:
            'repeating-linear-gradient(90deg, #4E392B 0px, #4E392B 4px, #634A39 4px, #634A39 7px, #3B2A1F 7px, #3B2A1F 9px)',
        },
        {
          name: 'Honed Travertine',
          finish: 'Vein-Cut Plinth',
          swatchStyle: 'linear-gradient(180deg, #DED3C0 0%, #CABCA6 55%, #B9AA92 100%)',
        },
        {
          name: 'Aggregate Terrazzo',
          finish: 'Low-Sheen Mineral',
          swatchStyle: 'radial-gradient(circle at 40% 40%, #B8B2A6 0%, #9E978B 65%, #847E73 100%)',
        },
      ],
      gallery: [
        {
          url: '/src/assets/images/sk_bkc_workspace_1797427044037.jpg',
          space: 'Reception & Executive Boardroom',
          caption:
            'Vaulted plaster ceiling, fluted walnut wall cladding, and monolithic travertine reception plinth in BKC.',
        },
        {
          url: '/src/assets/images/sk_material_atelier_1797427042534.jpg',
          space: 'Material Specification',
          caption:
            'Studio palette combining natural cane, grooved teak, stone, brass, and mineral plaster.',
        },
      ],
    },
  ] as StudioProject[],

  executionPillars: [
    {
      index: '01.',
      title: 'Bespoke Spatial Storytelling',
      summary:
        'Rejecting the "theory of sameness," every layout begins by translating the homeowner’s daily rituals into fluid spatial volumes, curved arches, and light-filled thresholds.',
      deliverables: [
        'Measured site audits & bespoke space reconfiguration',
        'Signature plaster arches, pass-throughs & balcony pockets',
        'Residential apartments, villas & BKC commercial studios',
      ],
    },
    {
      index: '02.',
      title: 'Tactile Materiality & Craft',
      summary:
        'Layered palettes that balance grounding natural stone (Nexion, Flexstone, travertine) and oak herringbone floors with breathable cane, rattan, fluted timber, and hand-troweled lime plaster.',
      deliverables: [
        'Curated stone, timber, rattan & lime plaster material boards',
        'Custom furniture, daybeds & millwork detailed to the millimeter',
        'Tailored upholstery with D Décor, Cottons & Satins & artisans',
      ],
    },
    {
      index: '03.',
      title: 'End-to-End Turnkey Execution',
      summary:
        'From concept sketches and working drawings to Mumbai society permissions, MEP coordination, and final art & textile styling—managed under principal architect supervision.',
      deliverables: [
        'Complete civil, electrical, HVAC & lighting working drawings',
        'Vetted craftsmanship teams with scheduled site supervision',
        'Final soft furnishings, indoor greenery & curated styling',
      ],
    },
  ] as ExecutionPillar[],

  processPhases: [
    {
      step: 'Phase 01',
      title: 'Discovery, Lifestyle Audit & Spatial Concept',
      duration: 'Weeks 1 – 2',
      description:
        'In-depth conversations with Ar. Sejal Shah to uncover how your family or team lives and works—paired with laser site measurements, light studies, and a bespoke spatial concept.',
      clientMilestone: 'Approved Spatial Layout & Aesthetic Direction',
    },
    {
      step: 'Phase 02',
      title: 'Material Palette, 3D Visualizations & Working Drawings',
      duration: 'Weeks 3 – 6',
      description:
        'Physical material board curation—touching real wood parquet, cane webbing, Nexion/Flexstone slabs, lime plaster swatches, and textiles—followed by detailed MEP and millwork drawings.',
      clientMilestone: 'Signed Material Sample Box & Itemized Execution Estimate',
    },
    {
      step: 'Phase 03',
      title: 'Civil Restructuring, Arches & MEP Rough-Ins',
      duration: 'Months 2 – 3',
      description:
        'Housing society NOC coordination, clean demolition, curved plaster arch framing, sunken slab waterproofing, concealed electrical/VRV grids, and stone or wood sub-flooring.',
      clientMilestone: 'Civil Shell, Waterproofing & Lighting Grid Sign-Off',
    },
    {
      step: 'Phase 04',
      title: 'Custom Millwork, Cane Joinery & Wall Finishes',
      duration: 'Months 4 – 6',
      description:
        'Craftsmanship-driven fabrication of fluted veneer paneling, custom kitchen shutters, cane-front wardrobes, herringbone wood floors, and multi-coat mineral paints or lime plaster.',
      clientMilestone: 'Joinery Fitment & Finish Quality Inspection',
    },
    {
      step: 'Phase 05',
      title: 'Bespoke Furniture, Art & Warm Handover',
      duration: 'Month 7+',
      description:
        'Placement of custom sofas and daybeds, woven rugs, linen drapery, lighting warmth calibration, indoor greenery styling, and a thorough snag-free handover.',
      clientMilestone: 'Styled Move-In Handover & As-Built Documentation',
    },
  ] as ProcessPhase[],

  benchmarks: [
    {
      tier: 'Compact Urban Residence',
      typicalArea: '1,100 – 1,800 Sq. Ft.',
      investmentPerSqFt: '₹3,600 – ₹4,800 / sq.ft',
      duration: '4.5 – 6 Months',
      includes:
        'Smart space optimization, bespoke carpentry, custom lighting, tailored color & soft-furnishing styling.',
    },
    {
      tier: 'Signature Mumbai Family Residence',
      typicalArea: '2,000 – 3,800 Sq. Ft.',
      investmentPerSqFt: '₹4,800 – ₹6,500 / sq.ft',
      duration: '6 – 8 Months',
      includes:
        'Civil restructuring, curved plaster arches, hardwood herringbone or Nexion stone floors, custom rattan/cane millwork.',
    },
    {
      tier: 'Villas, Penthouses & Commercial Studios',
      typicalArea: '3,500 – 7,000+ Sq. Ft.',
      investmentPerSqFt: '₹6,200 – ₹8,800+ / sq.ft',
      duration: '7.5 – 10 Months',
      includes:
        'Architectural vaults, fluted walnut or teak paneling, rare stone plinths, acoustic glazing, art & styling curation.',
    },
  ] as BenchmarkTier[],

  mumbaiZones: [
    {
      id: 'juhu',
      zone: 'Juhu & Juhu Tara Road',
      subLocations: 'JVPD Scheme, Gulmohar Road, Juhu Tara Road, Versova',
      typicalScale: '1,250 – 4,500 Sq. Ft.',
      architecturalFocus:
        'Warm coastal residences balancing oak herringbone, cane, rattan, breathable lime plaster, and verdant balcony pockets.',
      localLogistics:
        'Deep familiarity with JVPD society timelines, coastal humidity waterproofing, and bungalow/apartment conversions.',
      filterZone: 'Juhu',
    },
    {
      id: 'bandra-west',
      zone: 'Bandra West & Khar',
      subLocations: 'Pali Hill, Carter Road, Union Park, 16th Road Khar',
      typicalScale: '1,800 – 4,800 Sq. Ft.',
      architecturalFocus:
        'Character-rich apartments and duplexes blending mid-century warmth, curved plaster portals, and bespoke art curation.',
      localLogistics:
        'Thoughtful material staging for boutique Bandra lanes and quiet-hour compliance in heritage residential societies.',
      filterZone: 'Bandra West',
    },
    {
      id: 'bkc',
      zone: 'Bandra Kurla Complex (BKC)',
      subLocations: 'BKC Corporate Towers, BKC Residential Enclaves, Santacruz',
      typicalScale: '2,000 – 5,000 Sq. Ft.',
      architecturalFocus:
        'Executive workspaces and modern residences featuring fluted walnut joinery, acoustic vaults, and monolithic stone desks.',
      localLogistics:
        'Streamlined commercial tower approvals, fire/MEP compliance, and accelerated execution schedules.',
      filterZone: 'BKC',
    },
    {
      id: 'south-mumbai',
      zone: 'South Mumbai & Worli',
      subLocations: 'Worli Sea Face, Lower Parel, Breach Candy, Malabar Hill',
      typicalScale: '2,500 – 6,500+ Sq. Ft.',
      architecturalFocus:
        'Sea-facing residences engineered with coastal-grade timber, natural stone slabs, and warm layered textiles.',
      localLogistics:
        'Full high-rise society coordination, service-lift protection, and principal-led site reviews.',
      filterZone: 'South Mumbai',
    },
  ] as MumbaiZone[],

  faqs: [
    {
      id: 'design-ethos',
      category: 'Materials & Warranty',
      question: 'What defines Studio Kreate’s design aesthetic and philosophy?',
      directAnswer:
        'Led by Principal Architect Sejal Shah, Studio Kreate rejects the "theory of sameness"—creating warm, tactile, character-rich spaces tailored strictly to the people who inhabit them.',
      detail:
        'Rather than applying one repeatable template, each home layers organic materials like rattan, woven cane, natural wood, honed stone (Nexion, Flexstone, travertine), and soft plaster arches with curated textiles and personal art.',
    },
    {
      id: 'cost-per-sqft',
      category: 'Investment & Cost',
      question: 'What is the typical investment range for a Studio Kreate project in Mumbai?',
      directAnswer:
        'Depending on civil scope, stone selections, and custom furniture, full interior architecture and execution projects in Mumbai typically range from ₹3,600 to ₹6,500+ per sq. ft.',
      detail:
        'Compact 1,200–1,500 sq. ft. residences with custom carpentry and styling generally start around ₹48L–₹68L, while comprehensive 2,400+ sq. ft. renovations involving structural reconfiguration, hardwood herringbone flooring, arches, and bespoke millwork range from ₹95L upwards.',
    },
    {
      id: 'turnkey-timeline',
      category: 'Timelines & Execution',
      question: 'How long does a residential or commercial project take from concept to handover?',
      directAnswer:
        'Most compact-to-mid-sized Mumbai apartments (1,200–2,500 sq. ft.) are completed in 5 to 7 months, while larger residences and BKC commercial studios take 6 to 9 months.',
      detail:
        'The first 4–6 weeks focus on spatial planning, physical material boards, and working drawings so that on-site execution runs smoothly within Mumbai housing society work-hour windows.',
    },
    {
      id: 'design-and-execution',
      category: 'Timelines & Execution',
      question: 'Does Studio Kreate handle both interior architecture design and site execution?',
      directAnswer:
        'Yes. Studio Kreate offers integrated design and end-to-end execution oversight—bridging architectural detailing, custom carpentry, soft furnishings, and final styling.',
      detail:
        'Ar. Sejal Shah and her studio team work closely with trusted contractors, woodworkers, stone artisans, and textile houses to ensure every arch curve, wood joint, and fabric drape matches the design intent.',
    },
    {
      id: 'coastal-materials',
      category: 'Materials & Warranty',
      question: 'How do natural materials like cane, wood, and lime plaster hold up in Mumbai’s monsoon climate?',
      directAnswer:
        'We pair natural textures with Mumbai-tested substrates—marine-grade BWP plywood, kiln-dried hardwood frames, sealed stone surfaces, and breathable mineral plasters.',
      detail:
        'In sea-facing zones like Juhu and Bandra, breathable lime plasters prevent trapped wall dampness, engineered herringbone wood floors resist seasonal expansion, and sealed cane/rattan ages gracefully without warping.',
    },
    {
      id: 'society-noc',
      category: 'Mumbai Society & Civil',
      question: 'Do you assist with Mumbai housing society approvals and renovation guidelines?',
      directAnswer:
        'Yes. We prepare the required layout drawings, civil scope letters, and waterproofing protocols needed for society NOCs across Mumbai.',
      detail:
        'Our execution partners follow building-specific rules around work hours, corridor protection, lift usage, and daily debris disposal to keep neighbors and managing committees comfortable.',
    },
  ] as StudioFaq[],

  clientTestimonial: {
    quote:
      'Sejal understood how our multi-generational family wanted to live before we could even articulate it—weaving warm herringbone wood, serene arches, and personal heirloom touches into a home that feels effortlessly ours.',
    clientName: 'Juhu Residence Homeowners',
    residence: '2,400 Sq. Ft. Family Apartment · Juhu, Mumbai',
    scopeSummary: 'Full Residential Architecture & Styling · Studio Kreate',
  },

  scopeOptions: {
    propertyTypes: [
      'Apartment / Penthouse',
      'Independent Villa',
      'Commercial / BKC Studio',
    ],
    carpetAreas: [
      '1,200 – 2,200 sq.ft',
      '2,200 – 4,000 sq.ft',
      '4,000+ sq.ft',
    ],
    neighborhoods: [
      'Juhu',
      'Bandra West',
      'BKC',
      'South Mumbai',
      'Western Suburbs',
    ],
  },
};
