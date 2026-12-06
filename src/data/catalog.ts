export type ProductCategory =
  | 'All'
  | 'Tees'
  | 'Hoodies & Crewnecks'
  | 'Tracksuits & Sets'
  | 'Headwear & Gear';

export interface ProductColorway {
  name: string;
  hex: string;
  image: string;
  secondaryImage?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  priceZar: number;
  statusNote: string;
  shortDesc: string;
  description: string;
  fabric: string;
  gsm: string;
  fit: string;
  craftMethod: string;
  care: string;
  sizes: string[];
  colorways: ProductColorway[];
  gallery: {
    src: string;
    label: string;
  }[];
  featured?: boolean;
}

export interface LookbookFrame {
  id: string;
  title: string;
  caption: string;
  locationNote: string;
  image: string;
  aspect: 'portrait' | 'landscape' | 'square';
  featuredProductIds: string[];
}

export interface BrandEmblem {
  id: string;
  name: string;
  tagline: string;
  story: string;
  image: string;
}

export const BRAND_ASSETS = {
  logoEmblem: '/assets/aistudio/720334102_122095959483362093_1265775985483960008_n_75270b2c.jpg',
  catalogSheet: '/assets/aistudio/835217295_122132391927362093_1963296870351329316_n_224da7ef.jpg',
};

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    image: '/assets/aistudio/818353547_122128741527362093_3840100335067509164_n_3efeb38e.jpg',
    caption: 'Blush Bubble Crewneck & Rainbow Ribbed Beanie',
    context: 'Township Brick Editorial · Series 01',
    productId: 'graphic-crewnecks',
  },
  {
    id: 'slide-2',
    image: '/assets/aistudio/731037693_122107577403362093_3091977945628559325_n_ff3c438d.jpg',
    caption: 'Bubble Chest Tee, Balaclava & Thermal Gloves',
    context: 'Street Concrete Fit · Gauteng',
    productId: 'bubble-chest-tee',
  },
  {
    id: 'slide-3',
    image: '/assets/aistudio/730695916_122107577379362093_9384253197648192_n_fca152fa.jpg',
    caption: 'Everyday White Bubble Tee & Neck Gaiter',
    context: 'Courtyard Portrait · Everyday Essentials',
    productId: 'bubble-chest-tee',
  },
  {
    id: 'slide-4',
    image: '/assets/aistudio/730503520_122107341069362093_1625593057246883269_n_136ca254.jpg',
    caption: 'Piped Nylon Track Jacket & Shorts Two-Piece',
    context: 'Sky Blue Shell · Warm-Weather Drop',
    productId: 'nylon-track-set',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'dust-to-drip-hoodie',
    name: 'From Dust To Drip Heavyweight Hoodie',
    category: 'Hoodies & Crewnecks',
    priceZar: 350,
    statusNote: 'Signature Drop',
    shortDesc: 'Brushed 420 GSM fleece with bold front chest emblem and oversized arched back typography.',
    description:
      'Built for cool Gauteng evenings and early township mornings. Cut in a relaxed drop-shoulder silhouette with a double-lined hood, clean kangaroo pocket, and our signature "From Dust To Drip" back graphic.',
    fabric: '80% Combed Cotton, 20% Recycled Fleece',
    gsm: '420 GSM',
    fit: 'Relaxed Drop-Shoulder',
    craftMethod: 'High-density screen print with clean outline edge',
    care: 'Cold gentle wash inside-out; hang dry away from direct heat.',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    featured: true,
    colorways: [
      {
        name: 'Blush Chalk',
        hex: '#EFCFD3',
        image: '/assets/aistudio/834392765_122132389185362093_572520744909966950_n_e7a95bbf.jpg',
      },
      {
        name: 'Crisp White',
        hex: '#F6F7F5',
        image: '/assets/aistudio/833364100_122132389203362093_6155561865136538525_n_b0fab46b.jpg',
        secondaryImage: '/assets/aistudio/835217295_122132391927362093_1963296870351329316_n_224da7ef.jpg',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/834392765_122132389185362093_572520744909966950_n_e7a95bbf.jpg',
        label: 'Blush Chalk — Back Graphic',
      },
      {
        src: '/assets/aistudio/833364100_122132389203362093_6155561865136538525_n_b0fab46b.jpg',
        label: 'Crisp White — Back Graphic',
      },
      {
        src: '/assets/aistudio/835217295_122132391927362093_1963296870351329316_n_224da7ef.jpg',
        label: 'Official Catalog Sheet (R350)',
      },
    ],
  },
  {
    id: 'bubble-chest-tee',
    name: 'Kasi Proud Bubble Everyday Tee',
    category: 'Tees',
    priceZar: 250,
    statusNote: 'Core Essential',
    shortDesc: '240 GSM heavyweight jersey featuring our iconic retro cloud-bubble emblem and rear script.',
    description:
      'The foundation piece of the Kasi Proud wardrobe. Constructed from breathable 240 GSM combed cotton with a ribbed collar that holds its shape wash after wash. Styled effortlessly solo or layered under an overshirt.',
    fabric: '100% Combed Ring-Spun Cotton',
    gsm: '240 GSM',
    fit: 'Boxy Street Fit',
    craftMethod: 'Soft-hand water-based ink & puff chest emblem',
    care: 'Machine wash 30°C inside-out; do not iron directly on print.',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    featured: true,
    colorways: [
      {
        name: 'White / Crimson Bubble',
        hex: '#C9342D',
        image: '/assets/aistudio/730695916_122107577379362093_9384253197648192_n_fca152fa.jpg',
        secondaryImage: '/assets/aistudio/731037693_122107577403362093_3091977945628559325_n_ff3c438d.jpg',
      },
      {
        name: 'Black / Pink Drip',
        hex: '#D65A9A',
        image: '/assets/aistudio/747422650_122113122705362093_1301352316268788778_n_f88c5304.jpg',
      },
      {
        name: 'White / Noir Print',
        hex: '#1C1F1E',
        image: '/assets/aistudio/857417652_122136414105362093_6269709437966509335_n_a985439c.jpg',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/730695916_122107577379362093_9384253197648192_n_fca152fa.jpg',
        label: 'Lookbook — Gate Portrait',
      },
      {
        src: '/assets/aistudio/731037693_122107577403362093_3091977945628559325_n_ff3c438d.jpg',
        label: 'Lookbook — Street Fit',
      },
      {
        src: '/assets/aistudio/747422650_122113122705362093_1301352316268788778_n_f88c5304.jpg',
        label: 'Black / Pink Drip Edition',
      },
    ],
  },
  {
    id: 'nylon-track-set',
    name: 'Piped Shell Track Jacket & Shorts Set',
    category: 'Tracksuits & Sets',
    priceZar: 580,
    statusNote: 'Two-Piece Set',
    shortDesc: 'Lightweight crinkle nylon zip jacket paired with matching drawstring piped track shorts.',
    description:
      'Designed for warm afternoons and clean coordinated styling. Crisp contrast piping traces the raglan sleeves and side seams, anchored by an elastic waist with flat cotton drawcords and bold Kasi Proud chest and leg crests.',
    fabric: '100% Matte Ripstop Nylon with Mesh Lining',
    gsm: '145 GSM',
    fit: 'Relaxed Athletic Two-Piece',
    craftMethod: 'High-opacity plastisol transfer & contrast seam piping',
    care: 'Gentle cold wash; hang dry in shade.',
    sizes: ['S', 'M', 'L', 'XL'],
    featured: true,
    colorways: [
      {
        name: 'Sky Mist Blue',
        hex: '#59A5E8',
        image: '/assets/aistudio/730503520_122107341069362093_1625593057246883269_n_136ca254.jpg',
      },
      {
        name: 'Soft Rose Pink',
        hex: '#F2BAC8',
        image: '/assets/aistudio/730503429_122107341117362093_7847431263498119411_n_8e8921d9.jpg',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/730503520_122107341069362093_1625593057246883269_n_136ca254.jpg',
        label: 'Sky Mist Blue Two-Piece',
      },
      {
        src: '/assets/aistudio/730503429_122107341117362093_7847431263498119411_n_8e8921d9.jpg',
        label: 'Soft Rose Pink Two-Piece',
      },
    ],
  },
  {
    id: 'pop-culture-boxy-tee',
    name: 'Pop The Culture Mascot Boxy Tee',
    category: 'Tees',
    priceZar: 250,
    statusNote: 'Graphic Edition',
    shortDesc: 'Oversized heavy jersey featuring our stacked sneaker-box & bottle mascot back illustration.',
    description:
      'Storytelling woven into heavyweight cotton. A clean chest emblem sits up front while the full back canvas showcases the Kasi Proud mascot alongside stacked sneaker boxes and the "Pop The Bottle, Pop The Culture" motto.',
    fabric: '100% Heavyweight Carded Cotton',
    gsm: '260 GSM',
    fit: 'Oversized Dropped Shoulder',
    craftMethod: 'Full-back multi-layer DTF & plastisol artwork',
    care: 'Wash cold inside-out; cool iron on reverse.',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    featured: true,
    colorways: [
      {
        name: 'Cloud White',
        hex: '#F5F6F4',
        image: '/assets/aistudio/871558554_122137865385362093_1353779050598289510_n_c542e0e1.jpg',
        secondaryImage: '/assets/aistudio/857417652_122136414105362093_6269709437966509335_n_a985439c.jpg',
      },
      {
        name: 'Obsidian Black',
        hex: '#191B1A',
        image: '/assets/aistudio/870396429_122137865427362093_3063316712894040058_n_d8108927.jpg',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/871558554_122137865385362093_1353779050598289510_n_c542e0e1.jpg',
        label: 'Cloud White — Front & Back',
      },
      {
        src: '/assets/aistudio/870396429_122137865427362093_3063316712894040058_n_d8108927.jpg',
        label: 'Obsidian Black — Front & Back',
      },
      {
        src: '/assets/aistudio/857417652_122136414105362093_6269709437966509335_n_a985439c.jpg',
        label: 'Graphic Variations Sheet',
      },
    ],
  },
  {
    id: 'crown-mask-tee',
    name: 'Crown & Mask Drip Graphic Tee',
    category: 'Tees',
    priceZar: 250,
    statusNote: 'Limited Print',
    shortDesc: 'Bold drip-lettered Kasi Proud crest paired with full-back Crown Mask or Why Always Me print.',
    description:
      'Cut in our classic relaxed unisex block across bold primary and neutral tones. Pairs a compact chest emblem with high-impact back artwork celebrating fearless kasi individuality.',
    fabric: '100% Combed Cotton Jersey',
    gsm: '230 GSM',
    fit: 'Standard Relaxed Unisex',
    craftMethod: 'Vibrant multi-pass screen print',
    care: 'Cold wash with similar colors; air dry flat.',
    sizes: ['S', 'M', 'L', 'XL'],
    colorways: [
      {
        name: 'Crimson Red',
        hex: '#C41E24',
        image: '/assets/aistudio/866285291_122137322505362093_6805633382067206420_n_ef329de6.jpg',
        secondaryImage: '/assets/aistudio/861996519_122137322409362093_8147864610438016812_n_4acaff32.jpg',
      },
      {
        name: 'Cobalt Blue',
        hex: '#2C5AA0',
        image: '/assets/aistudio/870608740_122137322421362093_6207099635872361781_n_9bcad0be.jpg',
        secondaryImage: '/assets/aistudio/870008463_122137322415362093_1318144238352130585_n_43aa9225.jpg',
      },
      {
        name: 'Chalk White',
        hex: '#F3F4F2',
        image: '/assets/aistudio/869704882_122137322487362093_3088380991513072029_n_3ebb443a.jpg',
        secondaryImage: '/assets/aistudio/869974268_122137322535362093_8260877408370491446_n_f6ac744f.jpg',
      },
      {
        name: 'Charcoal Black',
        hex: '#1B1D1C',
        image: '/assets/aistudio/861255685_122136913059362093_895957953754594951_n_ee1863a7.jpg',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/866285291_122137322505362093_6805633382067206420_n_ef329de6.jpg',
        label: 'Crimson Red — Back Crest',
      },
      {
        src: '/assets/aistudio/870608740_122137322421362093_6207099635872361781_n_9bcad0be.jpg',
        label: 'Cobalt Blue — Back Crest',
      },
      {
        src: '/assets/aistudio/869704882_122137322487362093_3088380991513072029_n_3ebb443a.jpg',
        label: 'Chalk White — Back & Corner Stamp',
      },
      {
        src: '/assets/aistudio/861255685_122136913059362093_895957953754594951_n_ee1863a7.jpg',
        label: 'Charcoal Black — Mask Back',
      },
    ],
  },
  {
    id: 'graphic-crewnecks',
    name: 'Culture Story Heavyweight Crewneck',
    category: 'Hoodies & Crewnecks',
    priceZar: 320,
    statusNote: 'Series 01',
    shortDesc: 'Heavy loop-back French terry sweatshirts in four expressive artwork editions.',
    description:
      'Elevated crewnecks crafted with thick ribbed cuffs and hem. Available across our Mask Statement Red, Sneaker-Box Cream, Est-26 Cobalt Mascot, and Blush Bubble lookbook editions.',
    fabric: '100% Loop-Back French Terry Cotton',
    gsm: '380 GSM',
    fit: 'Structured Boxy',
    craftMethod: 'Front chest emblem + full back narrative graphic',
    care: 'Cold wash inside-out; reshape while damp.',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    featured: true,
    colorways: [
      {
        name: 'Trio Collection (Red / Cream / Blue)',
        hex: '#204596',
        image: '/assets/aistudio/930534636_122144054835362093_3477205766791327337_n_d5b4f679.jpg',
      },
      {
        name: 'Ice White Mascot',
        hex: '#F2F4F5',
        image: '/assets/aistudio/857602539_122136913791362093_8274019967146558246_n_9653cd8a.jpg',
      },
      {
        name: 'Blush Bubble Lookbook',
        hex: '#EFA1C4',
        image: '/assets/aistudio/818353547_122128741527362093_3840100335067509164_n_3efeb38e.jpg',
        secondaryImage: '/assets/aistudio/818438226_122128741473362093_1153129264939027316_n_8df880f1.jpg',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/930534636_122144054835362093_3477205766791327337_n_d5b4f679.jpg',
        label: 'Red, Cream & Cobalt Trio',
      },
      {
        src: '/assets/aistudio/857602539_122136913791362093_8274019967146558246_n_9653cd8a.jpg',
        label: 'Ice White — Sneaker Mascot Back',
      },
      {
        src: '/assets/aistudio/818353547_122128741527362093_3840100335067509164_n_3efeb38e.jpg',
        label: 'Blush Bubble — Editorial Fit',
      },
    ],
  },
  {
    id: 'white-piped-tracksuit',
    name: 'Monochrome Piped Windbreaker & Jogger Set',
    category: 'Tracksuits & Sets',
    priceZar: 650,
    statusNote: 'Full Tracksuit',
    shortDesc: 'Crisp white full-zip windbreaker jacket and tapered cuffed joggers with black contrast piping.',
    description:
      'Clean all-white technical street uniform punctuated by sharp black zipper hardware and side-seam piping. Designed for effortless movement from studio days to weekend cyphers.',
    fabric: 'Breathable Micro-Twill Shell & Soft Jersey Lining',
    gsm: '175 GSM',
    fit: 'Tapered Athletic',
    craftMethod: 'Contrast seam piping & Crown-Mask transfer',
    care: 'Gentle cold machine wash; hang dry.',
    sizes: ['S', 'M', 'L', 'XL'],
    colorways: [
      {
        name: 'Pure White / Black Pipe',
        hex: '#F6F7F7',
        image: '/assets/aistudio/906713182_122140582491362093_3809584629369374651_n_910ae84c.jpg',
      },
      {
        name: 'White Fleece Mascot Set',
        hex: '#ECEEEF',
        image: '/assets/aistudio/932989161_122144330691362093_751133103602925069_n_549115bd.jpg',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/906713182_122140582491362093_3809584629369374651_n_910ae84c.jpg',
        label: 'Piped Windbreaker & Track Pants',
      },
      {
        src: '/assets/aistudio/932989161_122144330691362093_751133103602925069_n_549115bd.jpg',
        label: 'Heavy Fleece Hoodie & Jogger Set',
      },
    ],
  },
  {
    id: 'cropped-polo-skirt-set',
    name: 'Quarter-Zip Crop & Mini Skirt Two-Piece',
    category: 'Tracksuits & Sets',
    priceZar: 480,
    statusNote: 'Womenswear Set',
    shortDesc: 'Structured mock-neck quarter-zip crop top with toggle hem and matching elastic-waist skirt.',
    description:
      'Tailored for warm-weather confidence. Pairs a short-sleeve mock-neck quarter-zip crop featuring drawstring hem toggles with a crisp A-line mini skirt, finished front and back with the Kasi Proud emblem.',
    fabric: 'Structured Cotton-Poly Ponte Knit',
    gsm: '250 GSM',
    fit: 'Cropped Boxy Top / High-Waist Skirt',
    craftMethod: 'Chest & skirt front emblem + full-back statement print',
    care: 'Cold delicate wash; steam lightly.',
    sizes: ['XS', 'S', 'M', 'L'],
    colorways: [
      {
        name: 'Chalk Ice White',
        hex: '#EEF2F5',
        image: '/assets/aistudio/858381638_122136417771362093_8286277690177511121_n_f7520e16.jpg',
        secondaryImage: '/assets/aistudio/858995110_122136417729362093_3604042186938190726_n_7c58c79f.jpg',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/858381638_122136417771362093_8286277690177511121_n_f7520e16.jpg',
        label: 'Front View — Quarter-Zip & Skirt',
      },
      {
        src: '/assets/aistudio/858995110_122136417729362093_3604042186938190726_n_7c58c79f.jpg',
        label: 'Back View — Full Kasi Proud Graphic',
      },
    ],
  },
  {
    id: 'summer-tee-shorts-sets',
    name: 'Coordinated Tee & Fleece Shorts Set',
    category: 'Tracksuits & Sets',
    priceZar: 450,
    statusNote: 'Summer Coord',
    shortDesc: 'Oversized graphic tee matched with heavyweight cotton sweat shorts in black or lagoon.',
    description:
      'Effortless two-piece matching set built for street festivals and everyday summer wear. Includes an oversized heavyweight tee (front + back print) and deep-pocket drawstring shorts with matching thigh branding.',
    fabric: '100% Heavyweight Cotton Jersey & French Terry Shorts',
    gsm: '250 GSM / 320 GSM',
    fit: 'Relaxed Oversized',
    craftMethod: 'Gradient rainbow bubble & full-back graphic prints',
    care: 'Wash cold inside-out; hang dry.',
    sizes: ['S', 'M', 'L', 'XL'],
    colorways: [
      {
        name: 'Jet Black / Rainbow Bubble',
        hex: '#18181A',
        image: '/assets/aistudio/913642334_122142646557362093_5029072280731615702_n_7ca2dcec.jpg',
      },
      {
        name: 'Lagoon / Sneaker Mascot',
        hex: '#19B5DC',
        image: '/assets/aistudio/886811020_122138668257362093_1677029494236058365_n_d72a7cc6.jpg',
      },
      {
        name: 'Lagoon / Mask Statement',
        hex: '#22A8CA',
        image: '/assets/aistudio/914853195_122142646695362093_5218094114813615977_n_5a04eb92.jpg',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/913642334_122142646557362093_5029072280731615702_n_7ca2dcec.jpg',
        label: 'Black Rainbow Bubble Coord',
      },
      {
        src: '/assets/aistudio/886811020_122138668257362093_1677029494236058365_n_d72a7cc6.jpg',
        label: 'Lagoon Sneaker Mascot Coord',
      },
      {
        src: '/assets/aistudio/914853195_122142646695362093_5218094114813615977_n_5a04eb92.jpg',
        label: 'Lagoon Mask Drip Coord',
      },
    ],
  },
  {
    id: 'ribbed-beanies',
    name: 'Kasi Proud Ribbed & Slouchy Beanies',
    category: 'Headwear & Gear',
    priceZar: 100,
    statusNote: 'R100 Essential',
    shortDesc: 'Soft knit cuffed and extended slouch beanies across 15+ vibrant and calm colorways.',
    description:
      'From our classic R100 Sky Blue cuffed bubble beanie and embroidered Est-26 bottle-clink knits to our extended slouch beanies detailed with subtle safety-pin hardware and rainbow patches.',
    fabric: '100% Soft-Touch Acrylic Rib Knit',
    gsm: '280 GSM Knit',
    fit: 'One Size Stretch Fit',
    craftMethod: 'Direct embroidery, woven crest & safety-pin trim',
    care: 'Hand wash cold; lay flat to dry.',
    sizes: ['One Size'],
    featured: true,
    colorways: [
      {
        name: 'Sky Blue Bubble',
        hex: '#84C6F4',
        image: '/assets/aistudio/832818256_122132135997362093_4885339812087812329_n_20532b7a.jpg',
      },
      {
        name: 'Midnight Est-26',
        hex: '#191C22',
        image: '/assets/aistudio/746693745_122113121397362093_6343062512477620891_n_a8309dcc.jpg',
      },
      {
        name: 'Cloud White Clink',
        hex: '#F0F1F3',
        image: '/assets/aistudio/748948609_122113121367362093_7168043362061306580_n_c7b78933.jpg',
      },
      {
        name: 'Baby Pink Pin Slouch',
        hex: '#F4ADC5',
        image: '/assets/aistudio/933844792_122144723805362093_350228883353831477_n_430252e2.jpg',
      },
      {
        name: '15-Colorway Spectrum',
        hex: '#E4B138',
        image: '/assets/aistudio/747931195_122113420617362093_1228186903553596374_n_d47ddcef.jpg',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/832818256_122132135997362093_4885339812087812329_n_20532b7a.jpg',
        label: 'Sky Blue Ribbed Beanie (R100)',
      },
      {
        src: '/assets/aistudio/746693745_122113121397362093_6343062512477620891_n_a8309dcc.jpg',
        label: 'Midnight Embroidered Est-26',
      },
      {
        src: '/assets/aistudio/748948609_122113121367362093_7168043362061306580_n_c7b78933.jpg',
        label: 'Cloud White Bottle-Clink Knit',
      },
      {
        src: '/assets/aistudio/933844792_122144723805362093_350228883353831477_n_430252e2.jpg',
        label: 'Baby Pink Safety-Pin Slouch',
      },
      {
        src: '/assets/aistudio/932087639_122144723781362093_735032003368998620_n_16fc6ea8.jpg',
        label: 'White Safety-Pin Slouch',
      },
      {
        src: '/assets/aistudio/933844776_122144723799362093_4504357371372935861_n_7949e17d.jpg',
        label: 'Magenta Safety-Pin Slouch',
      },
      {
        src: '/assets/aistudio/747931195_122113420617362093_1228186903553596374_n_d47ddcef.jpg',
        label: 'Full 15-Shade Colorway Grid',
      },
    ],
  },
  {
    id: 'five-panel-caps-visors',
    name: '5-Panel Camp Caps & Translucent Visors',
    category: 'Headwear & Gear',
    priceZar: 160,
    statusNote: 'Street Headwear',
    shortDesc: 'Ripstop & corduroy 5-panel camp caps alongside tinted sun visors for sunny kasi afternoons.',
    description:
      'Flat-brim 5-panel caps featuring metal ventilation eyelets, adjustable back strap, and either our seated duo "Pop Bottle For The Culture" crest or minimalist Kasi Proud bubble print.',
    fabric: 'Textured Ripstop Nylon & Corduroy Crown',
    gsm: '210 GSM',
    fit: 'Adjustable Strapback',
    craftMethod: 'Centered woven crest & heat-bonded emblem',
    care: 'Spot clean with damp cloth.',
    sizes: ['One Size'],
    colorways: [
      {
        name: 'White Corduroy Culture Duo',
        hex: '#ECEBE6',
        image: '/assets/aistudio/749096495_122113121571362093_53487261351360617_n_44f4f404.jpg',
      },
      {
        name: 'Ice Blue / Orange Visor / Crimson',
        hex: '#A7C5EA',
        image: '/assets/aistudio/859726698_122136912801362093_661885735301522983_n_012ebe4e.jpg',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/749096495_122113121571362093_53487261351360617_n_44f4f404.jpg',
        label: 'White Corduroy 5-Panel Cap',
      },
      {
        src: '/assets/aistudio/859726698_122136912801362093_661885735301522983_n_012ebe4e.jpg',
        label: 'Ice Blue, Translucent Visor & Crimson Trio',
      },
    ],
  },
  {
    id: 'winter-gloves-balaclava',
    name: 'Thermal Drip Gloves & Balaclava Kit',
    category: 'Headwear & Gear',
    priceZar: 180,
    statusNote: 'Winter Gear',
    shortDesc: 'Stretch-fit black thermal street gloves and matching Kasi Proud balaclava / neck gaiter.',
    description:
      'Cold-weather accessories engineered to finish the street uniform. Features snug stretch-fleece gloves printed across the backhand with "Kasi Proud Apparel — From Dust To Drip" and paired skull/bubble balaclavas.',
    fabric: 'Brushed Thermal Stretch Spandex-Poly',
    gsm: '260 GSM',
    fit: 'Contoured Stretch Fit',
    craftMethod: 'Flexible stretch-ink crest transfer',
    care: 'Hand wash cold; air dry.',
    sizes: ['S/M', 'L/XL'],
    colorways: [
      {
        name: 'Obsidian Apparel Pair',
        hex: '#191B1D',
        image: '/assets/aistudio/930215411_122144330817362093_6586951129417176999_n_fb9615dd.jpg',
        secondaryImage: '/assets/aistudio/863197920_122136912975362093_222948354784620301_n_00cb0e50.jpg',
      },
      {
        name: 'Neon Skull Tee & Balaclava',
        hex: '#D9539E',
        image: '/assets/aistudio/745525046_122113122807362093_2425006748230419931_n_40449663.jpg',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/930215411_122144330817362093_6586951129417176999_n_fb9615dd.jpg',
        label: 'Thermal Apparel Gloves Pair',
      },
      {
        src: '/assets/aistudio/863197920_122136912975362093_222948354784620301_n_00cb0e50.jpg',
        label: 'In-Hand Streetwear Detail',
      },
      {
        src: '/assets/aistudio/745525046_122113122807362093_2425006748230419931_n_40449663.jpg',
        label: 'Neon Bottle-Skull Balaclava & Tee',
      },
    ],
  },
];

export const LOOKBOOK_FRAMES: LookbookFrame[] = [
  {
    id: 'look-1',
    title: 'Face-Brick Mornings',
    caption: 'Blush Bubble Crewneck layered over a crisp collared shirt, topped with the charcoal rainbow beanie.',
    locationNote: 'Johannesburg Township Backdrop',
    image: '/assets/aistudio/818438226_122128741473362093_1153129264939027316_n_8df880f1.jpg',
    aspect: 'portrait',
    featuredProductIds: ['graphic-crewnecks', 'ribbed-beanies'],
  },
  {
    id: 'look-2',
    title: 'Taxi-Rank Asphalt',
    caption: 'White Bubble Everyday Tee paired with full black balaclava, thermal gloves, and relaxed wide denim.',
    locationNote: 'Gauteng Street Corner',
    image: '/assets/aistudio/731037693_122107577403362093_3091977945628559325_n_ff3c438d.jpg',
    aspect: 'portrait',
    featuredProductIds: ['bubble-chest-tee', 'winter-gloves-balaclava'],
  },
  {
    id: 'look-3',
    title: 'Gatehouse Essentials',
    caption: 'Unforced everyday styling with the White Bubble Tee, Kasi Proud neck warmer, and branded gloves.',
    locationNote: 'Home Courtyard',
    image: '/assets/aistudio/730695916_122107577379362093_9384253197648192_n_fca152fa.jpg',
    aspect: 'portrait',
    featuredProductIds: ['bubble-chest-tee', 'winter-gloves-balaclava'],
  },
  {
    id: 'look-4',
    title: '15 Shades of Kasi Knit',
    caption: 'From calm stone beige and cloud white to bold ochre, cobalt, and crimson — built to match every fit.',
    locationNote: 'Headwear Spectrum',
    image: '/assets/aistudio/747931195_122113420617362093_1228186903553596374_n_d47ddcef.jpg',
    aspect: 'square',
    featuredProductIds: ['ribbed-beanies'],
  },
  {
    id: 'look-5',
    title: 'Soft Shell Two-Pieces',
    caption: 'Pastel Blush Pink and Sky Mist Blue nylon track sets photographed on fresh turf.',
    locationNote: 'Warm-Weather Capsule',
    image: '/assets/aistudio/730503429_122107341117362093_7847431263498119411_n_8e8921d9.jpg',
    aspect: 'portrait',
    featuredProductIds: ['nylon-track-set'],
  },
  {
    id: 'look-6',
    title: 'Gloves & Tee Field Test',
    caption: 'Close-up hand print detail on the From Dust To Drip thermal gloves over charcoal jersey.',
    locationNote: 'Field Lookbook',
    image: '/assets/aistudio/863197920_122136912975362093_222948354784620301_n_00cb0e50.jpg',
    aspect: 'portrait',
    featuredProductIds: ['winter-gloves-balaclava', 'crown-mask-tee'],
  },
];

export const BRAND_EMBLEMS: BrandEmblem[] = [
  {
    id: 'emblem-culture',
    name: 'Pop The Bottle For The Culture',
    tagline: 'Original Seal · Est. 2026',
    story:
      'Our founding circular crest celebrating local camaraderie, weekend celebrations, and unapologetic township pride.',
    image: '/assets/aistudio/720334102_122095959483362093_1265775985483960008_n_75270b2c.jpg',
  },
  {
    id: 'emblem-catalog',
    name: 'Accessible Local Pricing',
    tagline: 'R100 – R350 Core Pieces',
    story:
      'Transparent pricing built for the community — heavyweight tees at R250, fleece hoodies at R350, and ribbed beanies at R100.',
    image: '/assets/aistudio/835217295_122132391927362093_1963296870351329316_n_224da7ef.jpg',
  },
  {
    id: 'emblem-mascot',
    name: 'From Dust To Drip',
    tagline: 'Sneaker-Box Mascot Edition',
    story:
      'A visual tribute to hustling from dusty township roads into clean, head-turning local streetwear silhouettes.',
    image: '/assets/aistudio/857602539_122136913791362093_8274019967146558246_n_9653cd8a.jpg',
  },
];

export const SIZE_CHART = [
  { size: 'S', chest: '104 cm', length: '69 cm', shoulder: '48 cm' },
  { size: 'M', chest: '110 cm', length: '72 cm', shoulder: '51 cm' },
  { size: 'L', chest: '116 cm', length: '75 cm', shoulder: '54 cm' },
  { size: 'XL', chest: '122 cm', length: '78 cm', shoulder: '57 cm' },
  { size: '2XL', chest: '128 cm', length: '80 cm', shoulder: '60 cm' },
];
