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
    "Mani Lifestyle delivers turnkey OEM and private label shampoo manufacturing with customizable fragrances, pearlized or crystal-clear textures, and retail-ready packaging.",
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
      "description": "Turnkey OEM support from scent development to bottle decoration and regulatory labeling."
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
      "title": "Turnkey Compliance & Low MOQ",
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
      "title": "Turnkey OEM & 500-Unit Startup MOQ",
      "description": "Complete formulation, packaging compatibility testing, and compliant sun-care labeling from Ahmedabad."
    }
  ],
  "expandHeadline": "Bring Everyday Hydrating Body Sunscreens to Market",
  "expandParagraphs": [
    "Build customer loyalty with a moisturizing body sunscreen people genuinely enjoy wearing every single morning.",
    "Get in touch with Mani Lifestyle's formulation desk to order pilot samples."
  ]
},
  ...extendedFormulations,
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
    "skin-cream": "suncare-moisturizers",
    "essential-oil": "body-bath-wellness",
    "sheet-masks": "masks-lip-eye",
  };
  const resolvedCat = categorySlug
    ? categoryAliasMap[categorySlug] || categorySlug
    : undefined;
  const matchesCategory = (item: FormulationDetail) =>
    !resolvedCat || item.categorySlug === resolvedCat;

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
    "suncare-moisturizers": { title: "Skin Cream", image: "/images/categories/cat-skin-cream.jpg" },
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
