import { extendedFormulations } from "./rangeCatalogExtensions";

export interface FormulationDetail {
  slug: string;
  categorySlug: string;
  categoryTitle: string;
  name: string;
  headline: string;
  tagline: string;
  eyebrow?: string;
  titleLine1?: string;
  titleLine2?: string;
  cleanroomBadge?: string;
  moqBadge?: string;
  image: string;
  imageAlt: string;
  overviewParagraphs: string[];
  keyActives: string[];
  skinTypes: string[];
  format: string;
  pH: string;
  packagingOptions: string[];
  whyChoosePoints: {
    title: string;
    description: string;
  }[];
  expandHeadline: string;
  expandParagraphs: string[];
}

export const faceWashFormulations: Record<string, FormulationDetail> = {
  "salicylic-acid-face-wash": {
  "slug": "salicylic-acid-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Salicylic Acid Face Wash",
  "headline": "Salicylic Acid Face Wash Manufacturer",
  "tagline": "2% Encapsulated BHA Deep Follicular Clarifying Wash",
  "image": "/images/products/salicylic-acid-face-wash.jpg",
  "imageAlt": "Salicylic Acid Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "At Mani Lifestyle, we are a leading Salicylic Acid Face Wash Manufacturer in India, known for producing high-quality skincare solutions that cater to a wide range of customer needs. Our expertise as a Salicylic Acid Face Wash Supplier allows us to offer premium formulations that target acne, oily skin, and other skin concerns. As one of the Best Face Wash Manufacturers, we ensure that every product we deliver provides superior results while maintaining the highest industry standards.",
    "Salicylic Acid Face Wash is an essential skincare product that helps to cleanse the skin deeply, removing dirt, oil, and impurities, while promoting healthy skin. At Mani Lifestyle, we understand the unique needs of our clients, and as a Salicylic Acid Skincare Manufacturer, we specialize in creating products that cater to various skin types, from oily to sensitive. Our Salicylic Acid Cleanser Manufacturer capabilities allow us to produce effective face cleansers designed to exfoliate the skin gently without irritation.",
    "For those seeking the best results, our Salicylic Acid Face Wash for Oily Skin is formulated to help control excess oil production, reduce acne breakouts, and promote a clear complexion. We also offer a Salicylic Acid Face Wash for Sensitive Skin, which is specially designed to soothe and calm irritation while providing the acne-fighting benefits of salicylic acid."
  ],
  "keyActives": [
    "Encapsulated Salicylic Acid (1% - 2% BHA)",
    "Zinc PCA",
    "Tea Tree Extract",
    "Witch Hazel Hydrosol"
  ],
  "skinTypes": [
    "Acne-Prone Skin",
    "Oily & Congested Complexions",
    "Blackhead & Whitehead Prone",
    "Combination Skin"
  ],
  "format": "Clear Oil-Free Clarifying Gel / Self-Foaming Pump",
  "pH": "pH 4.5 - 5.0 (Optimal BHA Bio-Availability)",
  "packagingOptions": [
    "Matte Soft-Touch Tube (100ml / 150ml)",
    "Foaming Pump Dispenser with Silicone Brush",
    "Amber PET Pump Bottle"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Salicylic Acid Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "We also offer Private Label Face Wash services, ensuring that your brand stands out with high-quality, customizable products. Our Third Party Salicylic Acid Face Wash Manufacturer services give you the opportunity to create exceptional products under your label with our trusted expertise. As a Certified Salicylic Acid Face Wash Manufacturer, we adhere to rigorous quality standards, ensuring that every batch we produce is safe, effective, and compliant with industry regulations.",
    "For brands committed to natural beauty, we offer Organic Salicylic Acid Face Wash Manufacturer services, focusing on clean ingredients that benefit the skin and the environment. Our Natural Salicylic Acid Face Wash Manufacturer options cater to customers looking for eco-friendly, gentle skincare products. Whether you need a face wash for acne or a solution for daily use, our Salicylic Acid Acne Face Wash Manufacturer services provide the perfect solution to help you achieve smooth, clear skin."
  ]
},

  "tea-tree-oil-face-wash": {
  "slug": "tea-tree-oil-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Tea Tree Oil Face Wash",
  "headline": "Tea Tree Oil Face Wash Manufacturer",
  "tagline": "Purifying Australian Melaleuca Anti-Blemish Wash",
  "image": "/images/products/Tea-Tree-Oil-Face-Wash.jpg",
  "imageAlt": "Tea Tree Oil Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle is a leading Tea Tree Oil Face Wash Manufacturer in India, specializing in formulating purifying and clarifying cleansers. We harness the natural antibacterial and anti-inflammatory properties of tea tree oil to create effective solutions for oily, combination, and acne-prone skin. As a trusted third-party cosmetic manufacturer, we help brands deliver high-quality products that customers can rely on.",
    "Our expertise in private label skincare allows us to develop custom Tea Tree Oil Face Wash formulations tailored to your brand's unique identity. We can create a variety of products, from gentle daily cleansers to potent anti-acne foaming face washes, all designed to deeply cleanse pores, reduce blemishes, and soothe irritated skin without over-drying.",
    "As a premier face wash manufacturer, our GMP-certified facility ensures that every product is crafted to the highest standards of safety and efficacy. We combine the power of natural ingredients with scientific innovation to produce skincare that delivers visible results, helping your customers achieve a clearer, healthier complexion."
  ],
  "keyActives": [
    "Australian Tea Tree Oil (Terpinen-4-ol > 40%)",
    "Neem Leaf Extract",
    "Allantoin",
    "Niacinamide (Vitamin B3)"
  ],
  "skinTypes": [
    "Active Blemish & Pimple Prone",
    "Excessively Oily Skin",
    "Hot & Humid Climates",
    "Teenage Complexions"
  ],
  "format": "Refreshing Pale Green Gel / Cloud Foam",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Frosted Green PET Pump Bottle",
    "Soft Tube with Flip Top",
    "Foaming Pump Bottle"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Tea Tree Oil Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Partner with Mani Lifestyle to launch your own line of Tea Tree Oil Face Wash. Our end-to-end contract manufacturing services cover every step of the process, from concept and formulation to sourcing sustainable packaging and designing market-ready labels. We are dedicated to bringing your unique product vision to life.",
    "As a leading face wash contract manufacturer, we are committed to using clean and effective formulations. Our tea tree oil cleansers can be developed to be free of parabens, sulfates, and other harsh chemicals, aligning with the growing consumer demand for natural and transparent beauty products. With flexible MOQs, we support brands of all sizes, from startups to established names."
  ]
},

  "neem-face-wash": {
  "slug": "neem-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Neem Face Wash",
  "headline": "Neem Face Wash Manufacturer",
  "tagline": "Ayurvedic Purifying Azadirachta Indica Cleanser",
  "image": "/images/products/Neem-Face-Wash.jpg",
  "imageAlt": "Neem Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle is a leading Neem Face Wash Manufacturer in India, offering premium, nature-infused skincare solutions. We specialize in creating custom formulations that leverage the powerful antibacterial and purifying properties of Neem. As a trusted third-party cosmetic manufacturer, we partner with brands to develop high-quality cleansers for oily, acne-prone, and sensitive skin.",
    "Our expertise as a private label skincare provider means we can craft a unique Neem Face Wash that aligns with your brand’s ethos. We formulate with potent, natural ingredients like Neem extract, Aloe Vera, and Tea Tree Oil to create products that effectively cleanse pores, control breakouts, and soothe irritation, delivering a clear and healthy complexion.",
    "As a top-tier face wash manufacturer, our GMP-certified facility ensures every product is manufactured to the highest safety and quality standards. Whether you need a gentle daily cleanser or a targeted anti-acne formula, we deliver products that your customers will love and trust."
  ],
  "keyActives": [
    "Standardized Neem Leaf Extract",
    "Ocimum Sanctum (Tulsi) Extract",
    "Tea Tree Oil",
    "Mentha Piperita (Peppermint)"
  ],
  "skinTypes": [
    "Pimple-Prone Skin",
    "Congested T-Zone",
    "Bacterial Breakouts",
    "Oily Dermal Layers"
  ],
  "format": "Herbal Emerald Gel / Antiseptic Cloud Foam",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Green Lami Tube with Flip Cap",
    "Pump Bottle with Silicone Face Scrubber",
    "Eco-Friendly PCR Plastic"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Neem Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Launch your brand with confidence through Mani Lifestyle’s comprehensive private label services. We manage the entire product development cycle for your Neem Face Wash, from initial concept and custom formulation to sourcing eco-friendly packaging and designing compelling labels. Our team is dedicated to bringing your vision to life.",
    "As an experienced face wash contract manufacturer, we cater to both emerging startups and established brands with flexible MOQs and a reliable supply chain. Our commitment to clean beauty means we can develop Ayurvedic and herbal Neem face washes that are free from parabens, sulfates, and other harmful chemicals, meeting the needs of today's conscious consumers."
  ]
},

  "benzoyl-peroxide-face-wash": {
  "slug": "benzoyl-peroxide-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Benzoyl Peroxide Face Wash",
  "headline": "Benzoyl Peroxide Face Wash Manufacturer",
  "tagline": "Clinical 2.5% - 5% Medicated Acne Wash",
  "image": "/images/products/Benzoyl-Peroxide-face-wash.jpg",
  "imageAlt": "Benzoyl Peroxide Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle is a leading manufacturer of Benzoyl Peroxide Face Wash in India, offering powerful and effective solutions for acne-prone skin. As a specialized third-party cosmetic manufacturer, we create custom formulations that harness the antibacterial properties of Benzoyl Peroxide to treat and prevent breakouts, making us the preferred partner for brands focused on clinical skincare.",
    "Our expertise in private label skincare allows us to develop custom Benzoyl Peroxide cleansers tailored to your brand's specifications. We formulate products for various concentrations and skin types, including gentle options for sensitive skin and powerful solutions for oily skin, ensuring maximum efficacy without causing excessive dryness or irritation.",
    "As a top face wash manufacturer in India, we are committed to quality and safety. Our GMP-certified facility ensures that every batch of our Benzoyl Peroxide Face Wash meets the highest industry standards, providing your customers with a product they can trust to deliver clear, healthy skin."
  ],
  "keyActives": [
    "Micronized Benzoyl Peroxide (2.5% / 5.0%)",
    "Glycerin",
    "Allantoin",
    "Colloidal Oatmeal"
  ],
  "skinTypes": [
    "Severe Cystic Acne",
    "Hormonal Inflammatory Breakouts",
    "Body & Back Acne (Bacne)",
    "Pustular Congestion"
  ],
  "format": "Silky White Medicated Cleanser Emulsion",
  "pH": "pH 5.0 - 5.5",
  "packagingOptions": [
    "High-Barrier Opaque Lami Tube (50g / 100g)",
    "Pump Bottle with Inner Bag-on-Valve",
    "Clinical Boxed Tube"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Benzoyl Peroxide Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Partner with Mani Lifestyle to create a custom line of Benzoyl Peroxide face washes. Our end-to-end contract manufacturing services cover everything from initial R&D and formulation to packaging and branding. We help you develop a product that stands out in the market, whether it's a creamy cleanser, a foaming wash, or a medicated gel formula.",
    "Our formulations focus on balancing the potent effects of Benzoyl Peroxide with soothing and hydrating ingredients to maintain the skin's moisture barrier. By choosing us as your manufacturing partner, you gain access to our advanced production capabilities and deep industry knowledge, ensuring a successful launch for your skincare brand."
  ]
},

  "oil-free-acne-face-wash": {
  "slug": "oil-free-acne-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Oil Free Acne Face Wash",
  "headline": "Oil Free Acne Face Wash Manufacturer",
  "tagline": "Non-Comedogenic Matte Pore Clarifying Wash",
  "image": "/images/products/salicylic-acid-face-wash.jpg",
  "imageAlt": "Oil Free Acne Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a trusted Oil Free Acne Face Wash Manufacturer in India that delivers skin-loving formulations with proven clinical results? At Mani Lifestyle, we specialize in crafting high-quality, custom Oil Free Acne Face Wash solutions for brands worldwide. Whether you're launching a new skincare line or upgrading your existing catalog, our expertise in private label cosmetic manufacturing and OEM formulation makes us your ideal partner.",
    "Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our Oil Free Acne Face Wash is engineered to address specific skin concerns while maintaining skin-identical pH balance. As a custom skincare product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and lather profile to customized fragrance notes.",
    "With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant."
  ],
  "keyActives": [
    "Salicylic Acid (1.0% - 2.0%)",
    "Zinc PCA",
    "Witch Hazel (Hamamelis Virginiana)",
    "Pro-Vitamin B5"
  ],
  "skinTypes": [
    "Excessively Oily Skin",
    "Acne & Blackhead Prone",
    "Shiny T-Zone",
    "Tropical Climate Skin"
  ],
  "format": "Crystal Clear Oil-Free Foaming Gel",
  "pH": "pH 5.0 - 5.5",
  "packagingOptions": [
    "Vibrant Neon / Amber Clear PET Tube (100ml / 150ml)",
    "Pump Bottle",
    "Silicone Brush Foamer"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Oil Free Acne Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you are an emerging D2C brand, a professional salon chain, or a retailer looking for private label Oil Free Acne Face Wash manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.",
    "Ready to launch your own Oil Free Acne Face Wash? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples."
  ]
},

  "pimple-clear-face-wash": {
  "slug": "pimple-clear-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Pimple Clear Face Wash",
  "headline": "Pimple Clear Face Wash Manufacturer",
  "tagline": "Targeted Micro-Foam Fast Blemish Soothing Wash",
  "image": "/images/products/anti-acne-face-wash.jpg",
  "imageAlt": "Pimple Clear Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a trusted Pimple Clear Face Wash Manufacturer in India that delivers skin-loving formulations with proven clinical results? At Mani Lifestyle, we specialize in crafting high-quality, custom Pimple Clear Face Wash solutions for brands worldwide. Whether you're launching a new skincare line or upgrading your existing catalog, our expertise in private label cosmetic manufacturing and OEM formulation makes us your ideal partner.",
    "Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our Pimple Clear Face Wash is engineered to address specific skin concerns while maintaining skin-identical pH balance. As a custom skincare product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and lather profile to customized fragrance notes.",
    "With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant."
  ],
  "keyActives": [
    "Tea Tree Oil",
    "Salicylic Acid (1%)",
    "Coptis Japonica Root Extract",
    "Zinc Gluconate"
  ],
  "skinTypes": [
    "Pimple Flare-Ups",
    "Red Inflamed Blemishes",
    "Sensitive Acneic Skin",
    "Young Adults"
  ],
  "format": "Clear Purifying Micro-Foam",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Soft-Touch Tube (100ml)",
    "Airless Foaming Pump Dispenser",
    "Travel Tube (50ml)"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Pimple Clear Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you are an emerging D2C brand, a professional salon chain, or a retailer looking for private label Pimple Clear Face Wash manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.",
    "Ready to launch your own Pimple Clear Face Wash? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples."
  ]
},

  "anti-acne-face-wash": {
  "slug": "anti-acne-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Anti Acne Face Wash",
  "headline": "Anti Acne Face Wash Manufacturer",
  "tagline": "Multi-Active Clarifying & Blemish Defense Cleanser",
  "image": "/images/products/anti-acne-face-wash.jpg",
  "imageAlt": "Anti Acne Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle stands as a premier face cleanser manufacturer in India, renowned for crafting high-quality skincare solutions that cater to diverse skin needs. As the best face cleanser manufacturer, we pride ourselves on delivering innovative products that combine science and nature to create exceptional skincare experiences. With years of expertise, we have established ourselves among the top face wash manufacturers in India, ensuring our clients receive nothing but the best.",
    "As a trusted face wash third-party manufacturer, Mani Lifestyle partners with brands to provide comprehensive manufacturing services tailored to their unique requirements. Our role as a reliable face cleanser supplier ensures seamless delivery of products that meet global standards of quality and efficacy. Among our standout offerings is the salicylic acid cleanser, which is highly effective in combating acne and unclogging pores.",
    "Mani Lifestyle is committed to formulating the best facial cleanser for various skin types, including specialized options like a cleanser for oily skin to control excess oil and maintain a balanced complexion. As a leading skincare products manufacturer, we blend cutting-edge technology with high-quality ingredients to produce results-driven solutions that support skin health."
  ],
  "keyActives": [
    "Salicylic Acid (1.5%)",
    "Zinc PCA",
    "Tea Tree Oil",
    "Centella Asiatica (Cica)",
    "Niacinamide"
  ],
  "skinTypes": [
    "Active Acne & Redness",
    "Hormonal Breakouts",
    "Oily & Congested Skin",
    "Teenage Skin"
  ],
  "format": "Clear Antiseptic Gel / Foaming Cleanser",
  "pH": "pH 5.0 - 5.5",
  "packagingOptions": [
    "Soft Touch Matte Tube (100ml / 150ml)",
    "Foaming Pump Bottle with Silicone Brush",
    "Amber Bottle"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Anti Acne Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "In addition, we provide anti-acne face wash contract manufacturing services for those seeking a reliable face wash manufacturing partner to produce their skincare products. At Mani Lifestyle, we understand the importance of delivering products that align with your brand’s identity and customer expectations. Our commitment to quality, innovation, and customer satisfaction makes us the ideal choice for all your acne face wash manufacturing needs. Whether you require private label face wash or a third-party face wash manufacturing facility, we are here to help you succeed in the competitive skincare market."
  ]
},

  "oil-control-face-wash": {
  "slug": "oil-control-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Oil Control Face Wash",
  "headline": "Oil Control Face Wash Manufacturer",
  "tagline": "Zinc PCA & Green Tea Sebum-Balancing Gel",
  "image": "/images/products/salicylic-acid-face-wash.jpg",
  "imageAlt": "Oil Control Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a trusted Oil Control Face Wash Manufacturer in India that delivers skin-loving formulations with proven clinical results? At Mani Lifestyle, we specialize in crafting high-quality, custom Oil Control Face Wash solutions for brands worldwide. Whether you're launching a new skincare line or upgrading your existing catalog, our expertise in private label cosmetic manufacturing and OEM formulation makes us your ideal partner.",
    "Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our Oil Control Face Wash is engineered to address specific skin concerns while maintaining skin-identical pH balance. As a custom skincare product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and lather profile to customized fragrance notes.",
    "With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant."
  ],
  "keyActives": [
    "Zinc PCA",
    "Green Tea Extract",
    "Niacinamide (3%)",
    "Witch Hazel Extract"
  ],
  "skinTypes": [
    "Greasy T-Zone & Cheeks",
    "Enlarged Open Pores",
    "Summer & Humid Weather",
    "Male Dermal Skin"
  ],
  "format": "Oil-Absorbing Mattifying Gel",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Matte Stand-Up Tube (100ml / 150ml)",
    "Pump Dispenser Bottle",
    "Flip-Top Tube"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Oil Control Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you are an emerging D2C brand, a professional salon chain, or a retailer looking for private label Oil Control Face Wash manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.",
    "Ready to launch your own Oil Control Face Wash? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples."
  ]
},

  "pimple-face-wash": {
  "slug": "pimple-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Pimple Face Wash",
  "headline": "Pimple Face Wash Manufacturer",
  "tagline": "Antiseptic Active Blemish Rapid Defense Wash",
  "image": "/images/products/anti-acne-face-wash.jpg",
  "imageAlt": "Pimple Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a trusted Pimple Face Wash Manufacturer in India that delivers skin-loving formulations with proven clinical results? At Mani Lifestyle, we specialize in crafting high-quality, custom Pimple Face Wash solutions for brands worldwide. Whether you're launching a new skincare line or upgrading your existing catalog, our expertise in private label cosmetic manufacturing and OEM formulation makes us your ideal partner.",
    "Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our Pimple Face Wash is engineered to address specific skin concerns while maintaining skin-identical pH balance. As a custom skincare product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and lather profile to customized fragrance notes.",
    "With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant."
  ],
  "keyActives": [
    "Clove Extract",
    "Neem Leaf Extract",
    "Sulfur Derivative",
    "Camphor & Menthol"
  ],
  "skinTypes": [
    "Active Cystic Blemishes",
    "Painful Pustules",
    "Bacterial Folliculitis",
    "Oily Skin"
  ],
  "format": "Antiseptic Foam Cleanser",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Lami Tube (100ml)",
    "Pump Bottle",
    "Silicone Applicator Tube"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Pimple Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you are an emerging D2C brand, a professional salon chain, or a retailer looking for private label Pimple Face Wash manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.",
    "Ready to launch your own Pimple Face Wash? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples."
  ]
},

  "vitamin-c-face-wash": {
  "slug": "vitamin-c-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Vitamin C Face Wash",
  "headline": "Vitamin C Face Wash Manufacturer",
  "tagline": "Radiance Awakening & Anti-Dullness Cleanser",
  "image": "/images/products/vitamin-c-face-wash.png",
  "imageAlt": "Vitamin C Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for the best Vitamin C Face Wash Manufacturer? Mani Lifestyle is your trusted partner. As a leading Vitamin C Face Wash Manufacturer in India, we specialize in creating high-quality, effective skincare products that cater to various skin types. Our Vitamin C Facial Cleanser is formulated with natural and organic ingredients, ensuring a gentle yet powerful cleansing experience.",
    "At Mani Lifestyle, we take pride in being a premier Skin Care Product Manufacturer, offering a range of innovative solutions. Our Natural Vitamin C Face Wash is perfect for those seeking a chemical-free option, while our Organic Vitamin C Face Wash provides an eco-friendly choice.",
    "Our Vitamin C Brightening Cleanser is designed to rejuvenate and illuminate your skin, making it ideal for daily use. We also offer specialized formulations like the Vitamin C Face Wash for Sensitive Skin, ensuring everyone can enjoy the benefits of our products."
  ],
  "keyActives": [
    "3-O-Ethyl Ascorbic Acid (Stable Vitamin C)",
    "Kakadu Plum Extract",
    "Orange Peel Oil",
    "Niacinamide (2%)"
  ],
  "skinTypes": [
    "Dull & Uneven Complexion",
    "Sun-Damaged & Tanned Skin",
    "Pigmentation Prone",
    "All Skin Types"
  ],
  "format": "Luminous Golden Gel / Citrus Whipped Foam",
  "pH": "pH 5.2 - 5.5",
  "packagingOptions": [
    "Amber / Opaque Tube (UV Protected)",
    "Aero-Foam Pump with Silicone Bristles",
    "Clear PET Dispenser"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Vitamin C Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "As a top Face Wash Manufacturer, we adhere to the highest standards of quality and safety. Partner with Mani Lifestyle to bring the best Vitamin C face wash to your customers. Trust us for exceptional skincare solutions that deliver visible results.",
    "Mani Lifestyle is your trusted partner. As a leading Private Label Face Wash Manufacturer, we specialize in producing high-quality Vitamin C face wash products that cater to diverse skin care needs. Our expertise as Vitamin C Face Wash Suppliers ensures that you receive top-notch products with proven efficacy."
  ]
},

  "ubtan-face-wash": {
  "slug": "ubtan-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Ubtan Face Wash",
  "headline": "Ubtan Face Wash Manufacturer",
  "tagline": "Traditional Kesar Haldi & Chickpea Glow Cleanser",
  "image": "/images/products/ubtan-face-wash.jpg",
  "imageAlt": "Ubtan Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a trusted Ubtan Face Wash Manufacturer in India that delivers skin-loving formulations with proven clinical results? At Mani Lifestyle, we specialize in crafting high-quality, custom Ubtan Face Wash solutions for brands worldwide. Whether you're launching a new skincare line or upgrading your existing catalog, our expertise in private label cosmetic manufacturing and OEM formulation makes us your ideal partner.",
    "Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our Ubtan Face Wash is engineered to address specific skin concerns while maintaining skin-identical pH balance. As a custom skincare product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and lather profile to customized fragrance notes.",
    "With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant."
  ],
  "keyActives": [
    "Kashmir Saffron (Kesar) Extract",
    "Wild Turmeric (Kasturi Haldi)",
    "Sandalwood Hydrosol",
    "Sweet Almond Oil"
  ],
  "skinTypes": [
    "Sun Tanned Skin",
    "Uneven & Pigmented Skin",
    "Bridal & Pre-Event Glow",
    "Dull Complexions"
  ],
  "format": "Golden Yellow Cream Gel with Micro-Glow Granules",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Warm Golden Lami Tube (100ml / 150ml)",
    "Foaming Pump Bottle with Silicone Massager",
    "Luxury Jar"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Ubtan Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you are an emerging D2C brand, a professional salon chain, or a retailer looking for private label Ubtan Face Wash manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.",
    "Ready to launch your own Ubtan Face Wash? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples."
  ]
},

  "skin-whitening-face-wash": {
  "slug": "skin-whitening-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Skin Whitening Face Wash",
  "headline": "Skin Whitening Face Wash Manufacturer",
  "tagline": "Alpha Arbutin & Kojic Acid Dermal Brightening Emulsion",
  "image": "/images/products/vitamin-c-face-wash.png",
  "imageAlt": "Skin Whitening Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a trusted Skin Whitening Face Wash Manufacturer in India that delivers skin-loving formulations with proven clinical results? At Mani Lifestyle, we specialize in crafting high-quality, custom Skin Whitening Face Wash solutions for brands worldwide. Whether you're launching a new skincare line or upgrading your existing catalog, our expertise in private label cosmetic manufacturing and OEM formulation makes us your ideal partner.",
    "Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our Skin Whitening Face Wash is engineered to address specific skin concerns while maintaining skin-identical pH balance. As a custom skincare product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and lather profile to customized fragrance notes.",
    "With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant."
  ],
  "keyActives": [
    "Alpha Arbutin (1%)",
    "Kojic Acid Dipalmitate",
    "Glutathione",
    "Licorice (Glycyrrhiza Glabra) Extract"
  ],
  "skinTypes": [
    "Hyperpigmentation & Melasma",
    "Sun Tanned Skin",
    "Dark Blemish Marks",
    "Uneven Skin Tone"
  ],
  "format": "Milky Brightening Emulsion / Pearlescent Gel",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Glossy White Tube with Metallic Gold Cap",
    "Pump Bottle (150ml)",
    "Monocarton Boxed Tube"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Skin Whitening Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you are an emerging D2C brand, a professional salon chain, or a retailer looking for private label Skin Whitening Face Wash manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.",
    "Ready to launch your own Skin Whitening Face Wash? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples."
  ]
},

  "lemon-face-wash": {
  "slug": "lemon-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Lemon Face Wash",
  "headline": "Lemon Face Wash Manufacturer",
  "tagline": "Natural Citrus AHA Morning Radiance Wash",
  "image": "/images/products/lemon-face-wash.png",
  "imageAlt": "Lemon Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a reliable Lemon Face Wash Manufacturer in India that delivers high-quality, skin-safe formulations under your brand name? At Mani Lifestyle, we specialize in private label lemon face wash, offering custom formulations enriched with lemon extract, Vitamin C, and natural herbs — designed to cleanse, brighten, and rejuvenate skin. Whether you’re launching a skincare startup or expanding your product range, we are your go-to third-party cosmetic manufacturer for lemon-based facial cleansers.",
    "We manufacture a wide variety of lemon face washes tailored for all skin types, including lemon face wash for oily skin, lemon face wash for dry skin, and lemon foaming face wash. Every product is thoughtfully formulated to remove excess oil, fight acne, and promote radiant skin, all while maintaining skin hydration. Our formulations combine the power of natural lemon extract, Vitamin C, and herbal ingredients like aloe vera and neem to offer deep yet gentle cleansing.",
    "With over a decade of experience as a face wash contract manufacturer, Mani Lifestyle is trusted by over 100+ beauty brands in India and globally. We are GMP, ISO, and FDA-certified, ensuring your products are manufactured under the highest quality and safety standards. From ayurvedic lemon face wash to clean and clear lemon purifying face wash, we bring your product ideas to life — right from concept to market-ready packaging."
  ],
  "keyActives": [
    "Natural Lemon (Citrus Limon) Peel Extract",
    "Ascorbic Acid Bioflavonoids",
    "Citric Acid (Mild AHA)",
    "Aloe Barbadensis"
  ],
  "skinTypes": [
    "Oily & Greasy Skin",
    "Dull & Tired Complexions",
    "Morning Wake-Up Skin",
    "All Skin Types"
  ],
  "format": "Zesty Translucent Lemon Gel / Refreshing Foam",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Bright Citrus Yellow Tube (100ml / 150ml)",
    "Foaming Pump Bottle",
    "Clear Dispenser"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Lemon Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "As a leading skincare product manufacturer, we provide custom formulation, bulk production, branding, and eco-friendly packaging solutions. Whether you’re looking for a Vitamin C lemon face wash, an herbal lemon facial cleanser, or a sulfate-free lemon foaming cleanser, we deliver tailored solutions that meet your brand’s vision and market demand.",
    "We help you build your brand with fully customized private label lemon face wash formulations and packaging."
  ]
},

  "turmeric-face-wash": {
  "slug": "turmeric-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Turmeric Face Wash",
  "headline": "Turmeric Face Wash Manufacturer",
  "tagline": "Wild Kasturi Haldi Dermal Brightening Cleanser",
  "image": "/images/products/Turmeric-Face-Wash.jpg",
  "imageAlt": "Turmeric Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Capitalize on the booming demand for natural skincare with Mani Lifestyle, your expert partner for private label turmeric face wash. We specialize in creating high-performance, market-ready formulations that allow your brand to shine. As one of the top face wash manufacturers in India, we provide end-to-end solutions to bring your product vision to life.",
    "As a dedicated face wash third-party manufacturer, we offer seamless collaboration for brands of all sizes. Our private labeling service empowers you to launch a premium turmeric face wash without the complexities of in-house production. We manage the formulation, manufacturing, and quality control, so you can focus on building your brand.",
    "Our turmeric face wash is formulated to deliver the potent, natural benefits of this ancient spice. It helps to brighten skin tone, reduce inflammation, and fight acne-causing bacteria. By partnering with a leading skincare products manufacturer, you ensure your customers receive a product that is not only effective but also safe and of the highest quality."
  ],
  "keyActives": [
    "Wild Kasturi Turmeric (Curcuma Aromatica)",
    "Curcuminoids",
    "Saffron Flower Extract",
    "Aloe Vera Juice"
  ],
  "skinTypes": [
    "Hyperpigmented Skin",
    "Blemish Scars",
    "Sensitive Reactive Skin",
    "Daily Glow Seeking Skin"
  ],
  "format": "Golden Botanical Gel Cleanser",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Amber Lami Tube (100ml / 150ml)",
    "Clear Pump Dispenser",
    "Stand-Up Tube"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Turmeric Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Our private label capabilities make us the premier choice for businesses looking to create a unique identity in the skincare market. As a private label facial cleanser specialist, we offer extensive customization options. From adjusting the concentration of active ingredients to selecting the perfect fragrance and texture, we tailor every aspect of the product to your specifications.",
    "Harnessing the power of nature, we excel as an organic and herbal face cleanser manufacturer. Our turmeric face wash is crafted with high-purity curcumin extract, known for its powerful antioxidant and anti-inflammatory properties. This key ingredient helps purify pores, soothe the skin, and promote a naturally radiant and even-toned complexion."
  ]
},

  "gold-face-wash": {
  "slug": "gold-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Gold Face Wash",
  "headline": "Gold Face Wash Manufacturer",
  "tagline": "24K Colloidal Gold Luxury Salon Radiance Gel",
  "image": "/images/products/gold-face-wash.jpg",
  "imageAlt": "Gold Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a trusted Gold Face Wash Manufacturer in India that delivers skin-loving formulations with proven clinical results? At Mani Lifestyle, we specialize in crafting high-quality, custom Gold Face Wash solutions for brands worldwide. Whether you're launching a new skincare line or upgrading your existing catalog, our expertise in private label cosmetic manufacturing and OEM formulation makes us your ideal partner.",
    "Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our Gold Face Wash is engineered to address specific skin concerns while maintaining skin-identical pH balance. As a custom skincare product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and lather profile to customized fragrance notes.",
    "With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant."
  ],
  "keyActives": [
    "Colloidal Gold Nano-Particles (24K)",
    "Swiss Apple Stem Cells",
    "Marine Collagen Peptides",
    "Hyaluronic Acid"
  ],
  "skinTypes": [
    "Mature & Aging Complexions",
    "Pre-Party Radiant Glow",
    "Salon Spa Care",
    "Dull Skin"
  ],
  "format": "Opulent Metallic Shimmering Gold Gel",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Metallic Mirror Gold Tube (100ml / 150ml)",
    "Luxury Heavy-Wall Pump Bottle",
    "Embossed Monocarton"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Gold Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you are an emerging D2C brand, a professional salon chain, or a retailer looking for private label Gold Face Wash manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.",
    "Ready to launch your own Gold Face Wash? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples."
  ]
},

  "fairness-face-wash": {
  "slug": "fairness-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Fairness Face Wash",
  "headline": "Fairness Face Wash Manufacturer",
  "tagline": "Niacinamide & Mulberry Milky Tone-Enhancing Wash",
  "image": "/images/products/vitamin-e-face-wash.png",
  "imageAlt": "Fairness Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a trusted Fairness Face Wash Manufacturer in India that delivers skin-loving formulations with proven clinical results? At Mani Lifestyle, we specialize in crafting high-quality, custom Fairness Face Wash solutions for brands worldwide. Whether you're launching a new skincare line or upgrading your existing catalog, our expertise in private label cosmetic manufacturing and OEM formulation makes us your ideal partner.",
    "Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our Fairness Face Wash is engineered to address specific skin concerns while maintaining skin-identical pH balance. As a custom skincare product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and lather profile to customized fragrance notes.",
    "With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant."
  ],
  "keyActives": [
    "Niacinamide (3%)",
    "Mulberry Root Extract",
    "Bearberry Extract",
    "Milk Protein Peptides"
  ],
  "skinTypes": [
    "Dull Complexions",
    "Daily Sun Exposure",
    "Uneven Dermal Tone",
    "All Skin Types"
  ],
  "format": "Velvety Milky Face Wash Cream",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Pearlescent White Tube (100ml / 150ml)",
    "Flip-Cap Stand-Up Tube",
    "Pump Bottle"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Fairness Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you are an emerging D2C brand, a professional salon chain, or a retailer looking for private label Fairness Face Wash manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.",
    "Ready to launch your own Fairness Face Wash? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples."
  ]
},

  "aloe-vera-face-wash": {
  "slug": "aloe-vera-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Aloe Vera Face Wash",
  "headline": "Aloe Vera Face Wash Manufacturer",
  "tagline": "99% Pure Organic Hydrosol Soothing Cleanser",
  "image": "/images/products/aloe-vera-face-wash.jpg",
  "imageAlt": "Aloe Vera Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "As one of the best Aloe Vera Face Wash manufacturers in India, our expertise lies in custom formulations for Aloe Vera Face Cleanser, Foaming Face Wash, and Moisturizing Facial Cleanser. We tailor each formula to meet specific skin types—dry, oily, sensitive, and acne-prone skin—as well as desired benefits like skin whitening and hydration. Our R&D team ensures your product is both effective and market-ready.",
    "As a trusted face wash third-party manufacturer, Mani Lifestyle partners with brands to provide comprehensive manufacturing services tailored to their unique requirements. Our role as a reliable face cleanser supplier ensures seamless delivery of products that meet global standards of quality and efficacy.",
    "Mani Lifestyle is committed to formulating the best facial cleanser for various skin types, including specialized options for oily and sensitive skin. As a leading skincare products manufacturer, we blend cutting-edge technology with high-quality ingredients to produce results-driven solutions that support skin health."
  ],
  "keyActives": [
    "Organic Aloe Barbadensis Leaf Juice",
    "Cucumber Fruit Extract",
    "Pro-Vitamin B5",
    "Vegetable Glycerin"
  ],
  "skinTypes": [
    "Sensitive & Easily Irritated Skin",
    "Sunburned & Dehydrated Complexions",
    "Daily Normal Skin",
    "Post-Procedure Skin"
  ],
  "format": "Clear Hydrating Gel / Mild Gentle Foam",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Clear Stand-Up Tube (100ml / 120ml)",
    "Flip-Top Bottle",
    "Foaming Pump Bottle"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Aloe Vera Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Mani Lifestyle offers end-to-end private label aloe vera face wash manufacturing, ideal for startups, D2C brands, or retailers wanting to create a unique skincare line. Choose from our ready-to-market base formulas or work with our R&D team to develop a signature aloe-based product that reflects your brand values.",
    "We specialize in targeted skincare formulations:"
  ]
},

  "vitamin-e-face-wash": {
  "slug": "vitamin-e-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Vitamin E Face Wash",
  "headline": "Vitamin E Face Wash Manufacturer",
  "tagline": "Antioxidant Moisture Replenishing Daily Cleanser",
  "image": "/images/products/vitamin-e-face-wash.png",
  "imageAlt": "Vitamin E Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a Vitamin E Face Wash Manufacturer in India that delivers skin-loving formulations with proven results? At Mani Lifestyle, we specialize in crafting high-quality, custom Vitamin E face wash solutions for brands worldwide. Whether you’re launching a new skincare line or upgrading your existing range, our expertise in private label Vitamin E face wash and OEM manufacturing makes us your ideal partner.",
    "Vitamin E is celebrated for its antioxidant properties and ability to support skin repair, hydration, and protection against environmental stressors. As a custom skincare product manufacturer, we tailor each Vitamin E face wash formulation to your brand’s unique needs—be it for oily, dry, or sensitive skin. From gentle facial cleansers to Vitamin E foaming face washes, we ensure every product combines efficacy with safety.",
    "With over a decade of experience in cosmetic product manufacturing, Mani Lifestyle stands out as one of the best Vitamin E face wash manufacturers in India. Our advanced R&D lab, GMP-certified facilities, and strict quality control protocols enable us to create premium, private label face wash products that align with global skincare trends and regulatory standards."
  ],
  "keyActives": [
    "Tocopheryl Acetate (Vitamin E)",
    "D-Panthenol (Pro-Vitamin B5)",
    "Aloe Barbadensis Leaf Juice",
    "Plant Glycerin"
  ],
  "skinTypes": [
    "Dry & Flaky Skin",
    "Normal Skin",
    "Sensitive Complexions",
    "Mature Skin"
  ],
  "format": "Moisture Replenishing Creamy Gel / Micro-Foam",
  "pH": "pH 5.5 (Skin Identical Balance)",
  "packagingOptions": [
    "Lami Tube (50ml / 100ml / 150ml)",
    "Airless Foaming Pump Dispenser",
    "Flip-Top Stand-Up Tube"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Vitamin E Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you’re a D2C skincare brand or a retailer looking for private label face wash manufacturers in India, we help you scale with confidence. From Vitamin E-enriched cleansers to complete skincare solutions, our full-spectrum services include product development, design, filling, labeling, and packaging.",
    "Ready to create your own Vitamin E face wash that customers will love? Partner with Mani Lifestyle—your trusted Vitamin E skincare manufacturer in India."
  ]
},

  "hydrating-face-wash": {
  "slug": "hydrating-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Hydrating Face Wash",
  "headline": "Hydrating Face Wash Manufacturer",
  "tagline": "Multi-Molecular Hyaluronic Acid Moisture Burst Wash",
  "image": "/images/products/Hydrating-Face-Wash.jpg",
  "imageAlt": "Hydrating Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle is a premier Hydrating Face Wash Manufacturer in India, dedicated to creating gentle, moisture-rich cleansers for brands that prioritize skin health. We specialize in formulating private label face washes that cleanse effectively without stripping the skin's natural barrier, making us a top choice for brands targeting customers with dry, sensitive, or dehydrated skin.",
    "Our hydrating facial cleansers are infused with powerful humectants like Hyaluronic Acid, Glycerin, and Aloe Vera. As an expert third-party cosmetic manufacturer, we craft custom formulas that lock in moisture, leaving the skin feeling soft, supple, and refreshed. We develop products that are perfect for daily use, ensuring a comfortable and non-drying cleansing experience.",
    "With our state-of-the-art, GMP-certified facility, we guarantee that every batch of our hydrating face wash meets the highest standards of quality and safety. Partner with us to create a product line that offers deep, lasting hydration and helps your customers achieve a healthy, radiant complexion."
  ],
  "keyActives": [
    "Multi-Molecular Hyaluronic Acid (Low & High MW)",
    "Ceramide Complex (NP, AP, EOP)",
    "Plant Squalane",
    "Glycerin"
  ],
  "skinTypes": [
    "Dehydrated & Parched Skin",
    "Dry, Tight Complexions",
    "Winter & Air-Conditioned Skin",
    "Sensitive Barrier"
  ],
  "format": "Milky Water-Burst Emulsion / Velvety Hydrating Cream Gel",
  "pH": "pH 5.5 (Skin Identical)",
  "packagingOptions": [
    "Minimalist White Matte Tube (100ml / 150ml)",
    "Airless Pump Dispenser",
    "Pastel PET Dispenser"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Hydrating Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Elevate your skincare line with Mani Lifestyle’s custom private label services. We offer a seamless, end-to-end solution for your hydrating face wash, from concept development and formulation to premium packaging and branding. Our team of R&D experts works closely with you to create a unique product that aligns perfectly with your brand's identity.",
    "As a leading face wash contract manufacturer, we are committed to using high-quality, skin-safe ingredients. Our hydrating formulas can be tailored to be sulfate-free, paraben-free, and fragrance-free, catering to the growing demand for clean and gentle skincare. We provide flexible MOQs to support businesses of all sizes, from innovative startups to established brands."
  ]
},

  "natural-face-wash": {
  "slug": "natural-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Natural Face Wash",
  "headline": "Natural Face Wash Manufacturer",
  "tagline": "Pure Plant-Based Gentle Botanical Cleanser",
  "image": "/images/products/herbal-natural-face-wash.png",
  "imageAlt": "Natural Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle stands as a premier face cleanser manufacturer in India, renowned for crafting high-quality skincare solutions that cater to diverse skin needs. As the best face cleanser manufacturer, we pride ourselves on delivering innovative products that combine science and nature to create exceptional skincare experiences. With years of expertise, we have established ourselves among the top face wash manufacturers in India, ensuring our clients receive nothing but the best.",
    "As a trusted face wash third-party manufacturer, Mani Lifestyle partners with brands to provide comprehensive manufacturing services tailored to their unique requirements. Our role as a reliable face cleanser supplier ensures seamless delivery of products that meet global standards of quality and efficacy.",
    "Mani Lifestyle is committed to formulating the best facial cleanser for various skin types, including specialized options like a cleanser for oily skin to control excess oil and maintain a balanced complexion. For those with sensitive skin, our gentle cleanser provides soothing care while delivering a thorough cleanse. As a leading skincare products manufacturer, we blend cutting-edge technology with high-quality ingredients to produce results-driven solutions that support skin health."
  ],
  "keyActives": [
    "Soapnut (Reetha) Extract",
    "Shikakai Botanical Surfactants",
    "Rosewater Hydrosol",
    "Aloe Vera Juice"
  ],
  "skinTypes": [
    "Daily Family Use",
    "Chemical-Sensitive Complexions",
    "Normal to Dry Skin",
    "Eco-Conscious Users"
  ],
  "format": "100% Plant-Derived Cleansing Gel",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Eco-Friendly PCR Tube (100ml / 150ml)",
    "Clear Pump Bottle",
    "Biodegradable Packaging"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Natural Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Our private-label capabilities make us the ideal choice for businesses seeking a private label facial cleanser or a reliable third-party face cleanser manufacturer. By collaborating with Mani Lifestyle, brands can access custom formulations and packaging options that reflect their identity and meet market demands. As a private label face wash manufacturer, we offer a diverse product range to cater to every niche.",
    "Whether you are looking for a custom face cleanser manufacturer to create unique formulations or a white label face cleanser manufacturer to streamline your product launch, Mani Lifestyle has the expertise and resources to deliver. We are also known for our eco-conscious approach, making us a trusted natural face cleanser manufacturer, offering products free from harmful chemicals. For those seeking organic and herbal solutions, we excel as an organic face cleanser manufacturer and herbal face cleanser manufacturer, ensuring that our products align with the growing demand for clean beauty."
  ]
},

  "natural-face-cleanser": {
  "slug": "natural-face-cleanser",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Natural Face Cleanser",
  "headline": "Natural Face Cleanser Manufacturer",
  "tagline": "Hypoallergenic Botanical Barrier Milk Cleanser",
  "image": "/images/products/herbal-natural-face-wash.png",
  "imageAlt": "Natural Face Cleanser Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a trusted Natural Face Cleanser Manufacturer in India that delivers skin-loving formulations with proven clinical results? At Mani Lifestyle, we specialize in crafting high-quality, custom Natural Face Cleanser solutions for brands worldwide. Whether you're launching a new skincare line or upgrading your existing catalog, our expertise in private label cosmetic manufacturing and OEM formulation makes us your ideal partner.",
    "Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our Natural Face Cleanser is engineered to address specific skin concerns while maintaining skin-identical pH balance. As a custom skincare product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and lather profile to customized fragrance notes.",
    "With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant."
  ],
  "keyActives": [
    "Chamomile Flower Extract",
    "Oat Kernel Milk",
    "Jojoba Seed Oil",
    "Vegetable Glycerin"
  ],
  "skinTypes": [
    "Compromised Skin Barrier",
    "Eczema & Dermatitis Prone",
    "Dry Skin",
    "Baby & Sensitive Care"
  ],
  "format": "Ultra-Mild Non-Foaming Cleansing Milk",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Apothecary Amber Glass / PET Pump Bottle (200ml)",
    "Matte Tube",
    "Disc-Top Bottle"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Natural Face Cleanser for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you are an emerging D2C brand, a professional salon chain, or a retailer looking for private label Natural Face Cleanser manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.",
    "Ready to launch your own Natural Face Cleanser? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples."
  ]
},

  "organic-face-wash": {
  "slug": "organic-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Organic Face Wash",
  "headline": "Organic Face Wash Manufacturer",
  "tagline": "Certified Bio-Botanical Eco-Conscious Gel",
  "image": "/images/products/herbal-natural-face-wash.png",
  "imageAlt": "Organic Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a trusted Organic Face Wash Manufacturer in India that delivers skin-loving formulations with proven clinical results? At Mani Lifestyle, we specialize in crafting high-quality, custom Organic Face Wash solutions for brands worldwide. Whether you're launching a new skincare line or upgrading your existing catalog, our expertise in private label cosmetic manufacturing and OEM formulation makes us your ideal partner.",
    "Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our Organic Face Wash is engineered to address specific skin concerns while maintaining skin-identical pH balance. As a custom skincare product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and lather profile to customized fragrance notes.",
    "With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant."
  ],
  "keyActives": [
    "Certified Organic Aloe Vera",
    "Green Tea Hydrosol",
    "Lavender Water",
    "Organic Calendula"
  ],
  "skinTypes": [
    "Eco & Organic Beauty Consumers",
    "Sensitive Complexions",
    "Clean-Label Enthusiasts",
    "All Skin Types"
  ],
  "format": "ECOCERT-Compliant Botanical Foaming Gel",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Sugar-Cane Bioplastic Tube (100ml)",
    "PCR Recycled PET Pump Bottle",
    "FSC-Certified Carton"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Organic Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you are an emerging D2C brand, a professional salon chain, or a retailer looking for private label Organic Face Wash manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.",
    "Ready to launch your own Organic Face Wash? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples."
  ]
},

  "paraben-free-face-wash": {
  "slug": "paraben-free-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Paraben Free Face Wash",
  "headline": "Paraben Free Face Wash Manufacturer",
  "tagline": "Clean Chemistry Hypoallergenic Sensitive Wash",
  "image": "/images/products/herbal-natural-face-wash.png",
  "imageAlt": "Paraben Free Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a trusted Paraben Free Face Wash Manufacturer in India that delivers skin-loving formulations with proven clinical results? At Mani Lifestyle, we specialize in crafting high-quality, custom Paraben Free Face Wash solutions for brands worldwide. Whether you're launching a new skincare line or upgrading your existing catalog, our expertise in private label cosmetic manufacturing and OEM formulation makes us your ideal partner.",
    "Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our Paraben Free Face Wash is engineered to address specific skin concerns while maintaining skin-identical pH balance. As a custom skincare product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and lather profile to customized fragrance notes.",
    "With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant."
  ],
  "keyActives": [
    "Phenoxyethanol-Free Botanical Preservative",
    "Sodium Cocoyl Glycinate",
    "Allantoin",
    "Pro-Vitamin B5"
  ],
  "skinTypes": [
    "Reactive Skin",
    "Allergy-Prone Dermal Layers",
    "Post-Dermatology Care",
    "Normal Skin"
  ],
  "format": "Clean Chemistry Hypoallergenic Wash",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Minimalist White Medical-Grade Tube (100ml / 150ml)",
    "Airless Pump Dispenser",
    "Sterile Tube"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Paraben Free Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you are an emerging D2C brand, a professional salon chain, or a retailer looking for private label Paraben Free Face Wash manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.",
    "Ready to launch your own Paraben Free Face Wash? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples."
  ]
},

  "face-cleanser": {
  "slug": "face-cleanser",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Face Cleanser",
  "headline": "Face Cleanser Manufacturer",
  "tagline": "Classic Non-Stripping Everyday Facial Emulsion",
  "image": "/images/products/herbal-natural-face-wash.png",
  "imageAlt": "Face Cleanser Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a trusted Face Cleanser Manufacturer in India that delivers skin-loving formulations with proven clinical results? At Mani Lifestyle, we specialize in crafting high-quality, custom Face Cleanser solutions for brands worldwide. Whether you're launching a new skincare line or upgrading your existing catalog, our expertise in private label cosmetic manufacturing and OEM formulation makes us your ideal partner.",
    "Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our Face Cleanser is engineered to address specific skin concerns while maintaining skin-identical pH balance. As a custom skincare product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and lather profile to customized fragrance notes.",
    "With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant."
  ],
  "keyActives": [
    "Decyl Glucoside",
    "Sweet Almond Oil",
    "Cucumber Extract",
    "Vitamin E Acetate"
  ],
  "skinTypes": [
    "Normal to Dry Complexions",
    "Daily Makeup Wearers",
    "Sensitive Skin",
    "All Ages"
  ],
  "format": "Gentle Facial Cleansing Emulsion",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Classic Oval Bottle with Pump (150ml / 200ml)",
    "Soft Tube with Flip Top",
    "Foaming Bottle"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Face Cleanser for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you are an emerging D2C brand, a professional salon chain, or a retailer looking for private label Face Cleanser manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.",
    "Ready to launch your own Face Cleanser? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples."
  ]
},

  "arabica-coffee-face-wash": {
  "slug": "arabica-coffee-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Arabica Coffee Face Wash",
  "headline": "Arabica Coffee Face Wash Manufacturer",
  "tagline": "Antioxidant Micro-Ground Coffee Energy Cleanser",
  "image": "/images/products/Coffee-Face-Wash.jpg",
  "imageAlt": "Arabica Coffee Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Awaken your brand's potential with Mani Lifestyle, a leading Coffee Face Wash Manufacturer in India. We specialize in creating invigorating, high-performance coffee-based cleansers that exfoliate, energize, and rejuvenate the skin. Our expertise in private label and third-party manufacturing makes us the ideal partner for brands looking to tap into the popular coffee skincare trend.",
    "Our coffee face washes are formulated with premium coffee extracts, known for their rich antioxidant and anti-inflammatory properties. As a dedicated skincare product manufacturer, we develop custom formulas that can target specific concerns, such as dullness, tan removal, and gentle exfoliation, making our products suitable for all skin types.",
    "Whether you need a Coffee Foaming Face Wash or a creamy Coffee Facial Cleanser, our state-of-the-art, GMP-certified facility ensures every product is crafted to the highest standards of quality and safety. Partner with us to create a product that offers a truly refreshing and aromatic cleansing experience for your customers."
  ],
  "keyActives": [
    "Pure Roasted Arabica Coffee Extract",
    "Natural Caffeine (1%)",
    "Aloe Vera Juice",
    "Pro-Vitamin B5"
  ],
  "skinTypes": [
    "Tired, Puffy Morning Skin",
    "Sun-Tanned & Weathered Complexions",
    "Oily to Combination Skin",
    "Unisex Daily Use"
  ],
  "format": "Rich Amber Gel with Coffee Micro-Grit / Caramel Cloud Foam",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Coffee Brown Soft-Touch Tube (100ml / 150ml)",
    "Foaming Pump Dispenser",
    "Amber Bottle"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Arabica Coffee Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Mani Lifestyle offers comprehensive private label services for your brand's coffee face wash line. We provide a complete end-to-end solution, from developing a unique custom formulation that aligns with your brand’s vision to sourcing premium packaging and designing eye-catching labels. Our goal is to make your product launch seamless and successful.",
    "As an experienced contract manufacturer, we understand the needs of both emerging startups and established brands. We offer flexible MOQs (Minimum Order Quantities) and a reliable supply chain to help you scale your business. Our expertise extends to creating natural and organic coffee face washes, ensuring your products meet the growing demand for clean and sustainable beauty."
  ]
},

  "coffee-face-wash": {
  "slug": "coffee-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Arabica Coffee Face Wash",
  "headline": "Arabica Coffee Face Wash Manufacturer",
  "tagline": "Antioxidant Micro-Ground Coffee Energy Cleanser",
  "image": "/images/products/Coffee-Face-Wash.jpg",
  "imageAlt": "Arabica Coffee Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Awaken your brand's potential with Mani Lifestyle, a leading Coffee Face Wash Manufacturer in India. We specialize in creating invigorating, high-performance coffee-based cleansers that exfoliate, energize, and rejuvenate the skin. Our expertise in private label and third-party manufacturing makes us the ideal partner for brands looking to tap into the popular coffee skincare trend.",
    "Our coffee face washes are formulated with premium coffee extracts, known for their rich antioxidant and anti-inflammatory properties. As a dedicated skincare product manufacturer, we develop custom formulas that can target specific concerns, such as dullness, tan removal, and gentle exfoliation, making our products suitable for all skin types.",
    "Whether you need a Coffee Foaming Face Wash or a creamy Coffee Facial Cleanser, our state-of-the-art, GMP-certified facility ensures every product is crafted to the highest standards of quality and safety. Partner with us to create a product that offers a truly refreshing and aromatic cleansing experience for your customers."
  ],
  "keyActives": [
    "Pure Roasted Arabica Coffee Extract",
    "Natural Caffeine (1%)",
    "Aloe Vera Juice",
    "Pro-Vitamin B5"
  ],
  "skinTypes": [
    "Tired, Puffy Morning Skin",
    "Sun-Tanned & Weathered Complexions",
    "Oily to Combination Skin",
    "Unisex Daily Use"
  ],
  "format": "Rich Amber Gel with Coffee Micro-Grit / Caramel Cloud Foam",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Coffee Brown Soft-Touch Tube (100ml / 150ml)",
    "Foaming Pump Dispenser",
    "Amber Bottle"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Arabica Coffee Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Mani Lifestyle offers comprehensive private label services for your brand's coffee face wash line. We provide a complete end-to-end solution, from developing a unique custom formulation that aligns with your brand’s vision to sourcing premium packaging and designing eye-catching labels. Our goal is to make your product launch seamless and successful.",
    "As an experienced contract manufacturer, we understand the needs of both emerging startups and established brands. We offer flexible MOQs (Minimum Order Quantities) and a reliable supply chain to help you scale your business. Our expertise extends to creating natural and organic coffee face washes, ensuring your products meet the growing demand for clean and sustainable beauty."
  ]
},

  "charcoal-face-wash": {
  "slug": "charcoal-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Charcoal Face Wash",
  "headline": "Charcoal Face Wash Manufacturer",
  "tagline": "Activated Bamboo Charcoal Deep Pore Magnet Wash",
  "image": "/images/products/charcoal-face-wash.jpg",
  "imageAlt": "Charcoal Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "At manilifestyle, we specialize in producing high-quality charcoal face washes that cater to diverse skin needs. As a leading Herbal Charcoal Face Wash Manufacturer in India, we are committed to delivering products that combine the detoxifying power of activated charcoal with natural and ayurvedic ingredients. Our offerings include a wide range of charcoal face washes, from organic formulas to products tailored specifically for men and women.",
    "Our charcoal face washes are crafted with precision, using the best natural and herbal ingredients. Charcoal is renowned for its ability to deeply cleanse the skin, remove impurities, and provide a refreshed, glowing complexion. Whether you are looking for a Natural Charcoal Face Wash Manufacturer or an Activated Charcoal Face Wash Manufacturer, manilifestyle is your go-to partner for premium skincare solutions.",
    "We understand that every skin type is unique, and that’s why we offer a range of products tailored to specific needs. Our Charcoal Face Wash for Oily Skin is formulated to control excess oil and reduce acne, while our Charcoal Face Wash for Women is gentle enough for sensitive skin but effective in deep cleansing. For those looking for an invigorating cleanse, our Charcoal Foaming Face Wash provides a rich, lathering experience that leaves the skin feeling soft and supple."
  ],
  "keyActives": [
    "Micronized Activated Bamboo Charcoal",
    "Salicylic Acid (1%)",
    "Menthol",
    "Kaolin Clay"
  ],
  "skinTypes": [
    "Pollution-Exposed Urban Skin",
    "Oily & Blackhead-Prone",
    "Men's Thick Dermal Skin",
    "Enlarged Pores"
  ],
  "format": "Jet Black Shimmering Gel / Rich Detox Foam",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Matte Black Tube (100ml / 150ml)",
    "Black Foaming Pump Dispenser",
    "Stand-Up Tube with Flip-Top"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Charcoal Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "As a trusted Private Label Charcoal Face Wash Manufacturer, we offer a variety of products that can be customized to meet your brand’s specific requirements. Our product lineup includes:",
    "HCP Wellness isn’t just a manufacturer; we’re a partner in your brand’s success. As experienced Cosmetic Contract Manufacturers and Charcoal Face Wash Third Party Manufacturers, we provide end-to-end solutions, from product formulation to packaging. We also specialize in producing other types of face washes, including Neem Face Wash, Herbal Face Wash, Vitamin C Face Wash, and more."
  ]
},

  "green-tea-face-wash": {
  "slug": "green-tea-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Green Tea Face Wash",
  "headline": "Green Tea Face Wash Manufacturer",
  "tagline": "EGCG Polyphenol Antioxidant Detox Cleanser",
  "image": "/images/products/Green-Tea-Face-Wash.jpg",
  "imageAlt": "Green Tea Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle is a premier Green Tea Face Wash Manufacturer in India, specializing in antioxidant-rich cleansers that purify, soothe, and protect the skin. As a trusted third-party cosmetic manufacturer, we create custom formulations for brands that want to offer their customers the calming and clarifying benefits of green tea.",
    "Our green tea face washes are expertly formulated to cater to various skin types, particularly oily, combination, and acne-prone skin. As a top skincare product manufacturer, we utilize high-quality green tea extracts to help control excess oil, reduce inflammation, and fight free radical damage, leaving the skin feeling fresh and balanced.",
    "Whether you need a gentle Green Tea Foaming Cleanser or a targeted Green Tea Face Wash for pimples, our GMP-certified facility ensures every product meets the highest standards of quality. Partner with us to develop a private label face wash that stands out for its natural efficacy and soothing properties."
  ],
  "keyActives": [
    "Camellia Sinensis (Green Tea) Leaf Extract",
    "EGCG Bioflavonoids",
    "Niacinamide (Vitamin B3)",
    "Zinc PCA"
  ],
  "skinTypes": [
    "Oily & Congested Skin",
    "Active Inflamed Acne",
    "Pollution-Exposed Skin",
    "Combination T-Zone"
  ],
  "format": "Translucent Mint Green Gel / Light Herbal Foam",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Clear Sage Green Tube (100ml / 150ml)",
    "Foaming Pump Bottle",
    "Minimalist Pump Bottle"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Green Tea Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Unlock the potential of natural skincare with Mani Lifestyle's private label services. We offer complete, end-to-end solutions for your Green Tea Face Wash line, from developing a unique formula to designing appealing, market-ready packaging. Our team of experts is dedicated to bringing your brand’s vision to life with products that are both effective and safe.",
    "As a leading face wash contract manufacturer, we are committed to using clean and natural ingredients. Our green tea formulations can be customized to be paraben-free, sulfate-free, and cruelty-free, aligning with the growing consumer demand for sustainable and ethical beauty products. We offer flexible MOQs, making it easy for both startups and established brands to innovate."
  ]
},

  "exfoliating-face-wash": {
  "slug": "exfoliating-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Exfoliating Face Wash",
  "headline": "Exfoliating Face Wash Manufacturer",
  "tagline": "Dual Action Enzymatic & Biodegradable Micro-Buff Cleanser",
  "image": "/images/products/Exfoliating-Face-Wash.jpg",
  "imageAlt": "Exfoliating Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Reveal brighter, smoother skin with Mani Lifestyle, a leading Exfoliating Face Wash Manufacturer in India. We specialize in developing advanced cleansers that combine gentle yet effective exfoliants to remove dead skin cells, unclog pores, and improve skin texture. Our expertise in private label and third-party manufacturing makes us the perfect partner for brands seeking high-performance skincare.",
    "Our exfoliating face washes are formulated with a variety of proven ingredients, including chemical exfoliants like AHAs (Alpha-Hydroxy Acids) and BHAs (Beta-Hydroxy Acids), as well as natural physical exfoliants like walnut shell, apricot seeds, and jojoba beads. As a custom skincare product manufacturer, we create balanced formulas that brighten the complexion without stripping the skin's natural moisture.",
    "Whether your brand needs a daily gentle scrub or a powerful chemical exfoliating cleanser, our GMP-certified facility ensures every product is crafted with precision and care. We help you create a face wash that delivers a polished, radiant look, making it a must-have in any skincare routine."
  ],
  "keyActives": [
    "Biodegradable Jojoba Esters / Cellulose Beads",
    "Papaya & Pineapple Enzymes (Papain & Bromelain)",
    "Glycolic Acid (AHA)",
    "Aloe Vera"
  ],
  "skinTypes": [
    "Rough & Flaky Skin",
    "Dull & Clogged Complexions",
    "Keratin Build-Up",
    "Uneven Texture"
  ],
  "format": "Refreshing Gel with Gentle Suspended Micro-Beads",
  "pH": "pH 5.0 - 5.5",
  "packagingOptions": [
    "Clear / Frosted Stand-Up Tube (100ml / 150ml)",
    "Flip-Top Tube",
    "Luxury Dispenser"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Exfoliating Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Mani Lifestyle provides comprehensive contract manufacturing services for your brand's exfoliating face wash line. Our team works with you to develop a unique product that aligns with your brand’s philosophy, whether you focus on natural, clinical, or ayurvedic skincare. We handle the entire process, from formulation and testing to packaging and branding.",
    "We are a trusted third-party face wash manufacturer for a reason. Our commitment to quality means we source only the finest ingredients to create products that are safe, effective, and compliant with all regulatory standards. We offer flexible MOQs to support both new and established brands, ensuring you can bring your vision to market efficiently."
  ]
},

  "scrub-face-wash": {
  "slug": "scrub-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Scrub Face Wash",
  "headline": "Scrub Face Wash Manufacturer",
  "tagline": "Dual Cleansing Cream Scrub with Botanical Micro-Grit",
  "image": "/images/products/Scrub-Face-Wash.jpg",
  "imageAlt": "Scrub Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle is a premier Scrub Face Wash Manufacturer in India, creating innovative cleansers that combine daily washing with gentle exfoliation. Our expertise in third-party cosmetic manufacturing allows us to develop products that polish away dead skin cells, revealing a smoother, brighter, and more radiant complexion for your customers.",
    "We formulate our scrub face washes with high-quality natural exfoliants like walnut shell, apricot, and coffee grounds, as well as gentle chemical exfoliants for a dual-action effect. As a trusted private label partner, we can create custom formulations tailored to specific skin types, from oily and acne-prone to dry and sensitive, ensuring effective results without irritation.",
    "Our GMP-certified facility and commitment to quality make us a leading face wash manufacturer in India. We help brands develop unique products, such as charcoal scrubs for deep cleansing or hydrating scrubs for a nourishing polish, ensuring your product line stands out in a competitive market."
  ],
  "keyActives": [
    "Finely Milled Walnut Shell Powder / Volcanic Pumice",
    "Tea Tree Extract",
    "Salicylic Acid (0.5%)",
    "Vitamin E"
  ],
  "skinTypes": [
    "Stubborn Blackheads",
    "Congested Rough Pores",
    "Men's Grooming",
    "Keratinized Skin"
  ],
  "format": "Rich Creamy Scrub Wash with Exfoliating Grit",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Robust Stand-Up Tube with Flip Top (100g / 150g)",
    "Wide-Mouth Jar",
    "Matte Dispenser"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Scrub Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Launch your brand with a high-impact product through Mani Lifestyle's private label services. We offer a complete, end-to-end solution for your scrub face wash line, managing everything from custom formulation and R&D to sourcing premium, eco-friendly packaging and designing captivating labels.",
    "As a seasoned contract manufacturer, we understand the importance of quality and consistency. We create products that are free from harsh chemicals like parabens and sulfates, aligning with the clean beauty movement. Our flexible MOQs are designed to support both startups and established brands, allowing you to bring your innovative ideas to market with a reliable partner by your side."
  ]
},

  "deep-clean-facial-cleanser": {
  "slug": "deep-clean-facial-cleanser",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Deep Clean Facial Cleanser",
  "headline": "Deep Clean Facial Cleanser Manufacturer",
  "tagline": "Intense Follicular Impurity & Micro-Dust Extraction Wash",
  "image": "/images/products/charcoal-face-wash.jpg",
  "imageAlt": "Deep Clean Facial Cleanser Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a trusted Deep Clean Facial Cleanser Manufacturer in India that delivers skin-loving formulations with proven clinical results? At Mani Lifestyle, we specialize in crafting high-quality, custom Deep Clean Facial Cleanser solutions for brands worldwide. Whether you're launching a new skincare line or upgrading your existing catalog, our expertise in private label cosmetic manufacturing and OEM formulation makes us your ideal partner.",
    "Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our Deep Clean Facial Cleanser is engineered to address specific skin concerns while maintaining skin-identical pH balance. As a custom skincare product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and lather profile to customized fragrance notes.",
    "With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant."
  ],
  "keyActives": [
    "Activated Micro-Carbon",
    "Witch Hazel Distillate",
    "Zinc Lactate",
    "Salicylic Acid (1%)"
  ],
  "skinTypes": [
    "Smog & Metro Commuters",
    "Heavy Makeup Wearers",
    "Sebum-Heavy Pores",
    "Industrial Workers"
  ],
  "format": "Penetrating Follicular Foam Cleanser",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Deep Blue / Charcoal Tube (100ml / 150ml)",
    "Foaming Pump with Brush",
    "Bottle with Pump"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Deep Clean Facial Cleanser for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you are an emerging D2C brand, a professional salon chain, or a retailer looking for private label Deep Clean Facial Cleanser manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.",
    "Ready to launch your own Deep Clean Facial Cleanser? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples."
  ]
},

  "ayurvedic-face-wash": {
  "slug": "ayurvedic-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Ayurvedic Face Wash",
  "headline": "Ayurvedic Face Wash Manufacturer",
  "tagline": "Authentic Triphala & Manjistha Dosha-Balancing Wash",
  "image": "/images/products/herbal-face-wash.png",
  "imageAlt": "Ayurvedic Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a trusted Ayurvedic Face Wash Manufacturer in India that delivers skin-loving formulations with proven clinical results? At Mani Lifestyle, we specialize in crafting high-quality, custom Ayurvedic Face Wash solutions for brands worldwide. Whether you're launching a new skincare line or upgrading your existing catalog, our expertise in private label cosmetic manufacturing and OEM formulation makes us your ideal partner.",
    "Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our Ayurvedic Face Wash is engineered to address specific skin concerns while maintaining skin-identical pH balance. As a custom skincare product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and lather profile to customized fragrance notes.",
    "With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant."
  ],
  "keyActives": [
    "Triphala Decoction (Amalaki, Bibhitaki, Haritaki)",
    "Lodhra Bark Extract",
    "Manjistha",
    "Khadira"
  ],
  "skinTypes": [
    "Tridoshic Imbalance",
    "Prone to Pigmentation & Heat Pits",
    "Ayurvedic Connoisseurs",
    "All Skin Types"
  ],
  "format": "Classical Decocted Herbal Gel",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Warm Herbal Terracotta Tube (100ml / 150ml)",
    "Pump Dispenser",
    "Traditional Cap Bottle"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Ayurvedic Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you are an emerging D2C brand, a professional salon chain, or a retailer looking for private label Ayurvedic Face Wash manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.",
    "Ready to launch your own Ayurvedic Face Wash? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples."
  ]
},

  "herbal-face-wash": {
  "slug": "herbal-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Herbal Face Wash",
  "headline": "Herbal Face Wash Manufacturer",
  "tagline": "Centella, Neem & Tulsi Soothing Herbal Gel",
  "image": "/images/products/herbal-face-wash.png",
  "imageAlt": "Herbal Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle stands out as a premier herbal face wash manufacturer in India, committed to delivering exceptional quality skincare solutions. Our extensive range includes ayurvedic herbal face wash, designed to cater to various skin types and concerns.",
    "Ayurvedic Herbal Face Wash by Mani Lifestyle harnesses the power of traditional herbal ingredients, blending them with modern manufacturing techniques. Whether you’re looking for a herbal face wash for dry skin or a solution for herbal face wash for glowing skin, we provide formulations that meet your skincare needs.",
    "For those seeking targeted treatments, our herbal face wash for pimples and face wash for oily skin are expertly crafted to address specific concerns, providing a gentle yet effective cleansing experience. We also offer specialized options such as herbal face wash for men and herbal face wash for women, ensuring that each product is tailored to individual skin types and preferences."
  ],
  "keyActives": [
    "Centella Asiatica (Gotu Kola)",
    "Neem Extract",
    "Tulsi Leaf Hydrosol",
    "Turmeric Root"
  ],
  "skinTypes": [
    "Stressed & Reactive Skin",
    "Blemish-Prone Skin",
    "Daily Herbal Cleansing",
    "Normal to Oily"
  ],
  "format": "Emerald Herbal Gel / Cloud Micro-Foam",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Sage Green Translucent Tube (100ml / 150ml)",
    "Pump Dispenser",
    "Silicone Brush Foamer"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Herbal Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Mani Lifestyle stands out as a premier herbal face wash manufacturer in India, committed to delivering exceptional quality skincare solutions. Our extensive range includes ayurvedic herbal face wash, designed to cater to various skin types and concerns.",
    "We also offer innovative products like charcoal face wash, ideal for deep cleansing and detoxifying the skin. Our dedication to being among the leading natural skincare manufacturers means we continually strive to provide the best in herbal and organic skincare solutions."
  ]
},

  "strawberry-face-wash": {
  "slug": "strawberry-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Strawberry Face Wash",
  "headline": "Strawberry Face Wash Manufacturer",
  "tagline": "Enzymatic Wild Berry Soft-Glow Hydrating Wash",
  "image": "/images/products/strawberry-face-wash.jpg",
  "imageAlt": "Strawberry Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a trusted Strawberry Face Wash Manufacturer in India that delivers skin-loving formulations with proven clinical results? At Mani Lifestyle, we specialize in crafting high-quality, custom Strawberry Face Wash solutions for brands worldwide. Whether you're launching a new skincare line or upgrading your existing catalog, our expertise in private label cosmetic manufacturing and OEM formulation makes us your ideal partner.",
    "Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our Strawberry Face Wash is engineered to address specific skin concerns while maintaining skin-identical pH balance. As a custom skincare product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and lather profile to customized fragrance notes.",
    "With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant."
  ],
  "keyActives": [
    "Wild Strawberry (Fragaria Vesca) Fruit Extract",
    "Ellagic Acid Antioxidants",
    "Natural Fruit AHA",
    "Glycerin"
  ],
  "skinTypes": [
    "Dry to Normal Skin",
    "Young Adults & Teens",
    "Dull & Dehydrated Skin",
    "Delicate Complexions"
  ],
  "format": "Velvety Strawberry Pink Gel with Soft Enzymatic Beads",
  "pH": "pH 5.5",
  "packagingOptions": [
    "Soft Blush Pink Tube (100ml / 150ml)",
    "Foaming Pump Bottle",
    "Clear Squeeze Bottle"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Strawberry Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you are an emerging D2C brand, a professional salon chain, or a retailer looking for private label Strawberry Face Wash manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.",
    "Ready to launch your own Strawberry Face Wash? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples."
  ]
},

  "fruit-face-wash": {
  "slug": "fruit-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Fruit Face Wash",
  "headline": "Fruit Face Wash Manufacturer",
  "tagline": "Multi-Fruit AHA Botanical Peeling & Glow Cleanser",
  "image": "/images/products/fruit-face-wash.jpg",
  "imageAlt": "Fruit Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a trusted Fruit Face Wash Manufacturer in India that delivers skin-loving formulations with proven clinical results? At Mani Lifestyle, we specialize in crafting high-quality, custom Fruit Face Wash solutions for brands worldwide. Whether you're launching a new skincare line or upgrading your existing catalog, our expertise in private label cosmetic manufacturing and OEM formulation makes us your ideal partner.",
    "Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our Fruit Face Wash is engineered to address specific skin concerns while maintaining skin-identical pH balance. As a custom skincare product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and lather profile to customized fragrance notes.",
    "With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant."
  ],
  "keyActives": [
    "Multi-Fruit AHA Complex (Bilberry, Sugar Cane, Orange, Lemon, Sugar Maple)",
    "Papaya Enzyme",
    "Pomegranate Extract",
    "Vitamin C"
  ],
  "skinTypes": [
    "Dull & Lackluster Complexions",
    "Mild Surface Texture",
    "All Skin Types",
    "Daily Morning Refresh"
  ],
  "format": "Vibrant Citrus Fruit Gel / Airy Fruit Cloud Foam",
  "pH": "pH 5.2 - 5.5",
  "packagingOptions": [
    "Bright Botanical Fruit Tube (100ml / 150ml)",
    "Clear Foaming Pump Dispenser",
    "Flip-Cap Tube"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Fruit Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you are an emerging D2C brand, a professional salon chain, or a retailer looking for private label Fruit Face Wash manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.",
    "Ready to launch your own Fruit Face Wash? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples."
  ]
},

  "foaming-face-wash": {
  "slug": "foaming-face-wash",
  "categorySlug": "cleansers-toners",
  "categoryTitle": "Face Wash",
  "name": "Foaming Face Wash",
  "headline": "Foaming Face Wash Manufacturer",
  "tagline": "Instant Cloud Micro-Bubble Pump Dispenser Cleanser",
  "image": "/images/products/Hydrating-Face-Wash.jpg",
  "imageAlt": "Foaming Face Wash Product Tube and Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Looking for a trusted Foaming Face Wash Manufacturer in India that delivers skin-loving formulations with proven clinical results? At Mani Lifestyle, we specialize in crafting high-quality, custom Foaming Face Wash solutions for brands worldwide. Whether you're launching a new skincare line or upgrading your existing catalog, our expertise in private label cosmetic manufacturing and OEM formulation makes us your ideal partner.",
    "Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our Foaming Face Wash is engineered to address specific skin concerns while maintaining skin-identical pH balance. As a custom skincare product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and lather profile to customized fragrance notes.",
    "With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant."
  ],
  "keyActives": [
    "Sodium Lauroyl Sarcosinate (Ultra-Gentle Amino Surfactant)",
    "Hyaluronic Acid",
    "Aloe Vera Juice",
    "Pro-Vitamin B5"
  ],
  "skinTypes": [
    "All Skin Types",
    "Sensitive & Fragile Skin",
    "Quick Morning Cleansing",
    "Post-Workout Care"
  ],
  "format": "Instant Self-Foaming Rich Micro-Bubble Cloud",
  "pH": "pH 5.5",
  "packagingOptions": [
    "150ml Aero-Pump Foaming Bottle with Built-in Soft Silicone Face Brush",
    "Standard Foaming Pump",
    "Refill Pouch"
  ],
  "whyChoosePoints": [
    {
      "title": "Custom Formulations",
      "description": "Tailored to your brand's skin type focus—Foaming Face Wash for oily skin, dry skin, or sensitive skin variants with customized botanical extracts and clinical actives."
    },
    {
      "title": "Private Label & OEM Expertise",
      "description": "Trusted third-party cosmetic manufacturer in Ahmedabad, India for emerging D2C brands, dermatologist clinics, and established salons across the globe."
    },
    {
      "title": "Premium Skin-Safe Ingredients",
      "description": "Sulfate-free and paraben-free formulation options available using gentle, skin-barrier-friendly surfactants and certified botanical extracts."
    },
    {
      "title": "GMP, ISO 22716, and FDA Certified",
      "description": "Manufactured in Class 100K cleanrooms adhering to ISO 22716:2007 and WHO-GMP protocols with strict batch-to-batch HPLC and microbiological testing."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Startup-friendly low minimum order quantities and rapid production cycles to help beauty entrepreneurs launch and scale without excessive inventory holding."
    }
  ],
  "expandHeadline": "Expand Your Skincare Line with Confidence",
  "expandParagraphs": [
    "Whether you are an emerging D2C brand, a professional salon chain, or a retailer looking for private label Foaming Face Wash manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.",
    "Ready to launch your own Foaming Face Wash? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples."
  ]
},

  "shampoo": {
  "slug": "shampoo",
  "categorySlug": "hair-care",
  "categoryTitle": "Hair Care",
  "name": "Shampoo",
  "headline": "Private Label Shampoo Manufacturer",
  "tagline": "Sulfate-Free Amino Acid, Keratin & Botanical Scalp Cleansing Shampoo",
  "cleanroomBadge": "Class 100K Cleanroom Compounding",
  "moqBadge": "MOQ Starting 500 Units",
  "image": "/images/range/arch-uniform-hair-care.png",
  "imageAlt": "Private Label Shampoo Bottle Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "At Mani Lifestyle, we are a trusted Private Label Shampoo Manufacturer in India, formulating salon-grade and clinical hair cleansers tailored for D2C brands, trichology clinics, and retail haircare lines.",
    "Our R&D bench develops mild, sulfate-free amino-acid and glucoside surfactant matrices enriched with Hydrolyzed Keratin, Biotin, Onion Black Seed, Rosemary, and Pro-Vitamin B5 to gently purify the scalp without stripping natural lipids.",
    "Whether you are launching an anti-hair fall shampoo, an anti-dandruff scalp therapy, or a color-safe keratin smoothing cleanser, our Ahmedabad facility handles custom fragrance, viscosity profiling, and compliant packaging."
  ],
  "keyActives": [
    "Hydrolyzed Keratin & Silk Peptides",
    "Biotin (Vitamin B7) & Niacinamide",
    "Pro-Vitamin B5 (D-Panthenol)",
    "Rosemary, Bhringraj & Argan Extracts"
  ],
  "skinTypes": [
    "Dry & Frizz-Prone Hair",
    "Thinning & Hair-Fall Scalp",
    "Oily & Dandruff-Prone Scalp",
    "Color & Keratin Treated Hair"
  ],
  "format": "Sulfate-Free Pearlescent or Clear Gel Cleanser",
  "pH": "pH 5.2 - 5.6 (Scalp Friendly)",
  "packagingOptions": [
    "200ml / 300ml / 500ml Pump Bottles",
    "Flip-Top Cylindrical PET & HDPE Bottles",
    "Salon Backbar 1000ml Dispenser Bottles",
    "Custom Metallic & Matte Label Finishes"
  ],
  "whyChoosePoints": [
    {
      "title": "Zero Harsh Sulfates & Silicones",
      "description": "Mild coconut-derived and amino surfactants that generate rich, creamy micro-foam while protecting scalp barrier lipids."
    },
    {
      "title": "Targeted Hair Concerns",
      "description": "Customizable active blends for anti-hair fall, dandruff control (Piroctone Olamine / Tea Tree), volume boost, or post-keratin maintenance."
    },
    {
      "title": "ISO 22716 & WHO-GMP Manufacturing",
      "description": "Compounded under strict hygiene controls in Ahmedabad with viscosity, pH, and stability verification."
    },
    {
      "title": "Startup-Friendly 500 MOQ",
      "description": "Flexible minimum order quantities and rapid sample turnaround to launch your custom shampoo SKU quickly."
    }
  ],
  "expandHeadline": "Launch Your Signature Hair Care Shampoo Line",
  "expandParagraphs": [
    "Mani Lifestyle delivers end-to-end Indian OEM and private label shampoo manufacturing with customizable fragrances, pearlized or crystal-clear textures, and retail-ready packaging.",
    "Contact our Ahmedabad formulation team to request pilot bench samples tailored to your haircare brief."
  ]
},

  "conditioner": {
  "slug": "conditioner",
  "categorySlug": "hair-care",
  "categoryTitle": "Hair Care",
  "name": "Conditioner",
  "headline": "Private Label Hair Conditioner Manufacturer",
  "tagline": "Silicone-Free Moisture-Lock Argan, Shea & Silk Protein Conditioner",
  "cleanroomBadge": "Class 100K Cleanroom Compounding",
  "moqBadge": "MOQ Starting 500 Units",
  "image": "/images/range/arch-uniform-hair-care.png",
  "imageAlt": "Private Label Hair Conditioner Packaging - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle manufactures rich, detangling private label hair conditioners formulated to seal hair cuticles, repair thermal and UV damage, and leave strands effortlessly smooth without heavy build-up.",
    "Our conditioning emulsions pair cationic plant-derived conditioning agents with Moroccan Argan Oil, Cold-Pressed Shea Butter, Hydrolyzed Wheat & Silk Proteins, and Ceramide complexes for intense slip and mirror shine.",
    "Available in rinse-off daily conditioners, deep protein repair conditioners, and curly-hair co-wash formulas crafted in our WHO-GMP facility in Ahmedabad."
  ],
  "keyActives": [
    "Cold-Pressed Moroccan Argan Oil",
    "Hydrolyzed Silk & Wheat Protein",
    "Raw Shea Butter & Squalane",
    "D-Panthenol & Vitamin E Acetate"
  ],
  "skinTypes": [
    "Frizzy & Unruly Strands",
    "Dry, Brittle & Split Ends",
    "Curly & Coily Hair Patterns",
    "Chemically & Heat Damaged Hair"
  ],
  "format": "Velvet Cationic Emulsion Cream",
  "pH": "pH 4.2 - 4.8 (Cuticle Sealing)",
  "packagingOptions": [
    "150ml / 200ml Inverted Squeeze Tubes",
    "250ml / 300ml Luxury Pump Bottles",
    "Matte Frosted Jars for Deep Conditioners",
    "Custom Foil & Silk-Screen Branding"
  ],
  "whyChoosePoints": [
    {
      "title": "Acidic Cuticle-Sealing pH",
      "description": "Balanced at pH 4.2-4.8 to flatten raised hair cuticles, locking in hydration and amplifying natural light reflection."
    },
    {
      "title": "Weightless Detangling Slip",
      "description": "Silicone-free bio-ester alternatives deliver effortless wet-combing without weighing down fine or medium hair."
    },
    {
      "title": "Bespoke Sensory & Aroma Profiles",
      "description": "Coordinated fragrance notes matching your companion shampoo and hair mist line."
    },
    {
      "title": "Low MOQ & Fast Turnaround",
      "description": "Start with 500 units per SKU with full stability documentation and packaging support."
    }
  ],
  "expandHeadline": "Complete Your Hair Care Trio With Precision Conditioning",
  "expandParagraphs": [
    "Pair your shampoo launch with a matched botanical or keratin conditioner manufactured in Ahmedabad to international quality standards.",
    "Request a custom conditioning sample formulated to your target viscosity and slip profile."
  ]
},

  "hair-mist": {
  "slug": "hair-mist",
  "categorySlug": "hair-care",
  "categoryTitle": "Hair Care",
  "name": "Hair Mist",
  "headline": "Private Label Hair Mist Manufacturer",
  "tagline": "Weightless Hydration, Thermal Defense & Fine Botanical Scent Hair Mist",
  "cleanroomBadge": "Class 100K Cleanroom Compounding",
  "moqBadge": "MOQ Starting 500 Units",
  "image": "/images/range/arch-uniform-hair-care.png",
  "imageAlt": "Private Label Hair Mist Spray Bottle - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle formulates ultra-fine, alcohol-free private label hair mists engineered to refresh scalp and strands on the go, tame flyaways, and shield hair against heat styling and urban pollution.",
    "Infused with Rose Hydrosol, Pro-Vitamin B5, Aloe Vera Distillate, Silk Amino Acids, and UV-protectant plant peptides, our hair mists impart silky softness and long-lasting fine fragrance without drying alcohol.",
    "Compounded in sterile Ahmedabad cleanrooms with micro-emulsification clarity for effortless fine-mist atomization."
  ],
  "keyActives": [
    "Pro-Vitamin B5 (Panthenol)",
    "Damask Rose & Botanical Hydrosols",
    "Hydrolyzed Silk Amino Acids",
    "UV-Shield Plant Peptides & Aloe"
  ],
  "skinTypes": [
    "All Hair Types & Textures",
    "Post-Styling Frizz Control",
    "Fine Hair Needing Weightless Shine",
    "Daily Perfume & Freshness Mist"
  ],
  "format": "Alcohol-Free Micro-Atomized Leave-In Mist",
  "pH": "pH 4.8 - 5.3",
  "packagingOptions": [
    "50ml / 100ml Fine-Mist Atomizer Glass Bottles",
    "Travel Pocket Sprays (30ml - 50ml)",
    "Frosted PET Mist Pumps with Overcaps",
    "Custom Metallic Collar Atomizers"
  ],
  "whyChoosePoints": [
    {
      "title": "Zero Drying Alcohol",
      "description": "Gentle hydrosol and micro-emulsion carriers leave strands hydrated and fragrant without dehydrating hair cuticles."
    },
    {
      "title": "Multi-Benefit Leave-In Shield",
      "description": "Combines anti-frizz conditioning, static reduction, and fine fragrance longevity in a single lightweight spray."
    },
    {
      "title": "Ultra-Fine Non-Drip Atomization",
      "description": "Carefully calibrated viscosity ensures even cloud dispersion without wetting or flattening styled hair."
    },
    {
      "title": "Ready for 500-Unit Brand Launches",
      "description": "End-to-end Indian OEM support from scent development to bottle decoration and regulatory labeling."
    }
  ],
  "expandHeadline": "Elevate Your Hair Care Collection With Luxury Leave-In Mists",
  "expandParagraphs": [
    "Complete your Hair Care range alongside Shampoo and Conditioner with high-margin aromatic and thermal-defense hair mists.",
    "Get in touch with our Ahmedabad lab for custom fragrance mist prototypes."
  ]
},

  "body-shower": {
  "slug": "body-shower",
  "categorySlug": "body-care",
  "categoryTitle": "Body Care",
  "name": "Body Shower",
  "headline": "Private Label Body Shower Gel Manufacturer",
  "tagline": "pH 5.5 Amino-Hydrating Aromatherapy Body Wash & Shower Gel",
  "cleanroomBadge": "Class 100K Cleanroom Compounding",
  "moqBadge": "MOQ Starting 500 Units",
  "image": "/images/range/arch-uniform-body-care.png",
  "imageAlt": "Private Label Body Shower Gel Bottle - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle is a specialized Private Label Body Shower Gel Manufacturer in Ahmedabad, crafting crystal-clear botanical shower gels, creamy moisturizing body washes, and gentle exfoliating shower cleansers.",
    "Formulated with mild, sulfate-free glucosides, Glycerin, Niacinamide, and skin-soothing Aloe Vera & Essential Oils, our body washes produce dense, velvety lather that cleanses thoroughly while keeping skin supple.",
    "We tailor sensory profiles across energizing citrus, calming French lavender, woody oud, and clinical AHA/BHA body acne shower washes with flexible startup MOQs."
  ],
  "keyActives": [
    "Sodium Cocoyl Glutamate & Coco-Glucoside",
    "Niacinamide & Pro-Vitamin B5",
    "Botanical Glycerine & Aloe Barbadensis",
    "Pure Essential Oil Aroma Blends"
  ],
  "skinTypes": [
    "Dry & Sensitive Body Skin",
    "Daily Refresh & Spa Bath Care",
    "Back-Acne & Rough Texture (Optional BHA)",
    "All Skin Profiles"
  ],
  "format": "Sulfate-Free Suspended Gel or Creamy Wash",
  "pH": "pH 5.3 - 5.7",
  "packagingOptions": [
    "250ml / 300ml / 500ml Pump Dispenser Bottles",
    "200ml Flip-Top Soft-Touch Bottles",
    "Suspended Botanical Bead Clear Bottles",
    "Custom Waterproof Wrap & Screen Print"
  ],
  "whyChoosePoints": [
    {
      "title": "Non-Drying pH 5.5 Matrix",
      "description": "Protects the acid mantle after every shower, eliminating tight, chalky post-wash dryness."
    },
    {
      "title": "Luxury Aromatherapy & Clinical Options",
      "description": "Develop spa-inspired essential oil blends or targeted niacinamide/salicylic body washes under one roof."
    },
    {
      "title": "Rich Foam & Crystal Clarity",
      "description": "Expert surfactant balance gives generous lather and stable suspension for jojoba beads or herbal extracts."
    },
    {
      "title": "WHO-GMP & ISO 22716 Certified",
      "description": "Batch-tested for viscosity, microbiological safety, and fragrance stability."
    }
  ],
  "expandHeadline": "Build a Bestselling Bath & Body Line With Mani Lifestyle",
  "expandParagraphs": [
    "Whether targeting D2C luxury bath wellness or everyday retail body care, our Ahmedabad campus develops standout shower formulations.",
    "Request sample kits for creamy, gel, or exfoliating body shower variants today."
  ]
},

  "body-lotion": {
  "slug": "body-lotion",
  "categorySlug": "body-care",
  "categoryTitle": "Body Care",
  "name": "Body Lotion",
  "headline": "Private Label Body Lotion Manufacturer",
  "tagline": "48-Hour Whipped Shea Butter, Ceramide & Niacinamide Hydrating Body Lotion",
  "cleanroomBadge": "Class 100K Cleanroom Compounding",
  "moqBadge": "MOQ Starting 500 Units",
  "image": "/images/range/arch-uniform-body-care.png",
  "imageAlt": "Private Label Body Lotion Pump Bottle - Mani Lifestyle",
  "overviewParagraphs": [
    "At Mani Lifestyle, we formulate fast-absorbing, non-greasy Private Label Body Lotions designed specifically for humid Indian summers as well as rich winter barrier nourishment.",
    "Using homogenized emulsions of African Shea Butter, Cocoa Butter, Sweet Almond Oil, Hyaluronic Acid, and 2%-5% Niacinamide, our body lotions melt instantly into skin to smooth rough elbows, knees, and dry patches.",
    "Available in ultra-light gel-lotions, deep moisture winter milks, brightening tone-even lotions, and SPF-infused daytime body lotions."
  ],
  "keyActives": [
    "Unrefined Shea Butter & Cocoa Butter",
    "Niacinamide (Vitamin B3) 2% - 5%",
    "Cold-Pressed Sweet Almond & Jojoba Oil",
    "Multi-Weight Hyaluronic Acid & Vitamin E"
  ],
  "skinTypes": [
    "Dry, Flaky & Dehydrated Skin",
    "Normal to Combination Skin",
    "Uneven Tone & Dull Limbs",
    "All-Season Daily Body Hydration"
  ],
  "format": "Fast-Absorbing Micro-Emulsion Body Milk",
  "pH": "pH 5.2 - 5.8",
  "packagingOptions": [
    "200ml / 300ml / 400ml Lotion Pump Bottles",
    "Travel-Size 100ml Flip-Cap Tubes",
    "Matte Pastel Soft-Touch Dispensers",
    "Airless Body Emulsion Bottles"
  ],
  "whyChoosePoints": [
    {
      "title": "Zero Sticky After-Feel",
      "description": "Carefully chosen natural emollient esters deliver silky velvet skin touch without transferring oil onto clothes."
    },
    {
      "title": "Custom Active & Texture Library",
      "description": "Choose between airy gel-lotions, whipped butter milks, or ceramide barrier repair lotions tailored to your market."
    },
    {
      "title": "Tropical Climate Stability Tested",
      "description": "Validated at 45°C / 75% RH to ensure emulsions never separate during Indian logistics and storage."
    },
    {
      "title": "Low 500-Unit Startup MOQ",
      "description": "Ideal for emerging D2C body care brands, salons, and hospitality amenity programs."
    }
  ],
  "expandHeadline": "Scale Your Daily Body Care Range With Confidence",
  "expandParagraphs": [
    "Partner with Mani Lifestyle in Ahmedabad for bespoke body lotions crafted with clean actives, long-lasting fragrances, and premium pump packaging.",
    "Connect with our technical team for custom lotion bench prototypes."
  ]
},

  "slimming-cream": {
  "slug": "slimming-cream",
  "categorySlug": "body-care",
  "categoryTitle": "Body Care",
  "name": "Slimming Cream",
  "headline": "Private Label Slimming & Contouring Cream Manufacturer",
  "tagline": "Thermogenic Caffeine, L-Carnitine & Botanical Contouring Body Cream",
  "cleanroomBadge": "Class 100K Cleanroom Compounding",
  "moqBadge": "MOQ Starting 500 Units",
  "image": "/images/range/arch-uniform-body-care.png",
  "imageAlt": "Private Label Body Slimming Cream - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle develops targeted Private Label Slimming & Body Contouring Creams engineered for D2C wellness brands, aesthetic spas, and body-sculpting retail lines.",
    "Our active complex blends encapsulated Caffeine, L-Carnitine, Green Coffee Bean Extract, Ivy (Hedera Helix) Extract, and Centella Asiatica (Gotu Kola) with a gentle warming botanical activator to support microcirculation and smoother skin texture.",
    "Crafted in Ahmedabad under ISO 22716 and WHO-GMP standards with non-staining, massage-friendly glide that absorbs cleanly into waist, thigh, and arm contours."
  ],
  "keyActives": [
    "Encapsulated Caffeine & Green Coffee Extract",
    "L-Carnitine & Centella Asiatica (Gotu Kola)",
    "Hedera Helix (Ivy) & Ginger Root Extract",
    "Firming Marine Collagen & Vitamin E"
  ],
  "skinTypes": [
    "Targeted Waist, Thigh & Arm Toning",
    "Cellulite Texture Smoothing",
    "Post-Workout & Spa Contour Massage",
    "All Adult Skin Types (Patch-Tested)"
  ],
  "format": "Fast-Absorbing Massage Emulsion / Gel-Cream",
  "pH": "pH 5.3 - 5.8",
  "packagingOptions": [
    "100ml / 200ml Matte Flip-Top Tubes",
    "200g Frosted & Heavy-Base Cosmetic Jars",
    "Roller-Ball Massage Applicator Tubes",
    "Airless Body Contouring Pumps"
  ],
  "whyChoosePoints": [
    {
      "title": "Balanced Thermogenic Sensory",
      "description": "Calibrated gentle warming or cooling-menthol variants designed for comfortable daily application without harsh skin stinging."
    },
    {
      "title": "High-Glide Massage Absorption",
      "description": "Spreads smoothly for 2-3 minute lymphatic massage and dries down non-greasy under activewear."
    },
    {
      "title": "Skin-Firming Botanical Synergy",
      "description": "Pairs toning xanthines with elasticity-supporting peptides and botanicals for visibly firmer skin appearance."
    },
    {
      "title": "Indian FDCA Compliance & Low MOQ",
      "description": "Clean cosmetic-compliant INCI labeling and accessible 500-unit startup production batches."
    }
  ],
  "expandHeadline": "Launch Specialty Body Contouring Formulations",
  "expandParagraphs": [
    "Differentiate your Body Care brand with high-repeat specialty toning and slimming creams manufactured in our Ahmedabad facility.",
    "Request a custom warming or cooling-gel sample from our R&D laboratory."
  ]
},

  "bust-up-gel": {
  "slug": "bust-up-gel",
  "categorySlug": "body-care",
  "categoryTitle": "Body Care",
  "name": "Bust Up Gel",
  "headline": "Private Label Bust Firming & Lifting Gel Manufacturer",
  "tagline": "Botanical Kigelia Africana, Pueraria Mirifica & Marine Collagen Firming Gel",
  "cleanroomBadge": "Class 100K Cleanroom Compounding",
  "moqBadge": "MOQ Starting 500 Units",
  "image": "/images/range/arch-uniform-body-care.png",
  "imageAlt": "Private Label Bust Firming Gel - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle formulates specialized Private Label Bust Firming & Elasticity Gels crafted with gentle, phyto-botanical tightening actives for women's wellness and specialty body care brands.",
    "Our serum-gel suspension combines Kigelia Africana Fruit Extract, Pueraria Mirifica, Hydrolyzed Marine Collagen, Elastin Peptides, and Multi-Molecular Hyaluronic Acid to hydrate delicate skin, support firmness, and enhance natural suppleness.",
    "Developed in cleanroom suites in Ahmedabad with an ultra-light, non-sticky clear gel texture that absorbs in seconds and leaves zero residue on intimate apparel."
  ],
  "keyActives": [
    "Kigelia Africana & Pueraria Mirifica Extracts",
    "Hydrolyzed Marine Collagen & Elastin Peptides",
    "Fenugreek & Wild Yam Phyto-Extracts",
    "Triple Hyaluronic Acid & Vitamin E"
  ],
  "skinTypes": [
    "Post-Pregnancy Elasticity Care",
    "Delicate Bust & Décolletage Firming",
    "Dry & Elasticity-Depleted Skin",
    "Sensitive Skin Profiles"
  ],
  "format": "Clear Peptide Serum-Gel",
  "pH": "pH 5.2 - 5.6",
  "packagingOptions": [
    "100ml / 150ml Airless Treatment Pumps",
    "100ml Precision Nozzle Soft Tubes",
    "Frosted Glass Pump Bottles",
    "Discreet Luxury Outer Cartons"
  ],
  "whyChoosePoints": [
    {
      "title": "Phyto-Botanical Firming Complex",
      "description": "Concentrated Kigelia, collagen, and peptide actives clinically aligned to nourish and tone delicate décolletage skin."
    },
    {
      "title": "Feather-Light Zero-Residue Gel",
      "description": "Water-serum suspension absorbs cleanly within seconds with zero stickiness or oil staining."
    },
    {
      "title": "Safe, Hormone-Free Cosmetic Formula",
      "description": "100% paraben-free, sulfate-free cosmetic topical formulation tested for mildness and dermal tolerance."
    },
    {
      "title": "Confidential OEM & 500-Unit MOQ",
      "description": "Full NDA protection, custom bottle sourcing, and rapid cleanroom batch manufacturing in Ahmedabad."
    }
  ],
  "expandHeadline": "Expand Into High-Growth Women's Wellness Body Care",
  "expandParagraphs": [
    "Add high-margin targeted firming and elasticity gels to your Body Care catalog with end-to-end R&D and packaging support.",
    "Contact Mani Lifestyle to test a custom firming serum-gel prototype."
  ]
},

  "bath-body-butter": {
  "slug": "bath-body-butter",
  "categorySlug": "body-care",
  "categoryTitle": "Body Care",
  "name": "Body Butter",
  "headline": "Private Label Whipped Body Butter Manufacturer",
  "tagline": "Triple-Whipped Shea, Kokum, Cocoa & Mango Seed Intensive Lipid Soufflé",
  "cleanroomBadge": "Class 100K Cleanroom Compounding",
  "moqBadge": "MOQ Starting 500 Units",
  "image": "/images/range/arch-uniform-body-care.png",
  "imageAlt": "Private Label Body Butter Jar - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle is a specialized Private Label Body Butter Manufacturer in Ahmedabad, crafting ultra-rich whipped lipid soufflés that melt on skin contact to deliver 72-hour barrier repair without waxy heaviness.",
    "Our R&D bench blends unrefined Ghanaian Shea Butter, Indian Kokum Butter, Cocoa Butter, and Mango Seed Butter with Moroccan Argan Oil, Vitamin E, and Ceramides to rescue parched elbows, knees, heels, and winter-stressed skin.",
    "Every batch is homogenized under vacuum for a cloud-like aerated texture that holds its peak structure up to 45°C without oil separation or graininess."
  ],
  "keyActives": [
    "Unrefined Shea, Kokum & Cocoa Butters",
    "Mango Seed Butter & Moroccan Argan Oil",
    "Ceramides NP/AP & Natural Vitamin E",
    "Sweet Almond & Cold-Pressed Jojoba Esters"
  ],
  "skinTypes": [
    "Very Dry & Flaky Body Skin",
    "Winter Barrier & Cracked Heel Repair",
    "Maternity Belly & Elasticity Care",
    "Luxury Spa & Gifting Collections"
  ],
  "format": "Cloud-Whipped Anhydrous / Emulsion Butter",
  "pH": "pH 5.3 - 5.8",
  "packagingOptions": [
    "150g / 200g / 250g Frosted PET Wide-Mouth Jars",
    "200g Amber Glass Luxury Apothecary Jars",
    "Aluminum Screw-Cap Eco Tins",
    "Custom Embossed Lids & Foil-Stamped Cartons"
  ],
  "whyChoosePoints": [
    {
      "title": "Zero-Graininess Vacuum Whipping",
      "description": "Controlled cooling and high-shear vacuum homogenization prevent cocoa and shea butter crystallization."
    },
    {
      "title": "45°C Tropical Climate Stability",
      "description": "Engineered to stay creamy and cohesive during Indian summer transit without melting or weeping oil."
    },
    {
      "title": "Custom Botanical & Dessert Aromas",
      "description": "Available in Vanilla Bean, Belgian Cocoa, Rosehip, Coffee Caramel, or 100% essential-oil fragrance profiles."
    },
    {
      "title": "WHO-GMP & Low 500-Unit MOQ",
      "description": "Paraben-free, mineral-oil-free formulations ready for rapid private label bottling in Ahmedabad."
    }
  ],
  "expandHeadline": "Launch Signature Whipped Body Butters Under Your Brand",
  "expandParagraphs": [
    "Build a high-repeat winter and luxury spa staple with Mani Lifestyle's custom-whipped Kokum, Shea, and Mango body butters.",
    "Request a multi-variant butter sample kit from our Ahmedabad formulation lab."
  ]
},

  "bath-salts-powders": {
  "slug": "bath-salts-powders",
  "categorySlug": "body-care",
  "categoryTitle": "Body Care",
  "name": "Bath Salts and Powders",
  "headline": "Private Label Bath Salts & Herbal Bath Powders Manufacturer",
  "tagline": "Himalayan Pink Salt, USP Epsom Magnesium & Botanical Milk Bath Soaks",
  "cleanroomBadge": "Class 100K Cleanroom Compounding",
  "moqBadge": "MOQ Starting 500 Units",
  "image": "/images/range/arch-uniform-body-care.png",
  "imageAlt": "Private Label Bath Salts and Powders - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle manufactures Private Label Mineral Bath Salts and Botanical Bath Powders designed for luxury home spas, wellness resorts, and D2C self-care brands across India and global export markets.",
    "We combine triple-washed Himalayan Pink Salt, USP-grade Epsom Salt (Magnesium Sulfate), Dead Sea Mineral Crystals, and colloidal Oat & Coconut Milk Powders with steam-distilled Lavender, Eucalyptus, Rose, and Lemongrass essential oils.",
    "Moisture-controlled blending and desiccant-sealed packaging ensure free-flowing crystals and aromatic potency without clumping."
  ],
  "keyActives": [
    "Himalayan Pink Salt & USP Epsom Magnesium",
    "Dead Sea Mineral Crystals & Baking Soda",
    "Colloidal Oat & Coconut Milk Bath Powders",
    "Pure Lavender, Eucalyptus & Rose Essential Oils"
  ],
  "skinTypes": [
    "Fatigued Muscles & Post-Workout Recovery",
    "Foot Soak & Pedicure Salon Rituals",
    "Dry & Sensitive Skin (Milk Bath Variants)",
    "Aromatherapy Stress-Relief Baths"
  ],
  "format": "Free-Flowing Mineral Crystals & Fine Milk Powders",
  "pH": "pH 6.5 - 7.5 (Dissolved)",
  "packagingOptions": [
    "250g / 500g Stand-Up Kraft & Foil Zip Pouches",
    "300g / 500g Clear PET Jars with Wooden Scoop",
    "Single-Use 50g Spa Travel Sachets",
    "Amber Glass Apothecary Bath Salt Bottles"
  ],
  "whyChoosePoints": [
    {
      "title": "Zero-Clump Dehumidified Blending",
      "description": "Processed in humidity-controlled rooms so crystals stay crisp, dry, and free-flowing on retail shelves."
    },
    {
      "title": "Real Botanical Petals & Mineral Purity",
      "description": "Optional dried rose petals, chamomile buds, and mineral-rich clays for visually stunning jar presentation."
    },
    {
      "title": "Dual Tub & Foot-Soak Positioning",
      "description": "Formulated to dissolve rapidly in warm water for both full-body baths and salon pedicure basins."
    },
    {
      "title": "Flexible Startup MOQ from 500 Units",
      "description": "Custom fragrance intensity, crystal grain size, and private label pouch or jar packaging."
    }
  ],
  "expandHeadline": "Create a Spa-Grade Bath Salt & Powder Collection",
  "expandParagraphs": [
    "Tap into India's booming home-spa and wellness gifting market with mineral-rich bath soaks crafted in Ahmedabad.",
    "Connect with our R&D team to customize crystal blends and essential oil profiles."
  ]
},

  "shower-gel-smoothie": {
  "slug": "shower-gel-smoothie",
  "categorySlug": "body-care",
  "categoryTitle": "Body Care",
  "name": "Shower Gel & Smoothie",
  "headline": "Private Label Shower Gel & Body Smoothie Manufacturer",
  "tagline": "Creamy Oat-Milk, Fruit Enzyme & Whipped Yogurt Cushioning Shower Smoothie",
  "cleanroomBadge": "Class 100K Cleanroom Compounding",
  "moqBadge": "MOQ Starting 500 Units",
  "image": "/images/range/arch-uniform-body-care.png",
  "imageAlt": "Private Label Shower Gel and Smoothie - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle is a trend-forward Private Label Shower Smoothie & Gel Manufacturer in India, formulating indulgent, dessert-like creamy body washes that cleanse gently while cushioning skin in yogurt-soft hydration.",
    "Unlike watery body washes, our Shower Smoothies pair mild amino-acid surfactants with Colloidal Oat Milk, Strawberry & Papaya Fruit Extracts, Shea Esters, and Hyaluronic Acid for a rich, pudding-like lather.",
    "Available in both translucent botanical gel textures and opaque whipped smoothie emulsions with zero sulfates, zero parabens, and irresistible lingering fragrances."
  ],
  "keyActives": [
    "Colloidal Oat Milk & Greek Yogurt Ferment",
    "Papaya, Berry & Peach Fruit Enzymes",
    "Sodium Lauroyl Sarcosinate & Coco-Betaine",
    "Glycerin, Shea Esters & Vitamin E"
  ],
  "skinTypes": [
    "Dry & Dehydrated Body Skin",
    "Gen-Z & D2C Sensory Body Care",
    "Sensitive & Post-Shave Skin",
    "All-Season Daily Indulgence"
  ],
  "format": "Whipped Creamy Smoothie / Translucent Gel",
  "pH": "pH 5.2 - 5.6",
  "packagingOptions": [
    "250ml / 300ml Wide-Pump Pastel Bottles",
    "200ml Squeeze Tubes with Flip Cap",
    "250g Whipped Smoothie Tubs",
    "Custom Soft-Touch Matte Label Finishes"
  ],
  "whyChoosePoints": [
    {
      "title": "Distinctive Whipped Smoothie Texture",
      "description": "Thick, velvety yogurt-like viscosity stands out immediately in social-first D2C beauty unboxing."
    },
    {
      "title": "Sulfate-Free Cushioning Foam",
      "description": "Creates dense micro-foam that rinses clean without stripping natural skin lipids."
    },
    {
      "title": "Fruit, Gourmand & Floral Profiles",
      "description": "Custom-formulated in Strawberry Milkshake, Mango Sorbet, Vanilla Oat, and Peony Rose."
    },
    {
      "title": "ISO 22716 Cleanroom Quality",
      "description": "Preservative-efficacy tested and viscosity-locked for 24-36 month shelf stability."
    }
  ],
  "expandHeadline": "Stand Out With Sensory Shower Smoothies",
  "expandParagraphs": [
    "Elevate your Body Care line beyond basic gels with creamy fruit and oat-milk shower smoothies crafted in Ahmedabad.",
    "Request bench prototypes across 3-4 signature gourmand scents today."
  ]
},

  "body-hand-liquid-soaps": {
  "slug": "body-hand-liquid-soaps",
  "categorySlug": "body-care",
  "categoryTitle": "Body Care",
  "name": "Body & Hand Liquid Soaps",
  "headline": "Private Label Body & Hand Liquid Soap Manufacturer",
  "tagline": "pH-Balanced Moisturizing Botanical & Antibacterial Liquid Hand & Body Wash",
  "cleanroomBadge": "Class 100K Cleanroom Compounding",
  "moqBadge": "MOQ Starting 500 Units",
  "image": "/images/range/arch-uniform-body-care.png",
  "imageAlt": "Private Label Body and Hand Liquid Soap - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle manufactures Private Label Body & Hand Liquid Soaps engineered for everyday household hygiene, hospitality amenities, and clean-beauty personal care brands.",
    "Our gentle cleansing matrix blends plant-derived glucosides with Aloe Vera, Neem & Tea Tree botanicals, Glycerin, and Panthenol (Pro-Vitamin B5) to remove dirt and bacteria effectively without leaving hands chapped or tight.",
    "Formulated in crystal-clear, pearlized, or foaming-pump variants to suit countertop apothecary dispensers, hotel amenity bottles, and family refill pouches."
  ],
  "keyActives": [
    "Plant-Derived Coco-Glucoside & Betaine",
    "Aloe Vera Juice & Pro-Vitamin B5",
    "Neem, Tea Tree & Lemongrass Extracts",
    "Vegetable Glycerin & Natural Moisturizers"
  ],
  "skinTypes": [
    "Frequent Hand-Washing & Kitchen Use",
    "Sensitive & Dry Hands",
    "Hospitality, Salon & Spa Washrooms",
    "Daily Family Hygiene"
  ],
  "format": "Clear, Pearlized, or Foaming-Pump Liquid",
  "pH": "pH 5.5 - 6.2",
  "packagingOptions": [
    "250ml / 300ml / 500ml Countertop Pump Bottles",
    "250ml Self-Foaming Pump Dispensers",
    "500ml / 1L Eco Refill Spout Pouches",
    "Amber & Frosted Glass Luxury Dispensers"
  ],
  "whyChoosePoints": [
    {
      "title": "Zero-Dryness Frequent Wash Formula",
      "description": "Enriched with humectants and panthenol so repeated daily hand washing keeps skin soft."
    },
    {
      "title": "Multiple Viscosity & Foam Formats",
      "description": "Tailored either for standard gel pumps or ultra-light liquid foaming dispensers."
    },
    {
      "title": "Hospitality & Retail Ready",
      "description": "Consistent clarity, fragrance longevity, and batch-to-batch color matching for large or boutique orders."
    },
    {
      "title": "500-Unit Low MOQ Manufacturing",
      "description": "Cost-effective private labeling with full regulatory compliance and COA documentation."
    }
  ],
  "expandHeadline": "Launch Everyday Body & Hand Liquid Soaps",
  "expandParagraphs": [
    "Capture high-frequency household and hospitality repeat purchases with Mani Lifestyle's botanical liquid soaps.",
    "Contact our Ahmedabad team for foaming and gel-pump sample evaluations."
  ]
},

  "exfoliating-gels": {
  "slug": "exfoliating-gels",
  "categorySlug": "body-care",
  "categoryTitle": "Body Care",
  "name": "Exfoliating Gels",
  "headline": "Private Label Body Exfoliating Gel Manufacturer",
  "tagline": "AHA/BHA Chemical Polish & Natural Cellulose Non-Abrasive Peeling Gel",
  "cleanroomBadge": "Class 100K Cleanroom Compounding",
  "moqBadge": "MOQ Starting 500 Units",
  "image": "/images/range/arch-uniform-body-care.png",
  "imageAlt": "Private Label Exfoliating Gel - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle is a specialized Private Label Body Exfoliating Gel Manufacturer in Ahmedabad, creating modern, non-abrasive exfoliating gels that resurface dull, rough, and sun-tanned body skin without harsh walnut-shell micro-tears.",
    "Our formulations combine gentle Glycolic Acid (AHA), Salicylic Acid (BHA), or Lactic Acid with natural plant cellulose and botanical fruit enzymes to lift dead surface cells, unclog body pores, and smooth keratosis pilaris bumps.",
    "Available as rinse-off shower exfoliating gels with suspended biodegradable jojoba beads or Korean-style gommage peeling gels."
  ],
  "keyActives": [
    "Glycolic Acid (AHA) & Lactic Acid",
    "Salicylic Acid (BHA) for Body Bumps",
    "Biodegradable Jojoba & Cellulose Spheres",
    "Aloe Vera, Centella & Licorice Extract"
  ],
  "skinTypes": [
    "Rough Arms, Legs & Keratosis Pilaris",
    "Sun-Tanned & Dull Body Skin",
    "Ingrown Hair & Post-Wax Smoothing",
    "Sensitive Skin Seeking Bead-Free Polish"
  ],
  "format": "Clear Active Resurfacing Gel",
  "pH": "pH 3.8 - 4.4",
  "packagingOptions": [
    "150ml / 200ml Clear Squeeze Tubes",
    "200ml / 300ml Pump Dispenser Bottles",
    "Suspended Bead Clear PET Bottles",
    "Custom Metallic & Matte Laminate Labels"
  ],
  "whyChoosePoints": [
    {
      "title": "Micro-Tear-Free Exfoliation",
      "description": "Replaces jagged shells with calibrated AHA/BHA acids and smooth biodegradable spheres."
    },
    {
      "title": "Visible Brightening & Ingrown Relief",
      "description": "Targets strawberry legs, dark elbows, and uneven body texture from the first few uses."
    },
    {
      "title": "Precision pH Buffering",
      "description": "Maintains optimal acidic pH for active exfoliation while soothing skin with Centella and Aloe."
    },
    {
      "title": "Cleanroom Batch Consistency",
      "description": "Manufactured in Ahmedabad under ISO 22716 standards starting from 500 units."
    }
  ],
  "expandHeadline": "Formulate Next-Gen Body Exfoliating Gels",
  "expandParagraphs": [
    "Meet rising consumer demand for clinical body exfoliation with Mani Lifestyle's AHA/BHA and gommage body gels.",
    "Request a stability-tested sample from our R&D laboratory today."
  ]
},

  "bubble-bath": {
  "slug": "bubble-bath",
  "categorySlug": "body-care",
  "categoryTitle": "Body Care",
  "name": "Bubble Bath",
  "headline": "Private Label Luxury Bubble Bath Manufacturer",
  "tagline": "Sulfate-Free High-Foam Aromatherapy Bath Elixir with Chamomile & Glycerin",
  "cleanroomBadge": "Class 100K Cleanroom Compounding",
  "moqBadge": "MOQ Starting 500 Units",
  "image": "/images/range/arch-uniform-body-care.png",
  "imageAlt": "Private Label Bubble Bath Bottle - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle crafts Private Label Luxury Bubble Bath formulations designed to transform ordinary bathtubs into cloud-filled spa sanctuaries without harsh SLS/SLES irritation.",
    "Using synergistic mild foam-boosting surfactants paired with Vegetable Glycerin, Chamomile Extract, Oat Amino Acids, and fine aromatherapy oils, our bubble baths generate dense, long-lasting mountains of foam under running water.",
    "Skin emerges silky-soft, lightly scented, and hydrated—ideal for luxury wellness brands, boutique hotels, and festive bath gifting kits."
  ],
  "keyActives": [
    "Mild Amphoteric & Glucoside Foam Boosters",
    "Chamomile & Calendula Botanical Extracts",
    "Oat Amino Acids & Vegetable Glycerin",
    "Calming Lavender, Rose & Citrus Oils"
  ],
  "skinTypes": [
    "All Skin Types (Including Dry Skin)",
    "Evening Relaxation & Sleep Rituals",
    "Luxury Hotel & Resort Bath Suites",
    "Festive Spa & Gift Box Collections"
  ],
  "format": "High-Foam Pearlized or Clear Bath Liquid",
  "pH": "pH 5.5 - 6.0",
  "packagingOptions": [
    "250ml / 300ml / 500ml Tall Apothecary Bottles",
    "300ml Glass-Look PET Gift Bottles",
    "100ml Luxury Travel & Hotel Amenity Sizes",
    "Custom Ribbons & Gift Set Cartons"
  ],
  "whyChoosePoints": [
    {
      "title": "Long-Lasting Dense Foam Without SLS",
      "description": "Engineered surfactant ratio holds rich, pillowy bubbles for 25+ minutes without drying skin."
    },
    {
      "title": "Aromatherapy Mood Positioning",
      "description": "Available in Sleep Lavender, Rose Quartz, Eucalyptus Mint, and Warm Vanilla Amber."
    },
    {
      "title": "Gentle & Non-Irritating",
      "description": "Free from harsh sulfates, parabens, and artificial dyes that irritate sensitive skin during soaking."
    },
    {
      "title": "Low 500-Unit Startup MOQ",
      "description": "Easy entry for boutique wellness brands and seasonal gifting launches."
    }
  ],
  "expandHeadline": "Launch Indulgent Spa Bubble Baths",
  "expandParagraphs": [
    "Complete your Bath & Body Care lineup with high-foam, skin-softening bubble bath elixirs compounded in Ahmedabad.",
    "Contact Mani Lifestyle to test fragrance and foam performance samples."
  ]
},

  "bath-scrub": {
  "slug": "bath-scrub",
  "categorySlug": "body-care",
  "categoryTitle": "Body Care",
  "name": "Bath Scrub",
  "headline": "Private Label Bath & Body Scrub Manufacturer",
  "tagline": "Micro-Polishing Coffee, Cane Sugar & Walnut Shell Cream-Oil Bath Scrub",
  "cleanroomBadge": "Class 100K Cleanroom Compounding",
  "moqBadge": "MOQ Starting 500 Units",
  "image": "/images/range/arch-uniform-body-care.png",
  "imageAlt": "Private Label Bath Scrub Jar - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle is a trusted Private Label Bath Scrub Manufacturer in India, crafting rich cream-emulsion and oil-suspended body scrubs that buff away dullness while leaving skin conditioned and luminous.",
    "Choose from Arabica Coffee & Cocoa, Fine Cane Sugar & Shea, Himalayan Salt & Sweet Almond, or Activated Charcoal & Tea Tree bases—each calibrated for smooth, mess-free shower rinsing.",
    "Our formulations balance exfoliant particle size with nourishing plant oils and emulsifiers so skin feels velvety and moisturized immediately after rinsing without greasy tub residue."
  ],
  "keyActives": [
    "Arabica Coffee / Fine Cane Sugar / Walnut",
    "Shea Butter & Cold-Pressed Almond Oil",
    "Niacinamide & Natural Vitamin E",
    "Kaolin Clay & Botanical Extracts"
  ],
  "skinTypes": [
    "Dull, Uneven & Sun-Tanned Body Skin",
    "Rough Elbows, Knees & Heels",
    "Pre-Tan & Pre-Wax Skin Prep",
    "Weekly Spa Body Polishing"
  ],
  "format": "Cream-Base or Emulsified Sugar/Salt Polish",
  "pH": "pH 5.4 - 6.0",
  "packagingOptions": [
    "200g / 250g / 300g Wide-Mouth Scrub Jars",
    "150ml / 200ml Flip-Top Scrub Tubes",
    "250g Kraft Stand-Up Zip Pouches (Dry Scrub)",
    "Inner Seal Induction Liners for Leak-Free Transit"
  ],
  "whyChoosePoints": [
    {
      "title": "Zero Oil-Separation Emulsion",
      "description": "Emulsified scrub bases prevent messy oil pooling on top of the jar and rinse cleanly off shower floors."
    },
    {
      "title": "Calibrated Exfoliant Granule Size",
      "description": "Uniform micro-milled particles deliver effective buffing without scratching delicate skin."
    },
    {
      "title": "2-in-1 Polish & Moisture Finish",
      "description": "Leaves a breathable botanical conditioning veil so skin feels soft immediately post-shower."
    },
    {
      "title": "WHO-GMP Certified & 500-Unit MOQ",
      "description": "Custom color, scent, and grit profile crafted in our Ahmedabad cleanroom campus."
    }
  ],
  "expandHeadline": "Create Bestselling Bath & Body Scrubs",
  "expandParagraphs": [
    "Coffee, sugar, and brightening de-tan bath scrubs are among the highest-converting SKUs in Indian personal care.",
    "Request your custom scrub sample kit from Mani Lifestyle today."
  ]
},

  "combo-soaps": {
  "slug": "combo-soaps",
  "categorySlug": "body-care",
  "categoryTitle": "Body Care",
  "name": "Combo Soaps / Soaps",
  "headline": "Private Label Artisan & Combo Soap Bar Manufacturer",
  "tagline": "Sulfate-Free Glycerin, Goat Milk, Charcoal & Herbal Multi-Bar Bath Sets",
  "cleanroomBadge": "Class 100K Cleanroom Compounding",
  "moqBadge": "MOQ Starting 500 Units",
  "image": "/images/range/arch-uniform-body-care.png",
  "imageAlt": "Private Label Combo Soaps and Artisan Bars - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle manufactures Private Label Bath Soaps and Curated Combo Soap Sets tailored for ayurvedic, clean-beauty, and luxury gifting brands across India.",
    "Our soap bench produces crystal-clear moisturizing Glycerin bars, creamy Goat Milk & Honey bars, Activated Charcoal & Tea Tree detox bars, Ubtan Haldi-Chandan brightening bars, and Sulfate-Free Syndet pH 5.5 beauty bars.",
    "Available as individual wrapped bars or curated 3-bar, 4-bar, and 6-bar assorted combo boxes with custom embossed molds and moisture-barrier shrink wrapping."
  ],
  "keyActives": [
    "Vegetable Glycerin & Coconut Oil Base",
    "Goat Milk, Raw Honey & Shea Butter",
    "Kesar, Chandan, Neem & Activated Charcoal",
    "Vitamin E & Pure Essential Oils"
  ],
  "skinTypes": [
    "Daily Bathing (All Skin Types)",
    "Dry & Sensitive Skin (Goat Milk / Syndet)",
    "Oily & Acne-Prone Back/Body (Charcoal)",
    "Festive Gifting & Hotel Amenities"
  ],
  "format": "Molded Glycerin, Cold-Process & Syndet Bars",
  "pH": "pH 5.5 (Syndet) / pH 8.5 (Natural)",
  "packagingOptions": [
    "75g / 100g / 125g Individual Printed Cartons",
    "3-Bar & 4-Bar Kraft / Luxury Combo Gift Boxes",
    "Pleated Paper & Moisture-Lock Shrink Wrap",
    "Custom Brand-Logo Embossed Soap Molds"
  ],
  "whyChoosePoints": [
    {
      "title": "Sweat-Resistant Tropical Formulation",
      "description": "Balanced humectant ratios prevent glycerin bars from sweating in humid Indian monsoons."
    },
    {
      "title": "Custom Combo Assortment Flexibility",
      "description": "Mix Charcoal, Haldi Chandan, Rose, and Goat Milk variants into a single high-AOV combo SKU."
    },
    {
      "title": "Long-Lasting Hard Bar Cure",
      "description": "Properly cured for slow, rich lathering so bars don't turn mushy in soap dishes."
    },
    {
      "title": "Low MOQ & Custom Logo Moulding",
      "description": "Elevate brand recall with custom-stamped soap bars manufactured in Ahmedabad."
    }
  ],
  "expandHeadline": "Launch Custom Soap Bars & High-AOV Combo Sets",
  "expandParagraphs": [
    "Build a high-margin bath bar or multi-bar gifting combo with Mani Lifestyle's end-to-end Indian soap manufacturing.",
    "Contact our team to explore mold options, herbal variants, and combo box packaging."
  ]
},

  "brightening-sunscreen": {
  "slug": "brightening-sunscreen",
  "categorySlug": "body-sunscreen",
  "categoryTitle": "Body Sunscreen",
  "name": "Brightening Sunscreen",
  "headline": "Private Label Brightening Body Sunscreen Manufacturer",
  "tagline": "SPF 50+ PA++++ Niacinamide, Vitamin C & Zero-White-Cast UV Body Milk",
  "cleanroomBadge": "Class 100K Cleanroom Compounding",
  "moqBadge": "MOQ Starting 500 Units",
  "image": "/images/range/arch-uniform-body-sunscreen.png",
  "imageAlt": "Private Label Brightening Body Sunscreen Tube - Mani Lifestyle",
  "overviewParagraphs": [
    "Mani Lifestyle is a specialized Private Label Brightening Body Sunscreen Manufacturer in India, combining photostable broad-spectrum SPF 50+ UVA/UVB protection with tone-correcting actives tailored for Indian skin tones.",
    "Our water-light hybrid body sunscreen milk integrates Tinosorb & Uvinul UV filters with 3% Niacinamide, Ethyl Ascorbic Acid (Vitamin C), and Alpha Arbutin to prevent sun tanning while visibly brightening sun-exposed arms, neck, and shoulders.",
    "Engineered for zero white cast, zero eye-stinging, and sweat-resistant wear across humid tropical climates."
  ],
  "keyActives": [
    "Photostable Hybrid UV Filters (SPF 50+ PA++++)",
    "Niacinamide 3% + Ethyl Ascorbic Acid (Vit C)",
    "Alpha Arbutin & Licorice Root Extract",
    "Squalane & Soothing Aloe Barbadensis"
  ],
  "skinTypes": [
    "All Indian Skin Tones (Zero White Cast)",
    "Tan-Prone Arms, Neck & Outdoor Wear",
    "Dull & Sun-Damaged Body Skin",
    "Oily to Normal Body Skin"
  ],
  "format": "Zero-White-Cast Brightening Body Fluid",
  "pH": "pH 5.5 - 6.2",
  "packagingOptions": [
    "100ml / 150ml / 200ml Matte Squeeze Tubes",
    "150ml UV-Protected Lotion Pump Bottles",
    "Travel Flip-Top Tubes with Foil Seals",
    "Custom Waterproof Coastal Labels"
  ],
  "whyChoosePoints": [
    {
      "title": "True Zero White Cast on Deeper Tones",
      "description": "Advanced dispersion of next-generation organic and micro-mineral filters leaves a transparent, satin finish."
    },
    {
      "title": "Dual Sun Defense + De-Tan Brightening",
      "description": "Combines broad-spectrum UVA/UVB blocking with stabilized Vitamin C & Niacinamide to reduce UV-induced pigmentation."
    },
    {
      "title": "Sweat & Humidity Resistant Emulsion",
      "description": "Non-tacky film-forming matrix resists melting during Indian summer commutes and outdoor activities."
    },
    {
      "title": "SPF Lab Testing & Low 500 MOQ",
      "description": "Produced in WHO-GMP cleanrooms with in-vitro/in-vivo SPF validation support and startup-friendly minimums."
    }
  ],
  "expandHeadline": "Launch High-Demand Body Sun Care Under Your Brand",
  "expandParagraphs": [
    "Capture India's rapidly growing daily body sun-protection category with fast-absorbing brightening sunscreens compounded in Ahmedabad.",
    "Request a bench sample of our SPF 50+ Brightening Body Sunscreen today."
  ]
},

  "moisturizing-sunscreen": {
  "slug": "moisturizing-sunscreen",
  "categorySlug": "body-sunscreen",
  "categoryTitle": "Body Sunscreen",
  "name": "Moisturizing Sunscreen",
  "headline": "Private Label Moisturizing Body Sunscreen Manufacturer",
  "tagline": "SPF 50+ PA++++ Ceramide, Hyaluronic Acid & Aloe Hydrating Body Sunscreen",
  "cleanroomBadge": "Class 100K Cleanroom Compounding",
  "moqBadge": "MOQ Starting 500 Units",
  "image": "/images/range/arch-uniform-body-sunscreen.png",
  "imageAlt": "Private Label Moisturizing Body Sunscreen Tube - Mani Lifestyle",
  "overviewParagraphs": [
    "At Mani Lifestyle, we manufacture barrier-nourishing Private Label Moisturizing Body Sunscreens that eliminate the chalky tightness of traditional sunblocks by pairing high UV defense with 24-hour skin hydration.",
    "Compounded with Ceramides 1, 3, 6-II, Multi-Molecular Hyaluronic Acid, Oat Lipid, and Cooling Aloe Vera alongside broad-spectrum SPF 50+ filters, this serum-lotion sunscreen hydrates dry skin while blocking UVA, UVB, and blue light.",
    "Formulated in our Ahmedabad cleanroom facility to glide effortlessly like a luxury body moisturizer with a dewy, invisible finish."
  ],
  "keyActives": [
    "Broad-Spectrum UV Shield (SPF 50+ PA++++)",
    "Ceramides 1, 3, 6-II Barrier Complex",
    "Hyaluronic Acid & Panthenol (Pro-Vit B5)",
    "Organic Aloe Vera & Oat Milk Extract"
  ],
  "skinTypes": [
    "Dry, Dehydrated & Sensitive Skin",
    "Daily Body Moisturizer + SPF 2-in-1",
    "Post-Exfoliation & Active Users",
    "All Skin Tones (Invisible Finish)"
  ],
  "format": "Serum-Lotion Hydrating UV Emulsion",
  "pH": "pH 5.4 - 6.0",
  "packagingOptions": [
    "100ml / 150ml / 200ml Soft Squeeze Tubes",
    "200ml Family-Size Pump Bottles",
    "Eco PCR Sugarcane Tubes",
    "Custom Satin & Soft-Touch Sleeves"
  ],
  "whyChoosePoints": [
    {
      "title": "2-in-1 Moisturizer + High SPF",
      "description": "Replaces separate body lotion and sunscreen steps with a breathable, ceramide-rich hydration shield."
    },
    {
      "title": "Soothing Zero-Sting Comfort",
      "description": "Alcohol-free, oxybenzone-free formula enriched with Panthenol and Aloe to keep sensitive skin calm under harsh sun."
    },
    {
      "title": "Instant Absorption Without Chalkiness",
      "description": "Breaks cleanly on skin contact with zero greasy residue or pilling on limbs."
    },
    {
      "title": "Made-in-India OEM & 500-Unit Startup MOQ",
      "description": "Complete formulation, packaging compatibility testing, and compliant sun-care labeling from Ahmedabad."
    }
  ],
  "expandHeadline": "Bring Everyday Hydrating Body Sunscreens to Market",
  "expandParagraphs": [
    "Build customer loyalty with a moisturizing body sunscreen people genuinely enjoy wearing every single morning.",
    "Get in touch with Mani Lifestyle's formulation desk to order pilot samples."
  ]
},
  "rosemary-redensyl-hair-oil": {
    slug: "rosemary-redensyl-hair-oil",
    categorySlug: "haircare-treatments",
    categoryTitle: "Hair Oil",
    name: "Rosemary & Redensyl Hair Oil",
    headline: "Private Label Rosemary & Redensyl Hair Oil Manufacturer",
    tagline: "Pure Rosemary & Redensyl 3% Scalp Follicle Activating Oil",
    image: "/images/categories/cat-hair-oil.jpg",
    imageAlt: "Rosemary and Redensyl Hair Oil Manufacturing - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a specialized Rosemary & Redensyl Hair Oil Manufacturer in Ahmedabad, India, formulating lightweight, non-sticky scalp oils that combine pure steam-distilled Rosemary Leaf Oil with clinically backed Redensyl 3% and Biotin.",
      "Engineered to stimulate dormant hair follicles, reduce telogen shedding, and nourish the scalp micro-environment without heavy mineral oil buildup, this flagship D2C formulation absorbs cleanly and rinses effortlessly."
    ],
    keyActives: [
      "Pure Rosemary Essential Oil",
      "Redensyl (3%)",
      "Biotin (Vitamin B7)",
      "Cold-Pressed Jojoba & Sweet Almond Oil"
    ],
    skinTypes: [
      "Thinning & Shedding Hair",
      "Dormant Follicles & Receding Hairline",
      "Dry or Flaky Scalp",
      "All Hair Textures"
    ],
    format: "Lightweight Non-Sticky Scalp & Follicle Oil",
    pH: "Anhydrous Botanical Lipid Matrix",
    packagingOptions: [
      "100ml / 200ml Amber Glass or PET Dropper Bottles",
      "Comb Applicator Root-Delivery Bottles",
      "Flip-Top & Mist Pump Dispensers"
    ],
    whyChoosePoints: [
      {
        title: "Clinical Follicle Synergy",
        description: "Combines pure botanical Rosemary with Redensyl 3% and Biotin for measurable root anchoring and density support."
      },
      {
        title: "Mineral Oil & Paraben Free",
        description: "100% free from liquid paraffin, silicones, synthetic dyes, and harsh preservatives."
      },
      {
        title: "ISO 22716 & WHO-GMP Certified",
        description: "Compounded in Class 100K cleanrooms in Ahmedabad with batch-level COA and stability validation."
      },
      {
        title: "500-Unit Startup MOQ",
        description: "Accessible pilot batch minimums with custom fragrance, viscosity, and comb/dropper packaging."
      }
    ],
    expandHeadline: "Launch Your Signature Rosemary & Redensyl Hair Oil",
    expandParagraphs: [
      "Rosemary and Redensyl hair oils are among India's highest-demand D2C haircare SKUs across marketplaces and salon retail.",
      "Contact our Ahmedabad R&D desk to request custom bench samples and packaging options."
    ]
  },
  "moroccan-argan-almond-hair-oil": {
    slug: "moroccan-argan-almond-hair-oil",
    categorySlug: "haircare-treatments",
    categoryTitle: "Hair Oil",
    name: "Moroccan Argan & Almond Hair Oil",
    headline: "Private Label Moroccan Argan & Almond Hair Oil Manufacturer",
    tagline: "Cold-Pressed Moroccan Argan & Sweet Almond Frizz-Control Hair Oil",
    image: "/images/categories/cat-hair-oil.jpg",
    imageAlt: "Moroccan Argan and Almond Hair Oil Manufacturing - Mani Lifestyle",
    overviewParagraphs: [
      "As a leading Moroccan Argan & Almond Hair Oil Manufacturer in India, Mani Lifestyle crafts ultra-silky, cold-pressed botanical hair oils enriched with Vitamin E and omega-rich Argania Spinosa and Sweet Almond lipids.",
      "Designed for dry, frizzy, color-treated, and heat-damaged strands, this fast-absorbing oil seals split ends, restores natural luster, and shields hair cuticles without weighing hair down."
    ],
    keyActives: [
      "Cold-Pressed Moroccan Argan Oil",
      "Sweet Almond Oil",
      "Natural Vitamin E (Tocopherol)",
      "Jojoba & Olive Squalane Esters"
    ],
    skinTypes: [
      "Dry, Coarse & Frizzy Hair",
      "Heat-Styled & Color-Treated Strands",
      "Split-End Prone Hair",
      "Daily Leave-In & Pre-Wash Care"
    ],
    format: "Cold-Pressed Frizz-Control Botanical Oil",
    pH: "Anhydrous Cold-Pressed Lipid Blend",
    packagingOptions: [
      "100ml / 200ml Frosted or Amber Pump Bottles",
      "Dropper Serum Bottles",
      "Travel-Size Salon Retail Packs"
    ],
    whyChoosePoints: [
      {
        title: "Zero-Greasy Silicone-Free Shine",
        description: "Delivers smooth cuticle alignment and high-gloss finish using natural plant esters instead of heavy silicones."
      },
      {
        title: "Cold-Pressed Nutrient Retention",
        description: "Preserves natural tocopherols and essential fatty acids for superior moisture retention."
      },
      {
        title: "Custom Aroma Profiles",
        description: "Available with warm vanilla-argan, floral, or allergen-free natural essential oil fragrance blends."
      },
      {
        title: "500-Unit Low MOQ",
        description: "Full private label OEM support from formulation sampling to retail-ready cartons."
      }
    ],
    expandHeadline: "Build a Premium Frizz-Control Hair Oil Line",
    expandParagraphs: [
      "Ideal for salon brands, D2C haircare startups, and luxury personal care collections seeking a non-sticky argan oil.",
      "Reach out to our Ahmedabad manufacturing team for pilot samples and turnkey pricing."
    ]
  },
  "onion-black-seed-hair-oil": {
    slug: "onion-black-seed-hair-oil",
    categorySlug: "haircare-treatments",
    categoryTitle: "Hair Oil",
    name: "Onion & Black Seed Hair Oil",
    headline: "Private Label Onion & Black Seed Hair Oil Manufacturer",
    tagline: "Classical Onion Seed & Black Seed (Kalonji) Anti-Breakage Oil",
    image: "/images/categories/cat-hair-oil.jpg",
    imageAlt: "Onion and Black Seed Hair Oil Manufacturing - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures high-efficacy, odor-masked Onion & Black Seed (Kalonji) Hair Oil engineered for hair fall control, breakage reduction, and scalp nourishment.",
      "Rich in natural sulfur compounds, thymoquinone, and cold-pressed sesame and castor oils, our formula strengthens hair shafts from root to tip while maintaining a pleasant, market-ready herbal aroma."
    ],
    keyActives: [
      "Red Onion Seed Extract",
      "Black Seed (Kalonji) Oil",
      "Cold-Pressed Castor & Sesame Oil",
      "Curry Leaf & Hibiscus Extracts"
    ],
    skinTypes: [
      "Weak Roots & Excessive Breakage",
      "Post-Stress Hair Shedding",
      "Dull & Brittle Hair Strands",
      "All Scalp Types"
    ],
    format: "Cold-Macerated Anti-Breakage Root Oil",
    pH: "Anhydrous Herbal Lipid Infusion",
    packagingOptions: [
      "100ml / 200ml Comb Applicator Bottles",
      "Flip-Top Cap PET Bottles",
      "200ml Pump Dispensers"
    ],
    whyChoosePoints: [
      {
        title: "Odor-Masked Consumer Appeal",
        description: "Delivers full sulfur-rich onion seed bio-activity without harsh pungent odor."
      },
      {
        title: "Comb Applicator Compatibility",
        description: "Viscosity calibrated specifically for smooth root-level dispensing through comb applicator caps."
      },
      {
        title: "Clean-Label Formulation",
        description: "Free from mineral oil, synthetic colors, parabens, and harsh sulfates."
      },
      {
        title: "Turnkey 500-Unit MOQ",
        description: "Ready-to-customize base with fast turnaround from our Ahmedabad facility."
      }
    ],
    expandHeadline: "Scale a Proven Anti-Breakage Hair Oil SKU",
    expandParagraphs: [
      "Onion & Black Seed hair oil remains one of the highest-volume repeat categories in Indian personal care.",
      "Request laboratory bench samples from Mani Lifestyle to test texture, absorption, and aroma."
    ]
  },
  "bhringraj-amla-ayurvedic-oil": {
    slug: "bhringraj-amla-ayurvedic-oil",
    categorySlug: "haircare-treatments",
    categoryTitle: "Hair Oil",
    name: "Bhringraj & Amla Ayurvedic Oil",
    headline: "Private Label Bhringraj & Amla Ayurvedic Hair Oil Manufacturer",
    tagline: "Bhringraj, Brahmi & Amla Ayurvedic Taila Paka Scalp Therapy",
    image: "/images/categories/cat-hair-oil.jpg",
    imageAlt: "Bhringraj and Amla Ayurvedic Hair Oil Manufacturing - Mani Lifestyle",
    overviewParagraphs: [
      "Rooted in classical Taila Paka Vidhi, Mani Lifestyle formulates authentic Bhringraj, Brahmi & Amla Ayurvedic Hair Oil using slow herbal decoction in pure sesame and coconut oil bases.",
      "Designed to cool the scalp, combat premature greying, soothe dandruff-prone skin, and deeply condition hair roots, this formulation bridges traditional Ayurveda with modern ISO 22716 quality assurance."
    ],
    keyActives: [
      "Bhringraj (Eclipta Alba) Extract",
      "Wild Amla (Indian Gooseberry)",
      "Brahmi & Neem Leaf Decoction",
      "Pure Sesame & Virgin Coconut Oil"
    ],
    skinTypes: [
      "Premature Greying & Dullness",
      "Dry, Itchy & Dandruff-Prone Scalp",
      "Traditional Weekly Champi Rituals",
      "All Hair Types"
    ],
    format: "Classical Slow-Decoction Ayurvedic Hair Oil",
    pH: "Anhydrous Traditional Taila Matrix",
    packagingOptions: [
      "100ml / 200ml Amber Glass or PET Bottles",
      "Flip-Cap & Screw-Cap Apothecary Bottles",
      "Comb Applicator Bottles"
    ],
    whyChoosePoints: [
      {
        title: "Authentic Taila Paka Process",
        description: "Slow-simmered herbal kwath extraction preserves heat-sensitive phytonutrients and natural dark botanical hue."
      },
      {
        title: "100% Mineral Oil Free",
        description: "Pure cold-pressed sesame and coconut carriers with zero petroleum derivatives."
      },
      {
        title: "Export-Ready Microbiological Testing",
        description: "Every batch undergoes heavy-metal, peroxide value, and microbial stability screening."
      },
      {
        title: "500-Unit Low MOQ",
        description: "Launch an authentic Ayurvedic haircare SKU with low upfront inventory commitment."
      }
    ],
    expandHeadline: "Offer Authentic Ayurvedic Scalp Therapy Under Your Brand",
    expandParagraphs: [
      "Ideal for Ayurvedic wellness brands, spas, and clean beauty labels looking for genuine herbal decoction oils.",
      "Contact our Ahmedabad formulation desk for custom herb blends and pilot samples."
    ]
  },
  "hair-regrowth-oil": {
    slug: "hair-regrowth-oil",
    categorySlug: "haircare-treatments",
    categoryTitle: "Hair Oil",
    name: "Hair Regrowth Oil",
    headline: "Private Label Hair Regrowth Oil Manufacturer",
    tagline: "Biotin, Procapil & Botanical Follicle Activation Oil",
    image: "/images/categories/cat-hair-oil.jpg",
    imageAlt: "Hair Regrowth Oil Manufacturing - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle develops high-potency Hair Regrowth Oil combining Biotin, Procapil, Rosemary, and cold-pressed botanical oils to target follicle miniaturization and seasonal hair shedding.",
      "Formulated for rapid scalp penetration without clogging pores, it supports stronger root anchoring and thicker-looking hair density over consistent use."
    ],
    keyActives: [
      "Biotin & Procapil",
      "Rosemary & Peppermint Essential Oils",
      "Saw Palmetto Extract",
      "Cold-Pressed Pumpkin Seed Oil"
    ],
    skinTypes: [
      "Hair Thinning & Density Loss",
      "Weak Follicles",
      "Oily to Normal Scalp",
      "Unisex Daily & Night Use"
    ],
    format: "Active Follicle Scalp Oil",
    pH: "Anhydrous Bio-Active Oil",
    packagingOptions: [
      "60ml / 100ml Calibrated Dropper Bottles",
      "100ml Comb Applicator Bottles",
      "Airless Precision Scalp Applicators"
    ],
    whyChoosePoints: [
      {
        title: "Targeted DHT-Modulating Actives",
        description: "Combines Saw Palmetto and Procapil with stimulating botanicals for comprehensive follicle care."
      },
      {
        title: "Non-Comedogenic Scalp Feel",
        description: "Light lipid profile absorbs cleanly without leaving greasy residue on pillows or collars."
      },
      {
        title: "WHO-GMP & ISO 22716 Quality",
        description: "Strict batch consistency and stability verification from our Ahmedabad cleanrooms."
      },
      {
        title: "Flexible 500-Unit MOQ",
        description: "Rapid bench sampling and turnkey private label packaging options."
      }
    ],
    expandHeadline: "Develop Your Clinical Hair Regrowth Oil",
    expandParagraphs: [
      "Partner with Mani Lifestyle to launch a results-driven hair regrowth oil tailored to your target demographic.",
      "Connect with our R&D specialists today to request pilot samples."
    ]
  },
  "hair-serums": {
    slug: "hair-serums",
    categorySlug: "haircare-treatments",
    categoryTitle: "Hair Oil",
    name: "Scalp Hair Serums",
    headline: "Private Label Scalp & Hair Serum Manufacturer",
    tagline: "Transdermal Scalp Density & Frizz-Control Hair Serums",
    image: "/images/categories/cat-hair-oil.jpg",
    imageAlt: "Scalp and Hair Serum Manufacturing - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures both water-based transdermal scalp density serums (Redensyl, Anagain, Capixyl) and lightweight botanical strand-smoothing hair serums.",
      "Each serum is engineered for zero-grease absorption, instant detangling or follicle stimulation, and seamless integration into modern D2C and salon routines."
    ],
    keyActives: [
      "Redensyl / Anagain / Capixyl",
      "Niacinamide & Caffeine",
      "Moroccan Argan & Abyssinian Oils",
      "Pro-Vitamin B5 (Panthenol)"
    ],
    skinTypes: [
      "Hair Fall & Reduced Scalp Density",
      "Frizzy & Unmanageable Lengths",
      "Fine Hair Needing Weightless Care",
      "All Scalp & Hair Types"
    ],
    format: "Concentrated Transdermal Scalp & Strand Serum",
    pH: "pH 5.0 - 5.5 (Water-Based) / Anhydrous (Oil Serum)",
    packagingOptions: [
      "30ml / 50ml Glass Dropper Bottles",
      "60ml Precision Scalp Spray Pumps",
      "100ml Frosted Glass Pump Bottles"
    ],
    whyChoosePoints: [
      {
        title: "Dual-Format Expertise",
        description: "Choose between leave-in peptide scalp serums or botanical shine-enhancing hair serums."
      },
      {
        title: "Weightless Leave-In Finish",
        description: "Zero stickiness, zero buildup, and instant comb-through smoothness."
      },
      {
        title: "Clinical Active Stability",
        description: "Light-protected packaging and antioxidant stabilization preserve peptide and botanical potency."
      },
      {
        title: "500-Unit Low MOQ",
        description: "Custom concentration levels and private label branding from Ahmedabad."
      }
    ],
    expandHeadline: "Expand Into High-Margin Scalp & Hair Serums",
    expandParagraphs: [
      "Hair and scalp serums command strong retail margins and high repeat purchase rates across D2C channels.",
      "Contact Mani Lifestyle to order custom scalp or strand serum samples."
    ]
  },
  "hair-night-serum": {
    slug: "night-serum",
    categorySlug: "haircare-treatments",
    categoryTitle: "Hair Oil",
    name: "Night Serum",
    headline: "Private Label Hair & Scalp Night Serum Manufacturer",
    tagline: "Restorative Overnight Scalp & Hair Repair Therapy",
    image: "/images/categories/cat-hair-oil.jpg",
    imageAlt: "Overnight Scalp Night Serum Manufacturing - Mani Lifestyle",
    overviewParagraphs: [
      "Our Overnight Scalp Night Serum is a pillow-safe, fast-absorbing restorative therapy designed to repair heat-damaged cuticles, calm dry scalps, and nourish hair roots while your customers sleep.",
      "Infused with Lavender, Rosemary, Ceramides, and lightweight Squalane, it leaves hair noticeably softer and more resilient by morning without requiring an immediate wash."
    ],
    keyActives: [
      "Plant Squalane & Ceramide Complex",
      "Lavender & Rosemary Essential Oils",
      "Peptide Follicle Complex",
      "Vitamin E & Sweet Almond Esters"
    ],
    skinTypes: [
      "Heat-Damaged & Brittle Hair",
      "Dry, Tight or Stressed Scalp",
      "Overnight Leave-In Repair",
      "All Hair Types"
    ],
    format: "Restorative Overnight Scalp & Strand Therapy",
    pH: "pH 5.2 - 5.6 / Cushioning Micro-Emulsion",
    packagingOptions: [
      "50ml / 100ml Amber Glass Dropper Bottles",
      "Airless Pump Dispensers",
      "Luxury Rigid Gift Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Pillow-Safe Non-Staining Finish",
        description: "Absorbs rapidly into scalp and hair shafts with zero greasy transfer onto bedding."
      },
      {
        title: "Calming Aromatherapy Profile",
        description: "Subtle natural lavender and rosemary notes elevate the nighttime self-care ritual."
      },
      {
        title: "Clean & Certified Manufacturing",
        description: "ISO 22716 and WHO-GMP compliant production free from parabens and mineral oils."
      },
      {
        title: "500-Unit Startup MOQ",
        description: "Ideal hero SKU for premium D2C night-care and salon treatment collections."
      }
    ],
    expandHeadline: "Launch an Overnight Hair & Scalp Repair Hero SKU",
    expandParagraphs: [
      "Overnight hair and scalp serums tap into the fast-growing 'skinification of hair' trend.",
      "Get in touch with Mani Lifestyle's Ahmedabad R&D desk to request pilot bench samples."
    ]
  },
  ...extendedFormulations,

  "cleanser-cream": {
    slug: "cleanser-cream",
    categorySlug: "cleansers",
    categoryTitle: "Cleansers",
    name: "Cleanser Cream",
    headline: "Private Label Cleanser Cream Manufacturer",
    tagline: "Ceramide, Colloidal Oat & Squalane Non-Foaming Barrier Cream Cleanser",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-cleansers.png",
    imageAlt: "Private Label Cleanser Cream Bottle - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Barrier Cleanser Creams designed specifically for dry, sensitive, rosacea-prone, and retinoid-treated skin that cannot tolerate stripping foaming washes.",
      "Our velvet-rich emulsion blends skin-identical Ceramides 1, 3, and 6-II with Colloidal Oatmeal, Plant Squalane, Sweet Almond Esters, and Centella Asiatica to gently dissolve daily grime and light makeup while reinforcing the lipid barrier.",
      "Formulated without sulfates, drying alcohols, or artificial fragrances, our Cleanser Cream rinses clean with lukewarm water or damp cotton without leaving a greasy film."
    ],
    keyActives: [
      "Ceramides 1, 3, 6-II & Phytosphingosine",
      "Colloidal Oatmeal & Olive Squalane",
      "Sweet Almond & Shea Lipid Esters",
      "Centella Asiatica & Bisabolol"
    ],
    skinTypes: [
      "Very Dry & Flaky Skin",
      "Sensitized Post-Retinol / Acid Skin",
      "Mature & Eczema-Prone Profiles",
      "Winter Barrier Repair Routines"
    ],
    format: "Velvet Lipid Emulsion Cream",
    pH: "pH 5.2 - 5.6",
    packagingOptions: [
      "100ml / 150ml Airless Lotion Pumps",
      "100ml Matte Soft-Touch Squeeze Tubes",
      "200ml Frosted Glass-Look Pump Bottles",
      "Dermatologist-Style Minimalist Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Non-Foaming Barrier Protection",
        description: "Cleanses without disrupting natural intercellular lipids, ideal for compromised skin."
      },
      {
        title: "Clinical Dermatology Positioning",
        description: "Pairs seamlessly with niacinamide, ceramide, and peptide skincare lines."
      },
      {
        title: "Zero-Residue Emulsion Rinse",
        description: "Balanced emulsifiers lift impurities cleanly without clogging pores."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Stability-verified across 45°C thermal cycles in our Ahmedabad laboratory."
      }
    ],
    expandHeadline: "Build a Dermatologist-Trusted Cleanser Cream",
    expandParagraphs: [
      "Capture the fast-growing barrier-repair skincare segment with a soothing ceramide and oat cleanser cream.",
      "Request a custom bench prototype from Mani Lifestyle today."
    ]
  },

  "pimple-control-face-wash": {
    slug: "pimple-control-face-wash",
    categorySlug: "cleansers",
    categoryTitle: "Cleansers",
    name: "Pimple Control Face Wash",
    headline: "Private Label Pimple Control Face Wash Manufacturer",
    tagline: "Encapsulated Salicylic Acid (BHA), Tea Tree & Zinc PCA Anti-Acne Wash",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-cleansers.png",
    imageAlt: "Private Label Pimple Control Face Wash - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a leading Private Label Pimple Control Face Wash Manufacturer in India, engineering targeted anti-blemish cleansers that penetrate oil-congested pores to reduce whiteheads, blackheads, and active breakouts.",
      "Our clinical matrix combines 1%–2% Salicylic Acid (BHA) with Pure Australian Tea Tree Oil, Zinc PCA, Neem Extract, and Niacinamide to regulate sebum production and calm redness without stinging or peeling.",
      "Balanced at an optimal acidic pH (4.2–4.8) with soothing Aloe Vera and Allantoin so acne-prone users experience clearer skin without barrier dehydration."
    ],
    keyActives: [
      "Salicylic Acid 1% - 2% (Lipophilic BHA)",
      "Pure Australian Tea Tree & Neem Extracts",
      "Zinc PCA & 2% Niacinamide",
      "Willow Bark & Soothing Allantoin"
    ],
    skinTypes: [
      "Acne & Pimple-Prone Skin",
      "Oily T-Zone & Enlarged Pores",
      "Blackheads & Whiteheads",
      "Humid-Climate Teenage & Adult Skin"
    ],
    format: "Clear Anti-Blemish Gel Wash",
    pH: "pH 4.2 - 4.8",
    packagingOptions: [
      "100ml / 150ml Flip-Top Squeeze Tubes",
      "150ml Clear Pump Dispenser Bottles",
      "100ml Foaming Acne Pump Bottles",
      "Clinical Color-Coded Outer Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Deep Pore-Decongesting BHA",
        description: "Oil-soluble Salicylic Acid dissolves hardened sebum plugs inside pores."
      },
      {
        title: "Calms Redness & Post-Acne Marks",
        description: "Zinc PCA and Niacinamide control shine while supporting faster blemish recovery."
      },
      {
        title: "Non-Stripping Anti-Acne Base",
        description: "Avoids harsh soap alkalis that trigger rebound oiliness."
      },
      {
        title: "FDCA & WHO-GMP Compliant",
        description: "Manufactured in Ahmedabad with full COA and 500-unit startup MOQs."
      }
    ],
    expandHeadline: "Launch an Effective Pimple Control Face Wash",
    expandParagraphs: [
      "Anti-acne cleansers are one of India's highest-demand skincare categories across D2C and pharmacy retail.",
      "Connect with our R&D chemists to test 1% or 2% Salicylic + Tea Tree variants."
    ]
  },

  "micellar-cleanser": {
    slug: "micellar-cleanser",
    categorySlug: "cleansers",
    categoryTitle: "Cleansers",
    name: "Micellar Cleanser",
    headline: "Private Label Micellar Cleanser Manufacturer",
    tagline: "No-Rinse Rosewater, Cucumber & Panthenol Soothing Micellar Cleanser",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-cleansers.png",
    imageAlt: "Private Label Micellar Cleanser Bottle - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Micellar Cleansers formulated with gentle non-ionic micelles suspended in purified botanical hydrosols to attract dirt, excess oil, and daily sunscreen like a magnet.",
      "Enriched with Damask Rosewater, Cooling Cucumber Extract, D-Panthenol (Pro-Vitamin B5), and Chamomile Bisabolol, our no-rinse formula cleanses effortlessly with a cotton pad without rubbing or stinging sensitive eyes.",
      "Available in crystal-clear sensitive skin variants, brightening Vitamin C micellar water, or bi-phase oil-infused micellar cleansers for heavier makeup."
    ],
    keyActives: [
      "Poloxamer & Glucoside Gentle Micelles",
      "Damask Rose & Cucumber Hydrosols",
      "D-Panthenol (Pro-Vitamin B5)",
      "Chamomile Bisabolol & Hyaluronic Acid"
    ],
    skinTypes: [
      "Sensitive & Reactive Skin",
      "Delicate Eye & Lip Cleansing",
      "Travel, Gym & No-Rinse Care",
      "All Skin Types"
    ],
    format: "Crystal-Clear Micellar Liquid",
    pH: "pH 5.5 - 6.0",
    packagingOptions: [
      "100ml / 200ml / 400ml Clear PET Flip Bottles",
      "200ml Cotton-Pad Push Dispenser Pumps",
      "150ml Bi-Phase Micellar Shake Bottles",
      "Travel-Size 50ml Starter Packs"
    ],
    whyChoosePoints: [
      {
        title: "Zero-Rinse, Zero-Residue Finish",
        description: "Leaves skin feeling fresh and hydrated with no sticky surfactant film."
      },
      {
        title: "Ophthalmologically Gentle Formula",
        description: "Alcohol-free, paraben-free, and pH-balanced to prevent eye irritation."
      },
      {
        title: "Crystal Clarity & Long Shelf Life",
        description: "Compounded with EDI/RO purified water and validated preservative efficacy."
      },
      {
        title: "Low 500-Unit Startup MOQ",
        description: "Custom bottle sizing, hydrosol profiles, and end-to-end private label packaging."
      }
    ],
    expandHeadline: "Add Gentle Micellar Cleansers to Your Skincare Line",
    expandParagraphs: [
      "Micellar cleansers serve as both an everyday first-cleanse step and a convenient travel essential.",
      "Request soothing Rose, Cucumber, or Niacinamide micellar samples from our Ahmedabad lab."
    ]
  },

  "scrubs-exfoliations": {
    slug: "scrubs-exfoliations",
    categorySlug: "cleansers",
    categoryTitle: "Cleansers",
    name: "Scrubs & Exfoliations",
    headline: "Private Label Facial Scrub & Exfoliation Manufacturer",
    tagline: "Jojoba Bead, Arabica Coffee & AHA/BHA Micro-Polish Facial Exfoliator",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-cleansers.png",
    imageAlt: "Private Label Facial Scrubs and Exfoliations - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a trusted Private Label Facial Scrub & Exfoliation Manufacturer in Ahmedabad, creating balanced physical and enzymatic exfoliators that polish away dead skin cells, blackheads, and tan without scratching delicate facial skin.",
      "Choose from spherical biodegradable Jojoba Wax Beads, micro-milled Rice & Walnut Polish, Arabica Coffee De-Tan Cream Scrubs, or Glycolic + Papaya Enzyme exfoliating gels tailored to your brand positioning.",
      "Each scrub is suspended in a soothing Aloe Vera, Shea, and Vitamin E cream-gel base so skin feels supple, bright, and conditioned immediately after rinsing."
    ],
    keyActives: [
      "Biodegradable Jojoba & Cellulose Beads",
      "Glycolic Acid (AHA) & Papaya Enzyme",
      "Micro-Milled Rice / Coffee / Walnut Polish",
      "Aloe Vera, Kaolin Clay & Vitamin E"
    ],
    skinTypes: [
      "Dull & Sun-Tanned Facial Skin",
      "Blackhead-Prone Nose & Chin",
      "Uneven & Rough Texture",
      "Weekly Salon & Home Facial Prep"
    ],
    format: "Cream-Gel Micro-Exfoliating Wash",
    pH: "pH 4.8 - 5.4",
    packagingOptions: [
      "100g / 150g Matte Squeeze Tubes",
      "100g Wide-Mouth Frosted Cream Jars",
      "60ml Travel Polish Tubes",
      "Salon 500g Backbar Facial Tubs"
    ],
    whyChoosePoints: [
      {
        title: "Non-Scratching Spherical Granules",
        description: "Uniformly sized biodegradable beads prevent microscopic skin tears."
      },
      {
        title: "Even Suspension Without Settling",
        description: "Rheology-balanced gel-cream keeps exfoliating particles evenly distributed."
      },
      {
        title: "Brightening & Blackhead Control",
        description: "Optional AHA/BHA boost accelerates cellular turnover and clears congested pores."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Custom grit intensity, botanical color, and fragrance tailored in Ahmedabad."
      }
    ],
    expandHeadline: "Formulate High-Converting Facial Scrubs & Exfoliations",
    expandParagraphs: [
      "From daily gentle rice-polish cleansers to weekly salon de-tan scrubs, Mani Lifestyle builds standout exfoliation SKUs.",
      "Contact our R&D desk to test texture and grit samples."
    ]
  },

  "facial-wipes": {
    slug: "facial-wipes",
    categorySlug: "cleansers",
    categoryTitle: "Cleansers",
    name: "Facial Wipes",
    headline: "Private Label Facial Cleansing Wipes Manufacturer",
    tagline: "Alcohol-Free Aloe, Cucumber & Micellar Biodegradable Facial Wipes",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-cleansers.png",
    imageAlt: "Private Label Facial Wipes Pack - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Facial Cleansing Wipes saturated in pH-balanced, alcohol-free botanical micellar lotions for instant sweat, dust, and makeup removal on the move.",
      "Our soft, spunlace non-woven and biodegradable viscose substrates are infused with Aloe Vera Juice, Cucumber Extract, Chamomile, Vitamin E, and mild glucosides that refresh skin without irritation or lint residue.",
      "Packaged in high-barrier moisture-lock flow packs and flip-top hard-lid pouches to ensure every wipe stays generously moist from the first sheet to the last."
    ],
    keyActives: [
      "Aloe Vera & Cucumber Botanical Hydrosol",
      "Mild Micellar Glucoside Cleansing Lotion",
      "Chamomile Extract & Vitamin E",
      "100% Alcohol-Free & Paraben-Free"
    ],
    skinTypes: [
      "Travel, Gym & Daily Commute",
      "Sensitive & Acne-Prone Skin",
      "Quick Makeup & Sunscreen Refresh",
      "All Skin Profiles"
    ],
    format: "Pre-Moistened Spunlace / Viscose Wipes",
    pH: "pH 5.3 - 5.8",
    packagingOptions: [
      "25-Count / 30-Count Resealable Flow Packs",
      "Moisture-Lock Flip-Top Hard Lid Packs",
      "10-Count Pocket Travel Packs",
      "Individually Wrapped Single-Use Sachets"
    ],
    whyChoosePoints: [
      {
        title: "Plush, Tear-Resistant Fabric",
        description: "Soft honeycomb or plain spunlace sheets glide smoothly without tugging skin."
      },
      {
        title: "Long-Term Moisture Retention",
        description: "Multi-layer foil-lined barrier pouches prevent premature drying on retail shelves."
      },
      {
        title: "Custom Scent & Active Options",
        description: "Available in Refreshing Cucumber, Rosewater, Charcoal Detox, and Unscented Baby-Soft."
      },
      {
        title: "Hygienic Cleanroom Saturation",
        description: "Automated lotion dosing and microbiological QC clearance on every batch."
      }
    ],
    expandHeadline: "Launch Convenience-Driven Facial Wipes",
    expandParagraphs: [
      "Facial wipes are a staple impulse and travel SKU for modern personal care and beauty brands.",
      "Partner with Mani Lifestyle for custom sheet gsm, lotion formulation, and printed pouch packaging."
    ]
  },

  "makeup-remover": {
    slug: "makeup-remover",
    categorySlug: "cleansers",
    categoryTitle: "Cleansers",
    name: "Makeup Remover",
    headline: "Private Label Makeup Remover Manufacturer",
    tagline: "Bi-Phase & Melting Lipid Waterproof Makeup & Long-Wear SPF Remover",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-cleansers.png",
    imageAlt: "Private Label Makeup Remover Bottle - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a specialized Private Label Makeup Remover Manufacturer in Ahmedabad, formulating high-efficacy bi-phase liquids, emulsifying cleansing oils, and melting cleansing balms that dissolve waterproof mascara, matte liquid lipsticks, and water-resistant sunscreens in seconds.",
      "We pair lightweight plant esters—Squalane, Sweet Almond, and Rice Bran Oil—with gentle Polyglyceryl emulsifiers and soothing Bisabolol so cosmetics break down effortlessly without tugging lashes or leaving cloudy eye haze.",
      "Every formula rinses clean with water or wipes away cleanly without clogging pores, making it ideal as Step 1 of a modern double-cleansing routine."
    ],
    keyActives: [
      "Plant Squalane & Rice Bran Lipid Esters",
      "Sweet Almond & Cold-Pressed Jojoba Oil",
      "Polyglyceryl-4 Oleate Gentle Emulsifier",
      "Chamomile Bisabolol & Vitamin E"
    ],
    skinTypes: [
      "Waterproof & Long-Wear Makeup Users",
      "Sensitive Eyes & Contact Lens Wearers",
      "Dry, Combination & Acne-Prone (Non-Comedogenic)",
      "Double-Cleansing Skincare Routines"
    ],
    format: "Bi-Phase Liquid / Emulsifying Oil / Melting Balm",
    pH: "pH 5.5 - 6.2",
    packagingOptions: [
      "100ml / 150ml Clear Bi-Phase Shake Bottles",
      "150ml Emulsifying Cleansing Oil Pumps",
      "100g Melting Cleansing Balm Jars with Spatula",
      "Custom Leak-Proof Travel Caps"
    ],
    whyChoosePoints: [
      {
        title: "Instant Waterproof Breakdown",
        description: "Dissolves stubborn silicone-based foundations, kajal, and matte lip stains effortlessly."
      },
      {
        title: "Zero Cloudy Eye Haze",
        description: "Clean-rinsing ester ratio leaves delicate eyelids comfortable and vision clear."
      },
      {
        title: "Non-Comedogenic Lipid Profile",
        description: "Emulsifies into a light milk on contact with water so pores stay clear."
      },
      {
        title: "WHO-GMP & 500-Unit Startup MOQ",
        description: "Custom bi-phase tinting, scent-free options, and end-to-end packaging from Ahmedabad."
      }
    ],
    expandHeadline: "Add High-Performance Makeup Removers to Your Cleansers Line",
    expandParagraphs: [
      "Complete your cleansing category with a bi-phase remover, cleansing oil, or sorbet cleansing balm tailored to Indian makeup wearers.",
      "Request bench samples from Mani Lifestyle's R&D laboratory today."
    ]
  },

  "waterless-face-cleanser": {
    slug: "waterless-face-cleanser",
    categorySlug: "cleansers",
    categoryTitle: "Cleansers",
    name: "Waterless Face Cleanser",
    headline: "Private Label Waterless Face Cleanser Manufacturer",
    tagline: "No-Rinse Hydro-Fluid & Dry-Foam Botanical Travel Facial Cleanser",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-cleansers.png",
    imageAlt: "Private Label Waterless Face Cleanser - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle pioneers Private Label Waterless Face Cleansers engineered for modern on-the-go lifestyles—allowing users to cleanse away sweat, dust, and excess oil without needing a sink or running tap water.",
      "Our no-rinse formula combines Witch Hazel and Damask Rose Hydrosols with ultra-mild Coco-Glucoside micelles, Hyaluronic Acid, Panthenol, and Tea Tree Extract; simply pump or mist onto skin and wipe away with a soft tissue or cotton pad.",
      "Ideal for long flights, road trips, outdoor treks, post-gym refreshes, and eco-conscious sustainable beauty brands looking to reduce water usage."
    ],
    keyActives: [
      "Damask Rose & Witch Hazel Hydrosols",
      "Ultra-Mild Coco-Glucoside Micelles",
      "Hyaluronic Acid & D-Panthenol",
      "Tea Tree & Aloe Barbadensis Extract"
    ],
    skinTypes: [
      "Travelers, Flyers & Outdoor Athletes",
      "Post-Workout & Mid-Day Oil Refresh",
      "Sensitive & Post-Procedure Care",
      "Eco-Conscious Waterless Beauty Brands"
    ],
    format: "No-Rinse Self-Evaporating Hydro-Foam / Mist",
    pH: "pH 5.3 - 5.7",
    packagingOptions: [
      "100ml / 150ml Self-Foaming Travel Pumps",
      "100ml Fine Mist Spray Bottles",
      "75ml TSA-Friendly Squeeze Tubes",
      "Custom Eco-Minimalist Labels"
    ],
    whyChoosePoints: [
      {
        title: "Clean Skin Anywhere — Zero Tap Water",
        description: "Lifts impurities cleanly onto a tissue or cotton pad with no rinsing required."
      },
      {
        title: "Zero Sticky or Soapy After-Feel",
        description: "Precision micelle concentration evaporates cleanly while leaving Hyaluronic Acid hydration."
      },
      {
        title: "High-Differentiation Niche SKU",
        description: "Stands out in travel-care, men's grooming, and sustainable clean-beauty catalogs."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Developed and stability-tested in our Ahmedabad cleanroom campus."
      }
    ],
    expandHeadline: "Innovate With Waterless Facial Cleansing",
    expandParagraphs: [
      "Position your brand at the forefront of convenience and water-saving skincare with a no-rinse facial cleanser.",
      "Contact Mani Lifestyle to test our dry-foam and mist waterless cleanser prototypes."
    ]
  },

  "skin-tonics": {
    slug: "skin-tonics",
    categorySlug: "toners-mists",
    categoryTitle: "Toners & Mists",
    name: "Skin Tonics",
    headline: "Private Label Skin Tonic Manufacturer",
    tagline: "pH-Restoring Botanical & Mineral Electrolyte Daily Facial Skin Tonic",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-toners-mists.png",
    imageAlt: "Private Label Skin Tonics Bottle - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a specialized Private Label Skin Tonic Manufacturer in Ahmedabad, crafting refreshing, pH-balanced daily skin tonics that immediately restore skin equilibrium after cleansing and hard-water washing.",
      "Our formulation combines alcohol-free Witch Hazel and Rose Hydrosols with Sodium PCA, Magnesium & Zinc Electrolytes, D-Panthenol (Pro-Vitamin B5), and Green Tea Polyphenols to tone pores, calm redness, and prep the epidermis for faster serum penetration.",
      "Compounded in ISO 22716 and WHO-GMP cleanroom suites with crystal-clear stability and fine-mist atomizer compatibility."
    ],
    keyActives: [
      "Witch Hazel & Damask Rose Hydrosol",
      "Sodium PCA & Magnesium Electrolytes",
      "D-Panthenol (Pro-Vitamin B5)",
      "Green Tea Polyphenols & Glycerin"
    ],
    skinTypes: [
      "All Skin Types",
      "Normal to Combination Skin",
      "Post-Cleanse pH Recovery",
      "Daily Morning & Night Prep"
    ],
    format: "Water-Light Refreshing Tonic",
    pH: "pH 5.2 - 5.6",
    packagingOptions: [
      "100ml / 150ml Fine-Mist Spray Bottles",
      "150ml / 200ml Frosted Pour Bottles",
      "100ml Amber Glass Atomizers",
      "Custom Minimalist Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Immediate Post-Wash pH Reset",
        description: "Buffers alkaline tap-water residue back to skin-healthy pH 5.4 in seconds."
      },
      {
        title: "Boosts Serum Absorption",
        description: "Damp, electrolyte-primed skin absorbs Vitamin C, Niacinamide, and Hyaluronic serums more evenly."
      },
      {
        title: "Zero-Sting Alcohol-Free Base",
        description: "Tones and refreshes cleanly without drying denatured alcohol."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "End-to-end private labeling with full COA and microbial testing from Ahmedabad."
      }
    ],
    expandHeadline: "Launch Everyday Skin Tonics Under Your Brand",
    expandParagraphs: [
      "Skin tonics bridge cleansing and treatment serums, driving consistent daily routine adoption.",
      "Request bench samples from Mani Lifestyle's R&D desk today."
    ]
  },

  "rose-water-toner": {
    slug: "rose-water-toner",
    categorySlug: "toners-mists",
    categoryTitle: "Toners & Mists",
    name: "Rose Water Toner",
    headline: "Private Label Rose Water Toner Manufacturer",
    tagline: "Pure Steam-Distilled Kannauj Damask Rose Hydrosol Facial Toner & Mist",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-toners-mists.png",
    imageAlt: "Private Label Rose Water Toner - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures authentic Private Label Rose Water Toners crafted from pure steam-distilled Kannauj Rosa Damascena petals—never synthetic rose-scented tap water.",
      "We pair pure floral hydrosol with soothing Vegetable Glycerin, Licorice Root Extract, and optional Hyaluronic Acid to cool sun-heated skin, calm visible redness, and deliver instant dewy radiance.",
      "Micro-filtered and calibrated for ultra-fine cloud misting so customers can spritz effortlessly over bare skin, clay face packs, or finished makeup."
    ],
    keyActives: [
      "Steam-Distilled Kannauj Rose Hydrosol",
      "Botanical Glycerin & Hyaluronic Acid",
      "Licorice Root & Aloe Vera",
      "Natural Rose Bio-Flavonoids"
    ],
    skinTypes: [
      "All Skin Types",
      "Sensitive & Sun-Heated Skin",
      "Dry & Dull Complexions",
      "Over-Makeup Mid-Day Refresh"
    ],
    format: "Crystal-Clear Botanical Hydrosol Mist",
    pH: "pH 5.0 - 5.5",
    packagingOptions: [
      "100ml / 200ml Fine-Cloud Atomizer Sprays",
      "100ml Frosted Glass Luxury Mist Bottles",
      "200ml Flip-Cap Toner Bottles",
      "50ml Travel Pocket Mists"
    ],
    whyChoosePoints: [
      {
        title: "True Steam-Distilled Purity",
        description: "Preserves natural water-soluble rose actives and delicate botanical aroma."
      },
      {
        title: "Multi-Use Toner, Mist & Pack Mixer",
        description: "Works as a daily toner, cooling desk mist, and ubtan/clay mask activator."
      },
      {
        title: "Non-Drip Cloud Atomization",
        description: "Tested with fine-mist pumps for even facial dispersion without wet droplets."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Zero artificial dyes, zero parabens, and 24-month shelf stability."
      }
    ],
    expandHeadline: "Build a Bestselling Rose Water Toner SKU",
    expandParagraphs: [
      "Pure rose water toner remains one of India's highest-trust, highest-repeat skincare essentials.",
      "Contact Mani Lifestyle to evaluate pure hydrosol and Hyaluronic-enriched rose mist samples."
    ]
  },

  "herbal-extract-toners": {
    slug: "herbal-extract-toners",
    categorySlug: "toners-mists",
    categoryTitle: "Toners & Mists",
    name: "Various Herbal Ext. Toners",
    headline: "Private Label Herbal Extract Toner Manufacturer",
    tagline: "Cucumber, Neem, Tulsi, Vetiver & Chamomile Botanical Extract Toners",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-toners-mists.png",
    imageAlt: "Private Label Herbal Extract Toners - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a trusted Private Label Herbal Extract Toner Manufacturer in India, formulating clean-beauty and ayurvedic botanical toners infused with standardized plant extracts and pure hydrosols.",
      "Choose from Cooling Cucumber & Mint, Purifying Neem & Tulsi, Grounding Vetiver (Khus) & Sandalwood, or Calming Chamomile & Calendula—each enhanced with Aloe Barbadensis Juice and 2% Niacinamide for modern skin efficacy.",
      "Every herbal extract is cold-processed and micro-filtered in our Ahmedabad cleanrooms to prevent sedimentation and ensure crisp visual clarity."
    ],
    keyActives: [
      "Cucumber, Neem & Tulsi Extracts",
      "Vetiver (Khus) & Chamomile Distillate",
      "Aloe Barbadensis Juice",
      "Niacinamide 2% & Panthenol"
    ],
    skinTypes: [
      "Normal to Combination Skin",
      "Ayurvedic & Herbal Brand Lines",
      "Humid-Climate Oily Skin",
      "Sensitive & Irritated Profiles"
    ],
    format: "Phyto-Infused Herbal Toner",
    pH: "pH 5.0 - 5.6",
    packagingOptions: [
      "100ml / 150ml Amber PET Spray Bottles",
      "200ml Clear Pour-Cap Bottles",
      "100ml Green-Tinted Atomizers",
      "Ayurvedic Kraft & Foil Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Sediment-Free Micro-Filtration",
        description: "Botanical extracts stay cleanly suspended without clouding or clogging spray nozzles."
      },
      {
        title: "Customizable Single or Multi-Herb Blends",
        description: "Tailor exact herbal profiles to match your cleanser, serum, and moisturizer range."
      },
      {
        title: "Gentle Daily Purification",
        description: "Balances excess oil and calms environmental stress naturally."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Accessible startup production with complete stability and COA backing."
      }
    ],
    expandHeadline: "Craft Signature Herbal Extract Toners",
    expandParagraphs: [
      "Combine India's trusted botanical heritage with modern cleanroom precision.",
      "Reach out to our Ahmedabad R&D team for Cucumber, Neem-Tulsi, or Vetiver toner prototypes."
    ]
  },

  "alcohol-oil-free-toners": {
    slug: "alcohol-oil-free-toners",
    categorySlug: "toners-mists",
    categoryTitle: "Toners & Mists",
    name: "Alcohol & Oil Free Toners",
    headline: "Private Label Alcohol & Oil Free Toner Manufacturer",
    tagline: "0% Ethanol, 0% Oil Ultra-Gentle Non-Comedogenic Cica & Hyaluronic Toner",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-toners-mists.png",
    imageAlt: "Private Label Alcohol and Oil Free Toner - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle formulates Private Label Alcohol & Oil Free Toners engineered for reactive, acne-prone, and barrier-sensitive consumers who want pure hydration without ethanol sting or comedogenic oils.",
      "Our weightless aqueous matrix blends Centella Asiatica (Cica), Multi-Molecular Hyaluronic Acid, Betaine, Allantoin, and Panthenol to calm redness, replenish water content, and leave zero tacky or oily residue.",
      "Ideal for clinical dermatology brands, fungal-acne-safe skincare lines, and post-procedure soothing protocols."
    ],
    keyActives: [
      "Centella Asiatica (Cica) Extract",
      "Hyaluronic Acid & Natural Betaine",
      "Allantoin & D-Panthenol",
      "0% Denatured Alcohol & 0% Oils"
    ],
    skinTypes: [
      "Sensitive & Reactive Skin",
      "Acne-Prone & Oil-Intolerant Skin",
      "Post-Laser / Post-Peel Care",
      "Teenage & Minimalist Routines"
    ],
    format: "Weightless Aqueous Hydro-Toner",
    pH: "pH 5.2 - 5.6",
    packagingOptions: [
      "150ml / 200ml Minimalist Pour Bottles",
      "100ml Fine-Mist Spray Bottles",
      "Frosted Clinical PET Bottles",
      "Fragrance-Free / Clinical Labeling"
    ],
    whyChoosePoints: [
      {
        title: "Zero Ethanol, Zero Essential Oils",
        description: "Eliminates common sensitizers so even compromised barriers stay calm."
      },
      {
        title: "Non-Comedogenic Water-Light Feel",
        description: "Absorbs instantly without triggering congestion or mid-day shine."
      },
      {
        title: "Dermatology & Pharmacy Ready",
        description: "Clean INCI list built for high-trust clinical and sensitive-skin positioning."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Compounded in sterile Ahmedabad cleanrooms with full batch traceability."
      }
    ],
    expandHeadline: "Launch Ultra-Gentle Alcohol & Oil Free Toners",
    expandParagraphs: [
      "Sensitive-skin consumers actively check labels for alcohol-free and oil-free claims.",
      "Contact Mani Lifestyle to order bench samples of our Cica + Hyaluronic hydro-toner."
    ]
  },

  "stronger-toners": {
    slug: "stronger-toners",
    categorySlug: "toners-mists",
    categoryTitle: "Toners & Mists",
    name: "Stronger Toners",
    headline: "Private Label Pore-Tightening & Stronger Astringent Toner Manufacturer",
    tagline: "Concentrated Witch Hazel, Niacinamide 5% & Zinc PCA Oil-Control Astringent",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-toners-mists.png",
    imageAlt: "Private Label Stronger Astringent Toner - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Stronger Astringent Toners formulated specifically for very oily skin, enlarged pores, humid tropical weather, and post-shave pore tightening.",
      "Our high-potency clarifying matrix combines concentrated Witch Hazel Distillate, 5% Niacinamide, Zinc PCA, Willow Bark, and Green Tea Polyphenols to sweep away stubborn residual sebum and deliver an immediate crisp, matte pore-tightening feel.",
      "Available with optional cooling menthol esters or crisp botanical eucalyptus notes without harsh skin-stripping solvents."
    ],
    keyActives: [
      "Concentrated Witch Hazel Distillate",
      "Niacinamide 5% & Zinc PCA",
      "White Willow Bark & Green Tea",
      "Optional Cooling Menthol Ester"
    ],
    skinTypes: [
      "Very Oily & Greasy Skin",
      "Visible Enlarged Pores",
      "Men's Grooming & Post-Shave Care",
      "Humid Summer Oil Control"
    ],
    format: "Clarifying Pore-Tightening Lotion",
    pH: "pH 4.5 - 5.0",
    packagingOptions: [
      "100ml / 200ml Flip-Cap Bottles",
      "150ml Cotton-Pad Push Dispensers",
      "Matte Dark Charcoal/Navy PET Bottles",
      "Custom Tamper-Evident Neck Seals"
    ],
    whyChoosePoints: [
      {
        title: "Visible Pore-Refining Action",
        description: "High-strength Witch Hazel and 5% Niacinamide visibly minimize open pore appearance."
      },
      {
        title: "Long-Lasting Matte T-Zone",
        description: "Zinc PCA regulates excess sebum output for hours after application."
      },
      {
        title: "Crisp Refresh Without Harshness",
        description: "Delivers strong astringent clarity while avoiding excessive barrier irritation."
      },
      {
        title: "WHO-GMP & 500-Unit Startup MOQ",
        description: "Rapid private label scaling from our Ahmedabad manufacturing campus."
      }
    ],
    expandHeadline: "Develop High-Efficacy Oil-Control & Astringent Toners",
    expandParagraphs: [
      "Serve oily-skin and men's grooming customers looking for noticeable pore-tightening performance.",
      "Request a custom potency sample from Mani Lifestyle's R&D bench."
    ]
  },

  "toner-for-dry-skin": {
    slug: "toner-for-dry-skin",
    categorySlug: "toners-mists",
    categoryTitle: "Toners & Mists",
    name: "Toner for Dry Skin",
    headline: "Private Label Hydrating Toner for Dry Skin Manufacturer",
    tagline: "Triple Hyaluronic, Rice Ferment, Ceramides & Polyglutamic Milky Essence Toner",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-toners-mists.png",
    imageAlt: "Private Label Toner for Dry Skin - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle crafts Private Label Toners for Dry Skin that perform like Korean-style essence toners—flooding tight, flaky, dehydrated skin with multi-layer humectants and barrier-supporting lipids.",
      "Our milky or cushiony-essence formula combines Triple-Weight Hyaluronic Acid, Polyglutamic Acid, Fermented Rice Water Filtrate, Ceramides, Squalane, and Colloidal Oat to soften dry patches immediately after cleansing.",
      "Designed for multi-layer '7-skin' hydration routines, winter skincare collections, and mature dry-skin regimens."
    ],
    keyActives: [
      "Triple Hyaluronic & Polyglutamic Acid",
      "Fermented Rice Water Filtrate",
      "Ceramide Complex & Olive Squalane",
      "Colloidal Oatmeal & D-Panthenol"
    ],
    skinTypes: [
      "Dry & Flaky Skin",
      "Dehydrated Tight Complexions",
      "Mature & Winter Barrier Care",
      "Glass-Skin Essence Routines"
    ],
    format: "Essence-Rich Hydrating Milky Toner",
    pH: "pH 5.2 - 5.6",
    packagingOptions: [
      "100ml / 150ml Frosted Pour Bottles",
      "150ml Drop-Cap Glass Bottles",
      "100ml Moisturizing Mist Pumps",
      "Luxury Pastel Outer Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Essence-Level Plump Hydration",
        description: "Polyglutamic and Hyaluronic acids bind water deeply without feeling sticky."
      },
      {
        title: "Ceramide & Rice Ferment Nourishment",
        description: "Restores supple bounce and luminosity to parched, dull skin."
      },
      {
        title: "Stable Milky Micro-Emulsion",
        description: "Remains uniformly silky without separation across 36-month shelf life."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Custom viscosity (clear essence or milky toner) formulated in Ahmedabad."
      }
    ],
    expandHeadline: "Launch Barrier-Rich Toners for Dry Skin",
    expandParagraphs: [
      "Milky and rice-ferment hydrating toners are among the fastest-growing D2C skincare formats.",
      "Contact Mani Lifestyle to test both clear-essence and milky ceramide toner variants."
    ]
  },

  "toner-for-blemished-skin": {
    slug: "toner-for-blemished-skin",
    categorySlug: "toners-mists",
    categoryTitle: "Toners & Mists",
    name: "Toner for Blemished Skin",
    headline: "Private Label Toner for Blemished & Acne-Prone Skin Manufacturer",
    tagline: "1% Salicylic Acid (BHA), Tea Tree, Cica & Zinc PCA Clarifying Treatment Toner",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-toners-mists.png",
    imageAlt: "Private Label Toner for Blemished Skin - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a specialized Private Label Anti-Blemish Toner Manufacturer in India, formulating leave-on clarifying toners that keep acne-prone pores clear between cleansing and moisturizing.",
      "We pair 1% Salicylic Acid (BHA) with Pure Australian Tea Tree Oil, Neem Extract, Zinc PCA, 3% Niacinamide, and Centella Asiatica (Cica) to dissolve pore congestion, calm active pimple redness, and help fade post-blemish marks.",
      "Buffered at pH 4.0–4.6 so BHA remains bio-available and effective while Aloe Vera prevents dry flaking around healing spots."
    ],
    keyActives: [
      "Salicylic Acid 1% (Lipophilic BHA)",
      "Australian Tea Tree & Neem Extracts",
      "Zinc PCA & 3% Niacinamide",
      "Centella Asiatica (Cica) & Aloe"
    ],
    skinTypes: [
      "Blemished & Acne-Prone Skin",
      "Blackheads, Whiteheads & Chin Congestion",
      "Oily & Combination Skin",
      "Back & Shoulder Blemish Mist Option"
    ],
    format: "Targeted Anti-Blemish Treatment Toner",
    pH: "pH 4.0 - 4.6",
    packagingOptions: [
      "100ml / 150ml Flip-Top Toner Bottles",
      "100ml 360° Fine Mist Spray (Body Acne)",
      "Amber Clinical UV-Shield PET",
      "Color-Coded Acne Care Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Leave-On Pore Decongestion",
        description: "Penetrates sebum-filled follicles to prevent new whiteheads and blackheads."
      },
      {
        title: "Calms Active Redness With Cica",
        description: "Pairs acne-fighting BHA with soothing Centella so blemishes settle faster."
      },
      {
        title: "Face & Back-Acne Versatility",
        description: "Can be packaged in cotton-pad pour bottles or fine-spray body mist bottles."
      },
      {
        title: "FDCA & WHO-GMP Compliant",
        description: "Stability-tested and produced in Ahmedabad starting at 500 units."
      }
    ],
    expandHeadline: "Add Targeted Blemish Toners to Your Acne Care Line",
    expandParagraphs: [
      "Leave-on BHA + Tea Tree toners significantly boost results when paired with pimple control face washes.",
      "Request bench samples from Mani Lifestyle's R&D laboratory today."
    ]
  },

  "toner-for-mild-exfoliation": {
    slug: "toner-for-mild-exfoliation",
    categorySlug: "toners-mists",
    categoryTitle: "Toners & Mists",
    name: "Toner for Mild Exfoliation",
    headline: "Private Label Mild Exfoliating Toner Manufacturer",
    tagline: "3% PHA (Gluconolactone), Lactic Acid & Glycolic Gentle Resurfacing Toner",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-toners-mists.png",
    imageAlt: "Private Label Mild Exfoliating Toner - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle formulates Private Label Mild Exfoliating Toners designed for daily glow maintenance—delivering gentle chemical resurfacing without the stinging, redness, or peeling of high-percentage acid peels.",
      "Our buffered acid complex combines 3% Gluconolactone (PHA)—a larger-molecule gentle acid that also hydrates—with 2% Lactic & Glycolic AHA, Licorice Root Extract, Aloe Vera, and Allantoin to sweep away dull surface cells and refine uneven tone.",
      "Calibrated at pH 3.8–4.4 for reliable mild exfoliation that suits sensitive acid beginners as well as daily glass-skin routines."
    ],
    keyActives: [
      "3% Gluconolactone (Gentle PHA)",
      "2% Lactic & Glycolic Acid (AHA)",
      "Licorice Root & Bearberry Extract",
      "Aloe Vera, Glycerin & Allantoin"
    ],
    skinTypes: [
      "Dull & Uneven Skin Tone",
      "Mild Rough Texture & Sun Tan",
      "Sensitive Acid Beginners",
      "Daily Glow & Pigmentation Prep"
    ],
    format: "Daily Gentle Acid Resurfacing Liquid",
    pH: "pH 3.8 - 4.4",
    packagingOptions: [
      "100ml / 150ml Amber Pour Bottles",
      "150ml Cotton-Pad Push Dispensers",
      "UV-Protected Frosted PET Bottles",
      "Clinical Percentage-Forward Cartons"
    ],
    whyChoosePoints: [
      {
        title: "PHA + AHA Humectant Synergy",
        description: "Gluconolactone exfoliates mildly while drawing moisture into surface skin."
      },
      {
        title: "Zero Harsh Peeling or Stinging",
        description: "Buffered pH delivers gradual luminosity safe for regular evening use."
      },
      {
        title: "Enhances Brightening Routines",
        description: "Clears dead keratin buildup so Vitamin C and Alpha Arbutin serums work better."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Precision pH-monitored compounding in our Ahmedabad cleanroom facility."
      }
    ],
    expandHeadline: "Launch Gentle Daily Exfoliating Toners",
    expandParagraphs: [
      "PHA and low-strength AHA glow toners are a high-repeat hero SKU for modern skincare brands.",
      "Contact Mani Lifestyle to test 3% PHA and 5% Glycolic/Lactic toner prototypes."
    ]
  },

  "face-moisture": {
    slug: "face-moisture",
    categorySlug: "suncare-moisturizers",
    categoryTitle: "Moisturizers",
    name: "Face Moisture",
    headline: "Private Label Face Moisture & Daily Emollient Manufacturer",
    tagline: "Lightweight Squalane, Hyaluronic Acid & Shea Everyday Facial Moisturizer",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-moisturizers.png",
    imageAlt: "Private Label Face Moisture Bottle - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a trusted Private Label Face Moisture Manufacturer in Ahmedabad, crafting balanced daily emollient lotions that protect, soften, and lubricate facial skin without heavy pore congestion.",
      "Our formulation blends Plant Squalane, Multi-Molecular Hyaluronic Acid, Vitamin E, and Micro-Whipped Shea Esters to replenish natural sebum lipids and lock in 24-hour hydration across humid Indian summers and dry winters.",
      "Engineered in ISO 22716 and WHO-GMP cleanroom suites with a breathable, dry-to-touch satin finish ideal for both bare skin and under sunscreen or makeup."
    ],
    keyActives: [
      "Plant Squalane & Shea Lipid Esters",
      "Multi-Molecular Hyaluronic Acid",
      "D-Panthenol (Pro-Vit B5) & Vitamin E",
      "Niacinamide 2% & Aloe Barbadensis"
    ],
    skinTypes: [
      "Normal to Combination Skin",
      "Daily Morning & Night Hydration",
      "Sensitive & Teen Skincare Lines",
      "Humid Tropical Climates"
    ],
    format: "Breathable Emollient Face Lotion",
    pH: "pH 5.3 - 5.7",
    packagingOptions: [
      "50ml / 100ml Airless Pump Bottles",
      "50g Frosted Glass Cream Jars",
      "100ml Matte Flip-Top Tubes",
      "Custom Pastel & Metallic Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Non-Greasy Emollient Balance",
        description: "Softens and lubricates the epidermis while absorbing cleanly within seconds."
      },
      {
        title: "24-Hour Moisture Retention",
        description: "Humectant + emollient synergy prevents mid-day tightness and dehydration lines."
      },
      {
        title: "Customizable Botanical Profiles",
        description: "Tailor with Rosehip, Rice Milk, Green Tea, or fragrance-free clinical variants."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Full thermal stability testing and COA documentation from Ahmedabad."
      }
    ],
    expandHeadline: "Launch Everyday Face Moisture Under Your Brand",
    expandParagraphs: [
      "A reliable, non-comedogenic daily face moisturizer is the cornerstone of every skincare catalog.",
      "Request bench samples from Mani Lifestyle's R&D laboratory today."
    ]
  },

  "serums-essence": {
    slug: "serums-essence",
    categorySlug: "suncare-moisturizers",
    categoryTitle: "Moisturizers",
    name: "Serums & Essence",
    headline: "Private Label Moisturizing Serum & Essence Manufacturer",
    tagline: "Concentrated Bifida Ferment, Snail-Free Mucin & Hyaluronic Moisture Essence",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-moisturizers.png",
    imageAlt: "Private Label Moisturizing Serums and Essence - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Moisturizing Serums & Essences designed to bridge feather-light watery essences and rich barrier creams—delivering concentrated active hydration deep into the stratum corneum.",
      "Our R&D bench combines Bifida & Rice Ferment Filtrates, Phyto-Mucin (vegan okra/yam mucin), Triple Hyaluronic Acid, and Beta-Glucan to plump fine dehydration lines and restore glass-skin luminosity.",
      "Formulated with silky, fast-penetrating slip that layers effortlessly under moisturizers and sunscreens with zero pilling."
    ],
    keyActives: [
      "Bifida & Fermented Rice Filtrates",
      "Vegan Phyto-Mucin & Beta-Glucan",
      "Triple-Weight Hyaluronic Acid",
      "Niacinamide 3% & Panthenol"
    ],
    skinTypes: [
      "Dehydrated & Dull Skin",
      "Glass-Skin K-Beauty Routines",
      "Mature & Fine-Line Prone Skin",
      "Sensitive & Barrier-Stressed Skin"
    ],
    format: "Concentrated Emulsion Serum-Essence",
    pH: "pH 5.2 - 5.6",
    packagingOptions: [
      "30ml / 50ml Glass Dropper Bottles",
      "50ml / 100ml Frosted Essence Pump Bottles",
      "Airless Serum Dispensers",
      "Luxury Embossed Outer Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Zero-Pilling Layering Texture",
        description: "Absorbs cleanly beneath day creams, night creams, and broad-spectrum SPFs."
      },
      {
        title: "Vegan Phyto-Mucin & Ferments",
        description: "Delivers cushiony bounce and barrier resilience using 100% cruelty-free actives."
      },
      {
        title: "High-Potency Hydration Matrix",
        description: "Boosts epidermal moisture levels rapidly for visibly smoother skin texture."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Compounded in Ahmedabad cleanrooms with flexible startup batch sizes."
      }
    ],
    expandHeadline: "Add Glass-Skin Serums & Essences to Your Moisturizer Line",
    expandParagraphs: [
      "Hybrid serum-essences command strong margins and high repeat demand in modern D2C skincare.",
      "Contact Mani Lifestyle to test custom essence and serum prototypes."
    ]
  },

  "face-oil": {
    slug: "face-oil",
    categorySlug: "suncare-moisturizers",
    categoryTitle: "Moisturizers",
    name: "Face Oil",
    headline: "Private Label Botanical & Kumkumadi Face Oil Manufacturer",
    tagline: "Cold-Pressed Rosehip, Squalane, Moroccan Argan & Saffron Elixir Face Oil",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-moisturizers.png",
    imageAlt: "Private Label Botanical Face Oil - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a specialized Private Label Face Oil Manufacturer in India, crafting luxurious dry-touch botanical facial oils and traditional Kumkumadi saffron elixirs that seal in moisture and impart an instant lit-from-within glow.",
      "We blend cold-pressed Rosehip Seed Oil, Olive Squalane, Moroccan Argan, Jojoba Oil, and Bakuchiol (or Kashmiri Saffron & Lotus extracts) with natural Tocopherol (Vitamin E) for oxidative stability without mineral oils or silicones.",
      "Calibrated for rapid absorption so even combination skin enjoys deep lipid nourishment without heavy greasiness."
    ],
    keyActives: [
      "Cold-Pressed Rosehip & Moroccan Argan",
      "100% Sugarcane/Olive Squalane & Jojoba",
      "Bakuchiol / Kashmiri Saffron (Kumkumadi)",
      "Natural Tocopherol (Vitamin E)"
    ],
    skinTypes: [
      "Dry, Mature & Lipid-Depleted Skin",
      "Dull & Uneven Complexions",
      "Winter Night-Seal & Facial Gua Sha",
      "Luxury Ayurvedic & Clean-Beauty Lines"
    ],
    format: "Dry-Touch Botanical Facial Oil",
    pH: "Anhydrous Oil Blend",
    packagingOptions: [
      "15ml / 30ml Amber & Frosted Glass Droppers",
      "30ml UV-Protected Luxury Pipette Bottles",
      "10ml Roll-On Travel Elixirs",
      "Rigid Gift & Rigid-Tube Packaging"
    ],
    whyChoosePoints: [
      {
        title: "100% Mineral-Oil & Silicone Free",
        description: "Pure cold-pressed botanical lipids and bio-identical squalane for authentic skin nourishment."
      },
      {
        title: "Dry-Touch Non-Greasy Finish",
        description: "Balanced fatty-acid profile sinks in quickly for glow without clogged pores."
      },
      {
        title: "Antioxidant Rancidity Protection",
        description: "Stabilized with natural Vitamin E and nitrogen-flushed filling for long shelf life."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Available in Rosehip Glow, Bakuchiol Anti-Aging, and Kumkumadi Ayurvedic variants."
      }
    ],
    expandHeadline: "Launch Luxury Botanical Face Oils",
    expandParagraphs: [
      "Facial oils elevate brand prestige and pair naturally with night creams and facial massage tools.",
      "Request bench samples of our Rosehip, Squalane, and Kumkumadi face oils today."
    ]
  },

  "ceramide-moisturizer": {
    slug: "ceramide-moisturizer",
    categorySlug: "suncare-moisturizers",
    categoryTitle: "Moisturizers",
    name: "With Ceramides",
    headline: "Private Label Ceramide Barrier Moisturizer Manufacturer",
    tagline: "5-Ceramide Complex (NP/AP/EOP), Cholesterol & Rice Milk Barrier Repair Cream",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-moisturizers.png",
    imageAlt: "Private Label Ceramide Moisturizer Jar - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Ceramide Moisturizers engineered around the skin's golden 3:1:1 lipid ratio of Ceramides, Cholesterol, and Free Fatty Acids to rebuild compromised skin barriers.",
      "Enriched with Ceramides NP, AP, and EOP alongside Madecassoside (Cica), Colloidal Oatmeal, Hyaluronic Acid, and Niacinamide, this cushioning cream calms redness, stops trans-epidermal water loss (TEWL), and repairs over-exfoliated skin.",
      "Formulated without drying alcohols, sulfates, or heavy comedogenic waxes—making it a top choice for clinical dermatology and barrier-first D2C brands."
    ],
    keyActives: [
      "5-Ceramide Complex (NP, AP, EOP, NS, EOS)",
      "Phytosphingosine & Cholesterol",
      "Centella Asiatica (Cica) & Colloidal Oat",
      "Hyaluronic Acid & 2% Niacinamide"
    ],
    skinTypes: [
      "Compromised & Sensitized Skin Barriers",
      "Post-Retinol, AHA/BHA & Acne-Medicated Skin",
      "Dry, Eczema-Prone & Redness-Prone Skin",
      "Daily Clinical Barrier Maintenance"
    ],
    format: "Lamellar Barrier Repair Emulsion",
    pH: "pH 5.2 - 5.6",
    packagingOptions: [
      "50g / 100g Airless Barrier Cream Pumps",
      "50ml Matte Clinical Squeeze Tubes",
      "50g Double-Wall Frosted Jars",
      "Dermatologist-Grade Minimalist Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Skin-Identical Lamellar Structure",
        description: "Mimics natural stratum corneum lipids for rapid barrier recovery and hydration lock."
      },
      {
        title: "Ideal Companion for Active Serums",
        description: "Buffers retinoids, vitamin C, and exfoliating acids to prevent peeling and irritation."
      },
      {
        title: "Zero-Sting Clean Clinical Base",
        description: "Fragrance-free and essential-oil-free options tailored for ultra-sensitive consumers."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Produced in Ahmedabad cleanrooms with full stability and COA verification."
      }
    ],
    expandHeadline: "Build a Hero Ceramide Barrier Moisturizer",
    expandParagraphs: [
      "Ceramide moisturizers are one of the highest-trust, highest-retention SKUs in modern skincare.",
      "Contact Mani Lifestyle to test both lightweight gel-cream and rich barrier-cream ceramide bases."
    ]
  },

  "moisturizing-dry-skin-toner": {
    slug: "moisturizing-dry-skin-toner",
    categorySlug: "suncare-moisturizers",
    categoryTitle: "Moisturizers",
    name: "Toner for Dry Skin",
    headline: "Private Label Moisturizing Toner for Dry Skin Manufacturer",
    tagline: "Milky Ceramide, Oat Milk, Rice Ferment & Hyaluronic Deep Moisture Toner",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-moisturizers.png",
    imageAlt: "Private Label Moisturizing Toner for Dry Skin - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle crafts Private Label Moisturizing Toners for Dry Skin that bridge liquid toning and cream hydration—wrapping flaky, tight skin in a comforting milky veil of humectants and emollients.",
      "Our alcohol-free emulsion-toner blends Triple Hyaluronic Acid, Fermented Rice Water, Colloidal Oat Milk, Squalane, and Ceramides to flood parched skin immediately after cleansing and prevent moisture evaporation.",
      "Perfect for layering under moisturizers in dry climates, winter skincare kits, and mature hydration regimens."
    ],
    keyActives: [
      "Triple Hyaluronic & Polyglutamic Acid",
      "Colloidal Oat Milk & Rice Ferment",
      "Olive Squalane & Ceramide Complex",
      "D-Panthenol & Allantoin"
    ],
    skinTypes: [
      "Dry & Flaky Skin",
      "Tight Post-Wash Complexions",
      "Mature & Winter-Stressed Skin",
      "Sensitive Barrier-Depleted Skin"
    ],
    format: "Milky Emollient Moisture Toner",
    pH: "pH 5.2 - 5.6",
    packagingOptions: [
      "100ml / 150ml Frosted Pour Bottles",
      "150ml Drop-Cap Glass Bottles",
      "100ml Fine-Mist Moisturizing Pumps",
      "Custom Minimalist Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Liquid-Cream Hybrid Hydration",
        description: "Combines the fast absorption of a toner with the soothing lipid comfort of a moisturizer."
      },
      {
        title: "100% Alcohol-Free & Non-Irritating",
        description: "Zero stinging on dry, wind-chapped, or sensitized facial patches."
      },
      {
        title: "Micro-Emulsion Stability",
        description: "Maintains a smooth, uniform milky consistency without phase separation."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Ready for rapid private labeling from our Ahmedabad cleanroom facility."
      }
    ],
    expandHeadline: "Add Milky Moisture Toners to Your Dry-Skin Line",
    expandParagraphs: [
      "Milky hydrating toners pair seamlessly with face moisture creams and ceramide lotions.",
      "Request bench samples from Mani Lifestyle's R&D desk today."
    ]
  },

  "instant-moisturizer": {
    slug: "instant-moisturizer",
    categorySlug: "suncare-moisturizers",
    categoryTitle: "Moisturizers",
    name: "Instant Moisturizer",
    headline: "Private Label Instant Water-Burst Moisturizer Manufacturer",
    tagline: "Fast-Absorbing Hyaluronic, Aloe & Electrolyte Oil-Free Water-Burst Cream",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-moisturizers.png",
    imageAlt: "Private Label Instant Moisturizer - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Instant Moisturizers featuring quick-break water-burst emulsion technology that transforms into cooling hydration droplets on contact and absorbs in under 10 seconds.",
      "Formulated with Multi-Weight Hyaluronic Acid, Aloe Vera Juice, Electrolyte Minerals, Niacinamide, and weightless Silicone-Free Emollients, it delivers immediate surface plumping and a smooth canvas for sunscreen or foundation.",
      "Tailored for busy morning routines, humid coastal Indian cities, and consumers who dislike waiting for heavy creams to sink in."
    ],
    keyActives: [
      "Hyaluronic Acid & Pentavitin",
      "Aloe Barbadensis & Cucumber Hydrosol",
      "Niacinamide 2% & Mineral Electrolytes",
      "Weightless Plant Hemisqualane"
    ],
    skinTypes: [
      "Oily, Combination & Normal Skin",
      "Humid-Climate Morning Routines",
      "Pre-Makeup Primer Hydration",
      "Gym & On-the-Go Skincare"
    ],
    format: "Fast-Absorb Water-Burst Cream",
    pH: "pH 5.3 - 5.7",
    packagingOptions: [
      "50g / 100g Clear-View Gel-Cream Jars",
      "50ml Airless Travel Pumps",
      "75ml Matte Squeeze Tubes",
      "Custom Gloss & Matte Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Sub-10-Second Absorption",
        description: "Breaks into micro-droplets on skin contact with zero sticky or greasy after-feel."
      },
      {
        title: "Doubles as a Makeup-Grip Primer",
        description: "Leaves skin velvety-smooth so sunscreen and foundation glide evenly without pilling."
      },
      {
        title: "72-Hour Pentavitin Hydration Lock",
        description: "Binds moisture to keratin even after light washing."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Stability-tested for hot Indian summers in our Ahmedabad R&D campus."
      }
    ],
    expandHeadline: "Launch Fast-Absorbing Instant Moisturizers",
    expandParagraphs: [
      "Instant water-burst moisturizers consistently win high ratings from oily and combination-skin buyers.",
      "Contact Mani Lifestyle to test our cooling water-burst gel-cream prototypes."
    ]
  },

  "after-shave-moisturizers": {
    slug: "after-shave-moisturizers",
    categorySlug: "suncare-moisturizers",
    categoryTitle: "Moisturizers",
    name: "After Shave Moisturizers",
    headline: "Private Label After Shave Moisturizer & Soothing Balm Manufacturer",
    tagline: "0% Alcohol Aloe, Chamomile, Witch Hazel & Cooling Menthol Post-Shave Balm",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-moisturizers.png",
    imageAlt: "Private Label After Shave Moisturizer - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a specialized Private Label After Shave Moisturizer Manufacturer in Ahmedabad, formulating modern, 0%-alcohol post-shave lotions and cooling gel-balms that calm razor burn without stinging.",
      "Our soothing matrix combines Witch Hazel Distillate, Aloe Vera, Chamomile Bisabolol, Allantoin, Panthenol, and Hyaluronic Acid with subtle cooling Menthyl Lactate to close nicks, reduce ingrown-hair bumps, and hydrate freshly shaved skin.",
      "Available in both crisp masculine wood/citrus profiles and unscented sensitive-skin variants for men's grooming D2C brands and barbershop chains."
    ],
    keyActives: [
      "Alcohol-Free Witch Hazel & Aloe Vera",
      "Chamomile Bisabolol & Allantoin",
      "D-Panthenol & Hyaluronic Acid",
      "Cooling Menthyl Lactate & Tea Tree"
    ],
    skinTypes: [
      "Freshly Shaved Face & Neck",
      "Razor-Burn & Ingrown-Hair Prone Skin",
      "Sensitive & Dry Men's Skin",
      "Barbershop & Men's Grooming Lines"
    ],
    format: "Alcohol-Free Cooling Post-Shave Balm",
    pH: "pH 5.2 - 5.6",
    packagingOptions: [
      "100ml Matte Pump Dispenser Bottles",
      "100ml Flip-Top Travel Tubes",
      "100ml Frosted Glass Grooming Bottles",
      "Masculine Matte-Black / Navy Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Zero Alcohol Sting",
        description: "Replaces harsh ethanol splashes with calming Witch Hazel, Bisabolol, and Aloe."
      },
      {
        title: "Prevents Razor Bumps & Redness",
        description: "Allantoin and Tea Tree soothe micro-nicks and keep shaved follicles clear."
      },
      {
        title: "Fast-Drying Matte Finish",
        description: "Hydrates freshly shaved skin without leaving a shiny or sticky film."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Custom cedarwood, ocean, sandalwood, or fragrance-free grooming profiles."
      }
    ],
    expandHeadline: "Expand Into High-Growth Men's Grooming Moisturizers",
    expandParagraphs: [
      "Alcohol-free after-shave moisturizers are replacing traditional stinging splashes across modern men's care.",
      "Request bench samples from Mani Lifestyle's Ahmedabad formulation lab today."
    ]
  },

  "face-sunscreen": {
    slug: "face-sunscreen",
    categorySlug: "sunscreens",
    categoryTitle: "Sunscreens",
    name: "Face Sunscreen",
    headline: "Private Label Face Sunscreen Manufacturer",
    tagline: "Zero-White-Cast SPF 50+ PA++++ Daily Facial Photoprotection Fluid",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-sunscreens.png",
    imageAlt: "Private Label Face Sunscreen Tube - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a specialized Private Label Face Sunscreen Manufacturer in Ahmedabad, engineering ultra-light SPF 30 and SPF 50+ PA++++ facial sunscreens that disappear effortlessly across all Indian skin tones with zero chalky white cast.",
      "Our R&D bench combines photostable UV filters (Tinosorb S, Tinosorb M, Uvinul A Plus) with 2% Niacinamide, Hyaluronic Acid, Centella Asiatica (Cica), and Vitamin E to defend against sunburn, tanning, and urban photoaging while soothing daily skin stress.",
      "Calibrated in ISO 22716 and WHO-GMP cleanrooms for zero eye-stinging, zero pilling under makeup, and sweat-resistant humid-climate wear."
    ],
    keyActives: [
      "Tinosorb S, Tinosorb M & Uvinul A Plus",
      "Niacinamide 2% & Hyaluronic Acid",
      "Centella Asiatica (Cica) Extract",
      "Tocopherol (Vitamin E)"
    ],
    skinTypes: [
      "All Indian & Deeper Skin Tones",
      "Normal, Oily & Combination Skin",
      "Daily Office & Outdoor Commutes",
      "Under-Makeup Smooth Primer Base"
    ],
    format: "Invisible Dewy-Matte Facial Fluid",
    pH: "pH 5.6 - 6.2",
    packagingOptions: [
      "50g Precision Slanted-Nozzle Squeeze Tubes",
      "50ml Airless UV-Shield Pump Bottles",
      "30ml Travel & Starter Tubes",
      "Custom UV-Matte Laminated Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Zero White Cast Guarantee",
        description: "Micro-emulsified UV filters blend sheer within seconds on medium to deep complexions."
      },
      {
        title: "Zero Eye-Sting Comfort",
        description: "Carefully selected filter ratios prevent migration and watering around delicate eyes."
      },
      {
        title: "Sweat & Humidity Tested",
        description: "Validated for 45°C Indian summer stability without grease or mid-day separation."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "In-house SPF profiling and end-to-end packaging from our Ahmedabad campus."
      }
    ],
    expandHeadline: "Launch a Hero Daily Face Sunscreen Under Your Brand",
    expandParagraphs: [
      "Facial sunscreen is the fastest-growing daily repeat category in Indian skincare.",
      "Request invisible matte, dewy, or gel-fluid face sunscreen bench samples today."
    ]
  },

  "sun-care-body-sunscreen": {
    slug: "sun-care-body-sunscreen",
    categorySlug: "sunscreens",
    categoryTitle: "Sunscreens",
    name: "Body Sunscreen",
    headline: "Private Label Body Sunscreen Lotion & Spray Manufacturer",
    tagline: "Sweat-Resistant Broad-Spectrum SPF 50+ PA++++ Body Sunblock",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-sunscreens.png",
    imageAlt: "Private Label Body Sunscreen - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Body Sunscreens engineered for fast, effortless application across arms, neck, shoulders, and legs without sticky residue or yellow staining on light clothing.",
      "Our high-spreadability emulsion pairs photostable UVA/UVB filters with Aloe Vera, Niacinamide, Ceramides, and Shea Esters to prevent sun-induced tanning and dehydration during outdoor commutes, sports, and beach travel.",
      "Available as lightweight body sunscreen lotions, cooling aqua body milks, or convenient continuous-mist body sprays."
    ],
    keyActives: [
      "Photostable UVA/UVB UV Filter Matrix",
      "Aloe Barbadensis & 2% Niacinamide",
      "Ceramides & Light Shea Esters",
      "Vitamin E Antioxidant"
    ],
    skinTypes: [
      "All Body Skin Types",
      "Outdoor Athletes & Beach Travel",
      "Tan-Prone Arms, Neck & Hands",
      "Humid Tropical Climates"
    ],
    format: "Fast-Spreading Water-Resistant Body Milk",
    pH: "pH 5.6 - 6.3",
    packagingOptions: [
      "100ml / 200ml Matte Squeeze Tubes",
      "150ml / 200ml UV-Shield Pump Bottles",
      "100ml Fine-Mist Body Spray Bottles",
      "Family Value Duo Packs"
    ],
    whyChoosePoints: [
      {
        title: "Non-Staining Clothing Formula",
        description: "Engineered to dry down clean without leaving greasy marks on collars or sleeves."
      },
      {
        title: "High-Spreadability Emulsion",
        description: "Glides smoothly over large body areas for even, streak-free UV coverage."
      },
      {
        title: "Water & Sweat Resistant",
        description: "Formulated with breathable plant film-formers for outdoor durability."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Available in SPF 30, SPF 50+, and cooling aloe-mist variants."
      }
    ],
    expandHeadline: "Expand Into High-Volume Body Sun Care",
    expandParagraphs: [
      "Pair your facial SPF with a dedicated body sunscreen lotion or spray for higher basket sizes.",
      "Contact Mani Lifestyle for body lotion and spray sunscreen prototypes."
    ]
  },

  "broad-spectrum-sunscreen": {
    slug: "broad-spectrum-sunscreen",
    categorySlug: "sunscreens",
    categoryTitle: "Sunscreens",
    name: "Broad Spectrum Sunscreen",
    headline: "Private Label Broad Spectrum Sunscreen Manufacturer",
    tagline: "Full-Spectrum UVA (PA++++), UVB (SPF 50+) & HEV Blue-Light Shield",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-sunscreens.png",
    imageAlt: "Private Label Broad Spectrum Sunscreen - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a specialized Private Label Broad Spectrum Sunscreen Manufacturer in India, formulating photostable sunblocks that defend simultaneously against short-wave UVB (sunburn), long-wave UVA (collagen breakdown & tanning), and indoor HEV blue light.",
      "Our broad-band UV architecture pairs synergistic UVA and UVB absorbers with optional micronized Zinc Oxide, Ectoin, Carnosine, and Vitamin E to protect cellular DNA and prevent sun-triggered hyperpigmentation.",
      "Every batch undergoes rigorous UV-absorbance and thermal cycling validation in our Ahmedabad cleanroom laboratories."
    ],
    keyActives: [
      "Synergistic UVA + UVB Broad-Band Filters",
      "Ectoin & Carnosine (Blue-Light Defense)",
      "Optional Non-Nano Zinc Oxide",
      "Tocopherol (Vitamin E)"
    ],
    skinTypes: [
      "All Skin Types",
      "Melasma & Hyperpigmentation Prone",
      "High-UV Outdoor & Indoor Screen Care",
      "Anti-Photoaging Routines"
    ],
    format: "Photostable Full-Spectrum Emulsion",
    pH: "pH 5.6 - 6.3",
    packagingOptions: [
      "50g / 100g UV-Opaque Squeeze Tubes",
      "50ml Airless Dispenser Pumps",
      "50ml Tinted Broad-Spectrum Option",
      "Clinical PA++++ Cartons"
    ],
    whyChoosePoints: [
      {
        title: "True UVA + UVB + HEV Coverage",
        description: "Protects beyond basic sunburn prevention to guard against deep dermal photoaging."
      },
      {
        title: "Photostable Filter Pairing",
        description: "Maintains UV protection integrity under prolonged sunlight without rapid degradation."
      },
      {
        title: "Lightweight Daily Elegance",
        description: "Smooth, breathable finish encourages consistent daily reapplication."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Complete regulatory documentation and custom SPF 30–50+ calibration."
      }
    ],
    expandHeadline: "Build Clinical-Grade Broad Spectrum Sunscreens",
    expandParagraphs: [
      "Modern consumers look specifically for PA++++ broad-spectrum protection on every sunscreen label.",
      "Connect with Mani Lifestyle to test our broad-spectrum UV emulsions."
    ]
  },

  "hybrid-sunscreen": {
    slug: "hybrid-sunscreen",
    categorySlug: "sunscreens",
    categoryTitle: "Sunscreens",
    name: "Hybrid Sunscreen",
    headline: "Private Label Hybrid Sunscreen Manufacturer",
    tagline: "Mineral + Organic Dual-Filter SPF 50+ PA++++ Weightless Sunscreen",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-sunscreens.png",
    imageAlt: "Private Label Hybrid Sunscreen - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Hybrid Sunscreens that unite the gentle physical reflection of Non-Nano Zinc Oxide with the invisible cosmetic elegance of modern organic UV filters.",
      "By balancing both filter classes alongside D-Panthenol, Bisabolol, and Hyaluronic Acid, our hybrid sunscreens eliminate the thick chalky paste of pure mineral blocks while offering superior broad-spectrum stability and skin tolerance.",
      "Ideal for D2C skincare brands seeking a universal crowd-pleasing sunscreen suitable for sensitive, combination, and normal skin."
    ],
    keyActives: [
      "Non-Nano Zinc Oxide + Tinosorb S",
      "Uvinul T150 & Photostable UV Stabilizers",
      "D-Panthenol & Chamomile Bisabolol",
      "Multi-Weight Hyaluronic Acid"
    ],
    skinTypes: [
      "All Indian Skin Tones",
      "Sensitive & Combination Skin",
      "Daily Year-Round Protection",
      "Zero-Cast Seekers"
    ],
    format: "Silky Hybrid Emulsion Cream",
    pH: "pH 5.6 - 6.4",
    packagingOptions: [
      "50g Precision Nozzle Squeeze Tubes",
      "50ml Frosted Airless Pump Bottles",
      "75ml Travel Tubes",
      "Custom Matte Foil Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Best of Mineral & Chemical Worlds",
        description: "Delivers physical zinc mildness with feather-light, invisible spreadability."
      },
      {
        title: "Zero Chalky Residue",
        description: "Micro-dispersed mineral particles blend cleanly on deeper skin tones."
      },
      {
        title: "Soothing Barrier Support",
        description: "Panthenol and Bisabolol calm sun-exposed skin throughout the day."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Ready for custom fragrance-free or botanical private labeling in Ahmedabad."
      }
    ],
    expandHeadline: "Launch a Universal Hybrid Sunscreen",
    expandParagraphs: [
      "Hybrid sunscreens consistently rank among India's highest-rated sun-care formats.",
      "Request bench samples from Mani Lifestyle's R&D desk today."
    ]
  },

  "sunscreen-with-moisturizer": {
    slug: "sunscreen-with-moisturizer",
    categorySlug: "sunscreens",
    categoryTitle: "Sunscreens",
    name: "Sunscreen with Moisturiser",
    headline: "Private Label Sunscreen with Moisturizer Manufacturer",
    tagline: "2-in-1 Ceramide, Hyaluronic & Shea Hydrating SPF 50 Day Lotion",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-sunscreens.png",
    imageAlt: "Private Label Sunscreen with Moisturizer - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle crafts Private Label 2-in-1 Sunscreens with Moisturizer—combining rich barrier-hydrating skincare with reliable SPF 30 or SPF 50+ broad-spectrum UV protection in a single morning step.",
      "Our cushioning emulsion blends Ceramides NP/AP, Olive Squalane, Multi-Weight Hyaluronic Acid, and 2% Niacinamide with photostable UV filters so dry and normal skin stays supple for 24 hours without needing a separate day cream underneath.",
      "Particularly popular for winter sun-care, air-conditioned office environments, and minimalist AM skincare routines."
    ],
    keyActives: [
      "Broad-Spectrum UV Filters (SPF 50)",
      "Ceramides NP/AP & Olive Squalane",
      "Multi-Weight Hyaluronic Acid",
      "Niacinamide 2% & Vitamin E"
    ],
    skinTypes: [
      "Normal to Dry Skin",
      "Dehydrated & Air-Conditioned Skin",
      "Minimalist 1-Step Morning Routines",
      "Sensitive Barrier-Focused Users"
    ],
    format: "Cushion-Hydrating UV Day Cream",
    pH: "pH 5.5 - 6.2",
    packagingOptions: [
      "50ml / 100ml Airless Cream Pumps",
      "50g Soft-Touch Squeeze Tubes",
      "50g UV-Protected Double-Wall Jars",
      "Custom Minimalist Cartons"
    ],
    whyChoosePoints: [
      {
        title: "True 2-in-1 Morning Convenience",
        description: "Replaces separate moisturizer and sunscreen layers without pilling or heaviness."
      },
      {
        title: "Ceramide & Squalane Barrier Lock",
        description: "Prevents dry, tight afternoon skin under UV exposure."
      },
      {
        title: "Dewy Healthy Finish",
        description: "Imparts a natural hydrated glow with zero white cast."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Compounded and stability-tested in our Ahmedabad cleanroom campus."
      }
    ],
    expandHeadline: "Offer 2-in-1 Moisturizing Sunscreens",
    expandParagraphs: [
      "Consumers love streamlined AM routines that combine ceramide hydration with high SPF.",
      "Contact Mani Lifestyle to test our SPF 30 and SPF 50 moisturizing day lotions."
    ]
  },

  "mineral-sunscreen": {
    slug: "mineral-sunscreen",
    categorySlug: "sunscreens",
    categoryTitle: "Sunscreens",
    name: "Mineral Sunscreen",
    headline: "Private Label 100% Mineral Sunscreen Manufacturer",
    tagline: "Non-Nano Zinc Oxide & Titanium Dioxide Gentle Physical Sunblock",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-sunscreens.png",
    imageAlt: "Private Label Mineral Sunscreen - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a specialized Private Label Mineral Sunscreen Manufacturer in India, crafting 100% chemical-filter-free physical sunblocks powered by micronized Non-Nano Zinc Oxide and Titanium Dioxide.",
      "Formulated with Colloidal Oatmeal, Centella Asiatica (Cica), Plant Squalane, and Vitamin E, our mineral sunscreens sit gently on top of the skin to reflect UV rays immediately upon application—making them ideal for ultra-sensitive skin, pregnancy-safe lines, kids' sun care, and post-procedure dermatology.",
      "Available in sheer-blending untinted emulsions as well as natural iron-oxide tinted mineral variants."
    ],
    keyActives: [
      "Micronized Non-Nano Zinc Oxide",
      "Cosmetic-Grade Titanium Dioxide",
      "Colloidal Oat & Centella Asiatica",
      "Olive Squalane & Vitamin E"
    ],
    skinTypes: [
      "Ultra-Sensitive & Reactive Skin",
      "Pregnancy-Safe & Pediatric Sun Care",
      "Post-Laser / Post-Peel Recovery",
      "Reef-Safe Clean-Beauty Brands"
    ],
    format: "Gentle Physical Barrier Cream",
    pH: "pH 6.0 - 6.8",
    packagingOptions: [
      "50g / 100g Matte Squeeze Tubes",
      "50ml Airless Pump Bottles",
      "50ml Tinted Mineral Tubes",
      "Clean-Beauty Eco Cartons"
    ],
    whyChoosePoints: [
      {
        title: "100% Chemical-Filter Free",
        description: "Zero oxybenzone, avobenzone, or octinoxate—pure mineral UV deflection."
      },
      {
        title: "Immediate On-Contact Protection",
        description: "Starts reflecting UVA/UVB rays the moment it is applied."
      },
      {
        title: "Low-Cast Micronized Dispersion",
        description: "High-shear milling minimizes whitening compared to conventional zinc pastes."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Full microbial and particle-dispersion QC from Ahmedabad."
      }
    ],
    expandHeadline: "Launch Clean-Beauty 100% Mineral Sunscreens",
    expandParagraphs: [
      "Clean-beauty, maternity, and pediatric brands rely on pure non-nano mineral sunblocks.",
      "Request untinted and tinted mineral sunscreen samples from Mani Lifestyle."
    ]
  },

  "hair-product-with-sunscreen": {
    slug: "hair-product-with-sunscreen",
    categorySlug: "sunscreens",
    categoryTitle: "Sunscreens",
    name: "Hair Product with Sunscreen",
    headline: "Private Label Hair Sunscreen Mist & UV-Protect Serum Manufacturer",
    tagline: "UV-Shield Leave-In Hair Mist, Serum & Color-Protect Scalp Spray",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-sunscreens.png",
    imageAlt: "Private Label Hair Product with Sunscreen - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle pioneers Private Label Hair Products with Sunscreen—formulating weightless UV-shield hair mists, leave-in serums, and scalp sprays that protect hair keratin and salon color from harsh solar oxidation.",
      "Enriched with hair-substantive UV filters alongside Moroccan Argan Oil, Sunflower Seed Extract, Pro-Vitamin B5 (Panthenol), and Hydrolyzed Silk Protein, our formulas prevent sun-induced brassiness, dry cuticle brittleness, and UV-damaged split ends.",
      "Spritzes or smooths cleanly onto damp or dry hair with zero greasy weigh-down—ideal for beach, outdoor, and color-treated hair care lines."
    ],
    keyActives: [
      "Hair-Substantive UV Absorbers",
      "Moroccan Argan & Sunflower Seed Extract",
      "D-Panthenol (Pro-Vitamin B5)",
      "Hydrolyzed Silk & Keratin Proteins"
    ],
    skinTypes: [
      "Color-Treated & Bleached Hair",
      "Keratin & Smoothened Strands",
      "Sun-Exposed Outdoor & Beach Hair",
      "Dry, Frizzy & Brittle Hair"
    ],
    format: "Weightless UV Hair Mist / Serum",
    pH: "pH 4.5 - 5.5",
    packagingOptions: [
      "100ml Fine-Mist Hair Spray Bottles",
      "50ml / 100ml UV-Shield Glass Serum Pumps",
      "150ml Leave-In Cream Tubes",
      "Summer Hair-Care Gift Sets"
    ],
    whyChoosePoints: [
      {
        title: "Prevents Salon Color Fading",
        description: "Shields hair pigments from UV photodegradation and brassy oxidation."
      },
      {
        title: "Zero Greasy Weigh-Down",
        description: "Ultra-fine mist and dry-touch serum textures keep volume intact."
      },
      {
        title: "Dual Heat & UV Defense",
        description: "Protects hair cuticles against both sunlight and blow-dry styling heat."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Standout niche innovation ready for private label launch in Ahmedabad."
      }
    ],
    expandHeadline: "Innovate With UV-Protect Hair Care",
    expandParagraphs: [
      "Hair sunscreen mists and UV serums create an exciting, low-competition differentiator for beauty brands.",
      "Contact Mani Lifestyle to test our UV-shield hair mist and serum prototypes."
    ]
  },

  "organic-inorganic-uv-filters": {
    slug: "organic-inorganic-uv-filters",
    categorySlug: "sunscreens",
    categoryTitle: "Sunscreens",
    name: "Organic & Inorganic UV Filters",
    headline: "Custom Organic & Inorganic UV Filter Sunscreen Manufacturer",
    tagline: "Bespoke Chemical (Organic) & Mineral (Inorganic) SPF Formulations",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-sunscreens.png",
    imageAlt: "Custom Organic and Inorganic UV Filter Sunscreens - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle offers Custom Organic & Inorganic UV Filter Sunscreen Formulation for brands that want precise control over their active UV filter deck, regulatory market compliance (India, EU, US, GCC), and sensory texture.",
      "Our R&D chemists formulate across next-generation organic UV absorbers (Tinosorb S, Tinosorb M, Uvinul A Plus, Uvinul T150) as well as inorganic mineral reflectors (Non-Nano Zinc Oxide, Titanium Dioxide) in gel, milk, cream, stick, or spray formats.",
      "Every custom UV filter matrix is engineered for photostability, uniform film formation, and targeted SPF 30 to SPF 50+ PA++++ performance."
    ],
    keyActives: [
      "Organic Filters: Tinosorb & Uvinul Series",
      "Inorganic Filters: Non-Nano Zinc & TiO2",
      "Photostabilizers & Film-Forming Polymers",
      "Soothing Botanical & Ceramide Buffers"
    ],
    skinTypes: [
      "Custom-Tailored to Brand Brief",
      "Oily Gel vs Rich Cream Formats",
      "Domestic & Export Regulatory Markets",
      "SPF 30 / SPF 50+ / PA++++ Targets"
    ],
    format: "Custom-Engineered SPF Fluid / Gel / Cream",
    pH: "pH 5.5 - 6.5",
    packagingOptions: [
      "50g / 100g Squeeze Tubes",
      "50ml Airless Pumps",
      "Spray & Stick Packaging Options",
      "Export-Compliant Outer Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Full Filter-Deck Customization",
        description: "Choose 100% mineral, 100% new-gen organic, or balanced hybrid filter systems."
      },
      {
        title: "Multi-Market INCI Compliance",
        description: "Formulated to meet Indian FDCA as well as international export UV standards."
      },
      {
        title: "Texture & Cost Optimization",
        description: "Calibrate exact sensory dry-down and target unit costing before scale-up."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Rapid bench sampling and pilot batch production in Ahmedabad."
      }
    ],
    expandHeadline: "Build Your Proprietary UV Filter Sunscreen",
    expandParagraphs: [
      "Partner with Mani Lifestyle's formulation chemists to engineer a custom sunscreen from the UV filter deck up.",
      "Schedule an R&D consultation to define your SPF, PA rating, and texture brief."
    ]
  },

  "antioxidant-anti-aging-sunscreen": {
    slug: "antioxidant-anti-aging-sunscreen",
    categorySlug: "sunscreens",
    categoryTitle: "Sunscreens",
    name: "Sunscreen with Antioxidants & Anti-Aging",
    headline: "Private Label Antioxidant & Anti-Aging Sunscreen Manufacturer",
    tagline: "SPF 50+ PA++++ with Vitamin C, Peptides, Ferulic Acid & Resveratrol",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-sunscreens.png",
    imageAlt: "Private Label Antioxidant Anti-Aging Sunscreen - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Antioxidant & Anti-Aging Sunscreens that go beyond passive UV blocking—actively neutralizing sun-generated free radicals and supporting dermal collagen elasticity.",
      "Our age-defense UV serum-cream integrates photostable SPF 50+ PA++++ filters with Ethyl Ascorbic Acid (Vitamin C), Ferulic Acid, Matrixyl Peptides, Coenzyme Q10, and Green Tea / Resveratrol to combat fine lines, sagging, and sun spots.",
      "Formulated with a luminous, velvet-smooth finish that leaves mature and photo-damaged skin visibly brighter, firmer, and protected all day."
    ],
    keyActives: [
      "Photostable SPF 50+ PA++++ UV Filters",
      "Ethyl Ascorbic Acid (Vit C) + Ferulic",
      "Matrixyl Peptides & Coenzyme Q10",
      "Resveratrol & Green Tea Polyphenols"
    ],
    skinTypes: [
      "Mature & Aging Skin",
      "Photo-Damaged & Sun-Spot Prone",
      "Urban Pollution & Oxidative Stress",
      "Premium Anti-Aging Skincare Lines"
    ],
    format: "Age-Defense Radiance UV Serum-Cream",
    pH: "pH 5.4 - 6.0",
    packagingOptions: [
      "50ml Airless UV-Opaque Pump Bottles",
      "50g Metallic Barrier-Lined Squeeze Tubes",
      "30ml / 50ml Luxury Serum-Cream Dispensers",
      "Premium Foil-Stamped Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Dual UV + Free-Radical Defense",
        description: "Antioxidants neutralize oxidative stress that slips past standard UV filters."
      },
      {
        title: "Collagen-Supporting Peptides",
        description: "Helps prevent UV-induced elasticity loss and premature fine lines."
      },
      {
        title: "Luminous Satin Finish",
        description: "Softens dullness immediately without heavy shimmer or white cast."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Airless-compatible stability and full COA testing in Ahmedabad."
      }
    ],
    expandHeadline: "Launch High-Value Anti-Aging Sunscreens",
    expandParagraphs: [
      "Combine anti-aging peptides and antioxidants with SPF 50+ for a premium daily age-defense hero SKU.",
      "Request bench samples from Mani Lifestyle's Ahmedabad formulation lab today."
    ]
  },

  "eye-mask": {
    slug: "eye-mask",
    categorySlug: "eye-care",
    categoryTitle: "Eye Care",
    name: "Eye Mask",
    headline: "Private Label Under-Eye Mask & Hydrogel Patch Manufacturer",
    tagline: "Collagen, Caffeine & Hyaluronic Cooling Hydrogel Patches & Cream Eye Mask",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-eye-care.png",
    imageAlt: "Private Label Eye Mask - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Under-Eye Masks in both serum-drenched hydrogel patch formats and cushiony overnight sleeping eye masks—engineered to deliver an intensive 15-minute hydration and brightening surge to tired periorbital skin.",
      "Our ophthalmologically mindful essence pairs Hydrolyzed Marine Collagen, 5D Hyaluronic Acid, Caffeine, Green Tea EGCG, and Chamomile Hydrosol to plump fine dehydration lines and refresh dark, screen-fatigued eyes.",
      "Formulated without harsh fragrance or drying alcohols so delicate under-eye skin feels cool, calm, and concealer-ready."
    ],
    keyActives: [
      "Marine Collagen & 5D Hyaluronic Acid",
      "Anhydrous Caffeine & Green Tea EGCG",
      "24K Gold / Niacinamide Brightening Option",
      "Chamomile & Cucumber Hydrosol"
    ],
    skinTypes: [
      "Tired & Screen-Strained Eyes",
      "Pre-Bridal & Event Prep",
      "Dry Undereye Dehydration Lines",
      "Sensitive Eye Contours"
    ],
    format: "Cooling Hydrogel Patches & Cream Mask",
    pH: "pH 6.0 - 6.6",
    packagingOptions: [
      "60-Patch / 30-Pair Sealed Hydrogel Jars",
      "Single-Pair Foil Travel Sachets",
      "50ml Leave-On Cream Eye Mask Tubes",
      "Custom Luxury Spa Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Non-Slip Grip & Serum Saturation",
        description: "Hydrogel patches stay comfortably in place under the eyes without sliding down."
      },
      {
        title: "Instant 15-Minute Plumping",
        description: "Floods thin undereye skin with humectants before makeup or morning meetings."
      },
      {
        title: "Ophthalmologically Mindful pH",
        description: "Calibrated around pH 6.2 to prevent stinging or watery eyes."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Produced in Ahmedabad cleanrooms with full microbial safety clearance."
      }
    ],
    expandHeadline: "Launch High-Demand Eye Masks Under Your Brand",
    expandParagraphs: [
      "Under-eye masks and hydrogel patches are top-performing self-care and gifting SKUs.",
      "Request bench samples from Mani Lifestyle's R&D laboratory today."
    ]
  },

  "eye-puffiness-relief": {
    slug: "eye-puffiness-relief",
    categorySlug: "eye-care",
    categoryTitle: "Eye Care",
    name: "Puffiness",
    headline: "Private Label Eye Puffiness Relief Gel & Roller Manufacturer",
    tagline: "5% Caffeine, EGCG, Hesperidin & Cooling Cucumber De-Puffing Eye Gel",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-eye-care.png",
    imageAlt: "Private Label Eye Puffiness Relief Gel - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a specialized Private Label Anti-Puffiness Eye Gel Manufacturer in Ahmedabad, crafting cryo-cooling, oil-free peptide gels designed to visibly deflate morning eye bags and relieve fluid retention.",
      "Our high-potency formula combines 5% Anhydrous Caffeine, Green Tea EGCG, Hesperidin Methyl Chalcone, Horse Chestnut Extract, and Chilled Cucumber Distillate to stimulate micro-circulation and tighten tired periorbital tissue.",
      "Engineered for stainless-steel roller-ball or ceramic-tip applicators—and 100% free of heavy waxes so milia-prone skin stays clear."
    ],
    keyActives: [
      "Anhydrous Caffeine 5% + Green Tea EGCG",
      "Hesperidin & Horse Chestnut Extract",
      "Chilled Cucumber & Aloe Distillate",
      "Triple-Weight Hyaluronic Acid"
    ],
    skinTypes: [
      "Morning Puffy Eye Bags",
      "Late-Night & Travel Fatigue",
      "Milia-Prone Skin (Zero Heavy Oils)",
      "All Skin Profiles"
    ],
    format: "Cryo-Cooling Rollerball Serum-Gel",
    pH: "pH 6.0 - 6.5",
    packagingOptions: [
      "15ml 3-Ball Stainless Steel Massager Tubes",
      "15ml Single Metal Roller Pens",
      "15ml Cooling Ceramic-Tip Tubes",
      "15ml Airless Gel Micro-Pumps"
    ],
    whyChoosePoints: [
      {
        title: "Targeted Lymphatic Drainage Synergy",
        description: "Pairs vasoconstricting Caffeine + Hesperidin with cooling metal-ball massage."
      },
      {
        title: "Milia-Safe Oil-Free Gel",
        description: "Hydrates cleanly with Hyaluronic Acid without triggering tiny white bumps."
      },
      {
        title: "Zero Stickiness Under Sunscreen",
        description: "Absorbs rapidly in the morning so eye makeup and SPF layer smoothly."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Ready for rapid private label launch from Ahmedabad."
      }
    ],
    expandHeadline: "Offer Targeted Morning De-Puffing Eye Care",
    expandParagraphs: [
      "Cooling caffeine roller-ball gels are among the most recognizable, demo-friendly eye care SKUs.",
      "Contact Mani Lifestyle to test our 5% Caffeine + Hesperidin eye gel."
    ]
  },

  "eye-makeup-remover": {
    slug: "eye-makeup-remover",
    categorySlug: "eye-care",
    categoryTitle: "Eye Care",
    name: "Eye Makeup Remover",
    headline: "Private Label Gentle Eye Makeup Remover Manufacturer",
    tagline: "Tear-pH Bi-Phase & Lash-Conditioning Waterproof Eye Makeup Remover",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-eye-care.png",
    imageAlt: "Private Label Eye Makeup Remover - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Eye Makeup Removers calibrated to a gentle, tear-neutral pH (6.4–7.0) so waterproof kajal, tubing mascara, and long-wear gel eyeliner melt away in one gentle swipe without stinging.",
      "Our bi-phase formula pairs ultra-light Plant Squalane and Sweet Almond Esters with Cornflower & Damask Rose Hydrosols, D-Panthenol (to condition eyelashes), and Chamomile Bisabolol.",
      "Shakes into a temporary micro-emulsion that leaves delicate eyelids clean, soft, and free of greasy vision-blurring residue."
    ],
    keyActives: [
      "Plant Squalane & Sweet Almond Esters",
      "Cornflower & Damask Rose Hydrosols",
      "D-Panthenol (Lash Conditioning)",
      "Chamomile Bisabolol & Vitamin E"
    ],
    skinTypes: [
      "Sensitive Eyes & Contact Lens Wearers",
      "Waterproof Mascara & Kajal Users",
      "Dry & Delicate Eyelids",
      "All Skin Types"
    ],
    format: "Bi-Phase Tear-pH Gentle Liquid",
    pH: "pH 6.4 - 7.0 (Tear-Neutral)",
    packagingOptions: [
      "100ml / 150ml Clear Bi-Phase Shake Bottles",
      "100ml Precision Flip-Cap PET Bottles",
      "50ml Travel Eye Remover Bottles",
      "Custom Pastel-Tinted Dual-Phase Look"
    ],
    whyChoosePoints: [
      {
        title: "Tear-Neutral Zero-Sting pH",
        description: "Formulated to respect delicate ocular comfort without harsh surfactants or alcohol."
      },
      {
        title: "Conditions Lashes While Cleansing",
        description: "Pro-Vitamin B5 and Squalane prevent lash brittleness from daily mascara."
      },
      {
        title: "Zero Cloudy Eye Haze",
        description: "Clean-evaporating light esters leave lids fresh without blurry oil film."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Microbiologically tested and packaged in Ahmedabad."
      }
    ],
    expandHeadline: "Add a Dedicated Eye Makeup Remover to Your Eye Care Line",
    expandParagraphs: [
      "Pair your eye creams and serums with a gentle bi-phase remover built for Indian waterproof kajal and mascara.",
      "Request bench samples from Mani Lifestyle today."
    ]
  },

  "under-eye-cream-serum": {
    slug: "under-eye-cream-serum",
    categorySlug: "eye-care",
    categoryTitle: "Eye Care",
    name: "Under Eye Cream & Serum",
    headline: "Private Label Under Eye Cream & Peptide Serum Manufacturer",
    tagline: "Matrixyl Peptides, Ceramides, Squalane & Niacinamide Daily Eye Care",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-eye-care.png",
    imageAlt: "Private Label Under Eye Cream and Serum - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle crafts Private Label Under Eye Creams & Serums engineered with non-migrating emulsion technology—ensuring actives cushion thin periorbital skin without creeping into the eyes.",
      "Our dual-format bench offers both velvety Ceramide + Squalane under-eye creams and weightless Matrixyl 3000 + Copper Peptide eye serums enriched with 2% Niacinamide, Hyaluronic Acid, and Vitamin E.",
      "Smooths dry crepiness immediately and creates an ideal, crease-resistant canvas under daily concealer."
    ],
    keyActives: [
      "Matrixyl 3000 & Copper Tripeptides",
      "Ceramides NP/AP & Olive Squalane",
      "Niacinamide 2% & Hyaluronic Acid",
      "Natural Vitamin E & Panthenol"
    ],
    skinTypes: [
      "Dry & Crepey Undereye Skin",
      "Daily AM/PM Eye Maintenance",
      "Sensitive Eye Contours",
      "Under-Concealer Prep"
    ],
    format: "Non-Migrating Cream & Light Serum",
    pH: "pH 6.0 - 6.6",
    packagingOptions: [
      "15ml Ceramic-Tip Squeeze Tubes",
      "15ml Airless Micro-Pump Bottles",
      "15ml Frosted Glass Dropper Serums",
      "15g Double-Wall Eye Cream Jars"
    ],
    whyChoosePoints: [
      {
        title: "Non-Migrating Emulsion Architecture",
        description: "Stays precisely where applied on the orbital bone without irritating eyes."
      },
      {
        title: "Creaseless Concealer Base",
        description: "Plumps fine dehydration lines so undereye makeup stays smooth all day."
      },
      {
        title: "Cream or Serum Texture Choice",
        description: "Launch either a rich ceramide cream, a silky peptide serum, or both as an AM/PM duo."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Fragrance-free clinical formulations produced in Ahmedabad."
      }
    ],
    expandHeadline: "Launch Hero Under Eye Creams & Serums",
    expandParagraphs: [
      "Under-eye creams and peptide serums are essential high-margin staples in any facial skincare brand.",
      "Contact Mani Lifestyle to evaluate both cream and serum textures."
    ]
  },

  "dark-circles-wrinkles-care": {
    slug: "dark-circles-wrinkles-care",
    categorySlug: "eye-care",
    categoryTitle: "Eye Care",
    name: "Dark Circles & Wrinkles Care",
    headline: "Private Label Dark Circles & Eye Wrinkles Care Manufacturer",
    tagline: "Bakuchiol, Vitamin K, Alpha Arbutin & Peptides Periorbital Repair",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-eye-care.png",
    imageAlt: "Private Label Dark Circles and Wrinkles Eye Care - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a specialized Private Label Dark Circles & Wrinkles Eye Care Manufacturer in India, formulating multi-pathway periorbital concentrates that address both vascular/pigmented dark shadows and collagen-depleted crow's feet.",
      "We combine gentle plant-derived Bakuchiol (a non-irritating retinol alternative) with Vitamin K, 1% Alpha Arbutin, Matrixyl Synthe'6 Peptides, Caffeine, and Licorice Glabridin to brighten stubborn undereye discoloration while visibly firming fine lines.",
      "Formulated without harsh bleaching agents or irritating high-strength acids, making it safe for nightly long-term use around the delicate eye area."
    ],
    keyActives: [
      "Bakuchiol (Gentle Retinol Alternative)",
      "Vitamin K & Alpha Arbutin 1%",
      "Matrixyl Synthe'6 Peptides",
      "Anhydrous Caffeine & Licorice Glabridin"
    ],
    skinTypes: [
      "Pigmented & Vascular Dark Circles",
      "Fine Crow's Feet & Expression Lines",
      "Mature & Photo-Aged Eye Contours",
      "Overnight Eye Repair Routines"
    ],
    format: "Targeted Anti-Aging & Brightening Eye Concentrate",
    pH: "pH 5.8 - 6.4",
    packagingOptions: [
      "15ml UV-Opaque Airless Eye Pumps",
      "15ml Precision Metal-Tip Tubes",
      "15g Frosted Amber Eye Jars",
      "Luxury Anti-Aging Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Dual Pigment & Vascular Action",
        description: "Targets both melanin-based brown circles and micro-capillary blue/purple shadows."
      },
      {
        title: "Bakuchiol Without Retinol Irritation",
        description: "Supports collagen firmness around crow's feet without dry flaking or stinging."
      },
      {
        title: "Airless Stability Protection",
        description: "Preserves sensitive antioxidants and peptides from light and air oxidation."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Complete COA and stability testing from our Ahmedabad cleanroom campus."
      }
    ],
    expandHeadline: "Build a Results-Driven Dark Circles & Wrinkles Eye Line",
    expandParagraphs: [
      "Dark circles and crow's feet are the #1 consumer concern in Indian eye care.",
      "Request bench samples of our Bakuchiol + Vitamin K + Peptide concentrate today."
    ]
  },

  "lip-balm": {
    slug: "lip-balm",
    categorySlug: "lip-care",
    categoryTitle: "Lip Care",
    name: "Lip Balm",
    headline: "Private Label Moisturizing Lip Balm Manufacturer",
    tagline: "Shea, Sweet Almond, Vitamin E & Optional SPF 15/30 Cushioning Lip Balm",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-lip-care.png",
    imageAlt: "Private Label Lip Balm Stick and Pot - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a specialized Private Label Lip Balm Manufacturer in Ahmedabad, crafting smooth-gliding botanical lip balms formulated without petrolatum, sticky mineral oil, or synthetic bitter aftertaste.",
      "Our anhydrous butter-wax matrix blends Raw Ghanaian Shea Butter, Cocoa Butter, Cold-Pressed Sweet Almond & Jojoba Oils, Ceramides, and Vitamin E Acetate to seal in moisture and heal dry, chapped lips.",
      "Available in clear unisex sticks, sheer natural beetroot/rose-tinted balms, Kojic/Vitamin C lip-brightening balms, and broad-spectrum SPF 15/30 outdoor lip balms."
    ],
    keyActives: [
      "Raw Shea & Unrefined Cocoa Butter",
      "Cold-Pressed Sweet Almond & Jojoba Oil",
      "Vitamin E Acetate & Ceramides",
      "Optional Mineral Tints or SPF 15/30"
    ],
    skinTypes: [
      "Dry & Chapped Lips",
      "Outdoor UV Lip Protection",
      "Daily Sheer Tinted Hydration",
      "Unisex & Kids-Safe Lip Care"
    ],
    format: "Cushioning Stick, Tube, or Pot Balm",
    pH: "Anhydrous Lipid System",
    packagingOptions: [
      "4.5g Matte Twist-Up Lip Balm Sticks",
      "10ml Slanted-Nozzle Squeeze Tubes",
      "15g Frosted Glass or Metal Tin Pots",
      "Custom Blister Cards & Retail Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Petrolatum-Free Natural Waxes",
        description: "Crafted with pure beeswax or 100% vegan candelilla/berry wax for clean-beauty positioning."
      },
      {
        title: "Food-Grade Inspired Flavors",
        description: "Available in Strawberry, Rose, Vanilla Mint, Espresso, Honey, and Unscented."
      },
      {
        title: "45°C Melt-Point Calibration",
        description: "Engineered to stay firm in Indian summer transit while gliding smoothly on lips."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Rapid custom shade, flavor, and SPF formulation from Ahmedabad."
      }
    ],
    expandHeadline: "Launch Bestselling Private Label Lip Balms",
    expandParagraphs: [
      "Lip balms are high-frequency impulse and repeat-purchase staples across every beauty brand.",
      "Request stick, tube, and pot lip balm samples from Mani Lifestyle today."
    ]
  },

  "lip-scrub": {
    slug: "lip-scrub",
    categorySlug: "lip-care",
    categoryTitle: "Lip Care",
    name: "Lip Scrub",
    headline: "Private Label Sugar Lip Scrub Manufacturer",
    tagline: "Micro-Fine Cane Sugar, Beetroot, Honey & Jojoba Polishing Lip Scrub",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-lip-care.png",
    imageAlt: "Private Label Lip Scrub Jar - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Lip Scrubs featuring ultra-fine, melt-on-contact cane sugar crystals suspended in nourishing botanical oils and butters to buff away winter flakes and prep lips for matte lipsticks.",
      "Our gentle emollient paste combines Micro-Milled Cane Sugar, Beetroot or Rose Extract, Cold-Pressed Castor & Jojoba Oils, Raw Shea Butter, and Vitamin E so lips feel soft, rosy, and conditioned immediately after wiping.",
      "Formulated without harsh synthetic microbeads or drying preservatives, with delicious natural flavors like Bubblegum Berry, Rose Sugar, Coffee Bean, and Mint Mojito."
    ],
    keyActives: [
      "Ultra-Fine Cane Sugar Micro-Crystals",
      "Beetroot & Damask Rose Extracts",
      "Cold-Pressed Castor & Jojoba Oil",
      "Raw Shea Butter & Vitamin E"
    ],
    skinTypes: [
      "Peeling & Flaky Winter Lips",
      "Pre-Matte Lipstick Smoothing Prep",
      "Dull & Sun-Darkened Lips",
      "Weekly Lip Spa Exfoliation"
    ],
    format: "Emollient Sugar Polish Paste",
    pH: "Anhydrous Sugar-Oil Matrix",
    packagingOptions: [
      "15g / 20g Frosted Mini Glass Jars",
      "15g Flip-Cap Acrylic Pots",
      "Travel Lip Scrub + Balm Duo Kits",
      "Custom Foil-Sealed Inner Lids"
    ],
    whyChoosePoints: [
      {
        title: "Zero Oil-Separation Paste",
        description: "Cohesive butter-oil suspension keeps sugar crystals evenly coated without messy pooling."
      },
      {
        title: "Gentle Micro-Milled Granules",
        description: "Exfoliates delicate lip skin cleanly without scratching or stinging."
      },
      {
        title: "Leaves a Conditioning Balm Veil",
        description: "Shea and Jojoba nourish lips even as sugar crystals dissolve away."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Custom flavor, natural tint, and jar branding produced in Ahmedabad."
      }
    ],
    expandHeadline: "Add Exfoliating Lip Scrubs to Your Lip Care Range",
    expandParagraphs: [
      "Lip scrubs pair naturally with lip balms and lip masks to create high-AOV lip care kits.",
      "Contact Mani Lifestyle to test Berry, Rose, and Coffee lip scrub samples."
    ]
  },

  "lip-mask": {
    slug: "lip-mask",
    categorySlug: "lip-care",
    categoryTitle: "Lip Care",
    name: "Lip Mask",
    headline: "Private Label Overnight Lip Sleeping Mask Manufacturer",
    tagline: "Tripeptide, Murumuru, Mango Butter & Hyaluronic Overnight Lip Mask",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-lip-care.png",
    imageAlt: "Private Label Lip Mask Jar - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a specialized Private Label Lip Mask Manufacturer in Ahmedabad, crafting decadent, glossy overnight lip sleeping masks that wrap parched lips in an intensive 8-hour moisture cocoon.",
      "Our cushiony balm-gel matrix combines Murumuru & Mango Seed Butters with Palmitoyl Tripeptide-1, Oil-Soluble Hyaluronic Microspheres, Plant Squalane, Berry Antioxidants, and Vitamin E to visibly smooth vertical lip lines and heal overnight cracking.",
      "Consumers wake up to plump, pillowy-soft, naturally rosy lips—and the formula also doubles as a high-shine daytime lip treatment."
    ],
    keyActives: [
      "Murumuru & Mango Seed Butters",
      "Palmitoyl Tripeptide-1 & Hyaluronic",
      "Plant Squalane & Berry Extracts",
      "Natural Vitamin E & Ceramides"
    ],
    skinTypes: [
      "Severely Chapped Overnight Repair",
      "Fine Vertical Lip Lines",
      "Glossy Daytime Cushion Balm",
      "Luxury Skincare Gift Sets"
    ],
    format: "Rich Glossy Overnight Lip Mask",
    pH: "Anhydrous Peptide Mask",
    packagingOptions: [
      "15g / 20g Heavy Pots with Mini Spatula",
      "12ml Plush Slanted Squeeze Tubes",
      "Frosted Amber Glass Lip Jars",
      "Custom Pastel Luxury Cartons"
    ],
    whyChoosePoints: [
      {
        title: "8-Hour Occlusive Moisture Wrap",
        description: "Stays cushioned on lips overnight without rubbing off immediately onto pillows."
      },
      {
        title: "Peptide Plumping & Line Smoothing",
        description: "Palmitoyl Tripeptide-1 and Hyaluronic spheres restore bouncy fullness."
      },
      {
        title: "Trend-Forward Berry & Vanilla Profiles",
        description: "Available in Wild Berry, Sweet Peach, Vanilla Bean, and Matcha Mint."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "End-to-end private labeling with mini spatula sourcing in Ahmedabad."
      }
    ],
    expandHeadline: "Launch a Hero Overnight Lip Sleeping Mask",
    expandParagraphs: [
      "Overnight lip masks are one of the highest-converting hero SKUs in modern D2C lip care.",
      "Request bench samples from Mani Lifestyle's R&D desk today."
    ]
  },

  "lip-gloss": {
    slug: "lip-gloss",
    categorySlug: "lip-care",
    categoryTitle: "Lip Care",
    name: "Lip Gloss",
    headline: "Private Label Conditioning Peptide Lip Gloss Manufacturer",
    tagline: "Non-Sticky Mirror-Shine Squalane, Tripeptide & Botanical Lip Gloss",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-lip-care.png",
    imageAlt: "Private Label Lip Gloss Tube - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Conditioning Lip Glosses engineered with high-refraction plant esters that deliver glass-like mirror shine without heavy, hair-catching tackiness.",
      "Infused with Plant Squalane, Jojoba Esters, Plumping Tripeptide-1, Shea Butter Ester, and Vitamin E, our lip glosses treat lips like a skincare serum while offering sheer universal tints, crystal clear shine, or subtle mineral shimmer.",
      "Wearable alone for effortless everyday glow or layered over matte lipsticks for instant dimension."
    ],
    keyActives: [
      "Plant Squalane & Jojoba Esters",
      "Tripeptide-1 Lip Plumping Complex",
      "Shea Butter Ester & Vitamin E",
      "Mineral Pearl & Sheer Botanical Tints"
    ],
    skinTypes: [
      "Dry Lips Seeking Mirror Shine",
      "Everyday No-Makeup Lip Color",
      "Over-Lipstick Glossy Topper",
      "All Lip Profiles"
    ],
    format: "Mirror-Shine Conditioning Lip Gloss",
    pH: "Anhydrous Gloss Matrix",
    packagingOptions: [
      "5ml / 8ml Doe-Foot Wand Gloss Vials",
      "10ml Slanted Squeeze Gloss Tubes",
      "Frosted Luxury Square Gloss Bottles",
      "Custom Shade-Matched Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Zero Hair-Catching Stickiness",
        description: "Balanced botanical ester viscosity feels silky and weightless on lips."
      },
      {
        title: "Skincare-Infused Plump Shine",
        description: "Peptides and squalane nourish lips instead of drying them out."
      },
      {
        title: "Custom Clear, Sheer & Shimmer Shades",
        description: "Develop nude, berry, rose-gold, or crystal-clear glossy variants."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Produced in cleanrooms in Ahmedabad with full stability clearance."
      }
    ],
    expandHeadline: "Launch Non-Sticky Peptide Lip Glosses",
    expandParagraphs: [
      "Skincare-infused peptide lip glosses bridge color cosmetics and lip treatment seamlessly.",
      "Contact Mani Lifestyle to evaluate clear, sheer-rose, and caramel-nude gloss samples."
    ]
  },

  "lip-oil": {
    slug: "lip-oil",
    categorySlug: "lip-care",
    categoryTitle: "Lip Care",
    name: "Lip Oil",
    headline: "Private Label Botanical Treatment Lip Oil Manufacturer",
    tagline: "Cold-Pressed Cherry, Rosehip, Jojoba & Vitamin E Nourishing Lip Oil",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-lip-care.png",
    imageAlt: "Private Label Lip Oil Applicator - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a trend-forward Private Label Lip Oil Manufacturer in India, crafting silky, serum-like botanical lip oils that drench chapped lips in omega-rich hydration and a juicy, non-sticky glass glow.",
      "We blend Cold-Pressed Sweet Cherry Seed Oil, Rosehip Oil, Jojoba Oil, Olive Squalane, and Vitamin E with optional pH-adaptive color-changing tints or sheer fruit pigments.",
      "Designed for effortless one-swipe comfort with plush jumbo doe-foot applicators or cooling glass roller-balls."
    ],
    keyActives: [
      "Cold-Pressed Cherry & Rosehip Seed Oil",
      "Jojoba & Castor Botanical Oils",
      "Olive Squalane & Vitamin E",
      "Optional pH-Adaptive / Sheer Fruit Tint"
    ],
    skinTypes: [
      "Dry Lips Disliking Heavy Wax",
      "Dull & Dehydrated Lip Tone",
      "Glossy Skincare-First Lip Care",
      "All-Day Lightweight Wear"
    ],
    format: "Silky Translucent Treatment Lip Oil",
    pH: "Anhydrous Botanical Oil Blend",
    packagingOptions: [
      "6ml / 8ml Jumbo Doe-Foot Applicators",
      "10ml Glass Roller-Ball Lip Oil Vials",
      "Custom Clear, Berry & Honey Tinted Vials",
      "Luxury Minimalist Outer Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Weightless Oil-Serum Cushion",
        description: "More nourishing than a gloss and lighter than a thick wax balm."
      },
      {
        title: "Rich in Essential Fatty Acids",
        description: "Cherry, Rosehip, and Jojoba oils restore softness and natural lip suppleness."
      },
      {
        title: "Optional pH-Adaptive Rosy Tint",
        description: "Creates a personalized flush of pink/berry that stains gently as oil absorbs."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Fast private label launch with custom applicator and bottle sourcing."
      }
    ],
    expandHeadline: "Capitalize on the Viral Lip Oil Trend",
    expandParagraphs: [
      "Botanical lip oils are one of the fastest-growing lip care categories globally and in India.",
      "Request bench samples of our Cherry, Rosehip, and pH-adaptive lip oils today."
    ]
  },

  "intimate-hygiene": {
    slug: "intimate-hygiene",
    categorySlug: "feminine-maternity-care",
    categoryTitle: "Feminine & Maternity Care",
    name: "Intimate Hygiene",
    headline: "Private Label pH-Balanced Intimate Hygiene Wash Manufacturer",
    tagline: "pH 3.8 Lactic Acid, Prebiotic Inulin, Tea Tree & Aloe Intimate Wash",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-body-care.png",
    imageAlt: "Private Label Intimate Hygiene Wash - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a specialized Private Label Intimate Hygiene Wash Manufacturer in Ahmedabad, crafting soap-free, SLS-free intimate cleansers calibrated strictly to pH 3.5–4.2 to support healthy vaginal microbiome flora.",
      "Our ultra-gentle matrix pairs natural Lactic Acid and Prebiotic Inulin with Sea Buckthorn Oil, Tea Tree Extract, Aloe Barbadensis, and Chamomile to prevent odor, itching, and alkaline soap irritation during daily care, menstruation, and pregnancy.",
      "Compounded in ISO 22716 and WHO-GMP cleanroom suites with both crystal-clear gel and self-foaming pump options."
    ],
    keyActives: [
      "Natural Lactic Acid & Prebiotic Inulin",
      "Sea Buckthorn & Tea Tree Extracts",
      "Aloe Barbadensis & Chamomile",
      "100% Soap-Free, SLS-Free & Paraben-Free"
    ],
    skinTypes: [
      "Daily Feminine Intimate Care",
      "Menstrual & Post-Workout Freshness",
      "Pregnancy-Safe Gentle Hygiene",
      "Sensitive & Irritation-Prone Profiles"
    ],
    format: "Soap-Free Micro-Foam / Gel Wash",
    pH: "pH 3.5 - 4.2",
    packagingOptions: [
      "100ml / 200ml Flip-Top Hygiene Bottles",
      "150ml Self-Foaming Pump Dispensers",
      "50ml Travel Pocket Bottles",
      "Discreet Clinical Outer Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Microbiome-Safe pH 3.8",
        description: "Protects natural lactobacilli flora unlike alkaline body soaps."
      },
      {
        title: "Zero Harsh Sulfates or Dyes",
        description: "Mild glucoside surfactants cleanse cleanly without dryness or stinging."
      },
      {
        title: "Pregnancy & Daily Safe",
        description: "Gynecologist-aligned clean INCI profile suitable for everyday use."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Full microbial challenge testing and COA from Ahmedabad."
      }
    ],
    expandHeadline: "Launch Trusted Intimate Hygiene Washes Under Your Brand",
    expandParagraphs: [
      "Feminine intimate hygiene is one of India's fastest-growing personal wellness categories.",
      "Request gel and foaming intimate wash bench samples today."
    ]
  },

  "anti-stretch-mark": {
    slug: "anti-stretch-mark",
    categorySlug: "feminine-maternity-care",
    categoryTitle: "Feminine & Maternity Care",
    name: "Anti Stretch Mark",
    headline: "Private Label Anti Stretch Mark Cream Manufacturer",
    tagline: "Centella (Cica), Rosehip, Shea & Elastin Peptide Stretch-Mark Cream",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-body-care.png",
    imageAlt: "Private Label Anti Stretch Mark Cream - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Anti Stretch Mark Creams specifically engineered to cushion rapidly expanding skin during pregnancy, postpartum recovery, and fitness transformations—without retinoids or harsh synthetic fragrances.",
      "Our elasticity-boosting emulsion combines Centella Asiatica (Asiaticoside), Cold-Pressed Rosehip & Sweet Almond Oils, Unrefined Shea & Cocoa Butters, Elastin Peptides, and Vitamin E to soothe stretching itchiness and visibly soften new or existing striae.",
      "Absorbs cleanly into belly, hips, thighs, and bust skin without staining maternity clothing."
    ],
    keyActives: [
      "Centella Asiatica (Asiaticoside)",
      "Cold-Pressed Rosehip & Sweet Almond Oil",
      "Raw Shea, Cocoa Butter & Vitamin E",
      "Elastin & Collagen Supporting Peptides"
    ],
    skinTypes: [
      "Expectant Mothers (All Trimesters)",
      "Postpartum Belly, Hips & Thighs",
      "Gym & Weight-Fluctuation Stretch Marks",
      "Dry, Itchy & Tight Skin"
    ],
    format: "Rich Elasticity Repair Cream",
    pH: "pH 5.2 - 5.6",
    packagingOptions: [
      "100g / 200g Matte Squeeze Tubes",
      "200g Frosted Cream Jars",
      "150ml Airless Lotion Pumps",
      "Maternity Care Gift Cartons"
    ],
    whyChoosePoints: [
      {
        title: "100% Pregnancy-Safe Actives",
        description: "Zero retinol, zero parabens, and zero phthalates—safe for expectant and nursing mothers."
      },
      {
        title: "Relieves Belly Stretching Itch",
        description: "Deeply moisturizes dry dermal fibers to calm tightness immediately."
      },
      {
        title: "Non-Staining Fast Absorption",
        description: "Velvety cream sinks in smoothly without greasy residue on clothes."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Stability-tested in Ahmedabad with flexible startup batch sizes."
      }
    ],
    expandHeadline: "Build a Hero Anti Stretch Mark Formulation",
    expandParagraphs: [
      "Stretch-mark creams are the cornerstone SKU of every successful maternity skincare line.",
      "Contact Mani Lifestyle to test our Centella + Rosehip + Peptide cream."
    ]
  },

  "nipple-cream": {
    slug: "nipple-cream",
    categorySlug: "feminine-maternity-care",
    categoryTitle: "Feminine & Maternity Care",
    name: "Nipple Cream",
    headline: "Private Label Nursing Nipple Cream & Balm Manufacturer",
    tagline: "100% Lanolin-Free Food-Grade Shea, Coconut, Calendula & Oat Balm",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-body-care.png",
    imageAlt: "Private Label Nursing Nipple Cream - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle crafts Private Label Nursing Nipple Creams formulated with ultra-pure, food-grade-inspired botanical lipids—delivering instant soothing relief for sore, cracked breastfeeding skin without lanolin allergies or artificial fragrance.",
      "Our minimalist, hypoallergenic balm blends Refined Shea Butter, Virgin Coconut Oil, Olive Squalane, Calendula, Colloidal Oat Lipid, and Natural Vitamin E to rebuild delicate barrier skin rapidly.",
      "100% fragrance-free, paraben-free, and petrolatum-free for peace of mind during nursing."
    ],
    keyActives: [
      "Food-Grade Shea & Virgin Coconut Butter",
      "Calendula & Chamomile Soothing Extracts",
      "Olive Squalane & Colloidal Oat Lipid",
      "100% Fragrance-Free & Lanolin-Free"
    ],
    skinTypes: [
      "Nursing & Breastfeeding Mothers",
      "Cracked, Sore & Chafed Skin",
      "Ultra-Sensitive & Allergy-Prone",
      "Maternity Hospital Bag Essentials"
    ],
    format: "Ultra-Pure Soothing Barrier Balm",
    pH: "Anhydrous Pure Lipid Balm",
    packagingOptions: [
      "30g / 50g Precision Flip-Top Tubes",
      "30g Hygienic Airless Micro-Pumps",
      "50g Mini Apothecary Jars",
      "Sealed Tamper-Evident Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Clean, Minimalist Baby-Mindful INCI",
        description: "Free from lanolin, essential oils, parabens, and synthetic perfumes."
      },
      {
        title: "Instant Cushioning Comfort",
        description: "Melts gently on contact without tugging sensitive cracked skin."
      },
      {
        title: "Hygienic Dispensing Options",
        description: "Available in sealed precision tubes and airless pumps."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Manufactured under strict microbiological QC in Ahmedabad."
      }
    ],
    expandHeadline: "Offer Safe, Soothing Nursing Nipple Care",
    expandParagraphs: [
      "Complete your maternity care portfolio with a clean, lanolin-free nipple balm.",
      "Request bench samples from Mani Lifestyle's R&D desk today."
    ]
  },

  "skin-care-oil": {
    slug: "skin-care-oil",
    categorySlug: "feminine-maternity-care",
    categoryTitle: "Feminine & Maternity Care",
    name: "Skin Care Oil",
    headline: "Private Label Maternity & Scar Skin Care Oil Manufacturer",
    tagline: "Cold-Pressed Rosehip, Tamanu, Argan & Vitamin E Stretch & Scar Oil",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-body-care.png",
    imageAlt: "Private Label Maternity Skin Care Oil - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Maternity & Scar Skin Care Oils—lightweight, dry-touch botanical oil blends designed to improve skin elasticity, soften uneven scars, and relieve dry pregnancy skin.",
      "We combine Cold-Pressed Rosehip Seed Oil, Tamanu Oil, Moroccan Argan, Sweet Almond, and Calendula Infusions with Natural Tocopherol (Vitamin E) in a mineral-oil-free base that glides effortlessly during belly and body massage.",
      "Absorbs cleanly into damp post-shower skin without leaving oily marks on sheets or maternity wear."
    ],
    keyActives: [
      "Cold-Pressed Rosehip & Tamanu Oil",
      "Moroccan Argan & Sweet Almond",
      "Calendula & Chamomile Botanicals",
      "Natural Tocopherol (Vitamin E)"
    ],
    skinTypes: [
      "Pregnancy Belly & Body Massage",
      "Post-C-Section & Stretch-Mark Care",
      "Dry, Itchy & Dehydrated Skin",
      "All Skin Profiles"
    ],
    format: "Dry-Touch Botanical Body Oil",
    pH: "Anhydrous Botanical Oil",
    packagingOptions: [
      "100ml / 200ml Amber Pump Bottles",
      "100ml Fine-Mist Body Oil Sprays",
      "150ml Flip-Cap PET Bottles",
      "Rigid Maternity Gift Cartons"
    ],
    whyChoosePoints: [
      {
        title: "100% Mineral-Oil Free",
        description: "Pure cold-pressed botanical oils rich in omega-3, 6, and 9 fatty acids."
      },
      {
        title: "Dry-Touch Non-Staining Glide",
        description: "Sinks in smoothly for comfortable daily morning and bedtime massage."
      },
      {
        title: "Multi-Purpose Scar & Stretch Care",
        description: "Supports skin suppleness during pregnancy and postpartum recovery."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Nitrogen-flushed freshness and custom subtle scent options."
      }
    ],
    expandHeadline: "Launch Botanical Maternity Skin Care Oils",
    expandParagraphs: [
      "Bio-botanical skin care oils are a perennial bestseller in maternity and women's body care.",
      "Contact Mani Lifestyle to test our Rosehip + Tamanu body oil prototypes."
    ]
  },

  "maternity-body-butters": {
    slug: "maternity-body-butters",
    categorySlug: "feminine-maternity-care",
    categoryTitle: "Feminine & Maternity Care",
    name: "Body Butters & Others",
    headline: "Private Label Maternity Body Butter Manufacturer",
    tagline: "Whipped Kokum, Shea, Cocoa & Centella 72-Hour Maternity Body Butter",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-body-care.png",
    imageAlt: "Private Label Maternity Body Butter - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle crafts Private Label Maternity Body Butters—cloud-whipped tropical butter soufflés formulated to wrap expanding maternity skin in 72-hour lipid comfort without synthetic silicones or parabens.",
      "Our vacuum-whipped base unites Unrefined Kokum, Shea, and Cocoa Butters with Centella Asiatica, Sweet Almond Oil, Colloidal Oat, and Vitamin E to calm belly itchiness, dry legs, and winter flaking.",
      "Also customizable across soothing foot & ankle cooling creams and postpartum nourishing balms."
    ],
    keyActives: [
      "Unrefined Kokum, Shea & Cocoa Butters",
      "Centella Asiatica & Sweet Almond Oil",
      "Colloidal Oat & Vitamin E",
      "0% Mineral Oil & 0% Paraben"
    ],
    skinTypes: [
      "Pregnancy Belly & Body Dryness",
      "Itchy & Stretched Skin",
      "Dry Knees, Elbows & Ankles",
      "Postpartum Deep Nourishment"
    ],
    format: "Cloud-Whipped Lipid Soufflé",
    pH: "pH 5.3 - 5.8",
    packagingOptions: [
      "200g / 250g Wide-Mouth Butter Jars",
      "200g Amber PET Luxury Jars",
      "Maternity Care Duo Gift Boxes",
      "Custom Embossed Lids"
    ],
    whyChoosePoints: [
      {
        title: "Zero-Graininess Vacuum Whipping",
        description: "Silky aerated texture melts instantly at skin temperature."
      },
      {
        title: "45°C Tropical Climate Stability",
        description: "Holds its whipped structure across Indian summers without oil separation."
      },
      {
        title: "Pregnancy-Safe Gentle Aromas",
        description: "Available unscented or with soft allergen-mindful vanilla/chamomile notes."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Ready for rapid private label bottling in Ahmedabad."
      }
    ],
    expandHeadline: "Add Whipped Body Butters to Your Maternity Range",
    expandParagraphs: [
      "Rich body butters deliver high perceived value and strong repeat orders in maternity care.",
      "Request bench samples from Mani Lifestyle today."
    ]
  },

  "belly-balm": {
    slug: "belly-balm",
    categorySlug: "feminine-maternity-care",
    categoryTitle: "Feminine & Maternity Care",
    name: "Belly Balm",
    headline: "Private Label Maternity Belly Balm Manufacturer",
    tagline: "Mango Butter, Berry Wax, Rosehip & Cica Concentrated Belly Balm",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-body-care.png",
    imageAlt: "Private Label Belly Balm - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Maternity Belly Balms—concentrated, waterless butter-wax salves designed to lock moisture deeply into tight, growing baby bumps throughout every trimester.",
      "We blend Mango Seed Butter, Unrefined Shea, Rosehip & Tamanu Oils, Centella Asiatica, and Bisabolol so a single swipe cushions skin overnight and prevents dry-itch discomfort.",
      "Available in wide-mouth jars as well as mess-free twist-up belly balm sticks for effortless one-hand application."
    ],
    keyActives: [
      "Mango Seed & Unrefined Shea Butter",
      "Rosehip & Tamanu Botanical Oils",
      "Centella Asiatica & Bisabolol",
      "Natural Tocopherol (Vitamin E)"
    ],
    skinTypes: [
      "1st to 3rd Trimester Belly Care",
      "Severely Dry & Itchy Bumps",
      "Overnight Moisture Sealing",
      "Sensitive Pregnancy Skin"
    ],
    format: "Concentrated Melting Belly Salve",
    pH: "Anhydrous Balm System",
    packagingOptions: [
      "100g / 150g Wide Tin or PET Jars",
      "50g Twist-Up Belly Balm Sticks",
      "100g Frosted Glass Jars",
      "Maternity Gift Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Mess-Free Stick or Jar Formats",
        description: "Twist-up belly sticks let expectant moms apply balm cleanly without greasy hands."
      },
      {
        title: "Intensive Overnight Occlusion",
        description: "Seals in serums and oils applied underneath for maximum elasticity."
      },
      {
        title: "100% Pregnancy-Safe Botanicals",
        description: "Zero retinoids, zero parabens, and zero synthetic dyes."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Custom stick and jar production from our Ahmedabad cleanrooms."
      }
    ],
    expandHeadline: "Launch Innovative Belly Balms & Sticks",
    expandParagraphs: [
      "Belly balm sticks and jars stand out as signature, giftable maternity skincare heroes.",
      "Contact Mani Lifestyle for belly balm sample evaluations."
    ]
  },

  "firming-lotion": {
    slug: "firming-lotion",
    categorySlug: "feminine-maternity-care",
    categoryTitle: "Feminine & Maternity Care",
    name: "Firming Lotion",
    headline: "Private Label Postpartum & Body Firming Lotion Manufacturer",
    tagline: "Kigelia Africana, Collagen Peptides, CoQ10 & Shea Toning Body Lotion",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-body-care.png",
    imageAlt: "Private Label Firming Lotion - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle is a specialized Private Label Firming Lotion Manufacturer in India, formulating fast-absorbing peptide and phyto-botanical toning lotions designed to support postpartum skin bounce and elasticity.",
      "Our toning emulsion pairs Kigelia Africana and Gotu Kola (Centella) with Hydrolyzed Marine Collagen, Elastin Peptides, Coenzyme Q10, 2% Niacinamide, and Shea Butter to visibly tighten loose-feeling belly, thigh, hip, and upper-arm skin.",
      "Lightweight, non-sticky, and tested for tropical climate stability."
    ],
    keyActives: [
      "Kigelia Africana & Gotu Kola (Centella)",
      "Hydrolyzed Collagen & Elastin Peptides",
      "Coenzyme Q10 & 2% Niacinamide",
      "Raw Shea Butter & Vitamin E"
    ],
    skinTypes: [
      "Postpartum Belly & Body Recovery",
      "Loss of Elasticity After Weight Change",
      "Bust, Thigh & Arm Toning",
      "All Skin Profiles"
    ],
    format: "Fast-Absorbing Toning Body Lotion",
    pH: "pH 5.3 - 5.7",
    packagingOptions: [
      "200ml / 300ml Lotion Pump Bottles",
      "200ml Matte Squeeze Tubes",
      "150ml Airless Toning Dispensers",
      "Postpartum Care Kit Boxes"
    ],
    whyChoosePoints: [
      {
        title: "Targeted Elasticity & Bounce Support",
        description: "Combines firming botanicals with collagen peptides for visible skin toning."
      },
      {
        title: "Fast-Absorb Non-Greasy Emulsion",
        description: "Sinks in rapidly so mothers can dress immediately after application."
      },
      {
        title: "Safe Postpartum Formulation",
        description: "Gentle cosmetic actives free from harsh thermogenics or retinoids."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Compounded and stability-tested in Ahmedabad."
      }
    ],
    expandHeadline: "Complete Your Postpartum Care Line With Firming Lotions",
    expandParagraphs: [
      "Postpartum firming lotions naturally follow stretch-mark creams to extend customer lifetime value.",
      "Request bench samples from Mani Lifestyle's R&D desk today."
    ]
  },

  "maternity-antiacne-face-wash": {
    slug: "maternity-antiacne-face-wash",
    categorySlug: "feminine-maternity-care",
    categoryTitle: "Feminine & Maternity Care",
    name: "Antiacne Face Wash",
    headline: "Private Label Pregnancy-Safe Anti-Acne Face Wash Manufacturer",
    tagline: "Salicylic-Free Azelaic, Niacinamide, Tea Tree & Oat Gentle Acne Wash",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-body-care.png",
    imageAlt: "Private Label Maternity Antiacne Face Wash - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle formulates Private Label Pregnancy-Safe Anti-Acne Face Washes specifically for expectant and nursing mothers experiencing hormonal breakouts who want to avoid high-percentage salicylic acid, benzoyl peroxide, or retinoids.",
      "Our mild pH 5.4 gel cleanser pairs Potassium Azeloyl Diglycinate (gentle Azelaic derivative) with 2% Niacinamide, Zinc PCA, mild Tea Tree, Colloidal Oat, and Aloe Vera to calm red blemishes and balance oil without stripping.",
      "Sulfate-free, paraben-free, and soothing enough for sensitized hormonal skin."
    ],
    keyActives: [
      "Potassium Azeloyl Diglycinate (Azelaic)",
      "Niacinamide 2% & Zinc PCA",
      "Mild Tea Tree & Neem Extracts",
      "Colloidal Oat & Aloe Barbadensis"
    ],
    skinTypes: [
      "Hormonal Pregnancy Breakouts",
      "Nursing-Safe Acne Care",
      "Sensitive Blemish-Prone Skin",
      "Salicylic-Free Clean Routines"
    ],
    format: "Salicylic-Free Mild Gel Cleanser",
    pH: "pH 5.2 - 5.6",
    packagingOptions: [
      "100ml / 150ml Flip-Top Squeeze Tubes",
      "150ml Self-Foaming Pump Bottles",
      "100ml Matte Gel Pump Dispensers",
      "Maternity-Safe Clinical Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Salicylic-Free & Retinoid-Free",
        description: "Uses gentle azelaic derivatives and zinc PCA tailored for maternity peace of mind."
      },
      {
        title: "Calms Hormonal Redness",
        description: "Colloidal Oat and Aloe prevent dry flaking around chin and jawline breakouts."
      },
      {
        title: "Non-Stripping Amino Surfactants",
        description: "Maintains healthy moisture barrier while clearing excess sebum."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Manufactured in sterile Ahmedabad cleanrooms."
      }
    ],
    expandHeadline: "Offer Pregnancy-Safe Anti-Acne Cleansing",
    expandParagraphs: [
      "Hormonal acne during pregnancy is a major underserved need that loyal maternity shoppers actively search for.",
      "Contact Mani Lifestyle for Azelaic + Niacinamide gentle acne wash samples."
    ]
  },

  "intimate-lightening-cream": {
    slug: "intimate-lightening-cream",
    categorySlug: "feminine-maternity-care",
    categoryTitle: "Feminine & Maternity Care",
    name: "Intimate Lightening Cream",
    headline: "Private Label Intimate Brightening Cream Manufacturer",
    tagline: "Niacinamide 4%, Alpha Arbutin, Licorice & Kojic Delicate Area Cream",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-body-care.png",
    imageAlt: "Private Label Intimate Lightening Cream - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Intimate Lightening & Brightening Creams calibrated specifically for delicate external intimate folds, bikini lines, inner thighs, and underarms darkened by friction or post-waxing.",
      "Our hydroquinone-free, steroid-free emulsion combines 4% Niacinamide, 1% Alpha Arbutin, Licorice Glabridin, and Kojic Dipalmitate with soothing Chamomile Bisabolol, Aloe Vera, and Shea Esters.",
      "Fragrance-free and buffered at pH 4.8–5.4 to brighten uneven tone gradually without stinging sensitive skin."
    ],
    keyActives: [
      "Niacinamide 4% & Alpha Arbutin 1%",
      "Licorice Glabridin & Kojic Dipalmitate",
      "Chamomile Bisabolol & Aloe Vera",
      "0% Hydroquinone, 0% Steroids & 0% Fragrance"
    ],
    skinTypes: [
      "Bikini Line & Inner Thigh Friction",
      "Underarm & Delicate Fold Tone",
      "Post-Shave / Post-Wax Darkening",
      "Sensitive Delicate Skin"
    ],
    format: "Fragrance-Free Delicate Brightening Cream",
    pH: "pH 4.8 - 5.4",
    packagingOptions: [
      "50g / 100g Airless Pump Bottles",
      "50g Precision Nozzle Squeeze Tubes",
      "100ml Matte Soft-Touch Tubes",
      "Discreet Minimalist Cartons"
    ],
    whyChoosePoints: [
      {
        title: "Safe Hydroquinone-Free Brightening",
        description: "Multi-pathway tyrosinase inhibitors fade friction darkening gently."
      },
      {
        title: "Fragrance-Free & Non-Stinging",
        description: "Formulated without harsh acids or perfumes for delicate body folds."
      },
      {
        title: "Absorbs Cleanly Without Chafing",
        description: "Silky, dry-touch finish keeps inner thighs comfortable all day."
      },
      {
        title: "WHO-GMP & 500-Unit Low MOQ",
        description: "Full COA and stability verification from Ahmedabad."
      }
    ],
    expandHeadline: "Launch Safe Delicate-Area Brightening Creams",
    expandParagraphs: [
      "Bikini-line and underarm brightening creams are high-demand SKUs in women's personal care.",
      "Request bench samples from Mani Lifestyle's R&D laboratory today."
    ]
  },

  "feminine-wipes": {
    slug: "feminine-wipes",
    categorySlug: "feminine-maternity-care",
    categoryTitle: "Feminine & Maternity Care",
    name: "Feminine Wipes",
    headline: "Private Label pH-Balanced Feminine Hygiene Wipes Manufacturer",
    tagline: "pH 4.0 Lactic Acid, Aloe & Chamomile Biodegradable Intimate Wipes",
    cleanroomBadge: "Class 100K Cleanroom Compounding",
    moqBadge: "MOQ Starting 500 Units",
    image: "/images/skincare/arch-skincare-body-care.png",
    imageAlt: "Private Label Feminine Hygiene Wipes - Mani Lifestyle",
    overviewParagraphs: [
      "Mani Lifestyle manufactures Private Label Feminine Hygiene Wipes saturated in pH 3.8–4.4 lactic-acid botanical lotion for gentle, hygienic intimate freshness during travel, workdays, menstruation, and maternity hospital stays.",
      "Our soft, biodegradable viscose sheets are infused with Lactic Acid, Aloe Vera Juice, Chamomile Hydrosol, Tea Tree, and Calendula—completely free from alcohol, soap, parabens, and harsh synthetic scents.",
      "Packaged in compact purse-ready resealable flow packs and single-use travel sachets with moisture-lock barrier films."
    ],
    keyActives: [
      "Natural Lactic Acid (pH 4.0 Balanced)",
      "Aloe Vera & Chamomile Hydrosol",
      "Calendula & Mild Tea Tree Extract",
      "0% Alcohol, 0% Soap & 0% Paraben"
    ],
    skinTypes: [
      "Travel, Period & Office Refresh",
      "Sensitive Intimate Skin",
      "Maternity & Postpartum Hygiene",
      "All Women's Care Profiles"
    ],
    format: "Pre-Moistened Biodegradable Soft Wipes",
    pH: "pH 3.8 - 4.4",
    packagingOptions: [
      "15-Count / 25-Count Pocket Flow Packs",
      "Single-Use Individually Wrapped Sachets",
      "Flip-Top Moisture-Lock Packs",
      "Custom Printed Purse Pouches"
    ],
    whyChoosePoints: [
      {
        title: "Intimate-Flora Safe pH 4.0",
        description: "Preserves natural acidity without drying alcohol or harsh soap."
      },
      {
        title: "Purse-Friendly & Single-Sachet Options",
        description: "Convenient discreet formats for periods, flights, and gym bags."
      },
      {
        title: "Ultra-Soft Spunlace Viscose",
        description: "Lint-free, gentle texture tested for sensitive skin comfort."
      },
      {
        title: "ISO 22716 Certified & 500 MOQ",
        description: "Cleanroom lotion dosing and microbiological QC from Ahmedabad."
      }
    ],
    expandHeadline: "Add pH-Balanced Feminine Wipes to Your Women's Care Line",
    expandParagraphs: [
      "Feminine wipes pair seamlessly with intimate hygiene washes for complete on-the-go care.",
      "Contact Mani Lifestyle for custom sheet sizing and printed pack options."
    ]
  },
};

const cleansersFoamingFaceWash: FormulationDetail = {
  slug: "foaming-face-wash",
  categorySlug: "cleansers",
  categoryTitle: "Cleansers",
  name: "Foaming Face Wash",
  headline: "Private Label Foaming Face Wash Manufacturer",
  tagline: "pH 5.5 Sulfate-Free Amino Self-Foaming Daily Face Wash",
  cleanroomBadge: "Class 100K Cleanroom Compounding",
  moqBadge: "MOQ Starting 500 Units",
  image: "/images/skincare/arch-skincare-cleansers.png",
  imageAlt: "Private Label Foaming Face Wash Pump - Mani Lifestyle",
  overviewParagraphs: [
    "Mani Lifestyle is a specialized Private Label Foaming Face Wash Manufacturer in Ahmedabad, crafting ultra-light, self-foaming amino-acid facial cleansers that dispense as rich micro-bubbles without harsh SLS or SLES sulfates.",
    "Our R&D team pairs Sodium Cocoyl Glycinate and Coco-Glucoside with 2% Niacinamide, Pro-Vitamin B5 (Panthenol), Aloe Barbadensis, and Green Tea Extract to lift urban pollution, sunscreen, and excess sebum while preserving the skin's natural moisture barrier.",
    "Compounded in ISO 22716 and WHO-GMP cleanroom suites with viscosity-calibrated clarity so foaming pump meshes and silicone brush-head applicators never clog."
  ],
  keyActives: [
    "Sodium Cocoyl Glycinate & Coco-Glucoside",
    "Niacinamide 2% & D-Panthenol (Pro-Vit B5)",
    "Aloe Barbadensis & Green Tea Polyphenols",
    "Botanical Glycerine & Sodium PCA"
  ],
  skinTypes: [
    "Normal to Oily Skin",
    "Combination & T-Zone Shine",
    "Sensitive & Teen Daily Care",
    "Urban Anti-Pollution Cleansing"
  ],
  format: "Micro-Aerated Pump Foam",
  pH: "pH 5.4 - 5.7",
  packagingOptions: [
    "100ml / 150ml Self-Foaming Mesh Pump Bottles",
    "150ml Built-In Silicone Brush-Head Foamers",
    "200ml Eco-Refill Spout Pouches",
    "Custom Screen-Printed & Shrink-Sleeved Bottles"
  ],
  whyChoosePoints: [
    {
      title: "Clog-Free Foaming Mesh Calibration",
      description: "Low-viscosity crystal-clear surfactant balance ensures smooth, dense cloud foam on every pump."
    },
    {
      title: "Zero Post-Wash Tightness",
      description: "Amino-acid cleansers and humectants leave skin soft, bouncy, and pH-balanced at 5.5."
    },
    {
      title: "Customizable Active Variants",
      description: "Easily tailor with Vitamin C, Ubtan Saffron, Charcoal, or Hyaluronic Acid for your brand story."
    },
    {
      title: "WHO-GMP & 500-Unit Low MOQ",
      description: "Full microbial stability testing, COA documentation, and fast turnaround from Ahmedabad."
    }
  ],
  expandHeadline: "Launch High-Repeat Foaming Face Washes Under Your Brand",
  expandParagraphs: [
    "Self-foaming cleansers deliver an instant sensory wow-factor that drives strong D2C repeat purchases.",
    "Contact Mani Lifestyle's formulation desk to order bench samples in your preferred botanical or active profile."
  ]
};

/**
 * Helper to retrieve formulation details by slug or name
 */
export function getFormulationDetail(productSlug: string, categorySlug?: string): FormulationDetail | undefined {
  const normalized = productSlug.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const categoryAliasMap: Record<string, string> = {
    facewash: "cleansers-toners",
    "hair-oil": "haircare-treatments",
    serum: "skincare-serums",
    "essential-oil": "body-bath-wellness",
    "sheet-masks": "masks-lip-eye",
  };
  const resolvedCat = categorySlug
    ? categoryAliasMap[categorySlug] || categorySlug
    : undefined;
  const matchesCategory = (item: FormulationDetail) =>
    !resolvedCat || item.categorySlug === resolvedCat;

  if (resolvedCat === "cleansers" && normalized === "foaming-face-wash") {
    return cleansersFoamingFaceWash;
  }

  if (resolvedCat === "haircare-treatments" && normalized === "night-serum") {
    return faceWashFormulations["hair-night-serum"];
  }

  if (faceWashFormulations[normalized] && matchesCategory(faceWashFormulations[normalized])) {
    return faceWashFormulations[normalized];
  }

  // Fallback: search by partial match within the same category only
  const key = Object.keys(faceWashFormulations).find(
    (k) =>
      matchesCategory(faceWashFormulations[k]) &&
      (k.includes(normalized) || normalized.includes(k))
  );
  if (key) return faceWashFormulations[key];

  // If not explicitly mapped, create dynamic formulation detail
  const readableName = productSlug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  const categoryMap: Record<string, { title: string; image: string }> = {
    "cleansers-toners": { title: "Face Wash", image: "/images/categories/cat-face-wash.jpg" },
    "facewash": { title: "Face Wash", image: "/images/categories/cat-face-wash.jpg" },
    "haircare-treatments": { title: "Hair Oil", image: "/images/categories/cat-hair-oil.jpg" },
    "hair-oil": { title: "Hair Oil", image: "/images/categories/cat-hair-oil.jpg" },
    "skincare-serums": { title: "Serum", image: "/images/categories/cat-serum.jpg" },
    "serum": { title: "Serum", image: "/images/categories/cat-serum.jpg" },
    "suncare-moisturizers": { title: "Moisturizers", image: "/images/skincare/arch-skincare-moisturizers.png" },
    "skin-cream": { title: "Skin Cream", image: "/images/categories/cat-skin-cream.jpg" },
    "body-bath-wellness": { title: "Essential Oil", image: "/images/categories/cat-essential-oil.jpg" },
    "essential-oil": { title: "Essential Oil", image: "/images/categories/cat-essential-oil.jpg" },
    "masks-lip-eye": { title: "Sheet Mask", image: "/images/categories/cat-sheet-mask.jpg" },
    "sheet-masks": { title: "Sheet Mask", image: "/images/categories/cat-sheet-mask.jpg" },
    "hair-care": { title: "Hair Care", image: "/images/range/arch-uniform-hair-care.png" },
    "body-care": { title: "Body Care", image: "/images/range/arch-uniform-body-care.png" },
    "body-sunscreen": { title: "Body Sunscreen", image: "/images/range/arch-uniform-body-sunscreen.png" },
    "scrub": { title: "Scrub", image: "/images/range/arch-uniform-scrub.png" },
    "bath-salt": { title: "Bath Salt", image: "/images/range/arch-uniform-bath-salt.png" },
    "cleansers": { title: "Cleansers", image: "/images/skincare/arch-skincare-cleansers.png" },
    "toners-mists": { title: "Toners & Mists", image: "/images/skincare/arch-skincare-toners-mists.png" },
    "exfoliators": { title: "Exfoliators", image: "/images/skincare/arch-skincare-exfoliators.png" },
    "sunscreens": { title: "Sunscreens", image: "/images/skincare/arch-skincare-sunscreens.png" },
    "face-masks": { title: "Face Masks", image: "/images/skincare/arch-skincare-face-masks.png" },
    "spot-treatments": { title: "Spot Treatments", image: "/images/skincare/arch-skincare-spot-treatments.png" },
    "eye-care": { title: "Eye Care", image: "/images/skincare/arch-skincare-eye-care.png" },
    "lip-care": { title: "Lip Care", image: "/images/skincare/arch-skincare-lip-care.png" },
    "makeup-removers": { title: "Makeup Removers", image: "/images/skincare/arch-skincare-makeup-removers.png" },
    "body-care-skincare": { title: "Body Care", image: "/images/skincare/arch-skincare-body-care.png" },
  };

  const catMeta = (categorySlug && categoryMap[categorySlug]) || categoryMap["cleansers-toners"];
  const targetCatSlug = categorySlug || "cleansers-toners";

  return {
    slug: normalized,
    categorySlug: targetCatSlug,
    categoryTitle: catMeta.title,
    name: readableName,
    headline: `${readableName} Manufacturer`,
    tagline: `Custom & Private Label ${readableName} Formulation`,
    image: catMeta.image,
    imageAlt: `${readableName} Cosmetic Manufacturing - Mani Lifestyle`,
    overviewParagraphs: [
      `Looking for a trusted ${readableName} Manufacturer in India that delivers proven results? At Mani Lifestyle, we specialize in crafting high-quality, custom ${readableName} solutions for brands worldwide. Whether you're launching a new cosmetic line or upgrading your existing catalog, our expertise in private label manufacturing and OEM formulation makes us your ideal partner.`,
      `Formulated with dermatologically proven active ingredients and bio-compatible botanical extracts, our ${readableName} is engineered to address specific care needs while maintaining optimum safety standards. As a custom personal care product manufacturer, we tailor each batch to your brand's unique specifications—from viscosity and texture to customized fragrance notes.`,
      `With over a decade of cosmetic manufacturing experience, Mani Lifestyle operates advanced R&D laboratories and sterile Class 100K cleanroom suites in Ahmedabad, Gujarat. We adhere to stringent ISO 22716 and WHO-GMP protocols to ensure every batch is consistent, safe, and export-compliant.`
    ],
    keyActives: ["Targeted Botanical Actives", "Pro-Vitamin B5 (Panthenol)", "Cold-Pressed Botanical Extracts", "Stabilized Actives"],
    skinTypes: ["Normal to Sensitive", "Dry & Dehydrated", "Oily & Combination", "All Profiles"],
    format: `Specialized ${catMeta.title} Formulation`,
    pH: "pH Balanced Formulation",
    packagingOptions: ["Custom Dispensers", "Airless Bottles & Jars", "Eco-Friendly Sustainable Packaging"],
    whyChoosePoints: [
      {
        title: "Custom Formulations",
        description: `Tailored active concentrations and sensory feel designed specifically for your brand's target consumers.`
      },
      {
        title: "Private Label & OEM Expertise",
        description: `Complete development from initial bench sampling and packaging sourcing to carton design and label compliance.`
      },
      {
        title: "Premium Safe Ingredients",
        description: `Custom formulation options available without sulfates, parabens, or mineral oils based on your brand brief.`
      },
      {
        title: "ISO 22716 & WHO-GMP Certified",
        description: `Manufactured in automated Ahmedabad cleanrooms with comprehensive stability and microbial challenge testing.`
      },
      {
        title: "Flexible Low MOQ",
        description: `Accessible batch minimums with rapid scale-up support to help beauty startups launch with minimal capital risk.`
      }
    ],
    expandHeadline: `Expand Your ${catMeta.title} Line with Confidence`,
    expandParagraphs: [
      `Whether you're a D2C beauty brand, a professional salon chain, or a retailer looking for high-quality private label ${readableName} manufacturers in India, Mani Lifestyle provides end-to-end contract manufacturing support.`,
      `Ready to create your proprietary ${readableName}? Contact our Ahmedabad technical desk today to request laboratory pilot bench samples.`
    ]
  };
}
