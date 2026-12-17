import { CatalogData } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_daily_finds_1797494326949.jpg';

export const DEFAULT_CATALOG: CatalogData = {
  settings: {
    adminEmail: 'fazalhakeemnew@gmail.com',
    whatsappNumber: '03059453014',
    contactEmail: 'fazalhakeemnew@gmail.com',
    websiteUrl: 'https://ais-pre-fxo35m2it5pgqbi5nrn37l-1011834963930.asia-northeast1.run.app',
  },
  categories: [
    {
      id: 'cat-home',
      name: 'Home',
      slug: 'home',
      description: 'Tactile kitchenware, calm lighting, and practical home goods built for daily rituals.',
      image: '/src/assets/images/category_home_1797494327670.jpg',
      createdAt: '2026-12-01T10:00:00.000Z',
    },
    {
      id: 'cat-tech',
      name: 'Tech',
      slug: 'tech',
      description: 'Clean workspace peripherals, reliable chargers, and distraction-free everyday gadgets.',
      image: '/src/assets/images/category_tech_1797494327648.jpg',
      createdAt: '2026-12-01T10:00:00.000Z',
    },
    {
      id: 'cat-gifts',
      name: 'Gifts',
      slug: 'gifts',
      description: 'Enduring, well-crafted keepsakes and thoughtful practical picks for every occasion.',
      image: '/src/assets/images/category_gifts_1797494328837.jpg',
      createdAt: '2026-12-01T10:00:00.000Z',
    },
    {
      id: 'cat-accessories',
      name: 'Accessories',
      slug: 'accessories',
      description: 'Everyday carry organizers, watch straps, travel pouches, and practical daily accessories.',
      image: '/src/assets/images/category_accessories_1797494970546.jpg',
      createdAt: '2026-12-17T00:00:00.000Z',
    },
  ],
  products: [
    {
      id: 'prod-stagg-kettle',
      title: 'Precision Gooseneck Pour-Over Kettle',
      shortDescription:
        'Steady, spill-free spout control with a weighted walnut handle and exact degree-by-degree heating for morning coffee or loose-leaf tea.',
      fullReview:
        'A reliable kettle transforms morning routines without demanding counter space. This matte-finish electric gooseneck kettle heats quickly, holds target temperatures smoothly, and pours cleanly without splashing grounds.',
      highlights: [
        'Counterbalanced handle keeps wrist strain low during slow pours',
        'Hold mode maintains water temperature for up to 60 minutes',
        'Clean rotary dial with clear temperature readout',
      ],
      considerations: [
        '0.9L capacity suits 1 to 3 mugs rather than large dinner parties',
        'Matte exterior benefits from wiping dry after water splashes',
      ],
      categorySlug: 'home',
      section: 'today',
      storeName: 'Amazon',
      affiliateUrl: 'https://www.amazon.com/s?k=electric+gooseneck+pour+over+kettle',
      image: '/src/assets/images/product_pour_over_kettle_1797494328550.jpg',
      createdAt: '2026-12-15T09:00:00.000Z',
    },
    {
      id: 'prod-walnut-desk-tray',
      title: 'Modular Walnut Desk Organizer & Light Bar',
      shortDescription:
        'Keeps keys, pens, and phone upright in one warm wood tray topped by a glare-free architectural LED bar.',
      fullReview:
        'Small clutter builds visual fatigue faster than we notice. Pairing a solid walnut catchall tray with a magnetic phone dock and overhead warm LED strip clears desktop cables while framing your daily essentials.',
      highlights: [
        'Integrated magnetic stand props phones upright for quick glances',
        'Warm 3000K overhead bar illuminates notebooks without screen glare',
        'Removable divider cup fits pens, scissors, and everyday pocket tools',
      ],
      considerations: [
        'Requires a nearby USB-C power adapter for the integrated light bar',
        'Natural walnut grain pattern varies slightly from unit to unit',
      ],
      categorySlug: 'tech',
      section: 'today',
      storeName: 'Amazon',
      affiliateUrl: 'https://www.amazon.com/s?k=walnut+desk+organizer+wireless+charging',
      image: '/src/assets/images/product_desk_organizer_1797494327774.jpg',
      createdAt: '2026-12-14T09:00:00.000Z',
    },
    {
      id: 'prod-amber-candle-set',
      title: 'Cedar & Bergamot Apothecary Candle Gift Set',
      shortDescription:
        'Clean-burning soy wax in reusable amber glass paired with a solid cork lid and subtle, non-overpowering botanical scent.',
      fullReview:
        'Fragrance gifts are often too sweet or synthetic. This small-batch soy blend leans toward dry cedarwood, bergamot peel, and fresh linen—subtle enough for home offices and cozy living rooms alike.',
      highlights: [
        'Cotton-core wick burns evenly with minimal soot',
        'Heavy amber jar repurposes easily for desk clips or matches',
        'Gift-ready kraft packaging with zero plastic foam inserts',
      ],
      considerations: [
        'Best suited for small-to-medium rooms rather than open-plan lofts',
      ],
      categorySlug: 'gifts',
      section: 'today',
      storeName: 'Amazon',
      affiliateUrl: 'https://www.amazon.com/s?k=amber+glass+soy+candle+cedar+bergamot',
      image: '/src/assets/images/category_gifts_1797494328837.jpg',
      createdAt: '2026-12-13T09:00:00.000Z',
    },
    {
      id: 'prod-lowprofile-mech-keyboard',
      title: 'Compact Aluminum Wireless Mechanical Keyboard',
      shortDescription:
        'Quiet tactile low-profile switches in a slim anodized frame that pairs across three devices effortlessly.',
      fullReview:
        'If you switch between a laptop, tablet, and desktop throughout the day, this 75% layout keeps arrow keys intact without hogging mouse room. Typing feels crisp yet polite enough for shared workspaces.',
      highlights: [
        'Hot-swappable low-profile tactile switches with subtle acoustic dampening',
        'Dedicated Bluetooth channel keys plus wired USB-C fallback',
        'Solid aluminum top plate eliminates flex during fast typing',
      ],
      considerations: [
        'Low-profile keycaps offer fewer aftermarket customization sets',
      ],
      categorySlug: 'tech',
      section: 'trending',
      storeName: 'Best Buy',
      affiliateUrl: 'https://www.amazon.com/s?k=low+profile+wireless+mechanical+keyboard+aluminum',
      image: '/src/assets/images/category_tech_1797494327648.jpg',
      createdAt: '2026-12-12T09:00:00.000Z',
    },
    {
      id: 'prod-waffle-linen-throw',
      title: 'Stonewashed Waffle-Weave Cotton Throw',
      shortDescription:
        'Breathable honeycomb texture woven from long-staple cotton that softens noticeably after every wash.',
      fullReview:
        'Heavy fleece blankets overheat quickly, while thin sheets feel flimsy. A mid-weight waffle weave traps just enough warmth for reading on the sofa year-round while draping cleanly over armchairs.',
      highlights: [
        '100% combed cotton stays breathable across warm and cool seasons',
        'Pre-washed finish prevents drastic shrinkage after laundering',
        'Neutral oatmeal shade pairs effortlessly with oak and linen tones',
      ],
      considerations: [
        'Loose waffle loops can catch on pet claws if pulled tightly',
      ],
      categorySlug: 'home',
      section: 'trending',
      storeName: 'Target',
      affiliateUrl: 'https://www.amazon.com/s?k=waffle+weave+cotton+throw+blanket',
      image: '/src/assets/images/category_home_1797494327670.jpg',
      createdAt: '2026-12-11T09:00:00.000Z',
    },
    {
      id: 'prod-brass-fountain-pen',
      title: 'Solid Machined Brass Everyday Pocket Pen',
      shortDescription:
        'Compact pocket writing instrument machined from raw brass that develops a rich personal patina with daily use.',
      fullReview:
        'A dependable pen makes journaling, quick sketching, and signing notes feel deliberate. Threaded brass cap seals securely in pockets or leather sleeves without leaking.',
      highlights: [
        'Accepts standard international short ink cartridges',
        'Balanced weight rests comfortably without finger fatigue',
        'Threaded cap posts onto the barrel for full-length writing',
      ],
      considerations: [
        'Raw brass naturally darkens over time unless polished periodically',
      ],
      categorySlug: 'gifts',
      section: 'trending',
      storeName: 'Amazon',
      affiliateUrl: 'https://www.amazon.com/s?k=solid+brass+pocket+fountain+pen',
      image: 'illustration:brass-pen',
      createdAt: '2026-12-10T09:00:00.000Z',
    },
    {
      id: 'prod-braided-gan-charger',
      title: '65W Compact Dual-Port GaN Travel Charger',
      shortDescription:
        'Foldable-prong wall adapter small enough for a jacket pocket, powering a laptop and phone simultaneously.',
      fullReview:
        'Replacing bulky laptop bricks with a single GaN charger simplifies every backpack and nightstand. Smart power allocation tops up ultrabooks reliably while fast-charging a phone beside it.',
      highlights: [
        'Dual USB-C ports share 65W efficiently without overheating',
        'Folding prongs prevent scratches on devices inside travel pouches',
        'Includes a 6-foot matte braided USB-C cable in the box',
      ],
      considerations: [
        'Does not include international plug adapters out of the box',
      ],
      categorySlug: 'tech',
      section: 'new',
      storeName: 'Amazon',
      affiliateUrl: 'https://www.amazon.com/s?k=65w+gan+dual+usb+c+charger',
      image: 'illustration:gan-charger',
      createdAt: '2026-12-09T09:00:00.000Z',
    },
    {
      id: 'prod-stoneware-carafe',
      title: 'Hand-Glazed Speckled Stoneware Water Carafe',
      shortDescription:
        'Bedside and dining pitcher crafted in durable stoneware with an ergonomic pouring lip and natural glaze.',
      fullReview:
        'Keeping water visible on a desk or nightstand encourages better hydration without reaching for plastic bottles. This speckled ceramic pitcher holds a generous liter and cleans easily in the dishwasher.',
      highlights: [
        'Lead-free satin glaze resists mineral spotting',
        'Wide neck allows effortless hand-washing and ice cubes',
        'Subtle thumb-rest contour prevents slippery pours',
      ],
      considerations: [
        'Uninsulated ceramic will develop light condensation with ice water',
      ],
      categorySlug: 'home',
      section: 'new',
      storeName: 'Amazon',
      affiliateUrl: 'https://www.amazon.com/s?k=speckled+ceramic+stoneware+carafe',
      image: 'illustration:stoneware-carafe',
      createdAt: '2026-12-08T09:00:00.000Z',
    },
    {
      id: 'prod-leather-card-wallet',
      title: 'Vegetable-Tanned Slim Leather Cardholder',
      shortDescription:
        'Minimalist four-slot front-pocket wallet stitched with waxed linen thread for decades of everyday carry.',
      fullReview:
        'Most slim wallets stretch unevenly or peel after a single year. Full-grain vegetable-tanned leather molds to your daily cards while staying flat in front denim or trouser pockets.',
      highlights: [
        'Holds 4 to 6 essential cards plus folded bills comfortably',
        'Burnished edges stay smooth against fabric pockets',
        'Zero metal clasps or bulky stitching layers',
      ],
      considerations: [
        'Slots feel snug for the first week until the leather relaxes',
      ],
      categorySlug: 'gifts',
      section: 'new',
      storeName: 'Amazon',
      affiliateUrl: 'https://www.amazon.com/s?k=vegetable+tanned+leather+slim+cardholder',
      image: 'illustration:leather-wallet',
      createdAt: '2026-12-07T09:00:00.000Z',
    },
    {
      id: 'prod-slim-key-organizer',
      title: 'Anodized Aluminum Slim Key & Carry Organizer',
      shortDescription:
        'Eliminates pocket jingle by folding up to six standard keys into a silent, pocket-friendly metal frame.',
      fullReview:
        'Loose keyrings scratch phone screens and wear holes in pockets. A compact anodized aluminum key stacker locks keys neatly in place with smooth tension washers and a quick D-ring loop for car fobs.',
      highlights: [
        'Aircraft-grade aluminum plates stay featherlight in front pockets',
        'Includes silicone tension rings to keep keys from spinning loosely',
        'Stainless steel loop attaches cleanly to a car key fob',
      ],
      considerations: [
        'Thick plastic-headed keys may require an extra extension post',
      ],
      categorySlug: 'accessories',
      section: 'today',
      storeName: 'Amazon',
      affiliateUrl: 'https://www.amazon.com/s?k=aluminum+slim+key+organizer',
      image: 'illustration:key-organizer',
      createdAt: '2026-12-16T09:00:00.000Z',
    },
    {
      id: 'prod-ripstop-tech-pouch',
      title: 'Weather-Resistant Compact Accessory & Cable Pouch',
      shortDescription:
        'Accordion-style organizer pouch sized for earbuds, power banks, adapters, and everyday travel essentials.',
      fullReview:
        'Digging to the bottom of a backpack for a USB-C cable or flash drive gets old fast. This structured ripstop pouch opens flat with elastic mesh dividers so every charger and accessory stays visible.',
      highlights: [
        'Water-repellent woven nylon exterior resists spills and scuffs',
        'Internal stretch pockets keep cables untangled from earbuds',
        'Compact footprint slips easily into sling bags or carry-on totes',
      ],
      considerations: [
        'Sized for compact bricks and cords rather than full-size laptop chargers',
      ],
      categorySlug: 'accessories',
      section: 'trending',
      storeName: 'Amazon',
      affiliateUrl: 'https://www.amazon.com/s?k=compact+tech+cable+accessory+pouch',
      image: 'illustration:travel-pouch',
      createdAt: '2026-12-15T12:00:00.000Z',
    },
    {
      id: 'prod-everyday-accessories-kit',
      title: 'Full-Grain Leather Eyewear Case & Carry Set',
      shortDescription:
        'Soft suede-lined leather sleeve with a hidden magnetic snap that shields sunglasses and reading frames without bulk.',
      fullReview:
        'Hard-shell glasses boxes hog bag space, while cloth bags offer zero crush protection. A structured vegetable-tanned leather sleeve bridges the gap—slim in a coat pocket yet firm around lenses.',
      highlights: [
        'Microfiber-lined interior prevents fine scratches on coated lenses',
        'Reinforced nose-bridge support maintains shape inside backpacks',
        'Matches neutral leather wallets, watch bands, and desk trays',
      ],
      considerations: [
        'Best for standard aviators and rectangular frames rather than oversized wrap-arounds',
      ],
      categorySlug: 'accessories',
      section: 'new',
      storeName: 'Amazon',
      affiliateUrl: 'https://www.amazon.com/s?k=structured+leather+sunglasses+case',
      image: '/src/assets/images/category_accessories_1797494970546.jpg',
      createdAt: '2026-12-16T15:00:00.000Z',
    },
  ],
  posts: [
    {
      id: 'post-calm-desk',
      title: 'How to Build a Calm, Clutter-Free Desk Setup',
      slug: 'calm-clutter-free-desk-setup',
      excerpt:
        'Practical rules for cable routing, task lighting, and choosing fewer, longer-lasting peripherals that make daily focus effortless.',
      categorySlug: 'tech',
      readTime: '5 min read',
      publishedAt: 'December 14, 2026',
      image: '/src/assets/images/product_desk_organizer_1797494327774.jpg',
      content: [
        'A productive desk rarely starts with buying more accessories. It starts by removing visual friction—tangled charging cords, harsh overhead bulbs, and oversized peripherals that crowd your notebook.',
        'Begin with two foundational zones: an active typing zone with a compact wireless keyboard and comfortable mouse, and a dedicated charging corner where your phone and earbuds live upright inside a wood or felt tray.',
        'Lighting matters just as much as ergonomics. Aim for warm 2700K to 3000K task light positioned slightly behind or beside your monitor so paper notes read cleanly without casting glare onto your screen.',
        'Finally, consolidate power bricks. One compact 65W dual-port GaN charger plugged under the desk replaces three bulky adapters and frees wall outlets for good.',
      ],
    },
    {
      id: 'post-pour-over-kettle',
      title: 'What to Look for in an Everyday Pour-Over Kettle',
      slug: 'what-to-look-for-pour-over-kettle',
      excerpt:
        'Spout geometry, handle balance, and temperature stability explained—without confusing coffee jargon or inflated specs.',
      categorySlug: 'home',
      readTime: '4 min read',
      publishedAt: 'December 10, 2026',
      image: '/src/assets/images/product_pour_over_kettle_1797494328550.jpg',
      content: [
        'When shopping for a gooseneck kettle, flow control beats flashy smart-app features every time. A narrow, curved spout lets you pour a slow, steady stream straight down into coffee grounds without disturbing the bed.',
        'Pay close attention to handle balance. When filled with 800ml of water, a handle angled slightly forward shifts the center of gravity toward your wrist so slow two-minute pours feel relaxed instead of tiring.',
        'Temperature presets are helpful if you drink both medium-roast coffee and green tea. Look for a simple dial or button that holds water steady for at least 30 minutes while you prep breakfast.',
      ],
    },
    {
      id: 'post-thoughtful-gifts',
      title: 'Thoughtful, Practical Gifts That Actually Get Used',
      slug: 'thoughtful-practical-gifts-that-get-used',
      excerpt:
        'Skip novelty gadgets destined for a drawer. Here is how to pick tactile everyday upgrades people appreciate for years.',
      categorySlug: 'gifts',
      readTime: '4 min read',
      publishedAt: 'December 6, 2026',
      image: '/src/assets/images/category_gifts_1797494328837.jpg',
      content: [
        'The most memorable gifts quietly upgrade an object someone already touches every day—their morning mug, pocket pen, bedside candle, or slim cardholder.',
        'Look for natural materials that age gracefully: full-grain leather, raw brass, speckled stoneware, and combed cotton. Unlike trendy plastic electronics, tactile materials feel better in year three than on day one.',
        'When in doubt, pair two modest sensory items—such as an apothecary soy candle with a well-weighted brass pen or ceramic tea cup—for a cohesive, personal gesture without guesswork.',
      ],
    },
  ],
};
