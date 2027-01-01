import { LIVE_FORMULATIONS_SEED } from './liveFormulationsSeed';

export interface WhyChoosePoint {
  title: string;
  description: string;
}

export interface PersonalCareSubDetail {
  headline: string;
  titleLine1?: string;
  titleLine2?: string;
  tagline: string;
  image: string;
  imageAlt?: string;
  format: string;
  pH: string;
  overviewParagraphs: string[];
  keyActives: string[];
  skinTypes: string[];
  packagingOptions: string[];
  primaryCtaText?: string;
  phoneCtaText?: string;
  phone?: string;
  whyChooseHeading?: string;
  whyChoosePoints: WhyChoosePoint[];
  expandHeadline: string;
  expandParagraphs: string[];
  inquireBtnText?: string;
  backBtnText?: string;
}

export interface PersonalCareRangeItem {
  id: string;
  name: string;
  slug: string;
  format: string;
  target: string;
  moq: string;
  image?: string;
  detail?: PersonalCareSubDetail;
}

export interface PersonalCareDetailPage {
  hero: {
    title: string;
    subtitle: string;
    bgImage: string;
  };
  manufacturerSection: {
    title: string;
    subtitle: string;
    image: string;
    quickJumpLabel?: string;
    primaryCtaText?: string;
    phoneCtaText?: string;
    phone?: string;
    paragraphs: { text: string }[];
    highlights: string[];
  };
  productRange: {
    title: string;
    description: string;
    customDescription?: string;
    inquiryNote?: string;
    items: PersonalCareRangeItem[];
  };
  bottomCta?: {
    title: string;
    highlight: string;
    description: string;
    buttonText: string;
  };
}

export const makeSubDetail = (
  name: string,
  format: string,
  target: string,
  image: string,
  slug?: string
): PersonalCareSubDetail => {
  const lookupKey =
    slug ||
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  if (LIVE_FORMULATIONS_SEED[lookupKey]) {
    return LIVE_FORMULATIONS_SEED[lookupKey];
  }
  return {
  headline: `Private Label ${name} Manufacturer`,
  titleLine1: `Private Label ${name}`,
  titleLine2: 'Manufacturer in India.',
  tagline: `Custom private label ${name.toLowerCase()} formulated for ${target.toLowerCase()}.`,
  image,
  imageAlt: `Private Label ${name} Packaging - Mani Lifestyle`,
  format,
  pH: '5.5 ± 0.3',
  overviewParagraphs: [
    `Mani Lifestyle manufactures high-performance ${name.toLowerCase()} tailored to your brand identity, active profile, and target market.`,
    `Available in ${format} with flexible low MOQs, stability testing, and regulatory compliance documentation.`,
  ],
  keyActives: ['Botanical Extracts', 'Niacinamide', 'Vitamin E', 'Panthenol'],
  skinTypes: [target || 'All Skin & Hair Types'],
  packagingOptions: ['Pump Bottle', 'Flip-Top Bottle', 'Amber Glass', 'Jar / Tube'],
  primaryCtaText: 'Request Custom Formulation Quote',
  phoneCtaText: 'Call: +91 97246 81096',
  phone: '+919724681096',
  whyChooseHeading: `WHY CHOOSE MANI LIFESTYLE AS YOUR ${name.toUpperCase()} MANUFACTURER?`,
  whyChoosePoints: [
    {
      title: 'WHO-GMP & ISO 22716 Certified Cleanroom',
      description: 'Compounded under strict hygiene controls in Ahmedabad with viscosity, pH, and stability verification.',
    },
    {
      title: 'Custom Fragrance & Active Concentrations',
      description: 'Tailored active percentages, natural botanical extracts, and signature sensory textures.',
    },
    {
      title: 'Startup-Friendly 500 MOQ',
      description: 'Flexible minimum order quantities with complete COA, MSDS, and FDCA regulatory support.',
    },
  ],
  expandHeadline: `Expand Your ${name} Line with Confidence`,
  expandParagraphs: [
    `Partner with Mani Lifestyle for turnkey OEM/ODM ${name.toLowerCase()} manufacturing from bench sample to commercial shelf.`,
  ],
  inquireBtnText: 'Inquire Formulation & Samples',
  backBtnText: `Back to ${name} Range`,
  };
};

const defaultBottomCta = {
  title: 'Ready to Build Your Dream',
  highlight: 'Personal Care Brand Together?',
  description:
    'Mani Lifestyle is a certified cosmetics manufacturing company based in Ahmedabad, India. We specialize in developing custom and white-label skincare and haircare products for startups, salons, and brands across India.',
  buttonText: 'Request Custom Formulation Quote',
};

export const defaultPersonalDetailPages: Record<string, PersonalCareDetailPage> = {
  'hair-care': {
    hero: {
      title: 'Hair Care',
      subtitle: 'Sulfate-free shampoos, silk protein conditioners & botanical hair mists crafted for modern haircare brands.',
      bgImage: '/images/range/arch-uniform-hair-care.png',
    },
    manufacturerSection: {
      title: 'Top Hair Care Manufacturers in India.',
      subtitle: 'End-to-End Private Label Shampoo, Conditioner & Hair Mist Solutions',
      image: '/images/range/arch-uniform-hair-care.png',
      quickJumpLabel: 'Recommended Hair Care Formulations',
      primaryCtaText: 'Request Custom Formulation Quote',
      phoneCtaText: 'Call: +91 97246 81096',
      phone: '+919724681096',
      paragraphs: [
        {
          text: 'Mani Lifestyle is a specialized Private Label Hair Care Manufacturer in Ahmedabad, crafting salon-grade shampoos, moisture-lock conditioners, and weightless hair mists tailored for D2C brands and professional salons.',
        },
        {
          text: 'Our R&D team formulates mild, sulfate-free amino-acid cleansers paired with Hydrolyzed Keratin, Moroccan Argan Oil, Biotin, and Pro-Vitamin B5 to protect scalp health and boost natural hair shine.',
        },
        {
          text: 'From pearlized anti-hair fall shampoos and acidic pH 4.5 cuticle-sealing conditioners to alcohol-free fragrance hair mists, every formulation is compounded in ISO 22716 and WHO-GMP cleanrooms starting at just 500 units.',
        },
      ],
      highlights: [
        '100% Sulfate-Free & Silicone-Free Formulation Options',
        'Matched Shampoo, Conditioner & Hair Mist Fragrance Systems',
        'Cuticle-Sealing Acidic pH Balance & Thermal Defense Actives',
        'ISO 22716 & WHO-GMP Cleanroom Compounding (500 MOQ)',
      ],
    },
    productRange: {
      title: 'Recommended Hair Care Formulations.',
      description: 'Select any formulation below to request laboratory bench samples, COA documentation, and pilot batch quotes.',
      customDescription: 'Select any formulation below to request laboratory bench samples, COA documentation, and pilot batch quotes.',
      inquiryNote: 'Looking for a custom active concentration, herbal blend, or packaging concept not listed above?',
      items: [
        {
          id: 'HC-01',
          name: 'Shampoo',
          slug: 'shampoo',
          format: 'Sulfate-Free Amino & Keratin Cleanser',
          target: 'Gentle Scalp Cleansing & Strand Volume',
          moq: '500 Units',
          image: '/images/range/arch-uniform-hair-care.png',
          detail: {
            headline: 'Private Label Shampoo Manufacturer',
            titleLine1: 'Private Label Shampoo',
            titleLine2: 'Manufacturer in India.',
            tagline: 'Sulfate-Free Amino Acid, Keratin & Botanical Scalp Cleansing Shampoo',
            image: '/images/range/arch-uniform-hair-care.png',
            imageAlt: 'Private Label Shampoo Bottle Packaging - Mani Lifestyle',
            format: 'Sulfate-Free Pearlescent or Clear Gel Cleanser',
            pH: 'pH 5.2 - 5.6 (Scalp Friendly)',
            overviewParagraphs: [
              'At Mani Lifestyle, we are a trusted Private Label Shampoo Manufacturer in India, formulating salon-grade and clinical hair cleansers tailored for D2C brands, trichology clinics, and retail haircare lines.',
              'Our R&D bench develops mild, sulfate-free amino-acid and glucoside surfactant matrices enriched with Hydrolyzed Keratin, Biotin, Onion Black Seed, Rosemary, and Pro-Vitamin B5 to gently purify the scalp without stripping natural lipids.',
              'Whether you are launching an anti-hair fall shampoo, an anti-dandruff scalp therapy, or a color-safe keratin smoothing cleanser, our Ahmedabad facility handles custom fragrance, viscosity profiling, and compliant packaging.',
            ],
            keyActives: [
              'Hydrolyzed Keratin & Silk Peptides',
              'Biotin (Vitamin B7) & Niacinamide',
              'Pro-Vitamin B5 (D-Panthenol)',
              'Rosemary, Bhringraj & Argan Extracts',
            ],
            skinTypes: [
              'Dry & Frizz-Prone Hair',
              'Thinning & Hair-Fall Scalp',
              'Oily & Dandruff-Prone Scalp',
              'Color & Keratin Treated Hair',
            ],
            packagingOptions: ['200ml / 300ml / 500ml Pump Bottles'],
            primaryCtaText: 'Request Custom Formulation Quote',
            phoneCtaText: 'Call: +91 97246 81096',
            phone: '+919724681096',
            whyChooseHeading: 'WHY CHOOSE MANI LIFESTYLE AS YOUR SHAMPOO MANUFACTURER?',
            whyChoosePoints: [
              {
                title: 'Zero Harsh Sulfates & Silicones',
                description: 'Mild coconut-derived and amino surfactants that generate rich, creamy micro-foam while protecting scalp barrier lipids.',
              },
              {
                title: 'Targeted Hair Concerns',
                description: 'Customizable active blends for anti-hair fall, dandruff control (Piroctone Olamine / Tea Tree), volume boost, or post-keratin maintenance.',
              },
              {
                title: 'ISO 22716 & WHO-GMP Manufacturing',
                description: 'Compounded under strict hygiene controls in Ahmedabad with viscosity, pH, and stability verification.',
              },
              {
                title: 'Startup-Friendly 500 MOQ',
                description: 'Flexible minimum order quantities and rapid sample turnaround to launch your custom shampoo SKU quickly.',
              },
            ],
            expandHeadline: 'Launch Your Signature Hair Care Shampoo Line',
            expandParagraphs: [
              'Mani Lifestyle delivers end-to-end Indian OEM and private label shampoo manufacturing with customizable fragrances, pearlized or crystal-clear textures, and retail-ready packaging.',
              'Contact our Ahmedabad formulation team to request pilot bench samples tailored to your haircare brief.',
            ],
            inquireBtnText: 'Inquire Formulation & Samples',
            backBtnText: 'Back to Hair Care Range',
          },
        },
        {
          id: 'HC-02',
          name: 'Conditioner',
          slug: 'conditioner',
          format: 'Argan & Silk Protein Smoothing Emulsion',
          target: 'Cuticle Sealing, Detangling & Frizz Control',
          moq: '500 Units',
          image: '/images/range/arch-uniform-hair-care.png',
          detail: makeSubDetail('Conditioner', 'Argan & Silk Protein Smoothing Emulsion', 'Cuticle Sealing, Detangling & Frizz Control', '/images/range/arch-uniform-hair-care.png'),
        },
        {
          id: 'HC-03',
          name: 'Mist',
          slug: 'hair-mist',
          format: 'Weightless Pro-Vitamin B5 Aromatic Mist',
          target: 'Instant Refresh, Shine & Heat Shield',
          moq: '500 Units',
          image: '/images/range/arch-uniform-hair-care.png',
          detail: makeSubDetail('Hair Mist', 'Weightless Pro-Vitamin B5 Aromatic Mist', 'Instant Refresh, Shine & Heat Shield', '/images/range/arch-uniform-hair-care.png', 'hair-mist'),
        },
      ],
    },
    bottomCta: { ...defaultBottomCta },
  },
  'body-care': {
    hero: {
      title: 'Body Care',
      subtitle: 'Complete Bath & Body Care range — body washes, lotions, whipped butters, bath salts, scrubs, bubble baths & artisan soaps.',
      bgImage: '/images/range/arch-uniform-body-care.png',
    },
    manufacturerSection: {
      title: 'Top Body Care Manufacturers in India.',
      subtitle: 'Daily Bath Essentials & Specialty Body Formulations Under Your Brand',
      image: '/images/range/arch-uniform-body-care.png',
      quickJumpLabel: 'Recommended Body Care Formulations',
      primaryCtaText: 'Request Custom Formulation Quote',
      phoneCtaText: 'Call: +91 97246 81096',
      phone: '+919724681096',
      paragraphs: [
        {
          text: 'As a leading Private Label Body Care Manufacturer in Ahmedabad, Mani Lifestyle develops complete everyday bath, spa, and targeted body treatment lines — spanning pH 5.5 shower gels, creamy shower smoothies, whipped body butters, fast-absorbing lotions, mineral bath salts, exfoliating scrubs, bubble baths, liquid hand & body soaps, and artisan combo soaps.',
        },
        {
          text: 'Every emulsion, surfactant wash, and anhydrous butter is stability-tested for tropical Indian climates (45°C / 75% RH) with zero sticky residue, blending unrefined Kokum, Shea, Mango & Cocoa Butters with Niacinamide, Caffeine, L-Carnitine, Himalayan Pink Salt, and Kigelia Africana extracts.',
        },
        {
          text: 'Whether you are launching a D2C wellness line, salon spa backbar, or retail personal care catalog, our Ahmedabad facility provides custom textures, fine fragrances, and export-ready packaging starting at 500 units.',
        },
      ],
      highlights: [
        'pH 5.5 Sulfate-Free Shower Gels, Smoothies & Liquid Soaps',
        '48-Hour Whipped Body Butters, Lotions & Specialty Contouring Creams',
        'Mineral Bath Salts, Bubble Baths, Exfoliating Gels & Polishing Scrubs',
        'WHO-GMP & ISO 22716 Certified Manufacturing (500 MOQ)',
      ],
    },
    productRange: {
      title: 'Body Care Product Range.',
      description: 'Select any formulation below to request laboratory bench samples, COA documentation, and pilot batch quotes.',
      customDescription: 'Select any formulation below to request laboratory bench samples, COA documentation, and pilot batch quotes.',
      inquiryNote: 'Looking for a custom active concentration, herbal blend, or packaging concept not listed above?',
      items: [
        { id: 'BC-01', name: 'Body Shower & Body Wash', slug: 'body-shower', format: 'pH 5.5 Amino-Hydrating Shower Gel', target: 'Sulfate-Free Daily Body Cleansing', moq: '500 Units', image: '/images/range/arch-uniform-body-care.png', detail: makeSubDetail('Body Shower & Body Wash', 'pH 5.5 Amino-Hydrating Shower Gel', 'Sulfate-Free Daily Body Cleansing', '/images/range/arch-uniform-body-care.png', 'body-shower') },
        { id: 'BC-02', name: 'Lotions and Cream', slug: 'body-lotion', format: 'Whipped Shea & Niacinamide Emulsion', target: '48-Hour Non-Greasy Skin Hydration', moq: '500 Units', image: '/images/range/arch-uniform-body-care.png', detail: makeSubDetail('Lotions and Cream', 'Whipped Shea & Niacinamide Emulsion', '48-Hour Non-Greasy Skin Hydration', '/images/range/arch-uniform-body-care.png', 'body-lotion') },
        { id: 'BC-03', name: 'Slimming Cream', slug: 'slimming-cream', format: 'Thermogenic Caffeine & L-Carnitine Gel-Cream', target: 'Targeted Contouring, Firming & Toning', moq: '500 Units', image: '/images/range/arch-uniform-body-care.png', detail: makeSubDetail('Slimming Cream', 'Thermogenic Caffeine & L-Carnitine Gel-Cream', 'Targeted Contouring, Firming & Toning', '/images/range/arch-uniform-body-care.png', 'slimming-cream') },
        { id: 'BC-04', name: 'Bust Up Gel', slug: 'bust-up-gel', format: 'Botanical Kigelia & Marine Collagen Serum-Gel', target: 'Skin Elasticity, Lift & Firming Care', moq: '500 Units', image: '/images/range/arch-uniform-body-care.png', detail: makeSubDetail('Bust Up Gel', 'Botanical Kigelia & Marine Collagen Serum-Gel', 'Skin Elasticity, Lift & Firming Care', '/images/range/arch-uniform-body-care.png', 'bust-up-gel') },
        { id: 'BC-05', name: 'Body Butter', slug: 'bath-body-butter', format: 'Triple-Whipped Shea, Kokum & Cocoa Soufflé', target: '72-Hour Deep Lipid Barrier Nourishment', moq: '500 Units', image: '/images/range/arch-uniform-body-care.png', detail: makeSubDetail('Body Butter', 'Triple-Whipped Shea, Kokum & Cocoa Soufflé', '72-Hour Deep Lipid Barrier Nourishment', '/images/range/arch-uniform-body-care.png', 'bath-body-butter') },
        { id: 'BC-06', name: 'Bath Salts and Powders', slug: 'bath-salts-powders', format: 'Himalayan Pink Salt, Epsom & Botanical Soak', target: 'Muscle Relaxation & Mineral Detoxification', moq: '500 Units', image: '/images/range/arch-uniform-body-care.png', detail: makeSubDetail('Bath Salts and Powders', 'Himalayan Pink Salt, Epsom & Botanical Soak', 'Muscle Relaxation & Mineral Detoxification', '/images/range/arch-uniform-body-care.png', 'bath-salts-powders') },
        { id: 'BC-07', name: 'Shower Gel & Smoothie', slug: 'shower-gel-smoothie', format: 'Creamy Oat-Milk & Fruit Enzyme Smoothie Wash', target: 'Velvety Hydration & Gentle Daily Cleansing', moq: '500 Units', image: '/images/range/arch-uniform-body-care.png', detail: makeSubDetail('Shower Gel & Smoothie', 'Creamy Oat-Milk & Fruit Enzyme Smoothie Wash', 'Velvety Hydration & Gentle Daily Cleansing', '/images/range/arch-uniform-body-care.png', 'shower-gel-smoothie') },
        { id: 'BC-08', name: 'Body & Hand Liquid Soaps', slug: 'body-hand-liquid-soaps', format: 'pH-Balanced Botanical Glycerin Liquid Wash', target: 'Frequent Hand & Body Hygiene Without Dryness', moq: '500 Units', image: '/images/range/arch-uniform-body-care.png', detail: makeSubDetail('Body & Hand Liquid Soaps', 'pH-Balanced Botanical Glycerin Liquid Wash', 'Frequent Hand & Body Hygiene Without Dryness', '/images/range/arch-uniform-body-care.png', 'body-hand-liquid-soaps') },
        { id: 'BC-09', name: 'Exfoliating Gels', slug: 'exfoliating-gels', format: 'AHA/BHA & Natural Cellulose Peeling Gel', target: 'Non-Abrasive Dead Cell & Tan Removal', moq: '500 Units', image: '/images/range/arch-uniform-body-care.png', detail: makeSubDetail('Exfoliating Gels', 'AHA/BHA & Natural Cellulose Peeling Gel', 'Non-Abrasive Dead Cell & Tan Removal', '/images/range/arch-uniform-body-care.png', 'exfoliating-gels') },
        { id: 'BC-10', name: 'Bubble Bath', slug: 'bubble-bath', format: 'Sulfate-Free High-Foam Aromatherapy Bath Elixir', target: 'Long-Lasting Spa Foam & Skin Softening', moq: '500 Units', image: '/images/range/arch-uniform-body-care.png', detail: makeSubDetail('Bubble Bath', 'Sulfate-Free High-Foam Aromatherapy Bath Elixir', 'Long-Lasting Spa Foam & Skin Softening', '/images/range/arch-uniform-body-care.png', 'bubble-bath') },
        { id: 'BC-11', name: 'Bath Scrub', slug: 'bath-scrub', format: 'Micro-Polishing Sugar, Coffee & Walnut Scrub', target: 'Smooth Texture, Ingrown Care & Glow Polish', moq: '500 Units', image: '/images/range/arch-uniform-body-care.png', detail: makeSubDetail('Bath Scrub', 'Micro-Polishing Sugar, Coffee & Walnut Scrub', 'Smooth Texture, Ingrown Care & Glow Polish', '/images/range/arch-uniform-body-care.png', 'bath-scrub') },
        { id: 'BC-12', name: 'Combo Soaps / Soaps', slug: 'combo-soaps', format: 'Cold-Process & Sulfate-Free Glycerin Bar Sets', target: 'Artisan Cleansing, Brightening & Gift Combos', moq: '500 Units', image: '/images/range/arch-uniform-body-care.png', detail: makeSubDetail('Combo Soaps / Soaps', 'Cold-Process & Sulfate-Free Glycerin Bar Sets', 'Artisan Cleansing, Brightening & Gift Combos', '/images/range/arch-uniform-body-care.png', 'combo-soaps') },
      ],
    },
    bottomCta: { ...defaultBottomCta },
  },
  'body-sunscreen': {
    hero: {
      title: 'Body Sunscreen',
      subtitle: 'Zero-white-cast SPF 50+ PA++++ brightening and barrier-moisturizing body sunscreens.',
      bgImage: '/images/range/arch-uniform-body-sunscreen.png',
    },
    manufacturerSection: {
      title: 'Top Body Sunscreen Manufacturers in India.',
      subtitle: 'Broad-Spectrum SPF 50+ PA++++ Protection Tailored for Indian Skin',
      image: '/images/range/arch-uniform-body-sunscreen.png',
      quickJumpLabel: 'Recommended Body Sunscreen Formulations',
      primaryCtaText: 'Request Custom Formulation Quote',
      phoneCtaText: 'Call: +91 97246 81096',
      phone: '+919724681096',
      paragraphs: [
        {
          text: 'Mani Lifestyle is a trusted Private Label Body Sunscreen Manufacturer in India, engineering photostable SPF 50+ PA++++ body sunscreens that glide effortlessly without chalky white cast or sticky grease.',
        },
        {
          text: 'Our specialized sun-care bench offers two distinct consumer formats: a Brightening Body Sunscreen powered by Niacinamide, Vitamin C & Alpha Arbutin to prevent tanning, and a Moisturizing Body Sunscreen enriched with Ceramides 1, 3, 6-II & Hyaluronic Acid.',
        },
        {
          text: 'Compounded in Class 100K cleanrooms in Ahmedabad with sweat-resistant tropical performance, oxybenzone-free safety, and startup-friendly 500-unit minimums.',
        },
      ],
      highlights: [
        'Photostable SPF 50+ PA++++ Broad-Spectrum UVA/UVB Filters',
        'True Zero White Cast Across All Indian Skin Tones',
        'Sweat & Humidity Resistant Non-Tacky Tropical Emulsions',
        'ISO 22716 & WHO-GMP Cleanroom Production (500 MOQ)',
      ],
    },
    productRange: {
      title: 'Recommended Body Sunscreen Formulations.',
      description: 'Select any formulation below to request laboratory bench samples, COA documentation, and pilot batch quotes.',
      customDescription: 'Select any formulation below to request laboratory bench samples, COA documentation, and pilot batch quotes.',
      inquiryNote: 'Looking for a custom active concentration, herbal blend, or packaging concept not listed above?',
      items: [
        { id: 'BS-01', name: 'Brightening Sunscreen', slug: 'brightening-sunscreen', format: 'Niacinamide & Vitamin C Broad-Spectrum Milk', target: 'UV Defense, Tan Prevention & Tone Clarity', moq: '500 Units', image: '/images/range/arch-uniform-body-sunscreen.png', detail: makeSubDetail('Brightening Sunscreen', 'Niacinamide & Vitamin C Broad-Spectrum Milk', 'UV Defense, Tan Prevention & Tone Clarity', '/images/range/arch-uniform-body-sunscreen.png') },
        { id: 'BS-02', name: 'Moisturizing Sunscreen', slug: 'moisturizing-sunscreen', format: 'Ceramide & Hyaluronic Water-Light Fluid', target: 'Zero-White-Cast UV Protection & Hydration', moq: '500 Units', image: '/images/range/arch-uniform-body-sunscreen.png', detail: makeSubDetail('Moisturizing Sunscreen', 'Ceramide & Hyaluronic Water-Light Fluid', 'Zero-White-Cast UV Protection & Hydration', '/images/range/arch-uniform-body-sunscreen.png') },
      ],
    },
    bottomCta: { ...defaultBottomCta },
  },
  scrub: {
    hero: {
      title: 'Scrub',
      subtitle: 'Gentle Micro-Exfoliating Polishes & Refining Gels.',
      bgImage: '/images/range/arch-uniform-scrub.png',
    },
    manufacturerSection: {
      title: 'Top Scrub Manufacturers in India.',
      subtitle: 'Custom Formulations Tailored for Your Brand',
      image: '/images/range/arch-uniform-scrub.png',
      quickJumpLabel: 'Recommended Scrub Formulations',
      primaryCtaText: 'Request Custom Formulation Quote',
      phoneCtaText: 'Call: +91 97246 81096',
      phone: '+919724681096',
      paragraphs: [
        {
          text: 'Mani Lifestyle manufactures microplastic-free sugar, walnut, coffee, and AHA/BHA body scrubs designed to polish rough texture and brighten uneven skin tone without micro-tears.',
        },
      ],
      highlights: [
        'Microplastic-Free Natural Exfoliants',
        'Cream, Sugar & Gel Textures',
        'Low MOQ Starting at 500 Units',
        'Infused with Botanical Oils',
      ],
    },
    productRange: {
      title: 'Recommended Scrub Formulations.',
      description: 'Select any formulation below to request laboratory bench samples, COA documentation, and pilot batch quotes.',
      customDescription: 'Select any formulation below to request laboratory bench samples, COA documentation, and pilot batch quotes.',
      inquiryNote: 'Looking for a custom active concentration, herbal blend, or packaging concept not listed above?',
      items: [
        { id: 'sc-1', name: 'Body Refining Scrub', slug: 'body-refining-scrub', format: 'Whipped Sugar & Shea Polish', target: 'Smooth & Radiant Body Skin', moq: '500 Units', image: '/images/range/arch-uniform-scrub.png', detail: makeSubDetail('Body Refining Scrub', 'Whipped Sugar & Shea Polish', 'Smooth & Radiant Body Skin', '/images/range/arch-uniform-scrub.png') },
        { id: 'sc-2', name: 'Body Exfoliating Gel', slug: 'body-exfoliating-gel', format: 'AHA/BHA Enzymatic Gel', target: 'Ingrown Hair & Strawberry Skin', moq: '500 Units', image: '/images/range/arch-uniform-scrub.png', detail: makeSubDetail('Body Exfoliating Gel', 'AHA/BHA Enzymatic Gel', 'Ingrown Hair & Strawberry Skin', '/images/range/arch-uniform-scrub.png') },
      ],
    },
    bottomCta: { ...defaultBottomCta },
  },
  'essential-oil': {
    hero: {
      title: 'Essential Oil',
      subtitle: 'Custom formulations and private label manufacturing for your essential oil brand.',
      bgImage: '/images/categories/cat-essential-oil.jpg',
    },
    manufacturerSection: {
      title: 'Top Essential Oil Manufacturers in India.',
      subtitle: 'Healing health problems with 100% natural essential oils',
      image: '/images/categories/cat-essential-oil.jpg',
      quickJumpLabel: 'Recommended Essential Oil Formulations',
      primaryCtaText: 'Request Custom Formulation Quote',
      phoneCtaText: 'Call: +91 97246 81096',
      phone: '+919724681096',
      paragraphs: [
        {
          text: 'Mani Lifestyle stands as a leading name among essential oil manufacturers in India, celebrated for delivering premium quality products that meet global standards. We pride ourselves on being one of the best essential oil manufacturers, dedicated to producing a wide range of pure and natural oils for various applications.',
        },
        {
          text: 'As one of the top essential oil manufacturers in Ahmedabad, Mani Lifestyle specializes in producing high-quality aromatherapy oils that cater to diverse industries. Our commitment to excellence makes us a preferred partner for businesses seeking private label and contract manufacturing solutions.',
        },
        {
          text: 'Mani Lifestyle emphasizes sustainability by sourcing only the finest, organic ingredients. We are a prominent organic and natural essential oil manufacturer, ensuring our products are safe, chemical-free, and eco-friendly.',
        },
      ],
      highlights: [
        '100% Pure Steam-Distilled Single Botanicals',
        'GC-MS Analytical Gas Chromatography Verified Purity',
        'Amber & Cobalt Blue UV-Blocking Dropper Packaging',
        'Aromatherapy Diffusers, Roll-Ons & Body Care Blends',
      ],
    },
    productRange: {
      title: 'Essential Oil Product Range.',
      description: 'Select any formulation below to request laboratory bench samples, COA documentation, and pilot batch quotes.',
      customDescription: 'Select any formulation below to request laboratory bench samples, COA documentation, and pilot batch quotes.',
      inquiryNote: 'Looking for a custom active concentration, herbal blend, or packaging concept not listed above?',
      items: [
        { id: 'EO-31', name: 'Body Massage Oil', slug: 'body-massage-oil', format: 'Non-Sticky Botanical Massage Elixir', target: 'Deep Tissue Relaxation & Skin Glow', moq: '500 Units', image: '/images/range/arch-uniform-essential-oil.png', detail: makeSubDetail('Body Massage Oil', 'Non-Sticky Botanical Massage Elixir', 'Deep Tissue Relaxation & Skin Glow', '/images/range/arch-uniform-essential-oil.png') },
        { id: 'EO-32', name: 'Aromatherapy Essence', slug: 'aromatherapy-essence', format: '100% Pure Concentrated Aromatic Blend', target: 'Stress Relief & Holistic Wellness', moq: '500 Units', image: '/images/range/arch-uniform-essential-oil.png', detail: makeSubDetail('Aromatherapy Essence', '100% Pure Concentrated Aromatic Blend', 'Stress Relief & Holistic Wellness', '/images/range/arch-uniform-essential-oil.png') },
      ],
    },
    bottomCta: { ...defaultBottomCta },
  },
  'bath-salt': {
    hero: {
      title: 'Bath Salt',
      subtitle: 'Mineral-Rich Epsom & Himalayan Soaks for Spa Rituals.',
      bgImage: '/images/range/arch-uniform-bath-salt.png',
    },
    manufacturerSection: {
      title: 'Top Bath Salt Manufacturers in India.',
      subtitle: 'Custom Formulations Tailored for Your Brand',
      image: '/images/range/arch-uniform-bath-salt.png',
      quickJumpLabel: 'Recommended Bath Salt Formulations',
      primaryCtaText: 'Request Custom Formulation Quote',
      phoneCtaText: 'Call: +91 97246 81096',
      phone: '+919724681096',
      paragraphs: [
        {
          text: 'Mineral-rich magnesium, Himalayan pink salt, and botanical-infused bath soaks formulated for muscle recovery and relaxation.',
        },
      ],
      highlights: [
        'USP Grade Epsom & Himalayan Salt',
        'Essential Oil & Dried Floral Blends',
        'Low MOQ Starting at 500 Units',
        'Moisture-Barrier Jar Packaging',
      ],
    },
    productRange: {
      title: 'Recommended Bath Salt Formulations.',
      description: 'Select any formulation below to request laboratory bench samples, COA documentation, and pilot batch quotes.',
      customDescription: 'Select any formulation below to request laboratory bench samples, COA documentation, and pilot batch quotes.',
      inquiryNote: 'Looking for a custom active concentration, herbal blend, or packaging concept not listed above?',
      items: [
        { id: 'bsa-1', name: 'Relaxing Bath Salt', slug: 'relaxing-bath-salt', format: 'Lavender & Epsom Crystal Soak', target: 'Evening Stress Relief', moq: '500 Units', image: '/images/range/arch-uniform-bath-salt.png', detail: makeSubDetail('Relaxing Bath Salt', 'Lavender & Epsom Crystal Soak', 'Evening Stress Relief', '/images/range/arch-uniform-bath-salt.png') },
        { id: 'bsa-2', name: 'Calming Bath Salt', slug: 'calming-bath-salt', format: 'Chamomile & Pink Salt Blend', target: 'Sensitive Skin Soaking', moq: '500 Units', image: '/images/range/arch-uniform-bath-salt.png', detail: makeSubDetail('Calming Bath Salt', 'Chamomile & Pink Salt Blend', 'Sensitive Skin Soaking', '/images/range/arch-uniform-bath-salt.png') },
      ],
    },
    bottomCta: { ...defaultBottomCta },
  },
};
