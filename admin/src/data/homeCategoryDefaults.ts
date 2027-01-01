export interface HomeCategoryDetailPage {
  hero: {
    title: string;
    subtitle: string;
    bgImage: string;
  };
  manufacturerSection: {
    title: string;
    subtitle: string;
    image: string;
    paragraphs: { text: string }[];
    highlights: string[];
  };
  productRange: {
    title: string;
    description: string;
    items: {
      id: string;
      name: string;
      slug: string;
      tag: string;
      format: string;
      target: string;
      moq: string;
    }[];
  };
}

export const HOME_CATEGORY_DETAIL_DEFAULTS: Record<string, HomeCategoryDetailPage> = {
  "cleansers-toners": {
    hero: {
      title: "Face Wash",
      subtitle: "Gentle Cleansing for Clear, Fresh Skin.",
      bgImage: "/images/categories/cat-face-wash.jpg",
    },
    manufacturerSection: {
      title: "TOP FACE WASH MANUFACTURERS IN INDIA",
      subtitle: "Custom Face Wash Formulations Tailored for Your Brand",
      image: "/images/categories/cat-face-wash.jpg",
      paragraphs: [
        {
          text: "Using the best face wash brands on everyday routine will provide clean, healthy and glowing skin. After working for long hours, stressed & busy life, to remove impurities, pollution, dirt & excess oil, to prevent skin dullness and to rejuvenate the facial skin, everyone needs quality face wash on daily routines. Our offered Face wash deeply cleanses skin, revitalizes dermal layers, and delivers blackhead and pimple-free, clear glowing skin.",
        },
        {
          text: "We manufacture face wash based on specific skin types segmented into dry skin, oily skin, anti-acne, normal skin, combination skin, and sensitive skin — offering different forms like gel face wash, foaming face wash, liquid facial wash, and powder face cleanser in packaging types including tubes and pump dispensers with a wide variety of organic, herbal natural extracts and clinical synthetic actives in its composition.",
        },
        {
          text: "Best Face Wash Manufacturer in India — We offer customized private label face wash based upon market and distribution channels segmented into online marketplaces, D2C brands, and offline retailers across India.",
        },
      ],
      highlights: [
        "Sulfate-Free & Gentle Surfactant Options Available",
        "Formulated at pH 5.5 Skin-Identical Balance",
        "Custom Tubes, Foaming Pumps & Silicone Brush Packaging",
        "Pilot Batches Starting from 500 Units",
      ],
    },
    productRange: {
      title: "FACE WASH PRODUCT RANGE",
      description: "Explore our comprehensive formulation range segmented by clinical skin targets and base formats:",
      items: [
        { id: "FW-01", name: "Natural Face Wash", slug: "natural-face-wash", tag: "Hydrating & Barrier", format: "Gentle Plant Surfactant Base", target: "Daily Family & Teen Care", moq: "500 Units" },
        { id: "FW-02", name: "Vitamin E Face Wash", slug: "vitamin-e-face-wash", tag: "Hydrating & Barrier", format: "Moisture Replenishing Cream", target: "Dry, Flaky & Stressed Complexions", moq: "500 Units" },
        { id: "FW-03", name: "Aloe Vera Face Wash", slug: "aloe-vera-face-wash", tag: "Hydrating & Barrier", format: "Pure Soothing Hydrosol Gel", target: "Sunburned, Red & Sensitive Skin", moq: "500 Units" },
        { id: "FW-04", name: "Tea Tree Face Wash", slug: "tea-tree-oil-face-wash", tag: "Acne & Clarifying", format: "Purifying Foaming Wash", target: "Bacterial Acne & Microbial Defense", moq: "500 Units" },
        { id: "FW-05", name: "Exfoliating Face Wash", slug: "exfoliating-face-wash", tag: "Exfoliating & Detox", format: "Gentle Cellulose Bead Scrub", target: "Dead Cell Buffing & Rough Skin", moq: "500 Units" },
        { id: "FW-06", name: "Face Cleanser", slug: "face-cleanser", tag: "Hydrating & Barrier", format: "Classic Gentle Facial Milk", target: "Normal to Sensitive Everyday Care", moq: "500 Units" },
        { id: "FW-07", name: "Skin Whitening Face Wash", slug: "skin-whitening-face-wash", tag: "Glow & Brightening", format: "Brightening Gel Cleanser", target: "Sun Spots, Tan & Dark Marks", moq: "500 Units" },
        { id: "FW-08", name: "Strawberry Face Wash", slug: "strawberry-face-wash", tag: "Ayurvedic & Herbal", format: "Enzymatic Fruit Bead Gel", target: "Soft Hydrated Skin & Sweet Aroma", moq: "500 Units" },
        { id: "FW-09", name: "Oil Free Acne Face Wash", slug: "oil-free-acne-face-wash", tag: "Acne & Clarifying", format: "Non-Comedogenic Gel", target: "Excess Shine & T-Zone Congestion", moq: "500 Units" },
        { id: "FW-10", name: "Natural Face Cleanser", slug: "natural-face-cleanser", tag: "Hydrating & Barrier", format: "Non-Stripping Botanical Milk", target: "Stratum Corneum Barrier Care", moq: "500 Units" },
        { id: "FW-11", name: "Ayurvedic Face Wash", slug: "ayurvedic-face-wash", tag: "Ayurvedic & Herbal", format: "Traditional Decocted Herb Base", target: "Dosha Balancing & Natural Glow", moq: "500 Units" },
        { id: "FW-12", name: "Ubtan Face Wash", slug: "ubtan-face-wash", tag: "Glow & Brightening", format: "Kesar Haldi Cream Wash", target: "Bridal Tan Removal & Festive Radiance", moq: "500 Units" },
        { id: "FW-13", name: "Salicylic Acid Face Wash", slug: "salicylic-acid-face-wash", tag: "Acne & Clarifying", format: "pH 5.5 Clarifying Gel", target: "Blackheads, Active Acne & Sebum Control", moq: "500 Units" },
        { id: "FW-14", name: "Herbal Face Wash", slug: "herbal-face-wash", tag: "Ayurvedic & Herbal", format: "Multi-Herb Cooling Gel", target: "Skin Irritation & Herbal Cleansing", moq: "500 Units" },
        { id: "FW-15", name: "Charcoal Face Wash", slug: "charcoal-face-wash", tag: "Exfoliating & Detox", format: "Activated Bamboo Charcoal Gel", target: "Deep Pore Toxin Removal & Blackheads", moq: "500 Units" },
        { id: "FW-16", name: "Green Tea Face Wash", slug: "green-tea-face-wash", tag: "Exfoliating & Detox", format: "Antioxidant Polyphenol Gel", target: "Pollution Defense & Free Radicals", moq: "500 Units" },
        { id: "FW-17", name: "Turmeric Face Wash", slug: "turmeric-face-wash", tag: "Glow & Brightening", format: "Wild Kasturi Haldi Wash", target: "Pigmentation & Dermal Glow", moq: "500 Units" },
        { id: "FW-18", name: "Paraben Free Face Wash", slug: "paraben-free-face-wash", tag: "Hydrating & Barrier", format: "Clean Chemistry Sensitive Wash", target: "Allergy-Prone & Reactive Skin", moq: "500 Units" },
        { id: "FW-19", name: "Deep Clean Facial Cleanser", slug: "deep-clean-facial-cleanser", tag: "Exfoliating & Detox", format: "Penetrating Follicular Cleanser", target: "Deep Dust & Makeup Residue Removal", moq: "500 Units" },
        { id: "FW-20", name: "Oil Control Face Wash", slug: "oil-control-face-wash", tag: "Acne & Clarifying", format: "Mattifying Gel Wash", target: "Greasy Pores & Open Follicles", moq: "500 Units" },
        { id: "FW-21", name: "Fairness Face Wash", slug: "fairness-face-wash", tag: "Glow & Brightening", format: "Milky Brightening Emulsion", target: "Uneven Skin Tone & Daily Glow", moq: "500 Units" },
        { id: "FW-22", name: "Pimple Clear Face Wash", slug: "pimple-clear-face-wash", tag: "Acne & Clarifying", format: "Active Spot Cleanser", target: "Redness, Whiteheads & Breakouts", moq: "500 Units" },
        { id: "FW-23", name: "Foaming Face Wash", slug: "foaming-face-wash", tag: "Ayurvedic & Herbal", format: "Self-Foaming Instant Pump", target: "Quick Everyday Cleansing Ritual", moq: "500 Units" },
        { id: "FW-24", name: "Organic Face Wash", slug: "organic-face-wash", tag: "Hydrating & Barrier", format: "Certified Eco-Botanical Gel", target: "Clean Beauty & Eco-Conscious Brands", moq: "500 Units" },
        { id: "FW-25", name: "Anti Acne Face Wash", slug: "anti-acne-face-wash", tag: "Acne & Clarifying", format: "Deep Follicle Foam", target: "Teenage & Adult Hormonal Acne", moq: "500 Units" },
        { id: "FW-26", name: "Vitamin C Face Wash", slug: "vitamin-c-face-wash", tag: "Glow & Brightening", format: "Airy Antioxidant Cloud Foam", target: "Dullness, Tired Skin & Morning Glow", moq: "500 Units" },
        { id: "FW-27", name: "Lemon Face Wash", slug: "lemon-face-wash", tag: "Glow & Brightening", format: "Citrus Clarifying Gel", target: "Instant Freshness & Skin Radiance", moq: "500 Units" },
        { id: "FW-28", name: "Scrub Face Wash", slug: "scrub-face-wash", tag: "Exfoliating & Detox", format: "Dual Action Wash & Scrub", target: "Congested Pores & Keratin Build-Up", moq: "500 Units" },
        { id: "FW-29", name: "Hydrating Face Wash", slug: "hydrating-face-wash", tag: "Hydrating & Barrier", format: "Hyaluronic Acid Water Burst", target: "Dehydrated & Tight Feeling Skin", moq: "500 Units" },
        { id: "FW-30", name: "Neem Face Wash", slug: "neem-face-wash", tag: "Acne & Clarifying", format: "Organic Gel Cleanser", target: "Pimple-Prone & Irritated Skin", moq: "500 Units" },
        { id: "FW-31", name: "Benzoyl Peroxide Face Wash", slug: "benzoyl-peroxide-face-wash", tag: "Acne & Clarifying", format: "Clinical Medicated Cleanser", target: "Severe Cystic Acne & Congestion", moq: "500 Units" },
        { id: "FW-32", name: "Coffee Face Wash", slug: "arabica-coffee-face-wash", tag: "Exfoliating & Detox", format: "Micro-Ground Coffee Grit Gel", target: "De-Tan, Anti-Pollution & Morning Energy", moq: "500 Units" },
        { id: "FW-33", name: "Gold Face Wash", slug: "gold-face-wash", tag: "Glow & Brightening", format: "Colloidal Gold Shimmer Gel", target: "Luxury Salon Facial Radiance", moq: "500 Units" },
        { id: "FW-34", name: "Pimple Face Wash", slug: "pimple-face-wash", tag: "Acne & Clarifying", format: "Antiseptic Foam Cleanser", target: "Active Inflamed Blemishes", moq: "500 Units" },
        { id: "FW-35", name: "Fruit Face Wash", slug: "fruit-face-wash", tag: "Ayurvedic & Herbal", format: "Multi-Fruit AHA Cocktail", target: "Gentle Micro-Peeling & Freshness", moq: "500 Units" },
      ],
    },
  },
  "skincare-serums": {
    hero: {
      title: "Serum",
      subtitle: "Deep Hydration for a Radiant Complexion",
      bgImage: "/images/categories/cat-serum.jpg",
    },
    manufacturerSection: {
      title: "TOP-QUALITY FACE SERUM MANUFACTURERS",
      subtitle: "Custom Face Serum Solutions for Your Brand",
      image: "/images/categories/cat-serum.jpg",
      paragraphs: [
        {
          text: "Looking for reliable Face Serum Manufacturers in India? Mani Lifestyle is a trusted name, offering high-quality face serums for diverse skin needs. As a leading Private Label Face Serum Manufacturer, we specialize in providing customized serums that suit your brand's specific requirements. Whether you need anti-aging, Vitamin C, or hyaluronic acid serums, we've got you covered.",
        },
        {
          text: "At Mani Lifestyle, we pride ourselves on being among the best face serum manufacturers in India, committed to creating natural and organic face serums with powerful ingredients. Our expert team ensures only the finest, chemical-free elements are used, providing safe and effective products for your customers.",
        },
        {
          text: "As a trusted supplier, we offer both third-party and contract manufacturing services. Our skincare manufacturer India services include a wide range of formulations like anti-aging serums, Vitamin C serums, and serums enriched with hyaluronic acid for deep cellular hydration.",
        },
      ],
      highlights: [
        "Stabilized Active Delivery (20% Vit C, 10% Niacinamide, Retinol)",
        "Transdermal Water-Gel, Anhydrous & Lipid Elixirs",
        "UV-Protected Amber Droppers & Airless Pumps",
        "ISO 22716 & GMP Cleanroom Compounding",
      ],
    },
    productRange: {
      title: "FACE SERUM PRODUCT RANGE",
      description: "High-concentration stabilized dermal actives with verified bioavailability:",
      items: [
        { id: "SR-01", name: "Vitamin C Serum", slug: "vitamin-c-serum", tag: "Brightening & Tone", format: "Stabilized 20% Water Gel", target: "Dullness & Sun Damage", moq: "500 Units" },
        { id: "SR-02", name: "Brightening Serum", slug: "brightening-serum", tag: "Brightening & Tone", format: "Active Radiance Nectar", target: "Pigmentation & Melasma", moq: "500 Units" },
        { id: "SR-03", name: "Hydrating Serum", slug: "hydrating-serum", tag: "Hydration & Barrier", format: "5D Multi-Weight Elixir", target: "Deep Transdermal Hydration", moq: "500 Units" },
        { id: "SR-04", name: "Peptide Serum", slug: "peptide-serum", tag: "Anti-Aging & Firming", format: "Copper Tripeptide Solution", target: "Collagen & Elasticity", moq: "500 Units" },
        { id: "SR-05", name: "Kojic Acid Serum", slug: "kojic-acid-serum", tag: "Brightening & Tone", format: "Tyrosinase Inhibitor", target: "Dark Spots & Freckles", moq: "500 Units" },
        { id: "SR-06", name: "Niacinamide Serums", slug: "niacinamide-serums", tag: "Pores & Blemishes", format: "10% Niacinamide + 1% Zinc", target: "Enlarged Pores & Excess Sebum", moq: "500 Units" },
        { id: "SR-07", name: "Retinol Serum", slug: "retinol-serum", tag: "Anti-Aging & Firming", format: "Encapsulated 0.5% Elixir", target: "Fine Lines & Cell Turnover", moq: "500 Units" },
        { id: "SR-08", name: "Glycolic Acid Serum", slug: "glycolic-acid-serum", tag: "Pores & Blemishes", format: "Chemical Exfoliating Elixir", target: "Dead Cells & Texture", moq: "500 Units" },
        { id: "SR-09", name: "Collagen Serum", slug: "collagen-serum", tag: "Anti-Aging & Firming", format: "Marine Collagen Solution", target: "Plumpness & Skin Bounce", moq: "500 Units" },
        { id: "SR-10", name: "Salicylic Acid Serum / Acne Serum", slug: "salicylic-acid-serum", tag: "Pores & Blemishes", format: "BHA Clarifying Elixir", target: "Active Breakouts & Blackheads", moq: "500 Units" },
        { id: "SR-11", name: "Night Serum", slug: "night-serum", tag: "Anti-Aging & Firming", format: "Restorative Overnight Oil", target: "Cellular Rejuvenation", moq: "500 Units" },
        { id: "SR-12", name: "Anti Aging Serum", slug: "anti-aging-serum", tag: "Anti-Aging & Firming", format: "Multi-Actives Firming Matrix", target: "Sagging Skin & Expression Lines", moq: "500 Units" },
        { id: "SR-13", name: "Hyaluronic Acid Serum", slug: "hyaluronic-acid-serum", tag: "Hydration & Barrier", format: "Triple HA Dew Drops", target: "Immediate Skin Plumping", moq: "500 Units" },
        { id: "SR-14", name: "Antioxidant Serum", slug: "antioxidant-serum", tag: "Brightening & Tone", format: "Ferulic & EGCG Shield", target: "Urban Pollution & Blue Light", moq: "500 Units" },
      ],
    },
  },
  "haircare-treatments": {
    hero: {
      title: "Hair Oil",
      subtitle: "Deep Nourishment from Root to Tip",
      bgImage: "/images/categories/cat-hair-oil.jpg",
    },
    manufacturerSection: {
      title: "TOP-QUALITY HAIR OIL MANUFACTURERS",
      subtitle: "Root Strengthening & Scalp Nourishment Therapies",
      image: "/images/categories/cat-hair-oil.jpg",
      paragraphs: [
        {
          text: "Using high-quality hair oil as part of your daily routine promotes strong, healthy, and nourished hair. In today's hectic lifestyle, regular oiling helps remove impurities, reduce dryness, control hair fall, and rejuvenate the scalp. Our range of hair oils is specially formulated to deeply nourish the scalp, strengthen roots, and promote soft, shiny, and dandruff-free hair.",
        },
        {
          text: "We manufacture hair oils designed for different hair types and concerns — including dry hair, oily scalp, dandruff, hair fall, and frizzy hair. Our formulations come in various forms such as light non-sticky oils, herbal blends, and essential oil infusions, packaged in bottles with flip caps, pump dispensers, comb applicators, and droppers.",
        },
        {
          text: "As a top hair oil manufacturer in India, we specialize in custom private label manufacturing. Whether for online marketplaces, D2C brands, or offline salon retail, we deliver market-ready, high-performance hair oil solutions.",
        },
      ],
      highlights: [
        "Pure Cold-Pressed Carrier Oils (Argan, Jojoba, Almond, Sesame)",
        "Active Follicle Stimulants: Pure Rosemary, Redensyl, Biotin",
        "Classical Ayurvedic Taila Paka Vidhi Herb Infusions",
        "Mineral Oil-Free & Paraben-Free Options Available",
      ],
    },
    productRange: {
      title: "HAIR OIL PRODUCT RANGE",
      description: "Our authentic hair oil formulation portfolio:",
      items: [
        { id: "HO-01", name: "Hair Regrowth Oil", slug: "hair-regrowth-oil", tag: "Follicle Growth & Anti-Fall", format: "Active Follicle Scalp Oil", target: "Dormant Hair Bulbs & Thinning", moq: "500 Units" },
        { id: "HO-02", name: "Hair Serums", slug: "hair-serums", tag: "Hair Serums & Density", format: "Transdermal Scalp Serum", target: "Excessive Hair Fall & Root Strengthening", moq: "500 Units" },
        { id: "HO-03", name: "Night Serum", slug: "night-serum", tag: "Overnight Repair", format: "Restorative Overnight Scalp Therapy", target: "Frizz, Heat Damage & Scalp Rejuvenation", moq: "500 Units" },
      ],
    },
  },
  "skin-cream": {
    hero: {
      title: "Skin Cream",
      subtitle: "Barrier Repair & Deep Hydration",
      bgImage: "/images/categories/cat-skin-cream.jpg",
    },
    manufacturerSection: {
      title: "TOP SKIN CREAM MANUFACTURERS IN INDIA",
      subtitle: "Barrier Repair Creams, Day Soufflés & Restorative Night Balms",
      image: "/images/categories/cat-skin-cream.jpg",
      paragraphs: [
        {
          text: "When it comes to barrier-first skincare, Mani Lifestyle is a leading Skin Cream Manufacturer in India, offering private label, third-party, and custom emollient cream formulations tailored to your brand's needs. We specialize in protecting, repairing, and deeply nourishing the skin barrier with clinically backed actives.",
        },
        {
          text: "Our Skin Cream range spans velvety Ceramides 1,3,6 barrier creams, Cica Extract calming emulsions, Matrixyl Peptide anti-aging night balms, and Squalane-rich brightening day soufflés—formulated for clean absorption across Indian and global climates.",
        },
        {
          text: "As a certified custom cosmetic manufacturer in Ahmedabad, we support startups, dermatologists, and D2C brands with low 500-unit MOQs, stability testing, and turnkey jar or airless packaging.",
        },
      ],
      highlights: [
        "Skin-Identical Ceramides (1, 3, 6) & Plant Squalane",
        "Centella Asiatica (Cica) & Matrixyl 3000 Peptides",
        "Non-Comedogenic & Paraben-Free Emulsions",
        "45°C / 75% RH Accelerated Climate Stability Tested",
      ],
    },
    productRange: {
      title: "OUR BEAUTY CREAM RANGE",
      description: "Our signature skin cream formulation portfolio:",
      items: [
        { id: "SC-01", name: "BB Cream", slug: "bb-cream", tag: "Daily Tinted Care", format: "Lightweight Tinted Beauty Balm", target: "Even Tone & Light Coverage", moq: "500 Units" },
        { id: "SC-02", name: "Face Cream", slug: "face-cream", tag: "Daily Hydration", format: "Velvety Facial Cream", target: "All-Day Softness & Nourishment", moq: "500 Units" },
        { id: "SC-03", name: "Underarm Cream", slug: "underarm-cream", tag: "Targeted Brightening", format: "Niacinamide & Kojic Underarm Cream", target: "Dark Underarms & Smooth Skin", moq: "500 Units" },
        { id: "SC-04", name: "Foot Cream", slug: "foot-cream", tag: "Intensive Repair", format: "Urea & Shea Heel Repair Cream", target: "Cracked Heels & Rough Feet", moq: "500 Units" },
        { id: "SC-05", name: "Emollient Cream", slug: "emollient-cream", tag: "Barrier Repair", format: "Rich Lipid Emollient Cream", target: "Very Dry & Compromised Barrier", moq: "500 Units" },
        { id: "SC-06", name: "Body Lotion", slug: "body-lotion", tag: "Daily Body Care", format: "Fast-Absorbing Body Lotion", target: "24-Hour Body Hydration", moq: "500 Units" },
        { id: "SC-07", name: "Night Cream", slug: "night-cream", tag: "Overnight Repair", format: "Restorative Peptide Night Cream", target: "Overnight Cellular Renewal", moq: "500 Units" },
        { id: "SC-08", name: "Pigmentation Cream", slug: "pigmentation-cream", tag: "Tone Correction", format: "Alpha Arbutin & Licorice Cream", target: "Melasma & Uneven Pigmentation", moq: "500 Units" },
        { id: "SC-09", name: "Oil Free Moisturizer", slug: "oil-free-moisturizer", tag: "Matte Hydration", format: "Non-Comedogenic Gel-Cream", target: "Oily & Acne-Prone Skin", moq: "500 Units" },
        { id: "SC-10", name: "Beauty Cream", slug: "beauty-cream", tag: "Daily Radiance", format: "Botanical Glow Beauty Cream", target: "Dull & Tired Complexion", moq: "500 Units" },
        { id: "SC-11", name: "Eczema Cream", slug: "eczema-cream", tag: "Soothing Therapy", format: "Colloidal Oat & Ceramide Cream", target: "Itchy, Sensitive & Eczema-Prone Skin", moq: "500 Units" },
        { id: "SC-12", name: "Face Moisturizer", slug: "face-moisturizer", tag: "Daily Hydration", format: "Hyaluronic & Squalane Moisturizer", target: "Balanced Daily Moisture", moq: "500 Units" },
        { id: "SC-13", name: "Kojic Acid Cream", slug: "kojic-acid-cream", tag: "Brightening Active", format: "2% Kojic Dipalmitate Cream", target: "Stubborn Marks & Hyperpigmentation", moq: "500 Units" },
        { id: "SC-14", name: "Blackhead Remover Cream", slug: "blackhead-remover-cream", tag: "Pore Clarifying", format: "BHA Clarifying Pore Cream", target: "T-Zone Congestion & Blackheads", moq: "500 Units" },
        { id: "SC-15", name: "Under Eye Cream", slug: "under-eye-cream", tag: "Eye Contour", format: "Peptide & Caffeine Eye Cream", target: "Dark Circles, Puffiness & Fine Lines", moq: "500 Units" },
        { id: "SC-16", name: "Pimple Cream", slug: "pimple-cream", tag: "Acne Care", format: "Salicylic & Tea Tree Spot Cream", target: "Active Blemishes & Breakouts", moq: "500 Units" },
        { id: "SC-17", name: "Vitamin C Cream", slug: "vitamin-c-cream", tag: "Antioxidant Glow", format: "Ethyl Ascorbic Acid Cream", target: "Dullness & Photo-Damage", moq: "500 Units" },
        { id: "SC-18", name: "Body Cream", slug: "body-cream", tag: "Deep Nourishment", format: "Rich Shea & Ceramide Body Cream", target: "Dry Elbows, Knees & Body Skin", moq: "500 Units" },
        { id: "SC-19", name: "Lightening Cream", slug: "lightening-cream", tag: "Radiance Care", format: "Niacinamide & Mulberry Cream", target: "Uneven Skin Tone & Tanning", moq: "500 Units" },
        { id: "SC-20", name: "Day Cream", slug: "day-cream", tag: "Daily Defense", format: "Lightweight Protective Day Cream", target: "Daily Urban Moisture & Prep", moq: "500 Units" },
        { id: "SC-21", name: "Whitening Cream", slug: "whitening-cream", tag: "Brightening Care", format: "Glutathione & Vitamin C Cream", target: "Radiance & Tone Clarity", moq: "500 Units" },
        { id: "SC-22", name: "Turmeric Cream", slug: "turmeric-cream", tag: "Ayurvedic Glow", format: "Curcumin & Saffron Herbal Cream", target: "Blemish Marks & Natural Glow", moq: "500 Units" },
        { id: "SC-23", name: "Vitamin E Cream", slug: "vitamin-e-cream", tag: "Barrier Moisture", format: "Tocopherol & Almond Nourishing Cream", target: "Dry, Flaky & Stressed Skin", moq: "500 Units" },
        { id: "SC-24", name: "Collagen Cream", slug: "collagen-cream", tag: "Firming Care", format: "Marine Collagen & Peptide Cream", target: "Loss of Elasticity & Firmness", moq: "500 Units" },
        { id: "SC-25", name: "Massage Cream", slug: "massage-cream", tag: "Salon & Spa", format: "Silky Vitamin-Rich Facial Massage Cream", target: "Salon Facials & Lymphatic Massage", moq: "500 Units" },
        { id: "SC-26", name: "Brightening Cream", slug: "brightening-cream", tag: "Daily Radiance", format: "Multi-Active Brightening Soufflé", target: "Dullness & Post-Acne Marks", moq: "500 Units" },
        { id: "SC-27", name: "Aloe Vera Cream", slug: "aloe-vera-cream", tag: "Cooling Hydration", format: "Pure Aloe & Panthenol Cream", target: "Sun-Stressed & Sensitive Skin", moq: "500 Units" },
        { id: "SC-28", name: "Dark Spot Removal Cream", slug: "dark-spot-removal-cream", tag: "Spot Correction", format: "Tranexamic & Kojic Spot Cream", target: "Stubborn Dark Spots & Blemishes", moq: "500 Units" },
        { id: "SC-29", name: "Retinol Cream", slug: "retinol-cream", tag: "Age Renewal", format: "Encapsulated Retinol & Squalane Cream", target: "Fine Lines, Texture & Wrinkles", moq: "500 Units" },
        { id: "SC-30", name: "Anti Aging Cream", slug: "anti-aging-cream", tag: "Peptide Lifting", format: "Matrixyl 3000 & Ceramide Cream", target: "Mature Skin, Wrinkles & Firmness", moq: "500 Units" },
      ],
    },
  },
  "body-bath-wellness": {
    hero: {
      title: "Essential Oil",
      subtitle: "Custom formulations and private label manufacturing for your essential oil brand.",
      bgImage: "/images/categories/cat-essential-oil.jpg",
    },
    manufacturerSection: {
      title: "ESSENTIAL OIL MANUFACTURER IN INDIA",
      subtitle: "Healing health problems with 100% natural essential oils",
      image: "/images/categories/cat-essential-oil.jpg",
      paragraphs: [
        {
          text: "Mani Lifestyle stands as a leading name among essential oil manufacturers in India, celebrated for delivering premium quality products that meet global standards. We pride ourselves on being one of the best essential oil manufacturers, dedicated to producing a wide range of pure and natural oils for various applications.",
        },
        {
          text: "As one of the top essential oil manufacturers in Ahmedabad, Mani Lifestyle specializes in producing high-quality aromatherapy oils that cater to diverse industries. Our commitment to excellence makes us a preferred partner for businesses seeking private label and contract manufacturing solutions.",
        },
        {
          text: "Mani Lifestyle emphasizes sustainability by sourcing only the finest, organic ingredients. We are a prominent organic and natural essential oil manufacturer, ensuring our products are safe, chemical-free, and eco-friendly.",
        },
      ],
      highlights: [
        "100% Pure Steam-Distilled Single Botanicals",
        "GC-MS Analytical Gas Chromatography Verified Purity",
        "Amber & Cobalt Blue UV-Blocking Dropper Packaging",
        "Aromatherapy Diffusers, Roll-Ons & Body Care Blends",
      ],
    },
    productRange: {
      title: "OUR ESSENTIAL OIL RANGE",
      description: "Our authentic single botanical therapeutic grade oils and aromatherapy blends:",
      items: [
        { id: "EO-01", name: "Tea Tree Oil", slug: "tea-tree-oil", tag: "Medicinal & Clarifying", format: "100% Pure Steam-Distilled", target: "Acne, Blemishes & Antifungal", moq: "500 Units" },
        { id: "EO-02", name: "Cedarwood Oil", slug: "cedarwood-oil", tag: "Woody & Grounding", format: "Virginian Cedarwood Distillate", target: "Scalp Health & Grounding Aroma", moq: "500 Units" },
        { id: "EO-03", name: "Camphor Oil", slug: "camphor-oil", tag: "Medicinal & Clarifying", format: "Pure Cinnamomum Camphora", target: "Cooling Relief & Decongestion", moq: "500 Units" },
        { id: "EO-04", name: "Gaultheria Oil", slug: "gaultheria-oil", tag: "Medicinal & Clarifying", format: "Wintergreen Methyl Salicylate", target: "Muscle Ache & Joint Comfort", moq: "500 Units" },
        { id: "EO-05", name: "Rosemary Oil", slug: "rosemary-oil", tag: "Medicinal & Clarifying", format: "Spanish Cineole-Rich Botanical", target: "Hair Follicle & Mental Focus", moq: "500 Units" },
        { id: "EO-06", name: "Frankincense Oil", slug: "frankincense-oil", tag: "Woody & Grounding", format: "Boswellia Serrata Resin Distillate", target: "Cellular Renewal & Anti-Aging", moq: "500 Units" },
        { id: "EO-07", name: "Palmarosa Oil", slug: "palmarosa-oil", tag: "Floral & Calming", format: "Cymbopogon Martini Pure Distillate", target: "Moisture Balance & Gentle Scent", moq: "500 Units" },
        { id: "EO-08", name: "Myrrh Oil", slug: "myrrh-oil", tag: "Woody & Grounding", format: "Commiphora Myrrha Resin Distillate", target: "Skin Soothing & Sacred Meditation", moq: "500 Units" },
        { id: "EO-09", name: "Wintergreen Oil", slug: "wintergreen-oil", tag: "Medicinal & Clarifying", format: "Natural Methyl Salicylate", target: "Deep Muscle Rubs & Sports Balms", moq: "500 Units" },
        { id: "EO-10", name: "Rose Oil", slug: "rose-oil", tag: "Floral & Calming", format: "Rosa Damascena Hydro-Distilled", target: "Luxury Skin Hydration & Aroma", moq: "500 Units" },
        { id: "EO-11", name: "Sandalwood Oil", slug: "sandalwood-oil", tag: "Woody & Grounding", format: "East Indian Santalum Album", target: "Sacred Aroma, Meditation & Skin", moq: "500 Units" },
        { id: "EO-12", name: "Lavender Oil", slug: "lavender-oil", tag: "Floral & Calming", format: "French High-Linalool Oil", target: "Sleep, Stress Relief & Calming", moq: "500 Units" },
        { id: "EO-13", name: "Ginger Oil", slug: "ginger-oil", tag: "Citrus & Energizing", format: "Zingiber Officinale Steam Extract", target: "Circulation Warming & Digestion", moq: "500 Units" },
        { id: "EO-14", name: "Peppermint Oil", slug: "peppermint-oil", tag: "Medicinal & Clarifying", format: "High Menthol Field Mint", target: "Cooling Relief & Headache Soothe", moq: "500 Units" },
        { id: "EO-15", name: "Vetiver Oil", slug: "vetiver-oil", tag: "Woody & Grounding", format: "Chrysopogon Zizanioides Root Oil", target: "Grounding Earthy Calm & Cooling", moq: "500 Units" },
        { id: "EO-16", name: "Nilgiri Oil", slug: "nilgiri-oil", tag: "Medicinal & Clarifying", format: "Nilgiris High-Elevation Eucalyptus", target: "Respiratory Clear & Air Purifying", moq: "500 Units" },
        { id: "EO-17", name: "Cypress Oil", slug: "cypress-oil", tag: "Woody & Grounding", format: "Cupressus Sempervirens Distillate", target: "Astringent Tone & Clear Breathing", moq: "500 Units" },
        { id: "EO-18", name: "Lemongrass Oil", slug: "lemongrass-oil", tag: "Citrus & Energizing", format: "Cymbopogon Pure Steam Extract", target: "Insect Repellent & Refreshing", moq: "500 Units" },
        { id: "EO-19", name: "Benzoin Oil", slug: "benzoin-oil", tag: "Woody & Grounding", format: "Styrax Benzoin Resin Extract", target: "Warm Vanilla-Like Sweet Calm", moq: "500 Units" },
        { id: "EO-20", name: "Orange Oil", slug: "orange-oil", tag: "Citrus & Energizing", format: "Cold-Pressed Citrus Sinensis", target: "Uplifting Mood & Natural Aroma", moq: "500 Units" },
        { id: "EO-21", name: "Cedar Wood essential oils", slug: "cedar-wood-essential-oils", tag: "Woody & Grounding", format: "Atlas Cedar Distillate", target: "Aromatherapy & Calming Wood Note", moq: "500 Units" },
        { id: "EO-22", name: "Eucalyptus Oil", slug: "eucalyptus-oil", tag: "Medicinal & Clarifying", format: "Pure Globulus Steam Extract", target: "Respiratory Clear & Joint Ache", moq: "500 Units" },
        { id: "EO-23", name: "Ylang Ylang Oil", slug: "ylang-ylang-oil", tag: "Floral & Calming", format: "Cananga Odorata Extra Grade", target: "Sensual Aroma & Mood Balancing", moq: "500 Units" },
        { id: "EO-24", name: "Citronella Oil", slug: "citronella-oil", tag: "Citrus & Energizing", format: "Cymbopogon Nardus Pure Extract", target: "Mosquito Defense & Outdoor Fresh", moq: "500 Units" },
        { id: "EO-25", name: "Clove Oil", slug: "clove-oil", tag: "Medicinal & Clarifying", format: "Eugenia Caryophyllata Bud Oil", target: "Eugenol Antiseptic & Oral Care", moq: "500 Units" },
        { id: "EO-26", name: "Cinnamon Oil", slug: "cinnamon-oil", tag: "Citrus & Energizing", format: "Cinnamomum Zeylanicum Bark Oil", target: "Spicy Warming Stimulant Aroma", moq: "500 Units" },
        { id: "EO-27", name: "Patchouli Oil", slug: "patchouli-oil", tag: "Woody & Grounding", format: "Pogostemon Cablin Aged Leaves", target: "Deep Earthy Perfumery & Calm", moq: "500 Units" },
        { id: "EO-28", name: "Bergamot Oil", slug: "bergamot-oil", tag: "Citrus & Energizing", format: "FCF Bergapten-Free Citrus", target: "Uplifting Bright Citrus Fragrance", moq: "500 Units" },
        { id: "EO-29", name: "Jasmine Oil", slug: "jasmine-oil", tag: "Floral & Calming", format: "Jasminum Grandiflorum Extract", target: "Sensuous Floral Night Bloom", moq: "500 Units" },
        { id: "EO-30", name: "Chamomile Essential Oil", slug: "chamomile-essential-oil", tag: "Floral & Calming", format: "German Blue Chamomile (Chamazulene)", target: "Deep Skin Soothing & Relaxation", moq: "500 Units" },
        { id: "EO-31", name: "Body Massage Oil", slug: "body-massage-oil", tag: "Body & Spa", format: "Non-Sticky Botanical Massage Elixir", target: "Deep Tissue Relaxation & Skin Glow", moq: "500 Units" },
        { id: "EO-32", name: "Aromatherapy Essence", slug: "aromatherapy-essence", tag: "Aromatherapy", format: "100% Pure Concentrated Aromatic Blend", target: "Stress Relief & Holistic Wellness", moq: "500 Units" },
      ],
    },
  },
  "masks-lip-eye": {
    hero: {
      title: "Sheet Mask",
      subtitle: "Delivering instant hydration and a youthful glow with our custom-formulated serum sheet masks.",
      bgImage: "/images/categories/cat-sheet-mask.jpg",
    },
    manufacturerSection: {
      title: "FACIAL SHEET MASK MANUFACTURER",
      subtitle: "Bio-Cellulose, Tencel & Foil Sheet Masks for Instant Glow",
      image: "/images/categories/cat-sheet-mask.jpg",
      paragraphs: [
        {
          text: "Facial mask sheets intensely hydrate the skin to give you youthful and dewy looking skin. Using a serum sheet mask will restore your skin's moisture and natural glow.",
        },
        {
          text: "Applying a mask for 10 to 15 minutes provides a quick skincare solution, as the serum-soaked sheet gives skin an instant boost to fix sun damage and dehydration. This process helps you get brighter, plumper, and glowing skin.",
        },
        {
          text: "Mani Lifestyle is a leading manufacturer of skincare products, including a wide range of facial and beauty sheet masks with various soothing effects. We produce both dry and wet facial sheet masks, cosmetic wipes, hydrogel masks, bubbling sheet masks, bio-cellulose, and foil thermal masks with 25ml - 30ml concentrated serum loads.",
        },
      ],
      highlights: [
        "100% Biodegradable Tencel & Coconut Bio-Cellulose Fabrics",
        "25ml - 30ml Concentrated Dermal Serum Infusion per Pouch",
        "Hermetically Sealed Aluminum Barrier Pouches",
        "Custom Monocarton Boxes & Retail Multipacks",
      ],
    },
    productRange: {
      title: "FACE SHEET MASK RANGE WE OFFER",
      description: "Advanced sheet mask fabrics and therapeutic dermal infusions:",
      items: [
        { id: "MSK-01", name: "Cotton Fiber Sheet Masks", slug: "cotton-fiber-sheet-masks", tag: "Fabric Substrates", format: "100% Pure Natural Cotton Sheet", target: "Daily Gentle Dermal Hydration", moq: "1,000 Units" },
        { id: "MSK-02", name: "Herbal Facial Sheet Mask", slug: "herbal-facial-sheet-mask", tag: "Glow & Brightening", format: "Centella & Neem Hydrosol Infusion", target: "Soothing & Calming Redness", moq: "1,000 Units" },
        { id: "MSK-03", name: "Gold Foil Sheet Mask", slug: "gold-foil-sheet-mask", tag: "Glow & Brightening", format: "Thermal Trapping Dual Layer", target: "Bridal Red-Carpet Radiance", moq: "1,000 Units" },
        { id: "MSK-04", name: "Facial Dry Sheet Mask", slug: "facial-dry-sheet-mask", tag: "Fabric Substrates", format: "Freeze-Dried Waterless Active Matrix", target: "Custom Serum Activation at Home", moq: "1,000 Units" },
        { id: "MSK-05", name: "Printed Cat facial Sheet Mask", slug: "printed-cat-facial-sheet-mask", tag: "Fabric Substrates", format: "Skin-Safe Food-Grade Printed Tencel", target: "Fun D2C Character Skincare", moq: "1,000 Units" },
        { id: "MSK-06", name: "Tencel Sheet Mask", slug: "tencel-sheet-mask", tag: "Fabric Substrates", format: "100% Biodegradable Eucalyptus Fiber", target: "Eco-Conscious Daily Care", moq: "1,000 Units" },
        { id: "MSK-07", name: "Facial Sheet Mask for Sensitive Skin", slug: "facial-sheet-mask-for-sensitive-skin", tag: "Hydration & Plumping", format: "Hypoallergenic Oat Milk & Panthenol", target: "Reactive & Flaky Complexions", moq: "1,000 Units" },
        { id: "MSK-08", name: "Cellulose facial Sheet Mask", slug: "cellulose-facial-sheet-mask", tag: "Fabric Substrates", format: "Ultra-Fine Plant Cellulose Web", target: "Maximum Moisture Retention", moq: "1,000 Units" },
        { id: "MSK-09", name: "Bio-cellulose Sheet Mask", slug: "bio-cellulose-sheet-mask", tag: "Hydration & Plumping", format: "Fermented Coconut Nano-Fiber Matrix", target: "Second-Skin Transdermal Infusion", moq: "1,000 Units" },
        { id: "MSK-10", name: "Facial Sheet Mask for Oily Skin", slug: "facial-sheet-mask-for-oily-skin", tag: "Detox & Clarifying", format: "Tea Tree & Salicylic Acid Hydro-Gel", target: "Sebum Control & Pore Minimizing", moq: "1,000 Units" },
        { id: "MSK-11", name: "Face Serum Sheet Mask", slug: "face-serum-sheet-mask", tag: "Hydration & Plumping", format: "Concentrated 30ml HA Infusion", target: "Post-Travel Intense Rehydration", moq: "1,000 Units" },
        { id: "MSK-12", name: "Microfiber Sheet Masks", slug: "microfiber-sheet-masks", tag: "Fabric Substrates", format: "Silky Feather-Light Microfiber", target: "Snug Dermal Adhesion & Plumping", moq: "1,000 Units" },
        { id: "MSK-13", name: "Printed Cat Facial Sheet Mask", slug: "printed-cat-facial-sheet-mask-2", tag: "Fabric Substrates", format: "Custom Patterned Beauty Sheet", target: "Selfie-Friendly Social Beauty", moq: "1,000 Units" },
        { id: "MSK-14", name: "Facial Charcoal Sheet Masks", slug: "facial-charcoal-sheet-masks", tag: "Detox & Clarifying", format: "Bamboo Carbon Purifying Fabric", target: "Deep Pore Oil Clarification", moq: "1,000 Units" },
      ],
    },
  },
};
