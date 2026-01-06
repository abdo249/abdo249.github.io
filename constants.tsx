import { Product } from './types';

export const PRODUCTS: Product[] = [
  // Men's Collection - High-End Steel & Black
  {
    id: 'm1',
    name: 'Area Obsidian PVD Diver',
    price: 325,
    description: 'A high-performance diving instrument in matte black PVD steel. Engineered for extreme visibility and reliability, this piece represents the pinnacle of modern tool-watch design with its clean monochromatic aesthetic.',
    category: "Men's Watches",
    image: 'https://cdn.shopify.com/s/files/1/0278/9723/3501/files/Certina-DS-Action-Diver-Black-PVD-2.jpg?v=1708634340',
    thumbnails: [
      'https://cdn.shopify.com/s/files/1/0278/9723/3501/files/Certina-DS-Action-Diver-Black-PVD-2.jpg?v=1708634340',
      'https://cdn.shopify.com/s/files/1/0278/9723/3501/files/Certina-DS-Action-Diver-Black-PVD-2.jpg?v=1708634340'
    ],
    features: ['Matte Black PVD Steel', 'Ceramic Diving Bezel', '300M Water Resistance', 'Sapphire Crystal'],
    isBestSeller: true,
    badgeText: 'Obsidian Edition'
  },
  {
    id: 'm2',
    name: 'Area Classic Diver 6',
    price: 310,
    description: 'The definitive stainless steel timepiece. A high-polish silver frame surrounds a deep black sunray dial, offering a timeless aesthetic for the contemporary professional seeking absolute precision.',
    category: "Men's Watches",
    image: 'https://marcandsons.de/cdn/shop/files/01-ClassicDiver-6.jpg?v=1689256606&width=1920',
    thumbnails: ['https://marcandsons.de/cdn/shop/files/01-ClassicDiver-6.jpg?v=1689256606&width=1920'],
    features: ['316L Stainless Steel', 'Black Sunray Dial', 'Swiss Quartz Movement', '100M Water Resistance'],
    isNew: true
  },
  {
    id: 'm3',
    name: 'Area Seastar Precision',
    price: 295,
    description: 'A professional maritime timepiece with an integrated steel bracelet. Designed for precision and reliability above and below the surface, capturing the spirit of exploration.',
    category: "Men's Watches",
    image: 'https://cdn.shopify.com/s/files/1/0278/9723/3501/files/Tissot-Seastar-1000-Powermatic-2.jpg?v=1676577536',
    thumbnails: ['https://cdn.shopify.com/s/files/1/0278/9723/3501/files/Tissot-Seastar-1000-Powermatic-2.jpg?v=1676577536'],
    features: ['Brushed Steel Bracelet', 'Powermatic Caliber', 'Unidirectional Bezel', 'Helium Escape Valve'],
    isBestSeller: true
  },
  {
    id: 'm4',
    name: 'Area Marine Master 60',
    price: 345,
    description: 'The architectural icon of watchmaking. A pristine stainless steel diver that represents the absolute standard in professional timekeeping and masculine elegance.',
    category: "Men's Watches",
    image: 'https://www.gearpatrol.com/wp-content/uploads/sites/2/2025/03/seiko-prospex-marine-master-60th-crop-gear-patrol-jpg.webp',
    thumbnails: ['https://www.gearpatrol.com/wp-content/uploads/sites/2/2025/03/seiko-prospex-marine-master-60th-crop-gear-patrol-jpg.webp'],
    features: ['Oystersteel Construction', 'Prospex Grade Caliber', 'Luminous Markers', 'Anniversary Edition'],
    isNew: true
  },
  {
    id: 'm5',
    name: 'Area Square Diver Pro',
    price: 330,
    description: 'A bold, square-cased professional diver in high-grade stainless steel. Featuring a unique cockpit-instrument inspired dial for the modern navigator.',
    category: "Men's Watches",
    image: 'https://www.gearpatrol.com/wp-content/uploads/sites/2/2024/06/bell-ross-br-03-diver-lead-jpg.webp',
    thumbnails: ['https://www.gearpatrol.com/wp-content/uploads/sites/2/2024/06/bell-ross-br-03-diver-lead-jpg.webp'],
    features: ['Square Steel Case', 'Rubber Professional Strap', 'Anti-Magnetic', 'Screw-down Crown'],
    isBestSeller: true
  },
  {
    id: 'm6',
    name: 'Area Steel Heritage',
    price: 280,
    description: 'A technical diver featuring a deep black monochromatic aesthetic. Built for the modern professional who values functional complexity and refined tool-watch style.',
    category: "Men's Watches",
    image: 'https://marcandsons.de/cdn/shop/files/01-ClassicDiver-1.png?v=1689256326&width=1920',
    thumbnails: ['https://marcandsons.de/cdn/shop/files/01-ClassicDiver-1.png?v=1689256326&width=1920'],
    features: ['Brushed Link Bracelet', 'Diver Extension Clasp', 'Sapphire Glass', 'Bespoke Bezel Click'],
    isNew: true
  },
  {
    id: 'm7',
    name: 'Area Silver Classic Leather',
    price: 195,
    description: 'Understated luxury in a classic silver case with a deep black leather strap. A study in minimalist precision for any formal occasion.',
    category: "Men's Watches",
    image: 'https://www.shutterstock.com/image-photo/black-leather-watch-silver-case-260nw-2670733151.jpg',
    thumbnails: ['https://www.shutterstock.com/image-photo/black-leather-watch-silver-case-260nw-2670733151.jpg'],
    features: ['Polished Silver Case', 'Genuine Calf Leather', 'Slim Profile', 'Sunray Dial Face'],
    badgeText: 'Classic Edition'
  },
  {
    id: 'm8',
    name: 'Area Chronograph Steel',
    price: 349,
    description: 'A masterpiece of horological tradition. This classic chronograph features a hand-polished stainless steel case and an integrated metal bracelet.',
    category: "Men's Watches",
    image: 'https://m.media-amazon.com/images/I/71Dhm5CcVAL._AC_UY900_.jpg',
    thumbnails: ['https://m.media-amazon.com/images/I/71Dhm5CcVAL._AC_UY900_.jpg'],
    features: ['Triple Register Dial', 'Tachymeter Scale', 'Butterfly Deployment Clasp', 'Precision Timing'],
    isBestSeller: true
  },

  // Women's Collection - Elegant Silver & Steel
  {
    id: 'w1',
    name: 'Area Silver Bracelet Lady',
    price: 299,
    description: 'A luminous dial set within a slim, polished silver case, representing the pinnacle of elegant simplicity for the modern woman.',
    category: "Women's Watches",
    image: 'https://i.ebayimg.com/00/s/MTIwMFgxNjAw/z/r~QAAOSwoHpkycq1/$_57.PNG?set_id=880000500F',
    thumbnails: ['https://i.ebayimg.com/00/s/MTIwMFgxNjAw/z/r~QAAOSwoHpkycq1/$_57.PNG?set_id=880000500F'],
    features: ['Polished Steel Bracelet', 'Silver Indices', 'Anti-Reflective Coating', 'Slim Case Design'],
    isBestSeller: true,
    badgeText: 'The Icon'
  },
  {
    id: 'w2',
    name: 'Area Ceramic Integral',
    price: 320,
    description: 'The ultimate expression of monochromatic luxury. High-tech black ceramic and stainless steel come together in a rectangular masterpiece.',
    category: "Women's Watches",
    image: 'https://www.coveted.com/_next/image?url=https%3A%2F%2Fassets.coveted.com%2Fwatches%2Fimages%2Funmapped%2Fv1%2Fgenerated%2Fbriaai_final_1734599744_46b9dd2b0ba8_52b4e2641af7d1268a0685b44855f873_rado_integral_black_dial_ceramic_ladies_watch_r20786152.png&w=3840&q=75',
    thumbnails: ['https://www.coveted.com/_next/image?url=https%3A%2F%2Fassets.coveted.com%2Fwatches%2Fimages%2Funmapped%2Fv1%2Fgenerated%2Fbriaai_final_1734599744_46b9dd2b0ba8_52b4e2641af7d1268a0685b44855f873_rado_integral_black_dial_ceramic_ladies_watch_r20786152.png&w=3840&q=75'],
    features: ['Scratch-Proof Ceramic', 'Rectangular Silhouette', 'Silver Accents', 'Hidden Clasp'],
    isNew: true
  },
  {
    id: 'w3',
    name: 'Area Minimalist Silver',
    price: 275,
    description: 'A timeless design featuring a classic round silhouette. This unique piece offers an elegant balance of form and function.',
    category: "Women's Watches",
    image: 'https://www.uniformwares.com/wp-content/uploads/2021/04/UW-images-10-1.png',
    thumbnails: ['https://www.uniformwares.com/wp-content/uploads/2021/04/UW-images-10-1.png'],
    features: ['Brushed Steel Case', 'Clean Dial Face', 'Sapphire Glass', 'Fine Link Mesh'],
    isBestSeller: true
  },
  {
    id: 'w4',
    name: 'Area HGB Silver Lady',
    price: 310,
    description: 'A rugged yet refined timepiece in a silver steel finish. Designed for those who appreciate the intersection of utility and heritage style.',
    category: "Women's Watches",
    image: 'https://www.coveted.com/_next/image?url=https%3A%2F%2Fassets.coveted.com%2Fwatches%2Fimages%2Frado%2F46b9dd2b0ba8_r22862013hgb.png&w=3840&q=60',
    thumbnails: ['https://www.coveted.com/_next/image?url=https%3A%2F%2Fassets.coveted.com%2Fwatches%2Fimages%2Frado%2F46b9dd2b0ba8_r22862013hgb.png&w=3840&q=60'],
    features: ['High-Grade Steel', 'Matte Black Dial', 'Precision Quartz', 'Water Resistant'],
    isNew: true
  },
  {
    id: 'w5',
    name: 'Area Sleek Obsidian',
    price: 260,
    description: 'A sophisticated monochromatic statement piece. Featuring a sleek black dial and polished silver markers.',
    category: "Women's Watches",
    image: 'https://www.shutterstock.com/image-photo/elegant-black-watch-featuring-sleek-600nw-2557011751.jpg',
    thumbnails: ['https://www.shutterstock.com/image-photo/elegant-black-watch-featuring-sleek-600nw-2557011751.jpg'],
    features: ['Jet Black Dial', 'Polished Silver Frame', 'Thin Profile', 'Modern Aesthetic'],
    badgeText: 'Modern Edition'
  },
  {
    id: 'w6',
    name: 'Area Vintage Silver Bracelet',
    price: 285,
    description: 'Modern Scandi-inspired design featuring an ultra-thin steel case and a fine bracelet for maximum comfort and luxury style.',
    category: "Women's Watches",
    image: 'https://i.etsystatic.com/16210099/r/il/dcc7eb/2446295277/il_fullxfull.2446295277_jyue.jpg',
    thumbnails: ['https://i.etsystatic.com/16210099/r/il/dcc7eb/2446295277/il_fullxfull.2446295277_jyue.jpg'],
    features: ['Vintage Inspired', 'Detailed Bracelet', 'Silver Sunray Face', 'Quartz Reliability']
  },
  {
    id: 'w7',
    name: 'Area Rectangular Leather',
    price: 245,
    description: 'A luminous rectangular face in brushed silver, paired with a classic black leather strap. A study in monochromatic brilliance.',
    category: "Women's Watches",
    image: 'https://d3t8vy6km7cso3.cloudfront.net/2024/11/07232924/leather-rectangular-watch-womens-d.jpeg?format=auto',
    thumbnails: ['https://d3t8vy6km7cso3.cloudfront.net/2024/11/07232924/leather-rectangular-watch-womens-d.jpeg?format=auto'],
    features: ['Rectangular Case', 'Genuine Leather', 'Polished Finish', 'Contrast Dial'],
    isNew: true
  },

  // Accessories & Gifts - Unique Classic Watch Imagery for Storage
  {
    id: 'a1',
    name: 'Area Obsidian Watch Box',
    price: 180,
    description: 'A sanctuary for your most precious acquisitions. Hand-finished wood and velvet interior provide the perfect showcase.',
    category: "Accessories & Gifts",
    image: 'http://innovatodesign.com/cdn/shop/articles/box-2567767_960_720_9dba573a-4a9f-4f5e-b6dc-fae1aa3a6845.jpg?v=1591515644',
    thumbnails: ['http://innovatodesign.com/cdn/shop/articles/box-2567767_960_720_9dba573a-4a9f-4f5e-b6dc-fae1aa3a6845.jpg?v=1591515644'],
    features: ['Holds 6 Timepieces', 'Velvet Interior', 'Secure Lock', 'High-Gloss Finish'],
    isBestSeller: true,
    badgeText: 'Premium Storage'
  },
  {
    id: 'a2',
    name: 'Area Signature Collection Box',
    price: 210,
    description: 'The ultimate storage solution for the serious collector. Featuring multiple tiers and dedicated spaces for accessories.',
    category: "Accessories & Gifts",
    image: 'https://t4.ftcdn.net/jpg/18/25/73/43/360_F_1825734396_FWHK3rureOaroVJmnYCk3EcxWhQWDntC.jpg',
    thumbnails: ['https://t4.ftcdn.net/jpg/18/25/73/43/360_F_1825734396_FWHK3rureOaroVJmnYCk3EcxWhQWDntC.jpg'],
    features: ['2-Tier Design', 'Glass Viewing Lid', 'Soft Cushion Rolls', 'Black Textured Exterior'],
    isNew: true
  },
  {
    id: 'a3',
    name: 'Area Heritage Display Case',
    price: 155,
    description: 'Elegantly display your heritage pieces in this museum-grade showcase box.',
    category: "Accessories & Gifts",
    image: 'https://www.fashionbeans.com/wp-content/uploads/2022/10/charlessimon.official_bestWatchBox.jpg',
    thumbnails: ['https://www.fashionbeans.com/wp-content/uploads/2022/10/charlessimon.official_bestWatchBox.jpg'],
    features: ['Museum-Grade Glass', 'Suede Lining', 'Compact Profile', 'Engravable Plate']
  }
];

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: "Men's Collection", path: "/shop/Men's Watches" },
  { name: "Women's Edition", path: "/shop/Women's Watches" },
  { name: 'Accessories', path: '/shop/Accessories & Gifts' },
  { name: 'Personalized', path: '/shop/Personalized' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' }
];

export const FOOTER_LINKS = [
  { name: 'Privacy Policy', path: '/privacy' },
  { name: 'Terms of Use', path: '/terms' },
  { name: 'Returns', path: '/returns' },
  { name: 'Shipping', path: '/shipping' }
];