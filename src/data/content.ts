/**
 * Business content — transcribed and lightly edited from the original
 * mumtazco.com pages (Home, About, Services, Wedding Stage, Lighting, Prices,
 * Testimonials, Contact). No achievements, reviews, certifications or prices
 * have been invented.
 */

export const company = {
  name: "Mumtaz Company Inc.",
  shortName: "Mumtaz Company",
  tagline: "Luxury wedding & event decoration",
  city: "Chicago, Illinois",
  phones: [
    { label: "630-205-4201", href: "tel:+16302054201" },
    { label: "630-689-3610", href: "tel:+16306893610" },
  ],
  email: "mumtazcompany@yahoo.com",
  address: {
    line1: "2301 West Devon Avenue",
    line2: "Chicago, Illinois 60659",
    full: "2301 West Devon Avenue, Chicago, Illinois 60659",
  },
  appointmentNote: "Visits by appointment",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2965.125151445091!2d-87.68984108467322!3d41.997589565907305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fd1c2d2d87155%3A0x89f09bd02dec7eb6!2s2301+W+Devon+Ave%2C+Chicago%2C+IL+60659%2C+USA!5e0!3m2!1sen!2sin!4v1471452389767",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=2301+W+Devon+Ave%2C+Chicago%2C+IL+60659",
  socials: [
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/profile.php?id=100011784529499" },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/mumtaz-co-331b8711a" },
    { id: "x", label: "X (Twitter)", href: "https://twitter.com/mumtaz_co" },
    { id: "youtube", label: "YouTube", href: "https://www.youtube.com/channel/UC43W625T3fw5kR_9IsmDNOQ" },
  ],
  founded: "Founded as Karkhana Abbasiya in the old city of Hyderabad, India",
} as const;

export const navItems = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Wedding Stages", to: "/wedding-stages" },
  { label: "Lighting & Decor", to: "/lighting-decor" },
  { label: "Gallery", to: "/gallery" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Packages", to: "/packages" },
] as const;

/* ------------------------------------------------------------------ */
/* Brand introduction — original company text                          */
/* ------------------------------------------------------------------ */

export const introText = {
  eyebrow: "Our Heritage",
  title: "Celebrating Traditions. Creating Memories.",
  paragraphs: [
    "Mumtaz Company Inc. was founded approximately 200 years ago by the name “Karkhana Abbasiya” in the old city of Hyderabad, India. The chain continued by the name Shalimar Furniture, a 70-year-old company. Now we are in the United States to share our cultural heritage.",
    "We are specialists in complete marriage and party decorations. Along with stage decorations, we also provide natural and artificial flower setups and a range of wedding services, including catering for occasions of any size.",
    "Our work is unique and makes a memorable place in all hearts, leaving our ancestral insignia.",
  ],
  milestones: [
    { value: "200 yrs", label: "Karkhana Abbasiya, Hyderabad" },
    { value: "70 yrs", label: "Shalimar Furniture legacy" },
    { value: "US", label: "Sharing our heritage in America" },
  ],
};

/* ------------------------------------------------------------------ */
/* Services                                                           */
/* ------------------------------------------------------------------ */

export type ServiceKind = "ceremony" | "decor";

export interface Service {
  slug: string;
  name: string;
  subtitle: string;
  kind: ServiceKind;
  summary: string;
  body: string[];
  image: string;
  imageAlt: string;
  points: string[];
  /** true when the image is supporting artwork rather than a company photograph */
  illustrative?: boolean;
  cta: string;
}

export const services: Service[] = [
  {
    slug: "mayun",
    name: "Mayun",
    subtitle: "Manjhe — the turmeric ceremony",
    kind: "ceremony",
    summary:
      "It is a tradition to put haldi (turmeric) before the marriage. We make arrangements for this traditional occasion with silver plates, turaposh and warm yellow floral details.",
    body: [
      "The Mayun marks the beginning of the wedding festivities — a gathering of family, colour and blessings before the Nikah. We dress the occasion so the ritual feels as special as the day it introduces.",
      "Our setups bring together yellow and ivory drapes, marigold garlands, silver plates, turaposh and traditional seating, arranged around the way your family celebrates.",
    ],
    image: "images/ceremony/mayun.webp",
    imageAlt:
      "Supporting illustration: ivory and marigold drapes, marigold garlands and silver trays prepared for a Mayun haldi ceremony",
    points: ["Silver plates & turaposh", "Yellow and marigold florals", "Low seating & traditional props"],
    illustrative: true,
    cta: "Plan a Mayun",
  },
  {
    slug: "sanchak",
    name: "Sanchak",
    subtitle: "Mehndi — colour and celebration",
    kind: "ceremony",
    summary:
      "Hands of the ladies in the family are covered with a paste that leaves a design in yellow after it dries out. We build the celebration around it with colourful backdrops, floral decoration and traditional stage arrangements.",
    body: [
      "Sanchak is the mehndi celebration — music, colour and intricate designs shared between family and friends. Our décor frames the evening with vibrant drapes, floral backdrops and a stage for the ceremony.",
      "Every element is planned around your colour palette, from the backdrop and marigold strings to floor seating and accent lighting.",
    ],
    image: "images/ceremony/sanchak.webp",
    imageAlt:
      "Supporting illustration: jewel-toned drapes with marigold strings, floor cushions and brass lanterns for a mehndi celebration",
    points: ["Colourful backdrops", "Floral & marigold decoration", "Traditional stage arrangements"],
    illustrative: true,
    cta: "Plan a Sanchak",
  },
  {
    slug: "nikah",
    name: "Nikah",
    subtitle: "The marriage ceremony",
    kind: "ceremony",
    summary:
      "The Nikah is the religious wedding ceremony where the bride and bridegroom say the word “kubool”, meaning “agree”. We decorate the occasion with luxurious seating, floral arrangements and sophisticated lighting.",
    body: [
      "Each party reads the contract in the presence of the Maulvi and the elders of the family, who stand as witnesses. It is a moment of both faith and family, and the setting should hold that weight and beauty.",
      "Our Nikah stages are built around a majestic seating arrangement, layered floral work and lighting that keeps the ceremony the focus of the room.",
    ],
    image: "images/gallery/g029-lg.webp",
    imageAlt: "White and gold wedding stage with floral swags, a gold sofa set and floral urns",
    points: ["Luxurious bridal seating", "Rose and floral arrangements", "Sophisticated stage lighting"],
    cta: "Plan a Nikah",
  },
  {
    slug: "walima",
    name: "Walima",
    subtitle: "Reception — the grand celebration",
    kind: "ceremony",
    summary:
      "Walima is the post-Nikah party celebration where people gather for a grand reception. We undertake stage decoration and catering for the Walima party.",
    body: [
      "The Walima is where the celebrations open out into a full reception — family, friends, feasting and photographs. We create the stage as the centrepiece and carry the same care through the tables and the food.",
      "From draped backdrops and gold seating to ambient lighting and a menu of Pakistani and Indian cuisine, we can look after the complete evening.",
    ],
    image: "images/gallery/g057-lg.webp",
    imageAlt: "White and blush reception stage with three floral-topped drapes and a cream sofa",
    points: ["Grand reception stages", "Ambient & feature lighting", "Catering for the reception"],
    cta: "Plan a Walima",
  },
  {
    slug: "wedding-stage-decorations",
    name: "Wedding Stage Decorations",
    subtitle: "Customised stage setups",
    kind: "decor",
    summary:
      "Customised stage setups for different wedding themes and preferences — designed in-house around your colours, budget and taste.",
    body: [
      "The in-house wedding stage decoration unit designs wedding stages and venue setups. A stage may combine traditional and oriental flowers, standees and props, curtains, drapes, crystals, decorative stones, mirrors and other soft decorative elements.",
      "Each wedding stage is customised for different couples, and their tastes and opinions are incorporated in the design. With due care given to lighting, movement and flow, our designing team also prepares 3-D models of the venue so you can see how the stage will look on the wedding day.",
    ],
    image: "images/gallery/g050-lg.webp",
    imageAlt: "Wedding stage with a cream floral lattice backdrop and gold seating",
    points: ["In-house design team", "3-D venue models", "Customised to your colours & budget"],
    cta: "Design my stage",
  },
  {
    slug: "floral-decorations",
    name: "Floral Decorations",
    subtitle: "Natural and artificial flowers",
    kind: "decor",
    summary:
      "Natural and artificial flower setups for special occasions, arranged by designers who give a divine look to your moments.",
    body: [
      "Flowers carry the colour and fragrance of a celebration. We work with natural and artificial flowers and combine them with urns, pillars, fabrics and lighting to suit the setting.",
      "From a single bridal arch to full stage and banquet arrangements, our team plans the floral work as part of the complete design rather than an afterthought.",
    ],
    image: "images/ceremony/floral.webp",
    imageAlt:
      "Supporting illustration: white, blush and deep red roses with white orchids arranged in an ornate brass urn beside candles",
    points: ["Fresh and artificial flowers", "Urns, pillars & garlands", "Bridal arches & centrepieces"],
    illustrative: true,
    cta: "Discuss florals",
  },
  {
    slug: "lighting-event-decorations",
    name: "Lighting & Event Decorations",
    subtitle: "Intelligent lighting and draping",
    kind: "decor",
    summary:
      "Intelligent lighting configured to the colours of your choice, and draping options — including starcloth and ceiling draping — that transform a venue.",
    body: [
      "Be it a wedding, reception or corporate event, our intelligent lighting can be tailor-configured to the colours of your choice, creating the perfect atmosphere in which to celebrate. Our highly skilled event production team places lighting across the venue to create an ambiance suited to the occasion.",
      "Draping creates a sophisticated look in all venues. With a choice of draping styles, including starcloth draping and ceiling draping, we can completely transform the look and feel of your venue.",
    ],
    image: "images/stage/s34.webp",
    imageAlt: "Entrance dressed in white drapery with glowing light orbs and floral arrangements",
    points: ["Intelligent colour lighting", "Starcloth & ceiling draping", "Ambient venue styling"],
    cta: "Plan lighting & drapes",
  },
  {
    slug: "catering-services",
    name: "Catering Services",
    subtitle: "Pakistani and Indian cuisine",
    kind: "decor",
    summary:
      "Catering for occasions of any size. We have always attempted to recreate the flavours that make our presence so memorable.",
    body: [
      "We especially offer Pakistani and Indian cuisine, including a unique blend of spices, and serve food cooked in diverse styles. Our catering can cover occasions of any size, from an intimate Mayun to a full Walima reception.",
      "Catering is planned alongside the decoration so that the flow of the room, the serving and the celebration all work together.",
    ],
    image: "images/ceremony/catering.webp",
    imageAlt:
      "Supporting illustration: copper serving dishes of biryani, kebabs and naan bread on ivory linen with rose petals",
    points: ["Pakistani & Indian cuisine", "A blend of spices, cooked in diverse styles", "Occasions of any size"],
    illustrative: true,
    cta: "Ask about catering",
  },
];

export const ceremonyServices = services.filter((s) => s.kind === "ceremony");
export const decorServices = services.filter((s) => s.kind === "decor");
export const illustrativeNote =
  "Imagery marked “supporting illustration” is representative artwork created for this website — it is not a photograph of a completed Mumtaz Company event. All other photographs are genuine Mumtaz Company images.";

/* ------------------------------------------------------------------ */
/* Why choose Mumtaz Company                                          */
/* ------------------------------------------------------------------ */

export const pillars = [
  {
    icon: "heritage",
    title: "Rich cultural heritage",
    text: "A chain that began 200 years ago as Karkhana Abbasiya in the old city of Hyderabad, continued through Shalimar Furniture, and now serves celebrations in the United States.",
  },
  {
    icon: "styles",
    title: "Traditional and contemporary styles",
    text: "We design for the wedding as your family celebrates it — traditional ceremonies and modern receptions alike, with drapes, florals, props and lighting that suit each one.",
  },
  {
    icon: "personal",
    title: "Personalised event setups",
    text: "Each stage and venue setup is customised for different couples, and your tastes and opinions are incorporated in the design from the first sketch.",
  },
  {
    icon: "floral",
    title: "Natural and artificial florals",
    text: "Natural and artificial flower setups arranged by skilled designers, from bridal arches and urns to centrepieces and garlands.",
  },
  {
    icon: "details",
    title: "Attention to decorative detail",
    text: "Standees and props, curtains, drapes, crystals, decorative stones and mirrors — soft decorative elements brought together with care for lighting, movement and flow.",
  },
  {
    icon: "scale",
    title: "Occasions of every size",
    text: "From Mayun, Sanchak, Nikah and Walima to Ameen, birthdays, baby showers, seminars and graduation parties — with catering for any number of guests.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Wedding stages & lighting source copy                              */
/* ------------------------------------------------------------------ */

export const stageIntro = {
  eyebrow: "Designed & Decorated In-House",
  title: "Stages That Hold the Moment",
  paragraphs: [
    "The in-house wedding stage decoration unit of Mumtaz Company designs wedding stages and other venue setups. Wedding stage decoration may contain numerous elements such as traditional flowers, oriental flowers, standees and props, curtains, drapes, crystals, decorative stones and mirrors and other soft decorative elements.",
    "Each wedding stage is customised for different couples, and their tastes and opinions are incorporated in the design. Based on budget and colour preferences, the wedding stage decoration is customised for each celebration.",
    "With due care given to lighting, movement and flow, the designing team creates 3-D models of the entire wedding venue — a rough preview of how the wedding stage will look on the wedding day.",
  ],
  elements: [
    "Traditional flowers",
    "Oriental flowers",
    "Standees and props",
    "Curtains and drapes",
    "Crystals",
    "Decorative stones and mirrors",
    "Soft decorative elements",
    "Seating and backdrop design",
  ],
};

export const lightingIntro = {
  eyebrow: "Lighting & Draping",
  title: "Intelligent Lighting. Transformative Draping.",
  paragraphs: [
    "Be it a wedding, reception or corporate event, our intelligent lighting can be tailor-configured to the colours of your choice, creating the perfect atmosphere in which to celebrate your event. Our highly skilled events production team will strategically place lighting across your venue in a safe and secure manner to create an ambiance perfect for your event.",
    "Draping creates a sophisticated look in all venues and, with a choice of draping styles including starcloth draping and ceiling draping, we can completely transform the look and feel of your venue with our high-quality draping options.",
    "To discuss and book our professional lighting or draping packages, please contact us today.",
  ],
  capabilities: [
    {
      icon: "light",
      title: "Wedding stage lighting",
      text: "Feature and wash lighting designed with the stage so that the seating, florals and backdrop read beautifully in photographs and in person.",
    },
    {
      icon: "ambient",
      title: "Ambient lighting",
      text: "Colour-tailored lighting placed around the venue to build an atmosphere for the occasion — from soft and warm to celebratory.",
    },
    {
      icon: "installation",
      title: "Decorative installations",
      text: "Standees and props, crystals, decorative stones, mirrors and other decorative elements composed into the overall design.",
    },
    {
      icon: "floral",
      title: "Floral decoration combinations",
      text: "Natural and artificial floral arrangements layered with drapes and lighting so the whole room feels considered.",
    },
    {
      icon: "draping",
      title: "Draping & venue styling",
      text: "Draping in a choice of styles, including starcloth and ceiling draping, to transform the look and feel of a venue.",
    },
    {
      icon: "scale",
      title: "Events of every size",
      text: "Weddings, receptions and corporate events, with lighting and draping planned around your venue and guest count.",
    },
  ],
};

export const furnitureList = [
  "Silver and gold pillars",
  "Love sofa",
  "Side sofa",
  "Maharaja sofa",
  "Wooden trace",
  "Silver flower pot",
  "Changer daan",
  "Fabulous backdrops",
];

export const occasions = [
  "Weddings",
  "Bridal showers",
  "Birthdays",
  "Baby showers",
  "Seminars",
  "Ameen (completion of the Holy Quran)",
  "Graduation parties",
  "Corporate events",
];

/* ------------------------------------------------------------------ */
/* Prices & packages — genuine figures from the original Prices page   */
/* ------------------------------------------------------------------ */

export const priceNotes = [
  {
    name: "Backdrop",
    price: "$350",
    priceNote: "starting from, and above",
    text: "A dressed backdrop for your stage or ceremony — the starting point we quote from on our original prices page.",
  },
  {
    name: "Full Setup",
    price: "$550",
    priceNote: "starting from, and above",
    text: "A complete on-site setup, arranged around your venue, colours, florals and guest count.",
  },
];

export const priceDisclaimer =
  "These starting prices were published on our original Prices page: “Backdrop starts from $350 and above. Setup starts from $550 and above.” Every stage is customised, so the final quotation depends on your requirements, colour preferences, florals, lighting, venue and guest count. Please contact us for an exact quote.";

export const processSteps = [
  {
    step: "01",
    title: "Share your celebration",
    text: "Tell us the occasion, date, venue and the atmosphere you have in mind — a Mayun, Sanchak, Nikah, Walima or a full reception.",
  },
  {
    step: "02",
    title: "Design consultation",
    text: "We discuss colours, florals, stage layout, draping and lighting, and work with your budget and preferences.",
  },
  {
    step: "03",
    title: "Custom quote",
    text: "A tailored proposal and quotation are prepared for your event. For larger venues we can prepare a 3-D model of the setup.",
  },
  {
    step: "04",
    title: "We set it up",
    text: "Our team installs the décor at your venue, with lighting positioned safely and securely for the event.",
  },
];

export const testimonials = [
  {
    title: "One word: fantastic",
    quote:
      "From the very beginning the staff was friendly, helpful and supportive of our ideas. They worked within our budget and were always ready with creative ideas and thoughtful solutions to any issue or question we brought up.",
    attribution: "Customer review",
    source: "Shared on our original website, mumtazco.com",
  },
];

export const eventTypes = [
  "Mayun (Manjhe)",
  "Sanchak (Mehndi)",
  "Nikah (Marriage)",
  "Walima (Reception)",
  "Wedding stage decoration",
  "Lighting & draping",
  "Floral decoration",
  "Catering",
  "Other celebration",
];
