// Sample data for AKAAR Premium Indian Fashion Designer Studio

const rawProducts = [
  {
    id: 1,
    name: 'Ivory Zardozi Bridal Lehenga',
    slug: 'ivory-zardozi-bridal-lehenga',
    price: 45000,
    originalPrice: 55000,
    fabric: 'Pure Silk',
    color: 'Ivory & Rose Gold',
    work: 'Zardozi Embroidery',
    occasion: 'Bridal / Wedding',
    care: 'Dry Clean Only',
    sku: 'AKR-LHG-001',
    stock: 3,
    isNew: true,
    isFeatured: true,
    isBestSeller: false,
    category: 'lehenga',
    collection: 'bridal',
    description: 'An exquisite bridal lehenga featuring hand-stitched zardozi embroidery on pure silk. The intricate gold threadwork, mirror accents, and delicate beadwork make this a statement piece for your most special day.',
    images: ['/product-lehenga.png', '/product-saree.png', '/product-anarkali.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom'],
    rating: 4.9,
    reviewCount: 24,
    matchingItems: [9], // Paired with Kundan Choker
  },
  {
    id: 2,
    name: 'Royal Blue Zari Anarkali',
    slug: 'royal-blue-zari-anarkali',
    price: 12500,
    originalPrice: 15000,
    fabric: 'Georgette',
    color: 'Royal Blue & Gold',
    work: 'Zari Embroidery',
    occasion: 'Festive / Party',
    care: 'Dry Clean Only',
    sku: 'AKR-ANK-002',
    stock: 8,
    isNew: true,
    isFeatured: true,
    isBestSeller: true,
    category: 'kurta', // Kurtis & Kurta Sets category mapping
    collection: 'festive',
    description: 'Regal royal blue georgette anarkali adorned with gold zari embroidery on the yoke and hemline. Comes with matching churidar and sheer dupatta with golden border.',
    images: ['/product-anarkali.png', '/product-lehenga.png', '/product-saree.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom'],
    rating: 4.7,
    reviewCount: 41,
    matchingItems: [10], // Paired with Polki Jhumkas
  },
  {
    id: 3,
    name: 'Banarasi Wine Silk Saree',
    slug: 'banarasi-wine-silk-saree',
    price: 18000,
    originalPrice: 22000,
    fabric: 'Banarasi Silk',
    color: 'Wine Red & Gold',
    work: 'Zari Brocade Weave',
    occasion: 'Wedding / Puja',
    care: 'Dry Clean Only',
    sku: 'AKR-SAR-003',
    stock: 5,
    isNew: false,
    isFeatured: true,
    isBestSeller: true,
    category: 'saree',
    collection: 'classic',
    description: 'Handwoven Banarasi silk saree in deep wine red with intricate gold and silver zari brocade. The peacock motif pallu and temple border make it a timeless heirloom piece.',
    images: ['/product-saree.png', '/product-lehenga.png', '/product-anarkali.png'],
    sizes: ['Free Size'],
    rating: 4.8,
    reviewCount: 63,
    matchingItems: [10], // Paired with Polki Jhumkas
  },
  {
    id: 4,
    name: 'Emerald Chanderi Kurta Set',
    slug: 'emerald-chanderi-kurta-set',
    price: 6500,
    originalPrice: 8000,
    fabric: 'Chanderi Silk',
    color: 'Emerald Green',
    work: 'Block Print & Thread Embroidery',
    occasion: 'Office / Casual / Festive',
    care: 'Gentle Machine Wash',
    sku: 'AKR-KRT-004',
    stock: 15,
    isNew: true,
    isFeatured: false,
    isBestSeller: true,
    category: 'kurta',
    collection: 'everyday',
    description: 'Lightweight emerald green Chanderi kurta with handblock printed yoke and delicate thread embroidery. Perfect versatile piece from office to festive gatherings.',
    images: ['/collection-emerald.png', '/product-anarkali.png', '/product-saree.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom'],
    rating: 4.6,
    reviewCount: 89,
    matchingItems: [10],
  },
  {
    id: 5,
    name: 'Dusty Rose Sharara Set',
    slug: 'dusty-rose-sharara-set',
    price: 9800,
    originalPrice: 12000,
    fabric: 'Net & Satin',
    color: 'Dusty Rose & Antique Gold',
    work: 'Sequence & Mirror Work',
    occasion: 'Cocktail / Sangeet / Party',
    care: 'Dry Clean Only',
    sku: 'AKR-SHR-005',
    stock: 6,
    isNew: true,
    isFeatured: false,
    isBestSeller: false,
    category: 'indowestern', // Map to Indo-western
    collection: 'festive',
    description: 'Contemporary sharara set in dusty rose net with delicate sequence work and mirror embellishments. The antique gold thread adds a luxurious touch to this cocktail-ready ensemble.',
    images: ['/collection-festive.png', '/product-saree.png', '/product-anarkali.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
    rating: 4.5,
    reviewCount: 32,
    matchingItems: [10],
  },
  {
    id: 6,
    name: 'Ivory Kashmiri Phulkari Suit',
    slug: 'ivory-kashmiri-phulkari-suit',
    price: 8500,
    originalPrice: 10500,
    fabric: 'Cotton Silk',
    color: 'Ivory with Multicolor',
    work: 'Phulkari Embroidery',
    occasion: 'Festive / Casual',
    care: 'Gentle Hand Wash',
    sku: 'AKR-SUT-006',
    stock: 10,
    isNew: false,
    isFeatured: false,
    isBestSeller: true,
    category: 'kurta', // Map to kurta
    collection: 'classic',
    description: 'Handcrafted cotton silk suit with traditional Phulkari embroidery in vibrant multicolor threads on an ivory base. A celebration of Punjab\'s folk art heritage.',
    images: ['/hero-banner-1.png', '/product-lehenga.png', '/product-saree.png'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'Custom'],
    rating: 4.8,
    reviewCount: 57,
    matchingItems: [10],
  },
  {
    id: 7,
    name: 'Maroon Tissue Silk Lehenga',
    slug: 'maroon-tissue-silk-lehenga',
    price: 28000,
    originalPrice: 35000,
    fabric: 'Tissue Silk',
    color: 'Deep Maroon & Gold',
    work: 'Cutdana & Gota Patti',
    occasion: 'Bridal / Festive / Reception',
    care: 'Dry Clean Only',
    sku: 'AKR-LHG-007',
    stock: 2,
    isNew: false,
    isFeatured: true,
    isBestSeller: false,
    category: 'lehenga',
    collection: 'bridal',
    description: 'Luxurious tissue silk lehenga in deep maroon with gota patti borders and cutdana embellishments. The subtle shimmer of tissue silk catches light beautifully for evening events.',
    images: ['/collection-festive.png', '/product-lehenga.png', '/product-saree.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
    rating: 4.9,
    reviewCount: 18,
    matchingItems: [9],
  },
  {
    id: 8,
    name: 'Sage Green Palazzo Kurta',
    slug: 'sage-green-palazzo-kurta',
    price: 4200,
    originalPrice: 5500,
    fabric: 'Linen Cotton',
    color: 'Sage Green',
    work: 'Hand Block Print',
    occasion: 'Casual / Office / Travel',
    care: 'Machine Wash Cold',
    sku: 'AKR-KRT-008',
    stock: 20,
    isNew: true,
    isFeatured: false,
    isBestSeller: false,
    category: 'kurta',
    collection: 'everyday',
    description: 'Breezy linen-cotton palazzo set with hand block print in sage green. Comfortable, stylish, and effortlessly elegant for everyday wear with an earthy Indian aesthetic.',
    images: ['/collection-emerald.png', '/product-anarkali.png', '/product-lehenga.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.4,
    reviewCount: 112,
    matchingItems: [10],
  },
  {
    id: 9,
    name: 'Royal Kundan Choker Set',
    slug: 'royal-kundan-choker-set',
    price: 24500,
    originalPrice: 28000,
    fabric: '22k Gold Plating',
    color: 'Champagne Gold & Emerald Green',
    work: 'Kundan & Meenakari Craft',
    occasion: 'Bridal / Festive',
    care: 'Store in airtight pouch. Avoid perfume and water.',
    sku: 'AKR-JWL-009',
    stock: 5,
    isNew: true,
    isFeatured: true,
    isBestSeller: true,
    category: 'jewellery',
    collection: 'bridal',
    description: 'A masterpiece choker set showcasing raw uncut polki diamonds set in 22k champagne gold plating, accented by high-grade teardrop emeralds and traditional red-green meenakari artwork on the back.',
    images: ['/product-jewellery-1.png'],
    sizes: ['Free Size (Adjustable Dori)'],
    rating: 4.9,
    reviewCount: 12,
    matchingItems: [1, 7], // Paired with bridal lehengas
    isJewellery: true,
    metalTone: 'Champagne Gold',
    stoneType: 'Kundan & Emerald',
    style: 'Choker Set',
  },
  {
    id: 10,
    name: 'Polki Statement Jhumkas',
    slug: 'polki-statement-jhumkas',
    price: 8500,
    originalPrice: 10000,
    fabric: '22k Gold Plating',
    color: 'Antique Gold & Ruby',
    work: 'Filigree & Beadwork',
    occasion: 'Festive / Party',
    care: 'Clean with a soft dry cloth. Keep away from moisture.',
    sku: 'AKR-JWL-010',
    stock: 12,
    isNew: true,
    isFeatured: true,
    isBestSeller: false,
    category: 'jewellery',
    collection: 'festive',
    description: 'Exquisite artisan-crafted statement jhumkas featuring fine floral gold filigree, uncut polki stones, deep pink ruby drops, and suspended white seed pearls. Perfect statement piece.',
    images: ['/product-jewellery-2.png'],
    sizes: ['Free Size'],
    rating: 4.8,
    reviewCount: 22,
    matchingItems: [2, 3, 5, 11, 12], // Paired with sarees/gowns
    isJewellery: true,
    metalTone: 'Antique Gold',
    stoneType: 'Polki & Ruby',
    style: 'Jhumkas',
  },
  {
    id: 11,
    name: 'Deep Maroon Zardozi Gown',
    slug: 'deep-maroon-zardozi-gown',
    price: 32000,
    originalPrice: 38000,
    fabric: 'Silk Velvet',
    color: 'Deep Maroon',
    work: 'Zardozi & Dabka Work',
    occasion: 'Cocktail / Reception',
    care: 'Dry Clean Only',
    sku: 'AKR-GWN-011',
    stock: 4,
    isNew: true,
    isFeatured: true,
    isBestSeller: false,
    category: 'gown',
    collection: 'festive',
    description: 'An elegant designer gown tailored in premium velvet silk. Embellished with heavy dabka, zardozi, and sequence hand embroidery on the bodice and sleeve cuffs, giving an editorial look of absolute luxury.',
    images: ['/product-gown-1.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
    rating: 4.9,
    reviewCount: 15,
    matchingItems: [10],
  },
  {
    id: 12,
    name: 'Champagne Gold Draped Dress',
    slug: 'champagne-gold-draped-dress',
    price: 16500,
    originalPrice: 19500,
    fabric: 'Georgette Satin',
    color: 'Champagne Gold',
    work: 'Asymmetric Draping & Beadwork',
    occasion: 'Cocktail / Sangeet',
    care: 'Dry Clean Only',
    sku: 'AKR-IWW-012',
    stock: 6,
    isNew: true,
    isFeatured: true,
    isBestSeller: true,
    category: 'indowestern',
    collection: 'everyday',
    description: 'A modern Indo-Western draped dress with a flowing asymmetric design. Fashioned from premium georgette satin that glistens under evening lights, paired with an elegant built-in belt with hand-sewn beads.',
    images: ['/product-indowestern-1.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
    rating: 4.7,
    reviewCount: 9,
    matchingItems: [10],
  },
];

const rawCollections = [
  // Group: Bridal & Couture Edit
  {
    id: 1,
    name: 'Bridal Couture',
    slug: 'bridal-couture',
    tagline: 'Vows in Pure Silk & Zardozi',
    description: 'Bespoke hand-crafted lehengas and heirloom wedding attire meticulously stitched for your most sacred day.',
    image: '/product-lehenga.png',
    productCount: 24,
    group: 'bridal',
    season: 'Bridal 2025'
  },
  {
    id: 2,
    name: 'Reception Looks',
    slug: 'reception-looks',
    tagline: 'Modern Royalty & Evening Shimmer',
    description: 'Chic, flowing silk gowns and embellished sarees that shimmer beautifully under chandeliers.',
    image: '/product-gown-1.png',
    productCount: 15,
    group: 'bridal',
    season: 'Winter Couture'
  },
  {
    id: 3,
    name: 'Engagement Collection',
    slug: 'engagement-collection',
    tagline: 'Begin Your Beautiful Journey',
    description: 'Soft pastels, delicate sequence work, and modern cuts tailored for your first celebration.',
    image: '/product-anarkali.png',
    productCount: 18,
    group: 'bridal',
    season: 'Autumn Edit'
  },
  {
    id: 4,
    name: 'Lehengas',
    slug: 'lehengas-col',
    tagline: 'Intricate Twirls of Heritage',
    description: 'Classic silhouettes featuring handcrafted gota patti, kundan, and cutdana embroideries.',
    image: '/collection-festive.png',
    productCount: 30,
    group: 'bridal',
    season: 'Year Round'
  },
  {
    id: 5,
    name: 'Gowns',
    slug: 'gowns-col',
    tagline: 'Sartorial Luxury in Silk Velvet',
    description: 'Indulge in heavy velvet and satin designer gowns showcasing hand-sewn metallic gold thread details.',
    image: '/product-gown-1.png',
    productCount: 12,
    group: 'bridal',
    season: 'Winter / Festive'
  },
  {
    id: 6,
    name: 'Cocktail Collection',
    slug: 'cocktail-collection',
    tagline: 'Sleek Drapes & High Glamour',
    description: 'Sophisticated dark shades, asymmetric hemlines, and bold details designed for evening celebrations.',
    image: '/product-indowestern-1.png',
    productCount: 16,
    group: 'bridal',
    season: 'Resort 2025'
  },

  // Group: Occasion & Festive Wear
  {
    id: 7,
    name: 'Festive Wear',
    slug: 'festive-wear',
    tagline: 'Celebrating Seasons of Splendour',
    description: 'Rich jewel tones, silk kurtis, and pre-stitched sarees curated to elevate standard celebrations.',
    image: '/collection-festive.png',
    productCount: 42,
    group: 'festive',
    season: 'All Seasons'
  },
  {
    id: 8,
    name: 'Celebrity Inspired Looks',
    slug: 'celebrity-inspired',
    tagline: 'From the Silver Screen to You',
    description: 'Recreate iconic styling coordinates worn by Bollywood and Tollywood celebrities, designed by Ankita Sarkar.',
    image: '/hero-banner-1.png',
    productCount: 14,
    group: 'festive',
    season: 'Studio Picks'
  },
  {
    id: 9,
    name: 'Designer Sarees',
    slug: 'designer-sarees',
    tagline: 'Six Yards of Woven Poetry',
    description: 'Handwoven Banarasi silk, Kanjeevarams, and pre-draped contemporary sarees featuring zari borders.',
    image: '/product-saree.png',
    productCount: 28,
    group: 'festive',
    season: 'Classic Heritage'
  },
  {
    id: 10,
    name: 'Indo-Western',
    slug: 'indo-western-col',
    tagline: 'Tradition Metamorphosed',
    description: 'Flowing drapes, capes, dhoti pants, and fusion coordinates that merge global sensibilities with Indian weaves.',
    image: '/product-indowestern-1.png',
    productCount: 20,
    group: 'festive',
    season: 'Spring / Summer'
  },
  {
    id: 11,
    name: 'Mehendi Collection',
    slug: 'mehendi-collection',
    tagline: 'Vibrant Greens & Earthy Hues',
    description: 'Lightweight, breathable, and colorful shararas and drapes crafted to let you celebrate and dance with ease.',
    image: '/collection-emerald.png',
    productCount: 22,
    group: 'festive',
    season: 'Spring Weaves'
  },
  {
    id: 12,
    name: 'Haldi Collection',
    slug: 'haldi-collection',
    tagline: 'Sun-drenched Mustard & Ivory',
    description: 'Joyous shades of yellow, chanderi kurtas, and floral coordinates perfect for pre-wedding rituals.',
    image: '/collection-festive.png',
    productCount: 15,
    group: 'festive',
    season: 'Summer 2025'
  },
  {
    id: 13,
    name: 'Luxury Pret Wear',
    slug: 'luxury-pret',
    tagline: 'Daily Luxury, Hand-crafted Grace',
    description: 'Ready-to-wear kurtas, palazzo sets, and silk tunics created for immediate elegance in daily life.',
    image: '/collection-emerald.png',
    productCount: 35,
    group: 'festive',
    season: 'Pret-a-Porter'
  },

  // Group: Heirloom Jewellery & Accessories
  {
    id: 14,
    name: 'Bridal Jewellery',
    slug: 'bridal-jewellery',
    tagline: 'Ornaments for Sacred Vows',
    description: 'Heirloom Kundan choker sets and heavy necklaces plated in 22k gold and set with emeralds.',
    image: '/product-jewellery-1.png',
    productCount: 12,
    group: 'jewellery',
    season: 'Heirloom 2025'
  },
  {
    id: 15,
    name: 'Statement Jewellery',
    slug: 'statement-jewellery',
    tagline: 'Artistic Highlights for Any Attire',
    description: 'Intricate Polki jhumkas, kadas, and rings designed to command attention on their own.',
    image: '/product-jewellery-2.png',
    productCount: 20,
    group: 'jewellery',
    season: 'Occasion Gems'
  },
  {
    id: 16,
    name: 'Handcrafted Jewellery',
    slug: 'handcrafted-jewellery',
    tagline: 'Timeless Artistry in Gold & Pearls',
    description: 'Minimal gold-plated earrings, pearl drops, and delicate bracelets handcrafted by our master metalsmiths.',
    image: '/product-jewellery-1.png',
    productCount: 24,
    group: 'jewellery',
    season: 'Studio Jewels'
  },
  {
    id: 17,
    name: 'Designer Accessories',
    slug: 'designer-accessories',
    tagline: 'The Finishing Couture Touch',
    description: 'Luxury embroidered potli bags, embellished belts, and designer dupattas to complete your look.',
    image: '/collection-festive.png',
    productCount: 18,
    group: 'jewellery',
    season: 'Festive Trims'
  },

  // Group: Studio Services & Co-Ed
  {
    id: 18,
    name: 'Custom Designer Studio',
    slug: 'custom-designer-studio-col',
    tagline: 'Bespoke Couture Crafted for You',
    description: 'Collaborate with designer Ankita Sarkar to co-create a one-of-a-kind ensemble custom-fitted to your body.',
    image: '/about-artisan.png',
    productCount: 1,
    group: 'bespoke',
    season: 'Always Available'
  },
  {
    id: 19,
    name: 'Men’s Ethnic Wear',
    slug: 'mens-ethnic',
    tagline: 'Regal Sherwanis & Linen Kurtas',
    description: 'Sophisticated menswear showcasing gold thread bundis, handcrafted sherwanis, and luxury linen sets.',
    image: '/hero-banner-1.png',
    productCount: 10,
    group: 'bespoke',
    season: 'Mens Couture'
  },
  {
    id: 20,
    name: 'Kids Festive Wear',
    slug: 'kids-festive',
    tagline: 'Little Masterpieces, Absolute Comfort',
    description: 'Miniature lehengas and kurta-pyjamas stitched in soft, organic cotton and silk fabrics.',
    image: '/collection-emerald.png',
    productCount: 8,
    group: 'bespoke',
    season: 'Kids Couture'
  }
];

const rawBlogs = [
  {
    id: 1,
    title: 'Styling Outfits & Jewellery: The Complete Art of Coordination',
    slug: 'styling-outfits-jewellery-coordination',
    excerpt: 'How to pair heavy Kundan chokers with silk lehengas or style minimal Polki earrings with modern Indo-Western silhouettes. A curated styling guide from AKAAR.',
    category: 'Styling Guide',
    image: '/product-jewellery-1.png',
    readTime: '6 min read',
    publishedAt: '2025-05-10',
    author: 'AKAAR Design Studio',
    featured: true,
    content: `Jewellery and couture must speak the same language. For a cohesive look, coordinate your necklines and metal tones with your outfit embroidery.

**1. Saree Necklines and Chokers**
When wearing a Banarasi silk saree with a high neck, opt for statement earrings instead of a choker. For deep-V or sweetheart necklines, a Royal Kundan Choker is the ultimate crown.

**2. Matching Metal Tones**
- Silver/Diamond embroidery → White Gold or Platinum tone accessories.
- Zardozi/Gold thread → Champagne Gold or Antique finish jewellery.
- Pastel shades (rose, beige) → Muted Rose Gold.`,
    relatedProducts: [1, 9, 3],
  },
  {
    id: 2,
    title: 'How to Pair Colors for Indian Outfits Like a Stylist',
    slug: 'how-to-pair-colors-indian-outfits',
    excerpt: 'Master the art of Indian color pairing — from traditional complementary combos to modern tonal dressing. A complete guide to looking effortlessly put together.',
    category: 'Styling Guide',
    image: '/hero-banner-1.png',
    readTime: '6 min read',
    publishedAt: '2024-11-15',
    author: 'AKAAR Style Team',
    featured: true,
    content: `Color is the soul of Indian fashion. Unlike Western wardrobes built on neutrals, Indian ethnic wear celebrates bold, rich, and layered color stories. But knowing how to pair them is an art.

**The Golden Rule: 60-30-10**
Use 60% dominant color, 30% secondary, and 10% accent. For example: ivory lehenga (60%) + dusty rose dupatta (30%) + gold jewelry (10%).

**Classic Indian Color Pairings:**
- Royal Blue + Gold → Regal and timeless
- Ivory + Maroon → Bridal elegance  
- Emerald Green + Antique Gold → Festival-ready
- Dusty Pink + Sage → Modern romantic`,
    relatedProducts: [1, 2, 4],
  },
  {
    id: 3,
    title: 'What to Wear for an Indian Wedding: The Complete Guest Guide',
    slug: 'what-to-wear-indian-wedding-guest-guide',
    excerpt: 'Mehendi, sangeet, ceremony, reception — each function has its own dress code. We break down exactly what to wear so you\'re always the best-dressed guest.',
    category: 'Occasion Guide',
    image: '/product-saree.png',
    readTime: '8 min read',
    publishedAt: '2024-10-10',
    author: 'AKAAR Style Team',
    featured: false,
    content: `Indian weddings are multi-day celebrations with unique dress codes for each function.

**Mehendi:** Go for bright yellows, oranges, greens. Think cotton suits, printed palazzo sets, or lightweight anarkalis.

**Sangeet:** This is your time to shine. Sequinned suits, shimmer sarees, or a show-stopping sharara. Bold jewel tones work beautifully.

**Wedding Ceremony:** Silk sarees, heavy lehengas, or formal anarkalis. Avoid white and black traditionally. Opt for deep colors like maroon, royal blue, or emerald green.`,
    relatedProducts: [1, 3, 11],
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Delhi',
    rating: 5,
    text: 'AKAAR designed both my bridal lehenga and matching Kundan choker. The coordinate styling is absolutely stunning. The zardozi work and stone finishing are exceptional.',
    product: 'Ivory Zardozi Lehenga & Kundan Choker',
    image: '/product-lehenga.png',
  },
  {
    id: 2,
    name: 'Meera Nair',
    location: 'Bangalore',
    rating: 5,
    text: 'Ordered the Banarasi saree and statement jhumkas. The packaging was gorgeous, and the custom outfit styling service over WhatsApp helped me finalize my look.',
    product: 'Banarasi Saree & Polki Jhumkas',
    image: '/product-saree.png',
  },
  {
    id: 3,
    name: 'Ananya Krishnan',
    location: 'Chennai',
    rating: 5,
    text: 'The custom couture service is phenomenal! They took my measurements online, sent sketches, and tailored a royal blue anarkali that fits like a glove.',
    product: 'Custom Royal Blue Anarkali',
    image: '/product-anarkali.png',
  },
];

export const categories = [
  { id: 'saree', name: 'Designer Sarees', count: 30 },
  { id: 'lehenga', name: 'Lehengas', count: 24 },
  { id: 'kurta', name: 'Kurtis & Kurta Sets', count: 42 },
  { id: 'gown', name: 'Gowns', count: 15 },
  { id: 'indowestern', name: 'Indo-Western Wear', count: 18 },
  { id: 'custom', name: 'Custom Outfits', count: 8 },
  { id: 'jewellery', name: 'Designer Jewellery', count: 25 },
  { id: 'accessory', name: 'Festive Accessories', count: 12 },
];

export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
};

export const getDiscount = (price, originalPrice) => {
  return Math.round((1 - price / originalPrice) * 100);
};

// LocalStorage Sync Logic for persistent admin edits
if (typeof window !== 'undefined') {
  if (!localStorage.getItem('akaar_products')) {
    localStorage.setItem('akaar_products', JSON.stringify(rawProducts));
  }
  if (!localStorage.getItem('akaar_collections')) {
    localStorage.setItem('akaar_collections', JSON.stringify(rawCollections));
  }
  if (!localStorage.getItem('akaar_blogs')) {
    localStorage.setItem('akaar_blogs', JSON.stringify(rawBlogs));
  }
}

export const products = typeof window !== 'undefined' && localStorage.getItem('akaar_products')
  ? JSON.parse(localStorage.getItem('akaar_products'))
  : rawProducts;

export const collections = typeof window !== 'undefined' && localStorage.getItem('akaar_collections')
  ? JSON.parse(localStorage.getItem('akaar_collections'))
  : rawCollections;

export const blogs = typeof window !== 'undefined' && localStorage.getItem('akaar_blogs')
  ? JSON.parse(localStorage.getItem('akaar_blogs'))
  : rawBlogs;
