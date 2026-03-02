const products = [
    {
        id: "noir-velvet",
        name: "Noir Velvet",
        price: 285,
        shortDescription: "A dark, velvety embrace of black orchid and smoky oud that lingers like a midnight whisper.",
        fullDescription: "Noir Velvet opens with a mysterious burst of black pepper and saffron, drawing you into its opulent heart of black orchid and Bulgarian rose absolute. As the fragrance settles, rich layers of smoky oud, amber, and Mysore sandalwood create an intoxicating base that clings to the skin like velvet.\n\nThis is a fragrance for those who command attention without raising their voice — a signature scent that evolves throughout the evening, revealing new facets with every hour.",
        category: "Oriental",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
        fragranceNotes: {
            top: ["Black Pepper", "Saffron", "Bergamot"],
            heart: ["Black Orchid", "Bulgarian Rose", "Jasmine Sambac"],
            base: ["Smoky Oud", "Amber", "Mysore Sandalwood"]
        },
        size: "100ml",
        longevity: "10-12 hours",
        occasion: "Evening & Black-Tie Events"
    },
    {
        id: "golden-dusk",
        name: "Golden Dusk",
        price: 320,
        shortDescription: "Warm amber and golden honey melt into vanilla bourbon, capturing the last light of a Mediterranean sunset.",
        fullDescription: "Golden Dusk is an olfactory painting of twilight over the Amalfi Coast. The fragrance opens with luminous notes of Italian bergamot and candied citrus, like sunlight filtering through honey. At its heart, golden amber and heliotrope create a warm, radiant glow.\n\nThe dry-down is pure indulgence — rich vanilla bourbon from Madagascar intertwines with tonka bean and white musk, creating a scent that feels like being wrapped in cashmere as the sun sets.",
        category: "Oriental",
        image: "https://images.unsplash.com/photo-1622618991746-fe6004db3a47?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBlcmZ1bWV8ZW58MHx8MHx8fDA%3D",
        fragranceNotes: {
            top: ["Italian Bergamot", "Candied Citrus", "Pink Pepper"],
            heart: ["Golden Amber", "Heliotrope", "Orris Root"],
            base: ["Vanilla Bourbon", "Tonka Bean", "White Musk"]
        },
        size: "100ml",
        longevity: "8-10 hours",
        occasion: "Evening & Romantic Dinners"
    },
    {
        id: "fleur-de-minuit",
        name: "Fleur de Minuit",
        price: 245,
        shortDescription: "Night-blooming jasmine and tuberose unfold in an intoxicating floral that defies the ordinary.",
        fullDescription: "Fleur de Minuit captures the hypnotic beauty of flowers that bloom only after dark. Opening with fresh green notes and a whisper of pear blossom, the fragrance quickly reveals its magnificent heart — night-blooming jasmine, tuberose absolute, and ylang-ylang in full, uninhibited bloom.\n\nAs midnight approaches, the base notes emerge: creamy sandalwood, soft musk, and a hint of dark chocolate create a sensual foundation that transforms this from a mere floral into something far more complex and captivating.",
        category: "Floral",
        image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=800&q=80",
        fragranceNotes: {
            top: ["Green Notes", "Pear Blossom", "Mandarin"],
            heart: ["Night-Blooming Jasmine", "Tuberose Absolute", "Ylang-Ylang"],
            base: ["Sandalwood", "Soft Musk", "Dark Chocolate"]
        },
        size: "75ml",
        longevity: "8-10 hours",
        occasion: "Evening & Special Occasions"
    },
    {
        id: "cedre-sauvage",
        name: "Cèdre Sauvage",
        price: 295,
        shortDescription: "Wild Atlas cedar and vetiver root grounded by leather and earth — untamed elegance in a bottle.",
        fullDescription: "Cèdre Sauvage is a journey into the untouched forests of the Atlas Mountains. The opening is bold and invigorating — crisp juniper berries and aromatic rosemary cut through the morning mist. The heart reveals the magnificent Atlas cedar in its full, raw glory, supported by earthy vetiver and aromatic lavender.\n\nThe base is where the fragrance truly distinguishes itself: warm leather, patchouli, and a smoky birch tar note create the impression of a weathered explorer, refined yet wild, civilized yet untamed.",
        category: "Woody",
        image: "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=800&q=80",
        fragranceNotes: {
            top: ["Juniper Berries", "Rosemary", "Elemi"],
            heart: ["Atlas Cedar", "Vetiver", "Lavender"],
            base: ["Leather", "Patchouli", "Birch Tar"]
        },
        size: "100ml",
        longevity: "10-14 hours",
        occasion: "Daily Wear & Outdoor"
    },
    {
        id: "rose-imperiale",
        name: "Rose Impériale",
        price: 350,
        shortDescription: "A regal Damascena rose wrapped in saffron and oud — the crown jewel of our collection.",
        fullDescription: "Rose Impériale is the pinnacle of our craft, built around the world's most precious rose — the Damascena, hand-picked at dawn in the Valley of Roses. The opening is majestic: saffron threads and Turkish rose absolute create an immediate sense of opulence, while a subtle hint of raspberry adds modern intrigue.\n\nThe heart deepens with layers of Damascena rose, enriched by geranium and a rare iris butter. The base is fit for royalty — precious oud from Laos, velvety musk, and aged cedarwood create a foundation of extraordinary depth and longevity.",
        category: "Floral",
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80",
        fragranceNotes: {
            top: ["Saffron", "Turkish Rose Absolute", "Raspberry"],
            heart: ["Damascena Rose", "Geranium", "Iris Butter"],
            base: ["Laotian Oud", "Velvety Musk", "Aged Cedarwood"]
        },
        size: "50ml",
        longevity: "12-16 hours",
        occasion: "Special Occasions & Luxury Events"
    },
    {
        id: "aqua-di-mare",
        name: "Aqua di Mare",
        price: 225,
        shortDescription: "Crisp sea salt and Mediterranean herbs dance over driftwood — the essence of coastal freedom.",
        fullDescription: "Aqua di Mare bottls the freedom of standing on a sun-warmed cliff overlooking the Tyrrhenian Sea. The opening is electric with marine notes, crushed sea salt, and the bright zing of Calabrian lemon. Mediterranean herbs — wild thyme and basil — add an aromatic freshness that feels alive.\n\nAs the day mellows, the fragrance transitions to a warm heart of white tea and water lily, before settling into a sophisticated base of bleached driftwood, white cedar, and sheer musk. It is summer distilled.",
        category: "Fresh",
        image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=800&q=80",
        fragranceNotes: {
            top: ["Sea Salt", "Calabrian Lemon", "Wild Thyme"],
            heart: ["White Tea", "Water Lily", "Basil"],
            base: ["Driftwood", "White Cedar", "Sheer Musk"]
        },
        size: "100ml",
        longevity: "6-8 hours",
        occasion: "Daily Wear & Summer"
    },
    {
        id: "ombre-fumee",
        name: "Ombre Fumée",
        price: 310,
        shortDescription: "Smoldering incense and labdanum resin wrapped in black tea — a fragrance born from fire and shadow.",
        fullDescription: "Ombre Fumée is an invitation to sit beside a dying fire in an ancient temple. The opening is dramatic — smoky lapsang souchong tea mingles with pink pepper and cardamom, creating an immediate sense of warmth and mystery. The heart is built on temple incense, labdanum resin, and a rich, honeyed tobacco.\n\nThe base lingers for hours with benzoin, smoky vetiver, and a whisper of vanilla that softens the composition just enough to make it irresistibly wearable. This is not merely a fragrance — it is an atmosphere.",
        category: "Oriental",
        image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800&q=80",
        fragranceNotes: {
            top: ["Lapsang Souchong Tea", "Pink Pepper", "Cardamom"],
            heart: ["Temple Incense", "Labdanum Resin", "Honeyed Tobacco"],
            base: ["Benzoin", "Smoky Vetiver", "Vanilla"]
        },
        size: "100ml",
        longevity: "10-14 hours",
        occasion: "Evening & Winter"
    },
    {
        id: "jardin-secret",
        name: "Jardin Secret",
        price: 265,
        shortDescription: "A hidden garden of peony, white iris, and dewy greens — delicate beauty with quiet strength.",
        fullDescription: "Jardin Secret was inspired by the walled gardens of Marrakech, where beauty flourishes in private. The fragrance opens with a rain-fresh burst of green leaves, crisp apple, and a sparkling grapefruit that suggests morning dew on petals.\n\nThe heart is a masterful arrangement of living peony, white iris, and lily-of-the-valley — not a synthetic bouquet, but the impression of standing in a garden in full bloom. The base is subtle and grounding: white tea, clean musks, and a breath of blonde wood that lets the florals speak.",
        category: "Floral",
        image: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=800&q=80",
        fragranceNotes: {
            top: ["Green Leaves", "Crisp Apple", "Grapefruit"],
            heart: ["Living Peony", "White Iris", "Lily-of-the-Valley"],
            base: ["White Tea", "Clean Musk", "Blonde Wood"]
        },
        size: "75ml",
        longevity: "6-8 hours",
        occasion: "Daily Wear & Spring"
    },
    {
        id: "bois-sacre",
        name: "Bois Sacré",
        price: 340,
        shortDescription: "Sacred sandalwood and mystical frankincense — an ancient ritual captured in a modern bottle.",
        fullDescription: "Bois Sacré draws from the sacred groves and ancient temples where fragrant woods have been burned as offerings for millennia. The opening is contemplative — silvery frankincense and elemi resin create a luminous, almost otherworldly quality, grounded by the warmth of nutmeg.\n\nThe heart reveals rare Indian sandalwood, creamy and meditative, alongside guaiac wood and a touch of papyrus. The base is deeply spiritual: aged myrrh, palo santo, and a whisper of beeswax create a scent that feels both ancient and utterly contemporary.",
        category: "Woody",
        image: "https://images.unsplash.com/photo-1723391962154-8a2b6299bc09?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fHBlcmZ1bWV8ZW58MHx8MHx8fDA%3D",
        fragranceNotes: {
            top: ["Frankincense", "Elemi Resin", "Nutmeg"],
            heart: ["Indian Sandalwood", "Guaiac Wood", "Papyrus"],
            base: ["Aged Myrrh", "Palo Santo", "Beeswax"]
        },
        size: "100ml",
        longevity: "12-16 hours",
        occasion: "Meditation & Evening"
    },
    {
        id: "zephyr-blanc",
        name: "Zéphyr Blanc",
        price: 235,
        shortDescription: "A weightless breeze of white flowers, clean cotton, and sun-warmed skin — effortless purity.",
        fullDescription: "Zéphyr Blanc is the scent of absolute purity — a gentle zephyr carrying the fragrance of freshly laundered linen on a warm spring day. The opening is crisp and luminous: aldehydes sparkle alongside bergamot and a delicate pear note, creating an immediate sense of clean sophistication.\n\nThe heart is a gauzy veil of white flowers — muguet, orange blossom, and magnolia — light enough to feel weightless yet rich enough to captivate. The base dries down to clean musks, warm cedar, and an ambrette seed that mimics the warmth of sun-kissed skin.",
        category: "Fresh",
        image: "https://images.unsplash.com/photo-1557170334-a9632e77c6e4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHBlcmZ1bWV8ZW58MHx8MHx8fDA%3D",
        fragranceNotes: {
            top: ["Aldehydes", "Bergamot", "Pear"],
            heart: ["Muguet", "Orange Blossom", "Magnolia"],
            base: ["Clean Musk", "Warm Cedar", "Ambrette Seed"]
        },
        size: "75ml",
        longevity: "6-8 hours",
        occasion: "Daily Wear & Office"
    }
];

export default products;
