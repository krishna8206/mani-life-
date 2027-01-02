'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AdminHeader from '@/components/AdminHeader';
import ImageUploadInput from '@/components/ImageUploadInput';
import { HOME_CATEGORY_DETAIL_DEFAULTS } from '@/data/homeCategoryDefaults';
import { getFormulationDetail } from '../../../../frontend/src/data/productFormulations';
import {
  Sparkles,
  Save,
  Plus,
  Trash2,
  Eye,
  Check,
  AlertCircle,
  Layers,
  HelpCircle,
  Award,
  PhoneCall,
  Clock,
  Boxes,
  ShieldCheck,
  Box,
  FlaskConical,
  Microscope,
} from 'lucide-react';

type TabKey =
  | 'hero'
  | 'haircareTrio'
  | 'bodyBath'
  | 'spatialStage'
  | 'trust'
  | 'certifications'
  | 'services'
  | 'process'
  | 'categories'
  | 'faqs'
  | 'cta';

const initialCmsData = {
  hero: {
    kicker: 'Certified Cosmetics Manufacturer • Ahmedabad, India',
    headline: 'Private Label Skincare & Haircare Manufacturer in Ahmedabad',
    subheadline:
      'Mani Lifestyle is a certified cosmetics manufacturing company based in Ahmedabad, India. We specialize in developing custom and white-label skincare and haircare products for startups, salons, and brands across India.',
    primaryCtaText: 'Request Custom Formulation Quote',
    secondaryCtaText: 'Explore Our Capabilities',
    trustHighlights: [
      { id: '1', title: 'Custom &', subtitle: 'White-Label', icon: 'FlaskConical', link: '/services/custom-formulation' },
      { id: '2', title: 'Skincare &', subtitle: 'Haircare Lines', icon: 'Sparkles', link: '/products' },
      { id: '3', title: 'Low 500 MOQ', subtitle: 'For Startups & Salons', icon: 'Box', link: '/quote-estimator' },
      { id: '4', title: 'ISO 22716 &', subtitle: 'WHO-GMP Certified', icon: 'ShieldCheck', link: '/certifications' },
    ],
  },
  spatialStage: {
    eyebrow: 'Core Specializations • Third-Party Manufacturing',
    title: 'Our 3 Hero Product Categories.',
    desc: 'Proprietary formulation, in-house cleanroom R&D compounding, and certified contract bottling — engineered for instant market performance and ready to bottle for your brand.',
    trustNodes: [
      {
        id: '1',
        title: '500+',
        desc: 'Validated Formulas',
        icon: 'FlaskConical',
      },
      {
        id: '2',
        title: 'WHO-GMP',
        desc: 'Pilot Cleanroom',
        icon: 'Microscope',
      },
      {
        id: '3',
        title: '500 Units',
        desc: 'Starting MOQ',
        icon: 'Layers',
      },
    ],
    heroProducts: [
      {
        id: '1',
        name: 'Face Serums',
        category: 'Skincare',
        tag: '20% Active Vit C • Liposomal Base',
        desc: 'Precision dermal formulations for brightening, barrier repair, and anti-aging.',
        specLine: '20% Active Vit C • Liposomal Base',
        revealNote: 'pH 3.5 • UV-Shield Amber Pipette',
        href: '/products/skincare-serums',
        active: true,
      },
      {
        id: '2',
        name: 'Hair Serums',
        category: 'Haircare',
        tag: 'Pure Rosemary • 3% Redensyl Complex',
        desc: 'Advanced follicular nourishment for stronger, denser, and shinier hair.',
        specLine: 'Pure Rosemary • 3% Redensyl Complex',
        revealNote: 'Non-Greasy • Root-Targeted Dropper',
        href: '/products/haircare-treatments/hair-serums',
        active: true,
      },
      {
        id: '3',
        name: 'Shampoos',
        category: 'Haircare',
        tag: '100% Sulfate-Free • pH 5.5 Balanced',
        desc: 'Sulfate-free cleansing science engineered for Indian hair & scalp needs.',
        specLine: '100% Sulfate-Free • pH 5.5 Balanced',
        revealNote: 'Amino Surfactants • Salon Pump',
        href: '/products/hair-care/shampoo',
        active: true,
      },
    ],
  },
  trustPillars: {
    header: {
      eyebrow: 'The Mani Advantage',
      title: 'Reason to Trust Mani Lifestyle.',
      desc: 'Discover why brands choose Mani Lifestyle for their success.',
    },
    items: [
      {
        id: '01',
        num: '01',
        title: 'Low Minimum Order Quantity',
        desc: 'Start your brand with confidence — we support small batches to make it easy and affordable for startups.',
        link: '/services/private-label',
        icon: 'PackageCheck',
      },
      {
        id: '02',
        num: '02',
        title: 'Transparent Pricing',
        desc: 'Clear, upfront pricing with no hidden costs — so you can plan and budget with full confidence.',
        link: '/quote-estimator',
        icon: 'CircleDollarSign',
      },
      {
        id: '03',
        num: '03',
        title: 'Wide Product Range',
        desc: 'From skincare to haircare, we offer a vast range of personal care and beauty products to meet diverse market demands.',
        link: '/products',
        icon: 'Sparkles',
      },
      {
        id: '04',
        num: '04',
        title: 'In-house R&D and Quality Team',
        desc: 'Our expert team works in-house to develop new formulas and maintain strict quality control at every stage.',
        link: '/innovation',
        icon: 'Microscope',
      },
      {
        id: '05',
        num: '05',
        title: 'GMP Certified Facility',
        desc: 'Our manufacturing units meet strict GMP standards, ensuring safe, clean, and quality production every step of the way.',
        link: '/certifications',
        icon: 'ShieldCheck',
      },
      {
        id: '06',
        num: '06',
        title: 'Dedicated Customer Support',
        desc: 'Our team is here to help — from your first inquiry to final delivery, we offer reliable, responsive support.',
        link: '/contact',
        icon: 'Headphones',
      },
    ],
  },
  certificationsSection: {
    header: {
      eyebrow: 'Accredited Quality Standards',
      title: 'Certified for Quality and Reliability.',
      desc: 'Our dedication to high standards is recognized by industry-leading bodies, ensuring every product meets rigorous quality and safety benchmarks.',
    },
    items: [
      {
        id: 'fda-approved',
        name: 'FDA Approved Manufacturing',
        authority: 'Food & Drug Administration',
        scope: 'Compliance with FDA cosmetics manufacturing regulations.',
        importance: 'Essential for safety & legal compliance',
        badgeCode: 'FDA COMPLIANT',
        image: 'https://res.cloudinary.com/oeqdmjr7/image/upload/v1795071881/mani-lifestyle/certifications/kfh1obiypibt3sllktfv.png',
        verified: true,
      },
      {
        id: 'who-gmp',
        name: 'WHO-GMP Compliant',
        authority: 'World Health Organization Standards',
        scope: 'Good Manufacturing Practices for cleanroom hygiene and compounding.',
        importance: 'International quality benchmark',
        badgeCode: 'GMP CERTIFIED',
        image: 'https://res.cloudinary.com/oeqdmjr7/image/upload/v1795071881/mani-lifestyle/certifications/zslgubzxdzyvjcyuct1u.png',
        verified: true,
      },
      {
        id: 'iso-22716',
        name: 'ISO 22716:2007 (Cosmetics GMP)',
        authority: 'International Organization for Standardization',
        scope: 'Global guidelines for production, control, storage, and shipment.',
        importance: 'Global export prerequisite',
        badgeCode: 'ISO 22716',
        image: 'https://res.cloudinary.com/oeqdmjr7/image/upload/v1795071882/mani-lifestyle/certifications/guacfoimwqfqylnpocur.png',
        verified: true,
      },
      {
        id: 'cruelty-free',
        name: '100% Cruelty-Free & Vegan Options',
        authority: 'Ethical Manufacturing Standards',
        scope: 'Zero animal testing across formulation and raw ingredient testing.',
        importance: 'Ethical consumer requirement',
        badgeCode: 'CRUELTY FREE',
        image: 'https://res.cloudinary.com/oeqdmjr7/image/upload/v1795071882/mani-lifestyle/certifications/pjoacrnbn37nwbpp03j1.jpg',
        verified: true,
      },
    ],
  },
  servicesSection: {
    header: {
      eyebrow: 'WHAT WE DO',
      title: 'Our Services',
      desc: 'Formulating & manufacturing high-performance cosmetic solutions in our Ahmedabad cleanroom facility — specifically developed for Indian skin tones, hair textures, and tropical climate conditions.',
    },
    items: [
      {
        id: '1',
        num: '01',
        title: 'Private Label',
        desc: 'Launch your own brand with our proven, market-ready formulations.',
        image: '/images/services-v3/v3_img1.jpg',
        link: '/services/private-label',
        tags: ['Flexible 500 MOQ', 'Ready Formulations', 'Custom Packaging'],
        tagline: '500+ clinically tested, market-proven stock formulations for fast rollout',
        fullDesc:
          'Private label manufacturing allows you to launch high-performance beauty and oral care products without bearing initial R&D development overhead or prolonged stability waiting periods. Choose from our portfolio of 500+ proven formulas across skincare, haircare, toothpaste, and body care, then customize with your signature fragrance, primary packaging, and label branding.',
        moq: '500 Units per SKU',
        timeline: '20 - 30 Business Days',
        features: [
          'Instant access to 500+ proven skincare, haircare & oral care formulas',
          'Low minimum order quantities starting at just 500 units per SKU',
          'Custom fragrance, tint, and botanical extract infusions available',
          'Fast-track 20 to 30 day turnaround from packaging receipt to dispatch',
          'Turnkey regulatory INCI ingredient listing & label layout verification',
          'Full batch stability and microbiological release certificates included',
        ],
        deliverables: [
          'Ready-to-market retail units in custom-labeled bottles/tubes',
          'Batch COA (Certificate of Analysis) & MSDS documentation',
          'Regulatory compliant packaging artwork and INCI declarations',
        ],
        suitableFor: [
          'Startup D2C beauty & skincare brand founders',
          'Influencers, salons & aesthetic dermatology clinics',
          'Retail chains launching exclusive in-house brand collections',
        ],
      },
      {
        id: '2',
        num: '02',
        title: 'Contract Manufacturing',
        desc: 'End-to-end manufacturing with advanced technology and strict quality.',
        image: '/images/services-v3/v3_img2.jpg',
        link: '/services/contract-manufacturing',
        tags: ['WHO-GMP Facility', 'High-Volume Batches', 'Lab Traceability'],
        tagline: 'High-capacity ISO 22716 & WHO-GMP cleanroom production & filling',
        fullDesc:
          'Designed for established brands, pharmaceutical chains, and international retailers seeking reliable, high-volume third-party manufacturing. Our Ahmedabad plant operates automated high-shear vacuum homogenizers, RO+EDI purified water plants, and automated multi-head filling lines capable of delivering consistent multi-ton production runs.',
        moq: '5,000 - 50,000+ Units',
        timeline: 'Scheduled recurring production runs (14-21 day cycles)',
        features: [
          'ISO 22716 & WHO-GMP certified sterile cleanroom manufacturing suites',
          'High-speed automated liquid filling, tube crimping & labeling lines',
          'In-house raw material testing and finished goods microbiological labs',
          'Automated batch coding, shrink wrapping & secondary master cartoning',
          'Strict batch-to-batch physicochemical consistency & viscosity control',
          'Comprehensive export clearance documentation (GMP, Free Sale, COA)',
        ],
        deliverables: [
          'High-volume palletized production batches',
          'Batch Manufacturing Records (BMR) & full QA audit logs',
          'Export customs clearance & regulatory compliance dossiers',
        ],
        suitableFor: [
          'Multinational personal care conglomerates',
          'Pharmaceutical distributors & pharmacy chains',
          'Large-scale retail brand procurement teams',
        ],
      },
      {
        id: '3',
        num: '03',
        title: 'Custom Formulations',
        desc: 'Tailor-made formulations to match your brand vision and market needs.',
        image: '/images/services-v3/v3_img3.jpg',
        link: '/services/custom-formulation',
        tags: ['Clinical Actives', 'R&D Formulation Lab', 'Stability Validated'],
        tagline: 'Bespoke bench formulation & active chemistry engineered to your brief',
        fullDesc:
          'At Mani Lifestyle, our R&D laboratory crafts proprietary, from-scratch skincare, haircare, and personal care formulations tailored exclusively for your brand. We work closely with your product visionaries to calibrate exact active percentages (e.g., 10% Niacinamide, 20% Vitamin C, Redensyl, Ceramide complexes), pH profiles, viscosity, and sensory skin feel.',
        moq: '500 - 1,000 Units (Pilot) / Scalable to 50,000+',
        timeline: '10 - 15 Days Bench Sampling | 21 Days Batch Execution',
        features: [
          '100% proprietary & exclusive formulation intellectual property (IP)',
          'Dedicated cosmetic chemists with 10+ years of clinical formulation experience',
          'Custom active combinations: Peptides, AHAs/BHAs, Vitamin C, Ayurvedic actives',
          'Iterative bench sample prototyping until sensory & efficacy perfection',
          'Accelerated 45°C / 75% RH climate stability and preservative efficacy testing',
          'Paraben-free, sulfate-free, silicone-free & vegan clean-beauty compliance',
        ],
        deliverables: [
          'Multiple iterative R&D bench prototypes for tactile evaluation',
          'Complete INCI breakdown & percentage specifications',
          'Real-time & accelerated stability validation data',
          'Signed Non-Disclosure Agreement (NDA) & IP ownership guarantees',
        ],
        suitableFor: [
          'Clinical dermatology & cosmeceutical brands',
          'Funded D2C founders requiring unique proprietary IP',
          'Luxury clean-beauty & targeted treatment specialists',
        ],
      },
      {
        id: '4',
        num: '04',
        title: 'End-to-End Brand Launch',
        desc: 'From formulation to packaging, we handle everything for your brand.',
        image: '/images/services-v3/v3_img4.jpg',
        link: '/services/end-to-end-brand-launch',
        tags: ['Complete Brand Launch', 'Label & Artwork', 'Pan-India Dispatch'],
        tagline: 'End-to-end formulation, packaging, compliance & pan-India dispatch under one roof',
        fullDesc:
          'Designed for founders and growing D2C beauty labels who want one accountable manufacturing partner from concept to retail shelf. We coordinate formulation selection or customization, primary vessel sourcing, regulatory INCI labeling, stability validation, automated filling, and pan-India logistics from our Ahmedabad WHO-GMP facility.',
        moq: 'From 500 Units',
        timeline: '25 - 30 Business Days',
        features: [
          'Complete end-to-end launch: Formulation, filling, labeling & cartoning',
          '500+ ready market-proven skincare, haircare & personal care bases',
          'Custom primary packaging sourcing (droppers, airless pumps, jars, tubes)',
          'CDSCO & cosmetic artwork compliance review before print',
          'Batch-level Certificate of Analysis (COA) & microbiology clearance',
          'Dedicated account coordination and pan-India dispatch support',
        ],
        deliverables: [
          'Finished retail-ready units with custom labels & outer cartons',
          'Complete COA, batch manufacturing record & stability documentation',
          'INCI declaration & regulatory labeling text review',
          'Export-ready master cartons with barcode & batch coding',
        ],
        suitableFor: [
          'New D2C beauty & personal care brand founders',
          'Salons, dermatologists & aesthetic clinics launching house lines',
          'Retailers expanding into private-label skincare & haircare',
        ],
      },
    ],
  },
  haircareTrioSection: {
    heading: 'Blank Vessels Transformed Into',
    highlight: 'Your Signature Trio.',
    stageDescriptions: [
      'Your 300 mL matte-pearl shampoo vessel rotates seamlessly in 3D, locking rotary silk-screen logo placement.',
      'Custom pigment finishes expand open into your complete 3-SKU signature lineup — Ice Blue Hair Mask, Rose Conditioner & Amethyst Shampoo.',
    ],
    swatches: ['200 mL Hair Mask', '150 mL Conditioner', '300 mL Shampoo'],
    ctaText: 'Launch Haircare Line',
    complianceText: 'ISO 22716 & WHO-GMP',
  },
  bodyBathSection: {
    heading: 'From Cleanroom Stock to',
    highlight: 'Your Signature Line.',
    stageDescriptions: [
      'Unbranded frosted slate-blue cleanroom vessels ready for your custom formulation.',
      'Bespoke terracotta, amber & rose finishes with precision screen-printed branding.',
      'Complete 4-SKU Body & Bath collection ready to launch from 500 units MOQ.',
    ],
    ctaText: 'Launch Body & Bath Line',
    complianceText: 'ISO 22716 & WHO-GMP',
  },
  processSection: {
    header: {
      eyebrow: 'Spec-To-Shelf Journey • 7 Sequential Steps',
      title: 'From Idea to Reality.',
      desc: 'From vision to finished formula — we create custom skincare products that embody your brand identity. Your ideas, tailored to perfection and transformed into market-ready products.',
    },
    ctaText: 'Request Custom Quote',
    items: [
      {
        step: 1,
        label: 'STEP 1',
        title: 'Requirement Discussion',
        summary: 'We align on your brand positioning, target skin/hair concerns, desired textures, benchmark references, and batch volume goals.',
        deliverables: ['Mutual NDA & Confidentiality Sign-Off', 'Target SKU & Active Ingredient Brief', 'Estimated MOQ & Costing Roadmap'],
      },
      {
        step: 2,
        label: 'STEP 2',
        title: 'Formula Modulation',
        summary: 'Our in-house cosmetic chemists compound custom bench samples, calibrating pH, viscosity, active percentages, and sensory feel.',
        deliverables: ['Iterative Lab Bench Sample Rounds', 'pH, Viscosity & Texture Calibration', 'Preliminary Stability Screening'],
      },
      {
        step: 3,
        label: 'STEP 3',
        title: 'Packaging Design',
        summary: 'We source compatible primary vessels (airless pumps, droppers, tubes, jars) and verify regulatory INCI labeling for your artwork.',
        deliverables: ['Container-Formula Compatibility Check', 'Die-Cut Artwork & INCI Compliance Review', 'Custom Finish & Print Specification'],
      },
      {
        step: 4,
        label: 'STEP 4',
        title: 'Product Confirmation',
        summary: 'You review and sign off on the finalized golden sample, fragrance profile, and pre-production packaging mockups.',
        deliverables: ['Golden Sample Sign-Off Record', 'Locked Bill of Materials (BOM)', 'Production Batch Schedule Confirmation'],
      },
      {
        step: 5,
        label: 'STEP 5',
        title: 'Manufacturing',
        summary: 'Your batch is compounded in our Class 100,000 WHO-GMP cleanroom using vacuum homogenizers and automated sterile filling lines.',
        deliverables: ['RO / EDI Purified Water Compounding', 'Automated Filling, Capping & Batch Coding', 'In-Process Weight & Seal Checks'],
      },
      {
        step: 6,
        label: 'STEP 6',
        title: 'Packaging Inspection',
        summary: 'Every batch undergoes rigorous physicochemical QC, microbiological testing, and outer carton inspection before release.',
        deliverables: ['Batch Certificate of Analysis (COA)', 'Microbiological Limit & Safety Clearance', 'Shrink-Wrap & Drop-Test Verification'],
      },
      {
        step: 7,
        label: 'STEP 7',
        title: 'Verify & Delivery',
        summary: 'Finished retail-ready units are palletized, documented, and dispatched across India or prepared for international export.',
        deliverables: ['Barcode & Master Carton Labeling', 'Pan-India Logistics & Dispatch Tracking', 'Dedicated Post-Launch Reorder Support'],
      },
    ],
  },
  categoriesSection: {
    header: {
      eyebrow: 'Core Formulation Verticals • Spec-To-Shelf',
      title: 'Product Categories in Your Brand.',
      desc: 'We are proud to collaborate with industry-leading partners to create an extensive range of trusted products — formulated and packaged to your brand exact specifications.',
    },
    items: [
      {
        num: '01',
        name: 'Face Washes',
        tagline: 'pH 5.5 Foaming & Clarifying Washes',
        description: 'Sulfate-free foaming cleansers, tea tree acne control washes, arabica coffee de-tan gels, and gentle AHA/BHA exfoliators.',
        tags: ['Salicylic Acid', 'Tea Tree Oil', 'AHA / BHA', 'Centella Asiatica'],
        moq: 'Flexible Low MOQ',
        slug: 'cleansers-toners',
        image: '/images/categories/cat-face-wash.jpg',
      },
      {
        num: '02',
        name: 'Serums',
        tagline: 'Clinical Actives & Dermal Elixirs',
        description: 'High-concentration stabilized actives designed for deep transdermal delivery, hyperpigmentation, and cellular repair.',
        tags: ['20% Vitamin C', '10% Niacinamide', 'Retinol 0.5%', 'Hyaluronic Acid'],
        moq: 'Flexible Low MOQ',
        slug: 'skincare-serums',
        image: '/images/categories/cat-serum.jpg',
      },
      {
        num: '03',
        name: 'Hair Oil',
        tagline: 'Root-Strengthening & Scalp Therapies',
        description: 'Cold-pressed pure botanical hair oils targeting shedding, thinning, and split ends with nourishing herbal infusions.',
        tags: ['Pure Rosemary', 'Redensyl', 'Biotin', 'Moroccan Argan'],
        moq: 'Flexible Low MOQ',
        slug: 'haircare-treatments',
        image: '/images/categories/cat-hair-oil.jpg',
      },
      {
        num: '04',
        name: 'Skin Cream',
        tagline: 'Barrier Repair & Deep Hydration',
        description: 'Velvety ceramide barrier creams, ultra-sheer gel hydrators, brightening day soufflés, and restorative night balms.',
        tags: ['Ceramides 1,3,6', 'Cica Extract', 'Matrixyl Peptides', 'Squalane'],
        moq: 'Flexible Low MOQ',
        slug: 'skin-cream',
        image: '/images/categories/cat-skin-cream.jpg',
      },
      {
        num: '05',
        name: 'Essential Oil',
        tagline: '100% Pure Therapeutic Extracts',
        description: 'Steam-distilled and cold-pressed pure therapeutic grade essential oils for cosmetic, scalp, and aromatherapeutic use.',
        tags: ['French Lavender', 'Tea Tree Oil', 'Eucalyptus', 'Pure Rosehip'],
        moq: 'Flexible Low MOQ',
        slug: 'body-bath-wellness',
        image: '/images/categories/cat-essential-oil.jpg',
      },
      {
        num: '06',
        name: 'Face Sheet Mask',
        tagline: 'Bio-Cellulose & Instant Glow Infusions',
        description: 'Pre-soaked bio-cellulose and microfiber sheet masks drenched in concentrated multi-molecular hydration serums.',
        tags: ['Triple HA', 'Glutathione', 'Marine Collagen', 'Niacinamide'],
        moq: 'Flexible Low MOQ',
        slug: 'masks-lip-eye',
        image: '/images/categories/cat-sheet-mask.jpg',
      },
    ],
  },
  faqsSection: {
    header: {
      eyebrow: 'Technical & Commercial Guidance',
      title: 'Frequently Asked Questions.',
      desc: 'Clear, transparent answers about our cosmetic formulation capabilities, cleanroom compounding, low startup MOQs, and regulatory compliance.',
    },
    items: [
      {
        question: 'What is your Minimum Order Quantity (MOQ) for custom formulations?',
        answer:
          'Our standard pilot batch starts at just 500 units for standard stock formulas, and 1,000 units for fully bespoke formulations. This low threshold enables beauty founders and salons to launch with minimal capital risk.',
      },
      {
        question: 'Can you customize the formulation active ingredients and fragrance profile?',
        answer:
          'Yes. Our in-house R&D team can formulate with custom active concentrations (such as 10% Niacinamide, 20% Vitamin C, or Redensyl) and tailor sensory attributes like texture, absorption speed, and fragrance profiles.',
      },
      {
        question: 'Do you assist with FDA licensing and regulatory documentation in India?',
        answer:
          'Yes. We provide complete regulatory documentation including Certificate of Analysis (COA), Material Safety Data Sheets (MSDS), stability reports, and facilitate FDA manufacturing license endorsements.',
      },
      {
        question: 'What is the standard turnaround time from formula approval to dispatch?',
        answer:
          'Standard batch production takes 14 to 21 business days following formula sign-off and packaging material receipt at our Changodar, Ahmedabad facility.',
      },
      {
        question: 'Do you offer custom packaging procurement or can we provide our own?',
        answer:
          'Both options are supported. You may select from our pre-tested inventory of airless pump bottles, amber droppers, and tubes, or ship your own custom-printed packaging directly to our facility for compounding and filling.',
      },
    ],
  },
  ctaBanner: {
    eyebrow: 'Ready To Formulate Your Next Bestselling Line?',
    heading: 'Schedule a Direct Consultation With Our Senior Team.',
    desc: 'Visit our state-of-the-art cleanroom manufacturing campus in Ahmedabad or request customized bench formulation prototypes dispatched directly to your desk.',
    buttonText: 'Request Custom Quote & Formulation Samples',
    phone: '+91 97246 81096',
    whatsappText: 'Hello Mani Lifestyle, I am interested in visiting your Ahmedabad cosmetic plant.',
    bottleEyebrow: 'MANILIFE® FORMULARY',
    bottleTitle: 'Contact Us',
    bottleSubtitle: 'Direct Formulation & Cleanroom Manufacturing Campus',
    campusLabel: 'Ahmedabad Cleanroom Campus',
    gmpBadge: 'ISO 22716 GMP',
  },
};

export default function HomePageCMS() {
  const [activeTab, setActiveTab] = useState<TabKey>('hero');
  const [isSaving, setIsSaving] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Pre-populated with full website content so inputs are NEVER blank!
  const [cms, setCms] = useState<any>(initialCmsData);

  const [liveCerts, setLiveCerts] = useState<any[]>([]);
  const [certDoc, setCertDoc] = useState<any>(null);
  const [expandedServiceIdx, setExpandedServiceIdx] = useState<number | null>(null);
  const [expandedCategoryIdx, setExpandedCategoryIdx] = useState<number | null>(null);
  const [expandedSubItemKey, setExpandedSubItemKey] = useState<string | null>(null);

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      const [res, certRes] = await Promise.all([
        fetch('https://mani-life-1n34.vercel.app/api/home', { cache: 'no-store' }),
        fetch('https://mani-life-1n34.vercel.app/api/certifications', { cache: 'no-store' }),
      ]);
      if (certRes.ok) {
        const certData = await certRes.json();
        setCertDoc(certData);
        const rawList = Array.isArray(certData)
          ? certData
          : certData?.certificationsSection?.items || [];
        if (rawList.length > 0) {
          const filtered = rawList
            .filter(
              (c: any) =>
                c.id !== 'ayush' &&
                c.id !== 'ayush-certified' &&
                !/ayush/i.test(c.name || '') &&
                !/ayush/i.test(c.badgeCode || '')
            )
            .map((c: any) =>
              c.id === 'fda' || /fdca/i.test(c.badgeCode || '')
                ? {
                    ...c,
                    badgeCode: 'FDCA LIC: GC/2040',
                    scope: /GC\/2040/i.test(c.scope || '')
                      ? c.scope
                      : `Mfg. Lic. No.: GC/2040 • ${c.scope || 'Cosmetic Facility & Product Registration'}`,
                  }
                : c
            );
          setLiveCerts(filtered);
        }
      }
      if (res.ok) {
        const data = await res.json();
        if (data) {
          setCms({
            hero: {
              kicker: data.hero?.kicker || initialCmsData.hero.kicker,
              headline:
                data.hero?.headline && data.hero.headline !== 'Bring Your Beauty Brand to Life.'
                  ? data.hero.headline
                  : initialCmsData.hero.headline,
              subheadline: data.hero?.subheadline || initialCmsData.hero.subheadline,
              primaryCtaText: data.hero?.primaryCtaText || initialCmsData.hero.primaryCtaText,
              secondaryCtaText: data.hero?.secondaryCtaText || initialCmsData.hero.secondaryCtaText,
              trustHighlights: data.hero?.trustHighlights?.length
                ? data.hero.trustHighlights
                : initialCmsData.hero.trustHighlights,
            },
            spatialStage: {
              eyebrow: data.spatialStage?.eyebrow || initialCmsData.spatialStage.eyebrow,
              title: data.spatialStage?.title || initialCmsData.spatialStage.title,
              desc: data.spatialStage?.desc || initialCmsData.spatialStage.desc,
              trustNodes:
                data.spatialStage?.trustNodes?.length &&
                !data.spatialStage.trustNodes.some((n: any) =>
                  /formulation expertise|in-house r&d|third-party manufacturing/i.test(n?.title || '')
                )
                  ? data.spatialStage.trustNodes
                  : initialCmsData.spatialStage.trustNodes,
              heroProducts:
                data.spatialStage?.heroProducts?.length &&
                !data.spatialStage.heroProducts.some((p: any) =>
                  /clinical face serum|botanical hair shampoo|hydra barrier moisturizer/i.test(p?.name || '')
                )
                  ? data.spatialStage.heroProducts.map((p: any, idx: number) => ({
                      ...initialCmsData.spatialStage.heroProducts[idx],
                      ...p,
                    }))
                  : initialCmsData.spatialStage.heroProducts,
            },
            trustPillars: {
              header: {
                eyebrow: data.trustPillars?.header?.eyebrow || initialCmsData.trustPillars.header.eyebrow,
                title: data.trustPillars?.header?.title || initialCmsData.trustPillars.header.title,
                desc: data.trustPillars?.header?.desc || initialCmsData.trustPillars.header.desc,
              },
              items: data.trustPillars?.items?.length
                ? data.trustPillars.items
                : initialCmsData.trustPillars.items,
            },
            certificationsSection: {
              header: {
                eyebrow: data.certificationsSection?.header?.eyebrow || initialCmsData.certificationsSection.header.eyebrow,
                title: data.certificationsSection?.header?.title || initialCmsData.certificationsSection.header.title,
                desc: data.certificationsSection?.header?.desc || initialCmsData.certificationsSection.header.desc,
              },
              items: data.certificationsSection?.items?.length
                ? data.certificationsSection.items.filter(
                    (c: any) =>
                      c.id !== 'ayush' &&
                      c.id !== 'ayush-certified' &&
                      !/ayush/i.test(c.name || '') &&
                      !/ayush/i.test(c.badgeCode || '')
                  )
                : initialCmsData.certificationsSection.items,
            },
            servicesSection: {
              header: {
                eyebrow: data.servicesSection?.header?.eyebrow || initialCmsData.servicesSection.header.eyebrow,
                title: data.servicesSection?.header?.title || initialCmsData.servicesSection.header.title,
                desc: data.servicesSection?.header?.desc || initialCmsData.servicesSection.header.desc,
              },
              items: data.servicesSection?.items?.length
                ? data.servicesSection.items.map((item: any, idx: number) => {
                    const fallback = initialCmsData.servicesSection.items[idx] || {};
                    return {
                      ...fallback,
                      ...item,
                      tags: item.tags?.length ? item.tags : fallback.tags || [],
                      tagline: item.tagline || fallback.tagline || '',
                      fullDesc: item.fullDesc || fallback.fullDesc || '',
                      moq: item.moq || fallback.moq || '',
                      timeline: item.timeline || fallback.timeline || '',
                      ipOwnership: item.ipOwnership || '100% Client Owned',
                      facility: item.facility || 'Ahmedabad, Gujarat',
                      features: item.features?.length ? item.features : fallback.features || [],
                      deliverables: item.deliverables?.length ? item.deliverables : fallback.deliverables || [],
                      suitableFor: item.suitableFor?.length ? item.suitableFor : fallback.suitableFor || [],
                    };
                  })
                : initialCmsData.servicesSection.items,
            },
            haircareTrioSection: {
              heading: data.haircareTrioSection?.heading || initialCmsData.haircareTrioSection.heading,
              highlight: data.haircareTrioSection?.highlight || initialCmsData.haircareTrioSection.highlight,
              stageDescriptions: data.haircareTrioSection?.stageDescriptions?.length
                ? data.haircareTrioSection.stageDescriptions
                : initialCmsData.haircareTrioSection.stageDescriptions,
              swatches: data.haircareTrioSection?.swatches?.length
                ? data.haircareTrioSection.swatches
                : initialCmsData.haircareTrioSection.swatches,
              ctaText: data.haircareTrioSection?.ctaText || initialCmsData.haircareTrioSection.ctaText,
              complianceText: data.haircareTrioSection?.complianceText || initialCmsData.haircareTrioSection.complianceText,
            },
            bodyBathSection: {
              heading: data.bodyBathSection?.heading || initialCmsData.bodyBathSection.heading,
              highlight: data.bodyBathSection?.highlight || initialCmsData.bodyBathSection.highlight,
              stageDescriptions: data.bodyBathSection?.stageDescriptions?.length
                ? data.bodyBathSection.stageDescriptions
                : initialCmsData.bodyBathSection.stageDescriptions,
              ctaText: data.bodyBathSection?.ctaText || initialCmsData.bodyBathSection.ctaText,
              complianceText: data.bodyBathSection?.complianceText || initialCmsData.bodyBathSection.complianceText,
            },
            processSection: {
              header: {
                eyebrow: data.processSection?.header?.eyebrow || initialCmsData.processSection.header.eyebrow,
                title: data.processSection?.header?.title || initialCmsData.processSection.header.title,
                desc: data.processSection?.header?.desc || initialCmsData.processSection.header.desc,
              },
              ctaText: data.processSection?.ctaText || initialCmsData.processSection.ctaText,
              items: data.processSection?.items?.length
                ? data.processSection.items.map((item: any, idx: number) => ({
                    ...initialCmsData.processSection.items[idx],
                    ...item,
                    deliverables:
                      item.deliverables && item.deliverables.length > 0
                        ? item.deliverables
                        : initialCmsData.processSection.items[idx]?.deliverables || [],
                  }))
                : initialCmsData.processSection.items,
            },
            categoriesSection: {
              header: {
                eyebrow: data.categoriesSection?.header?.eyebrow || initialCmsData.categoriesSection.header.eyebrow,
                title: data.categoriesSection?.header?.title || initialCmsData.categoriesSection.header.title,
                desc: data.categoriesSection?.header?.desc || initialCmsData.categoriesSection.header.desc,
              },
              items: data.categoriesSection?.items?.length
                ? data.categoriesSection.items.map((cat: any) => {
                    const normalizedSlug =
                      /skin cream/i.test(cat.name || '') && cat.slug === 'suncare-moisturizers'
                        ? 'skin-cream'
                        : cat.slug;
                    const defaultDetail = HOME_CATEGORY_DETAIL_DEFAULTS[normalizedSlug];
                    const existingDp = cat.detailPage || {};
                    const mergedDetail = defaultDetail
                      ? {
                          hero: {
                            title: existingDp.hero?.title || defaultDetail.hero.title,
                            subtitle: existingDp.hero?.subtitle || defaultDetail.hero.subtitle,
                            bgImage: existingDp.hero?.bgImage || defaultDetail.hero.bgImage,
                          },
                          manufacturerSection: {
                            title: existingDp.manufacturerSection?.title || defaultDetail.manufacturerSection.title,
                            subtitle: existingDp.manufacturerSection?.subtitle || defaultDetail.manufacturerSection.subtitle,
                            image: existingDp.manufacturerSection?.image || defaultDetail.manufacturerSection.image,
                            paragraphs: existingDp.manufacturerSection?.paragraphs?.length
                              ? existingDp.manufacturerSection.paragraphs
                              : defaultDetail.manufacturerSection.paragraphs,
                            highlights: existingDp.manufacturerSection?.highlights?.length
                              ? existingDp.manufacturerSection.highlights
                              : defaultDetail.manufacturerSection.highlights,
                          },
                          productRange: {
                            title: existingDp.productRange?.title || defaultDetail.productRange.title,
                            description: existingDp.productRange?.description || defaultDetail.productRange.description,
                            items:
                              existingDp.productRange?.items?.length &&
                              existingDp.productRange.items.length >= defaultDetail.productRange.items.length
                                ? existingDp.productRange.items
                                : defaultDetail.productRange.items,
                          },
                        }
                      : existingDp;
                    return {
                      ...cat,
                      slug: normalizedSlug,
                      detailPage: mergedDetail,
                    };
                  })
                : initialCmsData.categoriesSection.items.map((cat: any) => ({
                    ...cat,
                    detailPage: HOME_CATEGORY_DETAIL_DEFAULTS[cat.slug] || cat.detailPage,
                  })),
            },
            faqsSection: {
              header: {
                eyebrow: data.faqsSection?.header?.eyebrow || initialCmsData.faqsSection.header.eyebrow,
                title: data.faqsSection?.header?.title || initialCmsData.faqsSection.header.title,
                desc: data.faqsSection?.header?.desc || initialCmsData.faqsSection.header.desc,
              },
              items: data.faqsSection?.items?.length
                ? data.faqsSection.items
                : initialCmsData.faqsSection.items,
            },
            ctaBanner: {
              eyebrow: data.ctaBanner?.eyebrow || initialCmsData.ctaBanner.eyebrow,
              heading: data.ctaBanner?.heading || initialCmsData.ctaBanner.heading,
              desc: data.ctaBanner?.desc || initialCmsData.ctaBanner.desc,
              buttonText: data.ctaBanner?.buttonText || initialCmsData.ctaBanner.buttonText,
              phone: data.ctaBanner?.phone || initialCmsData.ctaBanner.phone,
              whatsappText: data.ctaBanner?.whatsappText || initialCmsData.ctaBanner.whatsappText,
              bottleEyebrow: data.ctaBanner?.bottleEyebrow || initialCmsData.ctaBanner.bottleEyebrow,
              bottleTitle: data.ctaBanner?.bottleTitle || initialCmsData.ctaBanner.bottleTitle,
              bottleSubtitle: data.ctaBanner?.bottleSubtitle || initialCmsData.ctaBanner.bottleSubtitle,
              campusLabel: data.ctaBanner?.campusLabel || initialCmsData.ctaBanner.campusLabel,
              gmpBadge: data.ctaBanner?.gmpBadge || initialCmsData.ctaBanner.gmpBadge,
            },
          });
        }
      }
    } catch {
      // Safe offline fallback: initialCmsData is already loaded
    }
  };

  const handleSaveToAtlas = async () => {
    setIsSaving(true);
    setNotification(null);
    try {
      const [res, certSaveRes] = await Promise.all([
        fetch('https://mani-life-1n34.vercel.app/api/home', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(cms),
        }),
        certDoc && liveCerts.length > 0
          ? fetch('https://mani-life-1n34.vercel.app/api/certifications', {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                ...certDoc,
                certificationsSection: {
                  ...(certDoc.certificationsSection || {}),
                  items: liveCerts,
                },
              }),
            })
          : Promise.resolve({ ok: true } as Response),
      ]);

      if (res.ok && certSaveRes.ok) {
        setNotification({
          type: 'success',
          message: 'All changes saved to MongoDB Atlas! Frontend updated in real time.',
        });
      } else {
        throw new Error('Save failed');
      }
    } catch (err: any) {
      setNotification({
        type: 'error',
        message: err.message || 'Failed to save changes to MongoDB Atlas. Ensure Port 5000 is running.',
      });
    } finally {
      setIsSaving(false);
      setTimeout(() => setNotification(null), 4000);
    }
  };

  // 1. Hero Trust Highlights Add / Delete
  const addTrustHighlight = () => {
    const newItem = {
      id: Date.now().toString(),
      title: 'New Highlight',
      subtitle: 'Feature Tagline',
      icon: 'Sparkles',
      link: '/services',
    };
    setCms({
      ...cms,
      hero: {
        ...cms.hero,
        trustHighlights: [...(cms.hero?.trustHighlights || []), newItem],
      },
    });
  };

  const deleteTrustHighlight = (index: number) => {
    const items = [...(cms.hero?.trustHighlights || [])];
    items.splice(index, 1);
    setCms({
      ...cms,
      hero: { ...cms.hero, trustHighlights: items },
    });
  };

  // 2. Spatial Stage: Trust Nodes & Hero Products Add / Delete
  const addSpatialTrustNode = () => {
    const newNode = {
      id: Date.now().toString(),
      title: 'New Laboratory Feature',
      desc: 'Validated testing protocols and high-throughput cleanroom compounding.',
      icon: 'FlaskConical',
    };
    setCms({
      ...cms,
      spatialStage: {
        ...cms.spatialStage,
        trustNodes: [...(cms.spatialStage?.trustNodes || []), newNode],
      },
    });
  };

  const deleteSpatialTrustNode = (index: number) => {
    const items = [...(cms.spatialStage?.trustNodes || [])];
    items.splice(index, 1);
    setCms({
      ...cms,
      spatialStage: { ...cms.spatialStage, trustNodes: items },
    });
  };

  const addSpatialHeroProduct = () => {
    const newProd = {
      id: Date.now().toString(),
      name: 'New Cosmetic Formula',
      category: 'Skincare',
      tag: 'Custom Formulation',
      active: true,
    };
    setCms({
      ...cms,
      spatialStage: {
        ...cms.spatialStage,
        heroProducts: [...(cms.spatialStage?.heroProducts || []), newProd],
      },
    });
  };

  const deleteSpatialHeroProduct = (index: number) => {
    const items = [...(cms.spatialStage?.heroProducts || [])];
    items.splice(index, 1);
    setCms({
      ...cms,
      spatialStage: { ...cms.spatialStage, heroProducts: items },
    });
  };

  // 3. Trust Pillars Add / Delete
  const addTrustPillar = () => {
    const num = ((cms.trustPillars?.items?.length || 0) + 1).toString().padStart(2, '0');
    const newPillar = {
      id: num,
      num,
      title: 'New Advantage Pillar',
      desc: 'Clear, compelling reason why clients trust Mani Lifestyle for contract manufacturing.',
      link: '/services',
      icon: 'ShieldCheck',
    };
    setCms({
      ...cms,
      trustPillars: {
        ...cms.trustPillars,
        items: [...(cms.trustPillars?.items || []), newPillar],
      },
    });
  };

  const deleteTrustPillar = (index: number) => {
    const items = [...(cms.trustPillars?.items || [])];
    items.splice(index, 1);
    setCms({
      ...cms,
      trustPillars: { ...cms.trustPillars, items },
    });
  };

  // 4. Certifications Add / Delete
  const addCertification = () => {
    const newCert = {
      id: `cert-${Date.now()}`,
      name: 'ISO / Quality Certification',
      authority: 'Standard Authority',
      scope: 'Rigorous cleanroom and laboratory manufacturing standards.',
      importance: 'Essential for export & safety',
      badgeCode: 'CERTIFIED',
      image: '/images/certifications/gmp.png',
      verified: true,
    };
    setCms({
      ...cms,
      certificationsSection: {
        ...cms.certificationsSection,
        items: [...(cms.certificationsSection?.items || []), newCert],
      },
    });
  };

  const deleteCertification = (index: number) => {
    const items = [...(cms.certificationsSection?.items || [])];
    items.splice(index, 1);
    setCms({
      ...cms,
      certificationsSection: { ...cms.certificationsSection, items },
    });
  };

  // 5. Services Add / Delete
  const addService = () => {
    const num = ((cms.servicesSection?.items?.length || 0) + 1).toString().padStart(2, '0');
    const newService = {
      id: Date.now().toString(),
      num,
      title: 'New Cosmetic Service',
      desc: 'Formulation and compounding tailored to client specifications.',
      image: '/images/services-v3/v3_img1.jpg',
      link: '/services',
    };
    setCms({
      ...cms,
      servicesSection: {
        ...cms.servicesSection,
        items: [...(cms.servicesSection?.items || []), newService],
      },
    });
  };

  const deleteService = (index: number) => {
    const items = [...(cms.servicesSection?.items || [])];
    items.splice(index, 1);
    setCms({
      ...cms,
      servicesSection: { ...cms.servicesSection, items },
    });
  };

  // 6. Process Steps Add / Delete
  const addProcessStep = () => {
    const nextStepNum = (cms.processSection?.items?.length || 0) + 1;
    const newStep = {
      step: nextStepNum,
      label: `STEP ${nextStepNum}`,
      title: 'New Production Phase',
    };
    setCms({
      ...cms,
      processSection: {
        ...cms.processSection,
        items: [...(cms.processSection?.items || []), newStep],
      },
    });
  };

  const deleteProcessStep = (index: number) => {
    const items = [...(cms.processSection?.items || [])];
    items.splice(index, 1);
    setCms({
      ...cms,
      processSection: { ...cms.processSection, items },
    });
  };

  // 7. Product Categories Add / Delete
  const addCategory = () => {
    const num = ((cms.categoriesSection?.items?.length || 0) + 1).toString().padStart(2, '0');
    const newCat = {
      num,
      name: 'New Product Category',
      tagline: 'Custom Formulation Line',
      description: 'High-performance botanical actives formulated for targeted cosmetic results.',
      tags: ['Natural Actives', 'Paraben Free'],
      moq: '500 Units',
      slug: 'new-category',
      image: '/images/categories/cat-serum.jpg',
    };
    setCms({
      ...cms,
      categoriesSection: {
        ...cms.categoriesSection,
        items: [...(cms.categoriesSection?.items || []), newCat],
      },
    });
  };

  const deleteCategory = (index: number) => {
    const items = [...(cms.categoriesSection?.items || [])];
    items.splice(index, 1);
    setCms({
      ...cms,
      categoriesSection: { ...cms.categoriesSection, items },
    });
  };

  // 8. FAQs Add / Delete
  const addFaq = () => {
    const newFaq = {
      question: 'New Frequently Asked Question?',
      answer: 'Detailed explanation of formulation, compliance, or turnaround times.',
    };
    setCms({
      ...cms,
      faqsSection: {
        ...cms.faqsSection,
        items: [...(cms.faqsSection?.items || []), newFaq],
      },
    });
  };

  const deleteFaq = (index: number) => {
    const items = [...(cms.faqsSection?.items || [])];
    items.splice(index, 1);
    setCms({
      ...cms,
      faqsSection: { ...cms.faqsSection, items },
    });
  };

  // Tab definitions matching EXACT top-to-bottom frontend order
  const tabs = [
    { key: 'hero' as TabKey, label: '1. Hero', fullLabel: 'Hero & Highlights', icon: Sparkles },
    { key: 'haircareTrio' as TabKey, label: '2. Hair Trio', fullLabel: 'Haircare Signature Trio', icon: Sparkles },
    { key: 'bodyBath' as TabKey, label: '3. Body Bath', fullLabel: 'Body & Bath Stage', icon: Layers },
    { key: 'spatialStage' as TabKey, label: '4. 3D Stage', fullLabel: '3D Product Showcase', icon: Box },
    { key: 'trust' as TabKey, label: '5. Trust', fullLabel: 'Reasons to Trust', icon: Award },
    { key: 'certifications' as TabKey, label: '6. Certs', fullLabel: 'Quality & Certifications', icon: ShieldCheck },
    { key: 'services' as TabKey, label: '7. Services', fullLabel: 'Our Services', icon: Layers },
    { key: 'process' as TabKey, label: '8. Process', fullLabel: 'Process Journey', icon: Clock },
    { key: 'categories' as TabKey, label: '9. Products', fullLabel: 'Product Categories', icon: Boxes },
    { key: 'faqs' as TabKey, label: '10. FAQs', fullLabel: 'FAQs Accordion', icon: HelpCircle },
    { key: 'cta' as TabKey, label: '11. CTA', fullLabel: 'Consultation CTA Banner', icon: PhoneCall },
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#06131f] text-slate-200 font-sans min-h-screen">
      <AdminHeader title="Full Homepage Dynamic CMS" />

      {/* Notification Toast */}
      {notification && (
        <div
          className={`mx-8 mt-4 p-3 rounded-xl border flex items-center gap-3 text-xs font-medium animate-fadeIn ${
            notification.type === 'success'
              ? 'bg-emerald-950/70 border-emerald-800 text-emerald-200'
              : 'bg-rose-950/70 border-rose-800 text-rose-200'
          }`}
        >
          {notification.type === 'success' ? (
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          )}
          <span>{notification.message}</span>
        </div>
      )}

      {/* CMS Main Content Canvas */}
      <div className="p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
        {/* Unified Top Control & Section Switcher Bar */}
        <div className="bg-[#0b2136] p-5 rounded-2xl border border-[#163e5c] shadow-lg space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#14334d]/80">
            <h2 className="text-sm font-semibold text-white">Home Page Studio</h2>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={handleSaveToAtlas}
                disabled={isSaving}
                className="px-5 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-md shadow-emerald-950/40 transition-all cursor-pointer disabled:opacity-50"
              >
                <Save className={`w-3.5 h-3.5 shrink-0 ${isSaving ? 'animate-spin' : ''}`} />
                <span>{isSaving ? 'Saving...' : 'Save All Changes'}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-3.5 py-2 rounded-xl text-xs transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-sky-600 to-[#164666] text-white shadow-md shadow-sky-950 border border-sky-400/50 font-semibold'
                      : 'bg-[#06131f]/70 text-slate-300 hover:text-white hover:bg-[#06131f] border border-[#14334d] font-normal'
                  }`}
                  title={tab.fullLabel}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
        {/* ======================================================== */}
        {/* TAB 1: HERO & TRUST HIGHLIGHTS                          */}
        {/* ======================================================== */}
        {activeTab === 'hero' && (
          <div className="space-y-6">
            <div className="bg-[#0b2136] p-6 rounded-2xl border border-[#163e5c] space-y-4 shadow-lg">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2 border-b border-[#163e5c] pb-3">
                <Sparkles className="w-4 h-4 text-sky-400" />
                <span>Hero Section Headlines & CTAs</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">Master Headline</label>
                  <input
                    type="text"
                    value={cms.hero?.headline || ''}
                    onChange={(e) =>
                      setCms({ ...cms, hero: { ...cms.hero, headline: e.target.value } })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">Subheadline Description</label>
                  <textarea
                    rows={3}
                    value={cms.hero?.subheadline || ''}
                    onChange={(e) =>
                      setCms({ ...cms, hero: { ...cms.hero, subheadline: e.target.value } })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Primary CTA Button</label>
                  <input
                    type="text"
                    value={cms.hero?.primaryCtaText || ''}
                    onChange={(e) =>
                      setCms({ ...cms, hero: { ...cms.hero, primaryCtaText: e.target.value } })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Secondary CTA Button</label>
                  <input
                    type="text"
                    value={cms.hero?.secondaryCtaText || ''}
                    onChange={(e) =>
                      setCms({ ...cms, hero: { ...cms.hero, secondaryCtaText: e.target.value } })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                  />
                </div>
              </div>
            </div>

            {/* Hero Trust Highlights */}
            <div className="bg-[#0b2136] p-6 rounded-2xl border border-[#163e5c] space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-[#163e5c] pb-3">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-400" />
                  <span>Hero Trust Highlights ({cms.hero?.trustHighlights?.length || 0})</span>
                </h3>
                <button
                  onClick={addTrustHighlight}
                  className="px-3 py-1 bg-[#164666] hover:bg-[#1e608f] text-white rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Highlight</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cms.hero?.trustHighlights?.map((hl: any, idx: number) => (
                  <div
                    key={hl.id || idx}
                    className="p-4 rounded-xl bg-[#081a2b] border border-[#14334d] space-y-3 relative group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-sky-400 uppercase font-semibold">
                        Badge #{idx + 1}
                      </span>
                      <button
                        onClick={() => deleteTrustHighlight(idx)}
                        className="text-slate-500 hover:text-rose-400 p-1 transition-colors cursor-pointer"
                        title="Delete Highlight"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <label className="text-[11px] text-slate-400">Title</label>
                        <input
                          type="text"
                          value={hl.title}
                          onChange={(e) => {
                            const items = [...cms.hero.trustHighlights];
                            items[idx].title = e.target.value;
                            setCms({ ...cms, hero: { ...cms.hero, trustHighlights: items } });
                          }}
                          className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] text-slate-400">Subtitle</label>
                        <input
                          type="text"
                          value={hl.subtitle}
                          onChange={(e) => {
                            const items = [...cms.hero.trustHighlights];
                            items[idx].subtitle = e.target.value;
                            setCms({ ...cms, hero: { ...cms.hero, trustHighlights: items } });
                          }}
                          className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] text-slate-400">Icon Name</label>
                        <input
                          type="text"
                          value={hl.icon || 'Sparkles'}
                          onChange={(e) => {
                            const items = [...cms.hero.trustHighlights];
                            items[idx].icon = e.target.value;
                            setCms({ ...cms, hero: { ...cms.hero, trustHighlights: items } });
                          }}
                          className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] text-slate-400">Destination Link</label>
                        <input
                          type="text"
                          value={hl.link || ''}
                          onChange={(e) => {
                            const items = [...cms.hero.trustHighlights];
                            items[idx].link = e.target.value;
                            setCms({ ...cms, hero: { ...cms.hero, trustHighlights: items } });
                          }}
                          className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB: HAIRCARE SIGNATURE TRIO (SECTION 2)                 */}
        {/* ======================================================== */}
        {activeTab === 'haircareTrio' && (
          <div className="space-y-6">
            <div className="bg-[#0b2136] p-6 rounded-2xl border border-[#163e5c] space-y-4 shadow-lg">
              <div className="border-b border-[#163e5c] pb-3">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-sky-400" />
                  <span>Haircare Signature Trio Showcase (Section 2)</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Edit the headline, 3D scroll stage descriptions, vessel swatches, and CTA button
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Heading Prefix</label>
                  <input
                    type="text"
                    value={cms.haircareTrioSection?.heading || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        haircareTrioSection: { ...cms.haircareTrioSection, heading: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Highlighted Heading Text</label>
                  <input
                    type="text"
                    value={cms.haircareTrioSection?.highlight || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        haircareTrioSection: { ...cms.haircareTrioSection, highlight: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">CTA Button Text</label>
                  <input
                    type="text"
                    value={cms.haircareTrioSection?.ctaText || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        haircareTrioSection: { ...cms.haircareTrioSection, ctaText: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Compliance Badge Text</label>
                  <input
                    type="text"
                    value={cms.haircareTrioSection?.complianceText || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        haircareTrioSection: { ...cms.haircareTrioSection, complianceText: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="block text-slate-400 font-medium">Scroll Stage Descriptions (2 Stages)</label>
                  {(cms.haircareTrioSection?.stageDescriptions || ['', '']).map((desc: string, i: number) => (
                    <textarea
                      key={i}
                      rows={2}
                      value={desc}
                      onChange={(e) => {
                        const arr = [...(cms.haircareTrioSection?.stageDescriptions || ['', ''])];
                        arr[i] = e.target.value;
                        setCms({
                          ...cms,
                          haircareTrioSection: { ...cms.haircareTrioSection, stageDescriptions: arr },
                        });
                      }}
                      className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                    />
                  ))}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">Vessel Swatch Labels (3 Items)</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(cms.haircareTrioSection?.swatches || ['', '', '']).map((sw: string, i: number) => (
                      <input
                        key={i}
                        type="text"
                        value={sw}
                        onChange={(e) => {
                          const arr = [...(cms.haircareTrioSection?.swatches || ['', '', ''])];
                          arr[i] = e.target.value;
                          setCms({
                            ...cms,
                            haircareTrioSection: { ...cms.haircareTrioSection, swatches: arr },
                          });
                        }}
                        className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB: BODY & BATH PINNED STAGE                            */}
        {/* ======================================================== */}
        {activeTab === 'bodyBath' && (
          <div className="space-y-6">
            <div className="bg-[#0b2136] p-6 rounded-2xl border border-[#163e5c] space-y-4 shadow-lg">
              <div className="border-b border-[#163e5c] pb-3">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-sky-400" />
                  <span>Body &amp; Bath Pinned Transformation Stage</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Edit the headline, 3 scroll-stage descriptions, CTA button, and compliance badge
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Heading Prefix</label>
                  <input
                    type="text"
                    value={cms.bodyBathSection?.heading || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        bodyBathSection: { ...cms.bodyBathSection, heading: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Highlighted Heading Text</label>
                  <input
                    type="text"
                    value={cms.bodyBathSection?.highlight || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        bodyBathSection: { ...cms.bodyBathSection, highlight: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">CTA Button Text</label>
                  <input
                    type="text"
                    value={cms.bodyBathSection?.ctaText || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        bodyBathSection: { ...cms.bodyBathSection, ctaText: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Compliance Badge Text</label>
                  <input
                    type="text"
                    value={cms.bodyBathSection?.complianceText || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        bodyBathSection: { ...cms.bodyBathSection, complianceText: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="block text-slate-400 font-medium">Scroll Stage Descriptions (3 Stages)</label>
                  {(cms.bodyBathSection?.stageDescriptions || ['', '', '']).map((desc: string, i: number) => (
                    <textarea
                      key={i}
                      rows={2}
                      value={desc}
                      onChange={(e) => {
                        const arr = [...(cms.bodyBathSection?.stageDescriptions || ['', '', ''])];
                        arr[i] = e.target.value;
                        setCms({
                          ...cms,
                          bodyBathSection: { ...cms.bodyBathSection, stageDescriptions: arr },
                        });
                      }}
                      className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 4: 3D HERO PRODUCT SHOWCASE (SPATIAL STAGE)          */}
        {/* ======================================================== */}
        {activeTab === 'spatialStage' && (
          <div className="space-y-6">
            <div className="bg-[#0b2136] p-6 rounded-2xl border border-[#163e5c] space-y-4 shadow-lg">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2 border-b border-[#163e5c] pb-3">
                <Box className="w-4 h-4 text-sky-400" />
                <span>3D Product Showcase Header</span>
              </h3>

              <div className="grid grid-cols-1 gap-4 text-xs">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Master Title</label>
                  <input
                    type="text"
                    value={cms.spatialStage?.title || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        spatialStage: { ...cms.spatialStage, title: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={cms.spatialStage?.desc || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        spatialStage: { ...cms.spatialStage, desc: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Inline Spec Strip (3 Metrics) */}
            <div className="bg-[#0b2136] p-6 rounded-2xl border border-[#163e5c] space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-[#163e5c] pb-3">
                <div>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-emerald-400" />
                    <span>Inline Spec Strip ({cms.spatialStage?.trustNodes?.length || 0} Metrics)</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    3 hairline metrics displayed beneath the section description
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {cms.spatialStage?.trustNodes?.map((node: any, idx: number) => (
                  <div
                    key={node.id || idx}
                    className="p-4 rounded-xl bg-[#081a2b] border border-[#14334d] space-y-2.5 relative"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-sky-400 uppercase font-semibold">
                        Metric #{idx + 1}
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div>
                        <label className="text-[11px] text-slate-400">Metric Value</label>
                        <input
                          type="text"
                          value={node.title}
                          onChange={(e) => {
                            const items = [...cms.spatialStage.trustNodes];
                            items[idx].title = e.target.value;
                            setCms({
                              ...cms,
                              spatialStage: { ...cms.spatialStage, trustNodes: items },
                            });
                          }}
                          className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Metric Label</label>
                        <input
                          type="text"
                          value={node.desc}
                          onChange={(e) => {
                            const items = [...cms.spatialStage.trustNodes];
                            items[idx].desc = e.target.value;
                            setCms({
                              ...cms,
                              spatialStage: { ...cms.spatialStage, trustNodes: items },
                            });
                          }}
                          className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Product Category Cards */}
            <div className="bg-[#0b2136] p-6 rounded-2xl border border-[#163e5c] space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-[#163e5c] pb-3">
                <div>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Box className="w-4 h-4 text-sky-400" />
                    <span>Hero Product Category Cards ({cms.spatialStage?.heroProducts?.length || 0})</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Interactive bottle cards: Face Serums, Hair Serums &amp; Shampoos
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {cms.spatialStage?.heroProducts?.map((prod: any, idx: number) => (
                  <div
                    key={prod.id || idx}
                    className="p-4 rounded-xl bg-[#081a2b] border border-[#14334d] space-y-3 relative group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-sky-400 uppercase font-semibold">
                        Product #{idx + 1}
                      </span>
                      <button
                        onClick={() => deleteSpatialHeroProduct(idx)}
                        className="text-slate-500 hover:text-rose-400 p-1 transition-colors cursor-pointer"
                        title="Delete Product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div>
                        <label className="text-[11px] text-slate-400">Card Title</label>
                        <input
                          type="text"
                          value={prod.name}
                          onChange={(e) => {
                            const items = [...cms.spatialStage.heroProducts];
                            items[idx].name = e.target.value;
                            setCms({
                              ...cms,
                              spatialStage: { ...cms.spatialStage, heroProducts: items },
                            });
                          }}
                          className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] text-slate-400">Description</label>
                        <textarea
                          rows={2}
                          value={prod.desc || ''}
                          onChange={(e) => {
                            const items = [...cms.spatialStage.heroProducts];
                            items[idx].desc = e.target.value;
                            setCms({
                              ...cms,
                              spatialStage: { ...cms.spatialStage, heroProducts: items },
                            });
                          }}
                          className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] text-slate-400">Spec Line</label>
                        <input
                          type="text"
                          value={prod.specLine || prod.tag || ''}
                          onChange={(e) => {
                            const items = [...cms.spatialStage.heroProducts];
                            items[idx].specLine = e.target.value;
                            items[idx].tag = e.target.value;
                            setCms({
                              ...cms,
                              spatialStage: { ...cms.spatialStage, heroProducts: items },
                            });
                          }}
                          className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] text-slate-400">Uncap Reveal Note</label>
                        <input
                          type="text"
                          value={prod.revealNote || ''}
                          onChange={(e) => {
                            const items = [...cms.spatialStage.heroProducts];
                            items[idx].revealNote = e.target.value;
                            setCms({
                              ...cms,
                              spatialStage: { ...cms.spatialStage, heroProducts: items },
                            });
                          }}
                          className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] text-slate-400">Explore Link</label>
                        <input
                          type="text"
                          value={prod.href || ''}
                          onChange={(e) => {
                            const items = [...cms.spatialStage.heroProducts];
                            items[idx].href = e.target.value;
                            setCms({
                              ...cms,
                              spatialStage: { ...cms.spatialStage, heroProducts: items },
                            });
                          }}
                          className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 3: REASONS TO TRUST MANI LIFESTYLE (THE ADVANTAGE)   */}
        {/* ======================================================== */}
        {activeTab === 'trust' && (
          <div className="space-y-6">
            <div className="bg-[#0b2136] p-6 rounded-2xl border border-[#163e5c] space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-[#163e5c] pb-3">
                <div>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Award className="w-4 h-4 text-sky-400" />
                    <span>The Mani Advantage Pillars ({cms.trustPillars?.items?.length || 0})</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Manage reasons to trust Mani Lifestyle (low MOQ, transparent pricing, GMP certification)
                  </p>
                </div>
                <button
                  onClick={addTrustPillar}
                  className="px-3.5 py-1.5 bg-[#164666] hover:bg-[#1e608f] text-white rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Advantage</span>
                </button>
              </div>

              {/* Section Headings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">Section Title</label>
                  <input
                    type="text"
                    value={cms.trustPillars?.header?.title || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        trustPillars: {
                          ...cms.trustPillars,
                          header: { ...cms.trustPillars.header, title: e.target.value },
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">Section Description</label>
                  <textarea
                    rows={2}
                    value={cms.trustPillars?.header?.desc || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        trustPillars: {
                          ...cms.trustPillars,
                          header: { ...cms.trustPillars.header, desc: e.target.value },
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-3">
                {cms.trustPillars?.items?.map((pillar: any, idx: number) => (
                  <div
                    key={pillar.id || idx}
                    className="p-5 rounded-2xl bg-[#081a2b] border border-[#14334d] hover:border-sky-500/30 transition-all space-y-3 relative shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono font-bold text-sky-400">
                        Pillar #{pillar.num || idx + 1}
                      </span>
                      <button
                        onClick={() => deleteTrustPillar(idx)}
                        className="text-slate-500 hover:text-rose-400 p-1 transition-colors cursor-pointer"
                        title="Delete Pillar"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Title</label>
                        <input
                          type="text"
                          value={pillar.title}
                          onChange={(e) => {
                            const items = [...cms.trustPillars.items];
                            items[idx].title = e.target.value;
                            setCms({ ...cms, trustPillars: { ...cms.trustPillars, items } });
                          }}
                          className="w-full px-3 py-1.5 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Description</label>
                        <textarea
                          rows={3}
                          value={pillar.desc}
                          onChange={(e) => {
                            const items = [...cms.trustPillars.items];
                            items[idx].desc = e.target.value;
                            setCms({ ...cms, trustPillars: { ...cms.trustPillars, items } });
                          }}
                          className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs resize-none overflow-hidden no-scrollbar focus:border-sky-400 focus:outline-hidden leading-relaxed"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 6: CERTIFICATIONS & ACCREDITATIONS                   */}
        {/* ======================================================== */}
        {activeTab === 'certifications' && (
          <div className="space-y-6">
            <div className="bg-[#0b2136] p-6 rounded-2xl border border-[#163e5c] space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-[#163e5c] pb-3">
                <div>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Quality Certifications ({liveCerts.length || cms.certificationsSection?.items?.length || 0})</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Synced with the live Certificate &amp; Awards plaques shown on the Home page
                  </p>
                </div>
                <Link
                  href="/certifications"
                  className="px-3.5 py-1.5 bg-[#164666] hover:bg-[#1e608f] text-white rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Edit Plaques in Certificate &amp; Awards →</span>
                </Link>
              </div>

              {/* Section Headings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">Section Title</label>
                  <input
                    type="text"
                    value={cms.certificationsSection?.header?.title || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        certificationsSection: {
                          ...cms.certificationsSection,
                          header: { ...cms.certificationsSection.header, title: e.target.value },
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">Section Description</label>
                  <textarea
                    rows={2}
                    value={cms.certificationsSection?.header?.desc || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        certificationsSection: {
                          ...cms.certificationsSection,
                          header: { ...cms.certificationsSection.header, desc: e.target.value },
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
              </div>

              {/* Editable Certification Plaques (Synced with /api/certifications) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 items-start">
                {liveCerts.map((cert: any, idx: number) => (
                  <div
                    key={cert.id || idx}
                    className="p-5 rounded-xl bg-[#081a2b] border border-[#14334d] space-y-3 relative"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-sky-400">
                        Plaque #{idx + 1}
                      </span>
                      <button
                        onClick={() => {
                          const updated = [...liveCerts];
                          updated.splice(idx, 1);
                          setLiveCerts(updated);
                        }}
                        className="text-slate-500 hover:text-rose-400 p-1 transition-colors cursor-pointer"
                        title="Delete Certification"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div>
                        <label className="text-[11px] text-slate-400">Certification Name</label>
                        <input
                          type="text"
                          value={cert.name || ''}
                          onChange={(e) => {
                            const updated = [...liveCerts];
                            updated[idx] = { ...updated[idx], name: e.target.value };
                            setLiveCerts(updated);
                          }}
                          className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] text-slate-400">Governing Authority</label>
                        <input
                          type="text"
                          value={cert.authority || ''}
                          onChange={(e) => {
                            const updated = [...liveCerts];
                            updated[idx] = { ...updated[idx], authority: e.target.value };
                            setLiveCerts(updated);
                          }}
                          className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Scope of Certification</label>
                        <textarea
                          rows={2}
                          value={cert.scope || ''}
                          onChange={(e) => {
                            const updated = [...liveCerts];
                            updated[idx] = { ...updated[idx], scope: e.target.value };
                            setLiveCerts(updated);
                          }}
                          className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs resize-none focus:border-sky-400 focus:outline-hidden leading-relaxed"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="text-[11px] text-slate-400">Badge Code</label>
                          <input
                            type="text"
                            value={cert.badgeCode || ''}
                            onChange={(e) => {
                              const updated = [...liveCerts];
                              updated[idx] = { ...updated[idx], badgeCode: e.target.value };
                              setLiveCerts(updated);
                            }}
                            className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] text-slate-400">Importance Note</label>
                          <input
                            type="text"
                            value={cert.importance || ''}
                            onChange={(e) => {
                              const updated = [...liveCerts];
                              updated[idx] = { ...updated[idx], importance: e.target.value };
                              setLiveCerts(updated);
                            }}
                            className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                          />
                        </div>
                      </div>

                      <ImageUploadInput
                        label="Seal Image / Certificate Logo"
                        value={cert.image || ''}
                        folder="mani-lifestyle/certifications"
                        onChange={(url) => {
                          const updated = [...liveCerts];
                          updated[idx] = { ...updated[idx], image: url };
                          setLiveCerts(updated);
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 5: OUR SERVICES (ORGANIC WAVE CARDS)                 */}
        {/* ======================================================== */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            <div className="bg-[#0b2136] p-6 rounded-2xl border border-[#163e5c] space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-[#163e5c] pb-3">
                <div>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Layers className="w-4 h-4 text-sky-400" />
                    <span>Organic Wave Service Cards ({cms.servicesSection?.items?.length || 0})</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Manage titles, descriptions, images, and links displayed in the organic wave cards section
                  </p>
                </div>
                <button
                  onClick={addService}
                  className="px-3.5 py-1.5 bg-[#164666] hover:bg-[#1e608f] text-white rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New Service</span>
                </button>
              </div>

              {/* Section Headings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">Section Title</label>
                  <input
                    type="text"
                    value={cms.servicesSection?.header?.title || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        servicesSection: {
                          ...cms.servicesSection,
                          header: { ...cms.servicesSection.header, title: e.target.value },
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">Section Description</label>
                  <textarea
                    rows={2}
                    value={cms.servicesSection?.header?.desc || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        servicesSection: {
                          ...cms.servicesSection,
                          header: { ...cms.servicesSection.header, desc: e.target.value },
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
              </div>

              {/* Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 items-start">
                {cms.servicesSection?.items?.map((srv: any, idx: number) => {
                  const isDetailOpen = expandedServiceIdx === idx;
                  return (
                  <div
                    key={srv.id || idx}
                    className={`p-5 rounded-xl bg-[#081a2b] border space-y-3 relative group transition-all ${
                      isDetailOpen
                        ? 'md:col-span-2 border-sky-400/70 shadow-lg'
                        : 'border-[#14334d]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-sky-400">
                        Service #{srv.num || idx + 1}
                      </span>
                      <button
                        onClick={() => deleteService(idx)}
                        className="text-slate-500 hover:text-rose-400 p-1 transition-colors cursor-pointer"
                        title="Delete Service Card"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div>
                        <label className="text-[11px] text-slate-400">Service Title</label>
                        <input
                          type="text"
                          value={srv.title}
                          onChange={(e) => {
                            const items = [...cms.servicesSection.items];
                            items[idx].title = e.target.value;
                            setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                          }}
                          className="w-full px-3 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Description</label>
                        <textarea
                          rows={3}
                          value={srv.desc}
                          onChange={(e) => {
                            const items = [...cms.servicesSection.items];
                            items[idx].desc = e.target.value;
                            setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                          }}
                          className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs resize-none overflow-hidden no-scrollbar focus:border-sky-400 focus:outline-hidden leading-relaxed"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] text-slate-400">Feature Tags (comma-separated)</label>
                        <input
                          type="text"
                          value={(srv.tags || []).join(', ')}
                          onChange={(e) => {
                            const items = [...cms.servicesSection.items];
                            items[idx].tags = e.target.value
                              .split(',')
                              .map((t: string) => t.trim())
                              .filter(Boolean);
                            setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                          }}
                          className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] text-slate-400">Service Link</label>
                        <input
                          type="text"
                          value={srv.link || ''}
                          onChange={(e) => {
                            const items = [...cms.servicesSection.items];
                            items[idx].link = e.target.value;
                            setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                          }}
                          className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                        />
                      </div>

                      <ImageUploadInput
                        label="Service Visual Image"
                        value={srv.image || ''}
                        folder="mani-lifestyle/services"
                        onChange={(url) => {
                          const items = [...cms.servicesSection.items];
                          items[idx].image = url;
                          setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                        }}
                      />

                      <div className="pt-2 border-t border-[#14334d]">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedServiceIdx(isDetailOpen ? null : idx)
                          }
                          className={`w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                            isDetailOpen
                              ? 'bg-[#164666] text-white border border-sky-400/50'
                              : 'bg-[#06131f] hover:bg-[#0d2842] text-sky-400 border border-[#14334d]'
                          }`}
                        >
                          <span>
                            {isDetailOpen
                              ? `Hide Detail Page Components (${srv.title})`
                              : `Edit Detail Page Components (${srv.title})`}
                          </span>
                          <span className="text-[11px] font-mono">
                            {isDetailOpen ? '▲ Collapse' : '▼ Expand'}
                          </span>
                        </button>

                        {isDetailOpen && (
                          <div className="mt-4 space-y-5 pt-4 border-t border-[#14334d]">
                            {/* 1. Detail Hero */}
                            <div className="p-4 rounded-xl bg-[#06131f] border border-[#14334d] space-y-3">
                              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-400">
                                1. Detail Page Hero
                              </div>
                              <div>
                                <label className="block text-[11px] text-slate-400 mb-1">Detail Tagline</label>
                                <input
                                  type="text"
                                  value={srv.tagline || ''}
                                  onChange={(e) => {
                                    const items = [...cms.servicesSection.items];
                                    items[idx].tagline = e.target.value;
                                    setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                                  }}
                                  className="w-full px-3 py-2 bg-[#081a2b] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] text-slate-400 mb-1">Full Detail Description</label>
                                <textarea
                                  rows={3}
                                  value={srv.fullDesc || ''}
                                  onChange={(e) => {
                                    const items = [...cms.servicesSection.items];
                                    items[idx].fullDesc = e.target.value;
                                    setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                                  }}
                                  className="w-full px-3 py-2 bg-[#081a2b] border border-[#14334d] rounded-lg text-white text-xs leading-relaxed focus:border-sky-400 focus:outline-hidden"
                                />
                              </div>
                            </div>

                            {/* 2. Manufacturing Scope & Capabilities (Separate Items) */}
                            <div className="p-4 rounded-xl bg-[#06131f] border border-[#14334d] space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-400">
                                  2. Manufacturing Scope &amp; Capabilities ({(srv.features || []).length})
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const items = [...cms.servicesSection.items];
                                    items[idx].features = [...(items[idx].features || []), ''];
                                    setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                                  }}
                                  className="px-2.5 py-1 rounded bg-[#164666] hover:bg-[#1e608f] text-white text-[11px] font-medium flex items-center gap-1 cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                  <span>Add Capability</span>
                                </button>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                                {(srv.features || []).map((feat: string, fIdx: number) => (
                                  <div key={fIdx} className="flex items-center gap-2">
                                    <span className="text-[10px] font-mono text-slate-400 w-5 shrink-0">
                                      #{fIdx + 1}
                                    </span>
                                    <input
                                      type="text"
                                      value={feat}
                                      onChange={(e) => {
                                        const items = [...cms.servicesSection.items];
                                        const arr = [...(items[idx].features || [])];
                                        arr[fIdx] = e.target.value;
                                        items[idx].features = arr;
                                        setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                                      }}
                                      className="flex-1 px-3 py-2 bg-[#081a2b] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const items = [...cms.servicesSection.items];
                                        const arr = [...(items[idx].features || [])];
                                        arr.splice(fIdx, 1);
                                        items[idx].features = arr;
                                        setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                                      }}
                                      className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
                                      title="Remove Capability"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* 3 & 4. Deliverables Included + Ideal For */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="p-4 rounded-xl bg-[#06131f] border border-[#14334d] space-y-3">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-400">
                                    3. Deliverables Included ({(srv.deliverables || []).length})
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const items = [...cms.servicesSection.items];
                                      items[idx].deliverables = [...(items[idx].deliverables || []), ''];
                                      setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                                    }}
                                    className="px-2 py-1 rounded bg-[#164666] hover:bg-[#1e608f] text-white text-[11px] font-medium flex items-center gap-1 cursor-pointer"
                                  >
                                    <Plus className="w-3 h-3" />
                                    <span>Add</span>
                                  </button>
                                </div>
                                <div className="space-y-2">
                                  {(srv.deliverables || []).map((deliv: string, dIdx: number) => (
                                    <div key={dIdx} className="flex items-center gap-2">
                                      <span className="text-[10px] font-mono text-slate-400 w-5 shrink-0">
                                        #{dIdx + 1}
                                      </span>
                                      <input
                                        type="text"
                                        value={deliv}
                                        onChange={(e) => {
                                          const items = [...cms.servicesSection.items];
                                          const arr = [...(items[idx].deliverables || [])];
                                          arr[dIdx] = e.target.value;
                                          items[idx].deliverables = arr;
                                          setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                                        }}
                                        className="flex-1 px-3 py-1.5 bg-[#081a2b] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const items = [...cms.servicesSection.items];
                                          const arr = [...(items[idx].deliverables || [])];
                                          arr.splice(dIdx, 1);
                                          items[idx].deliverables = arr;
                                          setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                                        }}
                                        className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="p-4 rounded-xl bg-[#06131f] border border-[#14334d] space-y-3">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-400">
                                    4. Ideal For ({(srv.suitableFor || []).length})
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const items = [...cms.servicesSection.items];
                                      items[idx].suitableFor = [...(items[idx].suitableFor || []), ''];
                                      setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                                    }}
                                    className="px-2 py-1 rounded bg-[#164666] hover:bg-[#1e608f] text-white text-[11px] font-medium flex items-center gap-1 cursor-pointer"
                                  >
                                    <Plus className="w-3 h-3" />
                                    <span>Add</span>
                                  </button>
                                </div>
                                <div className="space-y-2">
                                  {(srv.suitableFor || []).map((aud: string, aIdx: number) => (
                                    <div key={aIdx} className="flex items-center gap-2">
                                      <span className="text-[10px] font-mono text-slate-400 w-5 shrink-0">
                                        #{aIdx + 1}
                                      </span>
                                      <input
                                        type="text"
                                        value={aud}
                                        onChange={(e) => {
                                          const items = [...cms.servicesSection.items];
                                          const arr = [...(items[idx].suitableFor || [])];
                                          arr[aIdx] = e.target.value;
                                          items[idx].suitableFor = arr;
                                          setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                                        }}
                                        className="flex-1 px-3 py-1.5 bg-[#081a2b] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const items = [...cms.servicesSection.items];
                                          const arr = [...(items[idx].suitableFor || [])];
                                          arr.splice(aIdx, 1);
                                          items[idx].suitableFor = arr;
                                          setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                                        }}
                                        className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>

                            {/* 5. Production Parameters */}
                            <div className="p-4 rounded-xl bg-[#06131f] border border-[#14334d] space-y-3">
                              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-400">
                                5. Production Parameters
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                                <div>
                                  <label className="block text-[11px] text-slate-400 mb-1">Minimum Order Quantity (MOQ)</label>
                                  <input
                                    type="text"
                                    value={srv.moq || ''}
                                    onChange={(e) => {
                                      const items = [...cms.servicesSection.items];
                                      items[idx].moq = e.target.value;
                                      setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                                    }}
                                    className="w-full px-3 py-2 bg-[#081a2b] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[11px] text-slate-400 mb-1">Standard Batch Turnaround</label>
                                  <input
                                    type="text"
                                    value={srv.timeline || ''}
                                    onChange={(e) => {
                                      const items = [...cms.servicesSection.items];
                                      items[idx].timeline = e.target.value;
                                      setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                                    }}
                                    className="w-full px-3 py-2 bg-[#081a2b] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[11px] text-slate-400 mb-1">Formulation IP Ownership</label>
                                  <input
                                    type="text"
                                    value={srv.ipOwnership || '100% Client Owned'}
                                    onChange={(e) => {
                                      const items = [...cms.servicesSection.items];
                                      items[idx].ipOwnership = e.target.value;
                                      setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                                    }}
                                    className="w-full px-3 py-2 bg-[#081a2b] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[11px] text-slate-400 mb-1">Compounding Facility</label>
                                  <input
                                    type="text"
                                    value={srv.facility || 'Ahmedabad, Gujarat'}
                                    onChange={(e) => {
                                      const items = [...cms.servicesSection.items];
                                      items[idx].facility = e.target.value;
                                      setCms({ ...cms, servicesSection: { ...cms.servicesSection, items } });
                                    }}
                                    className="w-full px-3 py-2 bg-[#081a2b] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 6: PROCESS JOURNEY (7 STEPS)                         */}
        {/* ======================================================== */}
        {activeTab === 'process' && (
          <div className="space-y-6">
            <div className="bg-[#0b2136] p-6 rounded-2xl border border-[#163e5c] space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-[#163e5c] pb-3">
                <div>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Clock className="w-4 h-4 text-sky-400" />
                    <span>Spec-To-Shelf Sequential Steps ({cms.processSection?.items?.length || 0})</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Define each milestone from requirement discussion to final compounding and dispatch
                  </p>
                </div>
                <button
                  onClick={addProcessStep}
                  className="px-3.5 py-1.5 bg-[#164666] hover:bg-[#1e608f] text-white rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Step</span>
                </button>
              </div>

              {/* Section Headings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Section Title</label>
                  <input
                    type="text"
                    value={cms.processSection?.header?.title || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        processSection: {
                          ...cms.processSection,
                          header: { ...cms.processSection.header, title: e.target.value },
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Left Sticky CTA Button Text</label>
                  <input
                    type="text"
                    value={cms.processSection?.ctaText || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        processSection: { ...cms.processSection, ctaText: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">Section Description</label>
                  <textarea
                    rows={2}
                    value={cms.processSection?.header?.desc || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        processSection: {
                          ...cms.processSection,
                          header: { ...cms.processSection.header, desc: e.target.value },
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs leading-relaxed"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 items-start">
                {cms.processSection?.items?.map((step: any, idx: number) => (
                  <div
                    key={step.step || idx}
                    className="p-5 rounded-xl bg-[#081a2b] border border-[#14334d] space-y-3 relative"
                  >
                    <div className="flex items-center justify-between border-b border-[#14334d]/80 pb-2">
                      <span className="text-xs font-mono font-bold text-sky-400">
                        {step.label || `STEP ${idx + 1}`}
                      </span>
                      <button
                        onClick={() => deleteProcessStep(idx)}
                        className="text-slate-500 hover:text-rose-400 p-1 transition-colors cursor-pointer"
                        title="Delete Step"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">Step Label</label>
                          <input
                            type="text"
                            value={step.label || `STEP ${idx + 1}`}
                            onChange={(e) => {
                              const items = [...cms.processSection.items];
                              items[idx].label = e.target.value;
                              setCms({ ...cms, processSection: { ...cms.processSection, items } });
                            }}
                            className="w-full px-3 py-1.5 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">Step Title</label>
                          <input
                            type="text"
                            value={step.title}
                            onChange={(e) => {
                              const items = [...cms.processSection.items];
                              items[idx].title = e.target.value;
                              setCms({ ...cms, processSection: { ...cms.processSection, items } });
                            }}
                            className="w-full px-3 py-1.5 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Step Summary</label>
                        <textarea
                          rows={3}
                          value={step.summary || ''}
                          onChange={(e) => {
                            const items = [...cms.processSection.items];
                            items[idx].summary = e.target.value;
                            setCms({ ...cms, processSection: { ...cms.processSection, items } });
                          }}
                          className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs leading-relaxed focus:border-sky-400 focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-2 pt-1">
                        <div className="flex items-center justify-between">
                          <label className="text-[11px] font-medium text-slate-400">
                            Deliverables ({(step.deliverables || []).length})
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              const items = [...cms.processSection.items];
                              items[idx].deliverables = [...(items[idx].deliverables || []), ''];
                              setCms({ ...cms, processSection: { ...cms.processSection, items } });
                            }}
                            className="px-2 py-0.5 rounded bg-[#164666] hover:bg-[#1e608f] text-white text-[10.5px] font-medium flex items-center gap-1 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                            <span>Add</span>
                          </button>
                        </div>
                        <div className="space-y-2">
                          {(step.deliverables || []).map((deliv: string, dIdx: number) => (
                            <div key={dIdx} className="flex items-center gap-2">
                              <span className="text-[10px] font-mono text-slate-500 w-5 shrink-0">
                                #{dIdx + 1}
                              </span>
                              <input
                                type="text"
                                value={deliv}
                                onChange={(e) => {
                                  const items = [...cms.processSection.items];
                                  const arr = [...(items[idx].deliverables || [])];
                                  arr[dIdx] = e.target.value;
                                  items[idx].deliverables = arr;
                                  setCms({ ...cms, processSection: { ...cms.processSection, items } });
                                }}
                                className="flex-1 px-3 py-1.5 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const items = [...cms.processSection.items];
                                  const arr = [...(items[idx].deliverables || [])];
                                  arr.splice(dIdx, 1);
                                  items[idx].deliverables = arr;
                                  setCms({ ...cms, processSection: { ...cms.processSection, items } });
                                }}
                                className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
                                title="Remove Deliverable"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 7: PRODUCT VERTICALS & CATEGORIES                    */}
        {/* ======================================================== */}
        {activeTab === 'categories' && (
          <div className="space-y-6">
            <div className="bg-[#0b2136] p-6 rounded-2xl border border-[#163e5c] space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-[#163e5c] pb-3">
                <div>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Boxes className="w-4 h-4 text-sky-400" />
                    <span>Core Product Categories in Your Brand ({cms.categoriesSection?.items?.length || 0})</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Manage category titles, micro-taglines, active ingredient badges, and image links
                  </p>
                </div>
                <button
                  onClick={addCategory}
                  className="px-3.5 py-1.5 bg-[#164666] hover:bg-[#1e608f] text-white rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Category</span>
                </button>
              </div>

              {/* Section Headings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">Section Title</label>
                  <input
                    type="text"
                    value={cms.categoriesSection?.header?.title || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        categoriesSection: {
                          ...cms.categoriesSection,
                          header: { ...cms.categoriesSection.header, title: e.target.value },
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">Section Description</label>
                  <textarea
                    rows={2}
                    value={cms.categoriesSection?.header?.desc || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        categoriesSection: {
                          ...cms.categoriesSection,
                          header: { ...cms.categoriesSection.header, desc: e.target.value },
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 items-start">
                {cms.categoriesSection?.items?.map((cat: any, idx: number) => {
                  const isCatDetailOpen = expandedCategoryIdx === idx;
                  const dp = cat.detailPage || HOME_CATEGORY_DETAIL_DEFAULTS[cat.slug] || {
                    hero: { title: cat.name || '', subtitle: cat.tagline || '', bgImage: cat.image || '' },
                    manufacturerSection: { title: '', subtitle: '', image: cat.image || '', paragraphs: [{ text: cat.description || '' }], highlights: [] },
                    productRange: { title: '', description: '', items: [] },
                  };
                  const updateCatDetail = (nextDp: any) => {
                    const items = [...cms.categoriesSection.items];
                    items[idx] = { ...items[idx], detailPage: nextDp };
                    setCms({ ...cms, categoriesSection: { ...cms.categoriesSection, items } });
                  };
                  return (
                  <div
                    key={cat.num || idx}
                    className={`p-5 rounded-xl bg-[#081a2b] border space-y-3 relative transition-all ${
                      isCatDetailOpen
                        ? 'md:col-span-2 border-sky-400/70 shadow-lg'
                        : 'border-[#14334d]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-sky-400">
                        Category #{cat.num || idx + 1}
                      </span>
                      <button
                        onClick={() => deleteCategory(idx)}
                        className="text-slate-500 hover:text-rose-400 p-1 transition-colors cursor-pointer"
                        title="Delete Category"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[11px] text-slate-400">Category Name</label>
                          <input
                            type="text"
                            value={cat.name}
                            onChange={(e) => {
                              const items = [...cms.categoriesSection.items];
                              items[idx].name = e.target.value;
                              setCms({ ...cms, categoriesSection: { ...cms.categoriesSection, items } });
                            }}
                            className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] text-slate-400">Micro Tagline</label>
                          <input
                            type="text"
                            value={cat.tagline || ''}
                            onChange={(e) => {
                              const items = [...cms.categoriesSection.items];
                              items[idx].tagline = e.target.value;
                              setCms({ ...cms, categoriesSection: { ...cms.categoriesSection, items } });
                            }}
                            className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Description</label>
                        <textarea
                          rows={3}
                          value={cat.description}
                          onChange={(e) => {
                            const items = [...cms.categoriesSection.items];
                            items[idx].description = e.target.value;
                            setCms({ ...cms, categoriesSection: { ...cms.categoriesSection, items } });
                          }}
                          className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs resize-none overflow-hidden no-scrollbar focus:border-sky-400 focus:outline-hidden leading-relaxed"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[11px] text-slate-400">Active Tags (Comma Separated)</label>
                          <input
                            type="text"
                            value={(cat.tags || []).join(', ')}
                            onChange={(e) => {
                              const items = [...cms.categoriesSection.items];
                              items[idx].tags = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
                              setCms({ ...cms, categoriesSection: { ...cms.categoriesSection, items } });
                            }}
                            className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] text-slate-400">Slug / Route</label>
                          <input
                            type="text"
                            value={cat.slug || ''}
                            onChange={(e) => {
                              const items = [...cms.categoriesSection.items];
                              items[idx].slug = e.target.value;
                              setCms({ ...cms, categoriesSection: { ...cms.categoriesSection, items } });
                            }}
                            className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                          />
                        </div>
                      </div>

                      <ImageUploadInput
                        label="Category Product Visual Image"
                        value={cat.image || ''}
                        folder="mani-lifestyle/categories"
                        onChange={(url) => {
                          const items = [...cms.categoriesSection.items];
                          items[idx].image = url;
                          setCms({ ...cms, categoriesSection: { ...cms.categoriesSection, items } });
                        }}
                      />

                      <div className="pt-2 border-t border-[#14334d]/80 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] text-slate-400 font-mono">
                            Target Route: /products/{cat.slug || 'products'}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedCategoryIdx(isCatDetailOpen ? null : idx)
                            }
                            className={`py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer ${
                              isCatDetailOpen
                                ? 'bg-[#164666] text-white border border-sky-400/50'
                                : 'bg-[#06131f] hover:bg-[#0d2842] text-sky-400 border border-[#14334d]'
                            }`}
                          >
                            <span>
                              {isCatDetailOpen
                                ? `Hide Detail Page Components`
                                : `Edit Detail Page Components`}
                            </span>
                            <span className="text-[10px] font-mono">
                              {isCatDetailOpen ? '▲' : '▼'}
                            </span>
                          </button>
                        </div>

                        {isCatDetailOpen && (
                          <div className="space-y-4 pt-3 border-t border-[#14334d]">
                            {/* 1. Category Detail Hero */}
                            <div className="p-4 rounded-xl bg-[#06131f] border border-[#14334d] space-y-3">
                              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-400">
                                1. Category Detail Hero
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div>
                                  <label className="block text-[11px] text-slate-400 mb-1">Hero Title</label>
                                  <input
                                    type="text"
                                    value={dp.hero?.title || ''}
                                    onChange={(e) =>
                                      updateCatDetail({ ...dp, hero: { ...dp.hero, title: e.target.value } })
                                    }
                                    className="w-full px-3 py-2 bg-[#081a2b] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[11px] text-slate-400 mb-1">Hero Subtitle</label>
                                  <input
                                    type="text"
                                    value={dp.hero?.subtitle || ''}
                                    onChange={(e) =>
                                      updateCatDetail({ ...dp, hero: { ...dp.hero, subtitle: e.target.value } })
                                    }
                                    className="w-full px-3 py-2 bg-[#081a2b] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                                  />
                                </div>
                              </div>
                              <ImageUploadInput
                                label="Hero Background Image"
                                value={dp.hero?.bgImage || ''}
                                folder="mani-lifestyle/categories"
                                onChange={(url) =>
                                  updateCatDetail({ ...dp, hero: { ...dp.hero, bgImage: url } })
                                }
                              />
                            </div>

                            {/* 2. Manufacturer Overview */}
                            <div className="p-4 rounded-xl bg-[#06131f] border border-[#14334d] space-y-3">
                              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-400">
                                2. Manufacturer Overview
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div>
                                  <label className="block text-[11px] text-slate-400 mb-1">Section Title</label>
                                  <input
                                    type="text"
                                    value={dp.manufacturerSection?.title || ''}
                                    onChange={(e) =>
                                      updateCatDetail({
                                        ...dp,
                                        manufacturerSection: { ...dp.manufacturerSection, title: e.target.value },
                                      })
                                    }
                                    className="w-full px-3 py-2 bg-[#081a2b] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[11px] text-slate-400 mb-1">Section Subtitle</label>
                                  <input
                                    type="text"
                                    value={dp.manufacturerSection?.subtitle || ''}
                                    onChange={(e) =>
                                      updateCatDetail({
                                        ...dp,
                                        manufacturerSection: { ...dp.manufacturerSection, subtitle: e.target.value },
                                      })
                                    }
                                    className="w-full px-3 py-2 bg-[#081a2b] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                                  />
                                </div>
                              </div>

                              <ImageUploadInput
                                label="Manufacturer Overview Visual Image"
                                value={dp.manufacturerSection?.image || ''}
                                folder="mani-lifestyle/categories"
                                onChange={(url) =>
                                  updateCatDetail({
                                    ...dp,
                                    manufacturerSection: { ...dp.manufacturerSection, image: url },
                                  })
                                }
                              />

                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <label className="text-[11px] text-slate-400">Overview Paragraphs ({(dp.manufacturerSection?.paragraphs || []).length})</label>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateCatDetail({
                                        ...dp,
                                        manufacturerSection: {
                                          ...dp.manufacturerSection,
                                          paragraphs: [...(dp.manufacturerSection?.paragraphs || []), { text: '' }],
                                        },
                                      })
                                    }
                                    className="px-2 py-0.5 rounded bg-[#164666] hover:bg-[#1e608f] text-white text-[10.5px] font-medium flex items-center gap-1 cursor-pointer"
                                  >
                                    <Plus className="w-3 h-3" />
                                    <span>Add Paragraph</span>
                                  </button>
                                </div>
                                {(dp.manufacturerSection?.paragraphs || []).map((p: any, pIdx: number) => (
                                  <div key={pIdx} className="flex items-start gap-2">
                                    <span className="text-[10px] font-mono text-slate-500 pt-2 w-5 shrink-0">#{pIdx + 1}</span>
                                    <textarea
                                      rows={2}
                                      value={p.text || ''}
                                      onChange={(e) => {
                                        const arr = [...(dp.manufacturerSection?.paragraphs || [])];
                                        arr[pIdx] = { ...arr[pIdx], text: e.target.value };
                                        updateCatDetail({
                                          ...dp,
                                          manufacturerSection: { ...dp.manufacturerSection, paragraphs: arr },
                                        });
                                      }}
                                      className="flex-1 px-3 py-2 bg-[#081a2b] border border-[#14334d] rounded-lg text-white text-xs leading-relaxed focus:border-sky-400 focus:outline-hidden"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const arr = [...(dp.manufacturerSection?.paragraphs || [])];
                                        arr.splice(pIdx, 1);
                                        updateCatDetail({
                                          ...dp,
                                          manufacturerSection: { ...dp.manufacturerSection, paragraphs: arr },
                                        });
                                      }}
                                      className="text-slate-500 hover:text-rose-400 p-1.5 cursor-pointer"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                ))}
                              </div>

                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <label className="text-[11px] text-slate-400">Key Highlights ({(dp.manufacturerSection?.highlights || []).length})</label>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateCatDetail({
                                        ...dp,
                                        manufacturerSection: {
                                          ...dp.manufacturerSection,
                                          highlights: [...(dp.manufacturerSection?.highlights || []), ''],
                                        },
                                      })
                                    }
                                    className="px-2 py-0.5 rounded bg-[#164666] hover:bg-[#1e608f] text-white text-[10.5px] font-medium flex items-center gap-1 cursor-pointer"
                                  >
                                    <Plus className="w-3 h-3" />
                                    <span>Add Highlight</span>
                                  </button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                  {(dp.manufacturerSection?.highlights || []).map((hl: string, hIdx: number) => (
                                    <div key={hIdx} className="flex items-center gap-2">
                                      <span className="text-[10px] font-mono text-slate-500 w-5 shrink-0">#{hIdx + 1}</span>
                                      <input
                                        type="text"
                                        value={hl}
                                        onChange={(e) => {
                                          const arr = [...(dp.manufacturerSection?.highlights || [])];
                                          arr[hIdx] = e.target.value;
                                          updateCatDetail({
                                            ...dp,
                                            manufacturerSection: { ...dp.manufacturerSection, highlights: arr },
                                          });
                                        }}
                                        className="flex-1 px-3 py-1.5 bg-[#081a2b] border border-[#14334d] rounded-lg text-white text-xs focus:border-sky-400 focus:outline-hidden"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const arr = [...(dp.manufacturerSection?.highlights || [])];
                                          arr.splice(hIdx, 1);
                                          updateCatDetail({
                                            ...dp,
                                            manufacturerSection: { ...dp.manufacturerSection, highlights: arr },
                                          });
                                        }}
                                        className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>

                            {/* 3. Category Product Range */}
                            <div className="p-4 rounded-xl bg-[#06131f] border border-[#14334d] space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-400">
                                  3. Category Product Range ({(dp.productRange?.items || []).length} Items)
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateCatDetail({
                                      ...dp,
                                      productRange: {
                                        ...dp.productRange,
                                        items: [
                                          ...(dp.productRange?.items || []),
                                          {
                                            id: `ITEM-${Date.now()}`,
                                            name: 'New Formulation',
                                            slug: 'new-formulation',
                                            tag: 'All Formulations',
                                            format: 'Custom Formula',
                                            target: '',
                                            moq: '500 Units',
                                          },
                                        ],
                                      },
                                    })
                                  }
                                  className="px-2.5 py-1 rounded bg-[#164666] hover:bg-[#1e608f] text-white text-[11px] font-medium flex items-center gap-1 cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                  <span>Add Formulation</span>
                                </button>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div>
                                  <label className="block text-[11px] text-slate-400 mb-1">Range Title</label>
                                  <input
                                    type="text"
                                    value={dp.productRange?.title || ''}
                                    onChange={(e) =>
                                      updateCatDetail({
                                        ...dp,
                                        productRange: { ...dp.productRange, title: e.target.value },
                                      })
                                    }
                                    className="w-full px-3 py-1.5 bg-[#081a2b] border border-[#14334d] rounded-lg text-white text-xs"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[11px] text-slate-400 mb-1">Range Description</label>
                                  <input
                                    type="text"
                                    value={dp.productRange?.description || ''}
                                    onChange={(e) =>
                                      updateCatDetail({
                                        ...dp,
                                        productRange: { ...dp.productRange, description: e.target.value },
                                      })
                                    }
                                    className="w-full px-3 py-1.5 bg-[#081a2b] border border-[#14334d] rounded-lg text-white text-xs"
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1 items-start">
                                {(dp.productRange?.items || []).map((item: any, iIdx: number) => {
                                  const subKey = `${idx}-${item.id || iIdx}`;
                                  const isSubOpen = expandedSubItemKey === subKey;
                                  const fallbackFormulation = getFormulationDetail(
                                    item.slug || item.name || 'product',
                                    cat.slug
                                  );
                                  const subDetail = item.detail || {
                                    headline: fallbackFormulation?.headline || `${item.name} Manufacturer`,
                                    tagline: fallbackFormulation?.tagline || '',
                                    image: fallbackFormulation?.image || cat.image || '',
                                    format: fallbackFormulation?.format || item.format || '',
                                    pH: fallbackFormulation?.pH || 'pH Balanced',
                                    overviewParagraphs: fallbackFormulation?.overviewParagraphs || [],
                                    keyActives: fallbackFormulation?.keyActives || [],
                                    skinTypes: fallbackFormulation?.skinTypes || [],
                                    packagingOptions: fallbackFormulation?.packagingOptions || [],
                                    whyChoosePoints: fallbackFormulation?.whyChoosePoints || [],
                                    expandHeadline: fallbackFormulation?.expandHeadline || '',
                                    expandParagraphs: fallbackFormulation?.expandParagraphs || [],
                                  };
                                  const updateSubDetail = (nextDetail: any) => {
                                    const arr = [...(dp.productRange?.items || [])];
                                    arr[iIdx] = { ...arr[iIdx], detail: nextDetail };
                                    updateCatDetail({
                                      ...dp,
                                      productRange: { ...dp.productRange, items: arr },
                                    });
                                  };

                                  return (
                                  <div
                                    key={item.id || iIdx}
                                    className={`p-3 rounded-lg bg-[#081a2b] border space-y-2.5 ${
                                      isSubOpen
                                        ? 'md:col-span-2 border-sky-400/70 shadow-md'
                                        : 'border-[#14334d]'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-[10px] font-mono text-sky-400">
                                        Item #{iIdx + 1}
                                      </span>
                                      <div className="flex items-center gap-2">
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setExpandedSubItemKey(isSubOpen ? null : subKey)
                                          }
                                          className={`px-2 py-0.5 rounded text-[10.5px] font-semibold cursor-pointer ${
                                            isSubOpen
                                              ? 'bg-[#164666] text-white'
                                              : 'bg-[#06131f] text-sky-400 border border-[#14334d] hover:bg-[#0d2842]'
                                          }`}
                                        >
                                          {isSubOpen ? 'Hide Detail Page ▲' : 'Edit Detail Page ▼'}
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            const arr = [...(dp.productRange?.items || [])];
                                            arr.splice(iIdx, 1);
                                            updateCatDetail({
                                              ...dp,
                                              productRange: { ...dp.productRange, items: arr },
                                            });
                                          }}
                                          className="text-slate-500 hover:text-rose-400 p-0.5 cursor-pointer"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                      <input
                                        type="text"
                                        placeholder="Name"
                                        value={item.name || ''}
                                        onChange={(e) => {
                                          const arr = [...(dp.productRange?.items || [])];
                                          arr[iIdx] = { ...arr[iIdx], name: e.target.value };
                                          updateCatDetail({ ...dp, productRange: { ...dp.productRange, items: arr } });
                                        }}
                                        className="px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                                      />
                                      <input
                                        type="text"
                                        placeholder="Slug"
                                        value={item.slug || ''}
                                        onChange={(e) => {
                                          const arr = [...(dp.productRange?.items || [])];
                                          arr[iIdx] = { ...arr[iIdx], slug: e.target.value };
                                          updateCatDetail({ ...dp, productRange: { ...dp.productRange, items: arr } });
                                        }}
                                        className="px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                                      />
                                      <input
                                        type="text"
                                        placeholder="Format"
                                        value={item.format || ''}
                                        onChange={(e) => {
                                          const arr = [...(dp.productRange?.items || [])];
                                          arr[iIdx] = { ...arr[iIdx], format: e.target.value };
                                          updateCatDetail({ ...dp, productRange: { ...dp.productRange, items: arr } });
                                        }}
                                        className="px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                                      />
                                      <input
                                        type="text"
                                        placeholder="MOQ"
                                        value={item.moq || ''}
                                        onChange={(e) => {
                                          const arr = [...(dp.productRange?.items || [])];
                                          arr[iIdx] = { ...arr[iIdx], moq: e.target.value };
                                          updateCatDetail({ ...dp, productRange: { ...dp.productRange, items: arr } });
                                        }}
                                        className="px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                                      />
                                    </div>

                                    {isSubOpen && (
                                      <div className="mt-3 pt-3 border-t border-[#14334d] space-y-3 text-xs">
                                        <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-400">
                                          Sub-Category Detail Page: /products/{cat.slug}/{item.slug}
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                                          <div>
                                            <label className="block text-[10.5px] text-slate-400 mb-1">Detail Headline</label>
                                            <input
                                              type="text"
                                              value={subDetail.headline || ''}
                                              onChange={(e) => updateSubDetail({ ...subDetail, headline: e.target.value })}
                                              className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                                            />
                                          </div>
                                          <div>
                                            <label className="block text-[10.5px] text-slate-400 mb-1">Tagline</label>
                                            <input
                                              type="text"
                                              value={subDetail.tagline || ''}
                                              onChange={(e) => updateSubDetail({ ...subDetail, tagline: e.target.value })}
                                              className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                                            />
                                          </div>
                                          <div>
                                            <label className="block text-[10.5px] text-slate-400 mb-1">Formulation Format</label>
                                            <input
                                              type="text"
                                              value={subDetail.format || ''}
                                              onChange={(e) => updateSubDetail({ ...subDetail, format: e.target.value })}
                                              className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                                            />
                                          </div>
                                          <div>
                                            <label className="block text-[10.5px] text-slate-400 mb-1">pH Balance</label>
                                            <input
                                              type="text"
                                              value={subDetail.pH || ''}
                                              onChange={(e) => updateSubDetail({ ...subDetail, pH: e.target.value })}
                                              className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                                            />
                                          </div>
                                        </div>

                                        <ImageUploadInput
                                          label="Product Detail Image"
                                          value={subDetail.image || ''}
                                          folder="mani-lifestyle/products"
                                          onChange={(url) => updateSubDetail({ ...subDetail, image: url })}
                                        />

                                        {/* Overview Paragraphs */}
                                        <div className="space-y-1.5">
                                          <div className="flex items-center justify-between">
                                            <label className="text-[10.5px] text-slate-400">Overview Paragraphs ({(subDetail.overviewParagraphs || []).length})</label>
                                            <button
                                              type="button"
                                              onClick={() =>
                                                updateSubDetail({
                                                  ...subDetail,
                                                  overviewParagraphs: [...(subDetail.overviewParagraphs || []), ''],
                                                })
                                              }
                                              className="px-2 py-0.5 rounded bg-[#164666] text-white text-[10px] cursor-pointer"
                                            >
                                              + Add Paragraph
                                            </button>
                                          </div>
                                          {(subDetail.overviewParagraphs || []).map((para: string, pIdx: number) => (
                                            <div key={pIdx} className="flex items-start gap-1.5">
                                              <textarea
                                                rows={2}
                                                value={para}
                                                onChange={(e) => {
                                                  const arr = [...(subDetail.overviewParagraphs || [])];
                                                  arr[pIdx] = e.target.value;
                                                  updateSubDetail({ ...subDetail, overviewParagraphs: arr });
                                                }}
                                                className="flex-1 px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                                              />
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  const arr = [...(subDetail.overviewParagraphs || [])];
                                                  arr.splice(pIdx, 1);
                                                  updateSubDetail({ ...subDetail, overviewParagraphs: arr });
                                                }}
                                                className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
                                              >
                                                <Trash2 className="w-3.5 h-3.5" />
                                              </button>
                                            </div>
                                          ))}
                                        </div>

                                        {/* Key Actives, Skin Types, Packaging */}
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                                          <div>
                                            <label className="block text-[10.5px] text-slate-400 mb-1">Key Actives (comma-separated)</label>
                                            <input
                                              type="text"
                                              value={(subDetail.keyActives || []).join(', ')}
                                              onChange={(e) =>
                                                updateSubDetail({
                                                  ...subDetail,
                                                  keyActives: e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean),
                                                })
                                              }
                                              className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                                            />
                                          </div>
                                          <div>
                                            <label className="block text-[10.5px] text-slate-400 mb-1">Skin / Hair Profiles (comma-separated)</label>
                                            <input
                                              type="text"
                                              value={(subDetail.skinTypes || []).join(', ')}
                                              onChange={(e) =>
                                                updateSubDetail({
                                                  ...subDetail,
                                                  skinTypes: e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean),
                                                })
                                              }
                                              className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                                            />
                                          </div>
                                          <div>
                                            <label className="block text-[10.5px] text-slate-400 mb-1">Packaging Options (comma-separated)</label>
                                            <input
                                              type="text"
                                              value={(subDetail.packagingOptions || []).join(', ')}
                                              onChange={(e) =>
                                                updateSubDetail({
                                                  ...subDetail,
                                                  packagingOptions: e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean),
                                                })
                                              }
                                              className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                                            />
                                          </div>
                                        </div>

                                        {/* Why Choose Points */}
                                        <div className="space-y-1.5">
                                          <div className="flex items-center justify-between">
                                            <label className="text-[10.5px] text-slate-400">Why Choose Points ({(subDetail.whyChoosePoints || []).length})</label>
                                            <button
                                              type="button"
                                              onClick={() =>
                                                updateSubDetail({
                                                  ...subDetail,
                                                  whyChoosePoints: [...(subDetail.whyChoosePoints || []), { title: '', description: '' }],
                                                })
                                              }
                                              className="px-2 py-0.5 rounded bg-[#164666] text-white text-[10px] cursor-pointer"
                                            >
                                              + Add Point
                                            </button>
                                          </div>
                                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                            {(subDetail.whyChoosePoints || []).map((pt: any, wIdx: number) => (
                                              <div key={wIdx} className="p-2 rounded bg-[#06131f] border border-[#14334d] space-y-1.5">
                                                <div className="flex items-center gap-1.5">
                                                  <input
                                                    type="text"
                                                    placeholder="Point Title"
                                                    value={pt.title || ''}
                                                    onChange={(e) => {
                                                      const arr = [...(subDetail.whyChoosePoints || [])];
                                                      arr[wIdx] = { ...arr[wIdx], title: e.target.value };
                                                      updateSubDetail({ ...subDetail, whyChoosePoints: arr });
                                                    }}
                                                    className="flex-1 px-2 py-1 bg-[#081a2b] border border-[#14334d] rounded text-white text-xs"
                                                  />
                                                  <button
                                                    type="button"
                                                    onClick={() => {
                                                      const arr = [...(subDetail.whyChoosePoints || [])];
                                                      arr.splice(wIdx, 1);
                                                      updateSubDetail({ ...subDetail, whyChoosePoints: arr });
                                                    }}
                                                    className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
                                                  >
                                                    <Trash2 className="w-3 h-3" />
                                                  </button>
                                                </div>
                                                <textarea
                                                  rows={2}
                                                  placeholder="Point Description"
                                                  value={pt.description || ''}
                                                  onChange={(e) => {
                                                    const arr = [...(subDetail.whyChoosePoints || [])];
                                                    arr[wIdx] = { ...arr[wIdx], description: e.target.value };
                                                    updateSubDetail({ ...subDetail, whyChoosePoints: arr });
                                                  }}
                                                  className="w-full px-2 py-1 bg-[#081a2b] border border-[#14334d] rounded text-white text-xs"
                                                />
                                              </div>
                                            ))}
                                          </div>
                                        </div>

                                        {/* Expand Headline & Paragraphs */}
                                        <div>
                                          <label className="block text-[10.5px] text-slate-400 mb-1">Bottom Expand Headline</label>
                                          <input
                                            type="text"
                                            value={subDetail.expandHeadline || ''}
                                            onChange={(e) => updateSubDetail({ ...subDetail, expandHeadline: e.target.value })}
                                            className="w-full px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                                          />
                                        </div>

                                        <div className="space-y-1.5">
                                          <div className="flex items-center justify-between">
                                            <label className="text-[10.5px] text-slate-400">
                                              Bottom Expand Paragraphs ({(subDetail.expandParagraphs || []).length})
                                            </label>
                                            <button
                                              type="button"
                                              onClick={() =>
                                                updateSubDetail({
                                                  ...subDetail,
                                                  expandParagraphs: [...(subDetail.expandParagraphs || []), ''],
                                                })
                                              }
                                              className="px-2 py-0.5 rounded bg-[#164666] text-white text-[10px] cursor-pointer"
                                            >
                                              + Add Paragraph
                                            </button>
                                          </div>
                                          {(subDetail.expandParagraphs || []).map((ep: string, eIdx: number) => (
                                            <div key={eIdx} className="flex items-start gap-1.5">
                                              <textarea
                                                rows={2}
                                                value={ep}
                                                onChange={(e) => {
                                                  const arr = [...(subDetail.expandParagraphs || [])];
                                                  arr[eIdx] = e.target.value;
                                                  updateSubDetail({ ...subDetail, expandParagraphs: arr });
                                                }}
                                                className="flex-1 px-2.5 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs leading-relaxed"
                                              />
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  const arr = [...(subDetail.expandParagraphs || [])];
                                                  arr.splice(eIdx, 1);
                                                  updateSubDetail({ ...subDetail, expandParagraphs: arr });
                                                }}
                                                className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
                                              >
                                                <Trash2 className="w-3.5 h-3.5" />
                                              </button>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                );
                                })}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 8: FAQS ACCORDION                                    */}
        {/* ======================================================== */}
        {activeTab === 'faqs' && (
          <div className="space-y-6">
            <div className="bg-[#0b2136] p-6 rounded-2xl border border-[#163e5c] space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-[#163e5c] pb-3">
                <div>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-sky-400" />
                    <span>Frequently Asked Questions ({cms.faqsSection?.items?.length || 0})</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Add, edit, or remove technical, MOQ, and commercial guidance questions
                  </p>
                </div>
                <button
                  onClick={addFaq}
                  className="px-3.5 py-1.5 bg-[#164666] hover:bg-[#1e608f] text-white rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>

              {/* Section Headings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">Section Title</label>
                  <input
                    type="text"
                    value={cms.faqsSection?.header?.title || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        faqsSection: {
                          ...cms.faqsSection,
                          header: { ...cms.faqsSection.header, title: e.target.value },
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">Section Description</label>
                  <textarea
                    rows={2}
                    value={cms.faqsSection?.header?.desc || ''}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        faqsSection: {
                          ...cms.faqsSection,
                          header: { ...cms.faqsSection.header, desc: e.target.value },
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-3">
                {cms.faqsSection?.items?.map((faq: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#081a2b] border border-[#14334d] space-y-2 relative"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono font-bold text-sky-400">
                        FAQ #{String(idx + 1).padStart(2, '0')}
                      </span>
                      <button
                        onClick={() => deleteFaq(idx)}
                        className="text-slate-500 hover:text-rose-400 p-1 transition-colors cursor-pointer"
                        title="Delete FAQ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div>
                        <label className="text-[10px] text-slate-400">Question Title</label>
                        <input
                          type="text"
                          value={faq.question}
                          onChange={(e) => {
                            const items = [...cms.faqsSection.items];
                            items[idx].question = e.target.value;
                            setCms({ ...cms, faqsSection: { ...cms.faqsSection, items } });
                          }}
                          className="w-full px-3 py-1.5 bg-[#06131f] border border-[#14334d] rounded text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Answer Text</label>
                        <textarea
                          rows={3}
                          value={faq.answer}
                          onChange={(e) => {
                            const items = [...cms.faqsSection.items];
                            items[idx].answer = e.target.value;
                            setCms({ ...cms, faqsSection: { ...cms.faqsSection, items } });
                          }}
                          className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs resize-none overflow-hidden no-scrollbar focus:border-sky-400 focus:outline-hidden leading-relaxed"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 9: CONSULTATION CALL-TO-ACTION                      */}
        {/* ======================================================== */}
        {activeTab === 'cta' && (
          <div className="space-y-6">
            <div className="bg-[#0b2136] p-6 rounded-2xl border border-[#163e5c] space-y-4 shadow-lg">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2 border-b border-[#163e5c] pb-3">
                <PhoneCall className="w-4 h-4 text-sky-400" />
                <span>Direct Factory Consultation CTA Banner</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">Heading</label>
                  <input
                    type="text"
                    value={cms.ctaBanner?.heading || ''}
                    onChange={(e) =>
                      setCms({ ...cms, ctaBanner: { ...cms.ctaBanner, heading: e.target.value } })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={cms.ctaBanner?.desc || ''}
                    onChange={(e) =>
                      setCms({ ...cms, ctaBanner: { ...cms.ctaBanner, desc: e.target.value } })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Bottle Eyebrow</label>
                  <input
                    type="text"
                    value={cms.ctaBanner?.bottleEyebrow || ''}
                    onChange={(e) =>
                      setCms({ ...cms, ctaBanner: { ...cms.ctaBanner, bottleEyebrow: e.target.value } })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Bottle Main Title</label>
                  <input
                    type="text"
                    value={cms.ctaBanner?.bottleTitle || ''}
                    onChange={(e) =>
                      setCms({ ...cms, ctaBanner: { ...cms.ctaBanner, bottleTitle: e.target.value } })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">Bottle Subtitle</label>
                  <input
                    type="text"
                    value={cms.ctaBanner?.bottleSubtitle || ''}
                    onChange={(e) =>
                      setCms({ ...cms, ctaBanner: { ...cms.ctaBanner, bottleSubtitle: e.target.value } })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Campus Label</label>
                  <input
                    type="text"
                    value={cms.ctaBanner?.campusLabel || ''}
                    onChange={(e) =>
                      setCms({ ...cms, ctaBanner: { ...cms.ctaBanner, campusLabel: e.target.value } })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Contact Phone</label>
                  <input
                    type="text"
                    value={cms.ctaBanner?.phone || ''}
                    onChange={(e) =>
                      setCms({ ...cms, ctaBanner: { ...cms.ctaBanner, phone: e.target.value } })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-slate-400 font-medium mb-1">GMP Compliance Badge</label>
                  <input
                    type="text"
                    value={cms.ctaBanner?.gmpBadge || ''}
                    onChange={(e) =>
                      setCms({ ...cms, ctaBanner: { ...cms.ctaBanner, gmpBadge: e.target.value } })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">RFQ Button Text</label>
                  <input
                    type="text"
                    value={cms.ctaBanner?.buttonText || ''}
                    onChange={(e) =>
                      setCms({ ...cms, ctaBanner: { ...cms.ctaBanner, buttonText: e.target.value } })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">WhatsApp Pre-filled Message</label>
                  <input
                    type="text"
                    value={cms.ctaBanner?.whatsappText || ''}
                    onChange={(e) =>
                      setCms({ ...cms, ctaBanner: { ...cms.ctaBanner, whatsappText: e.target.value } })
                    }
                    className="w-full px-3 py-2 bg-[#06131f] border border-[#14334d] rounded-lg text-white text-xs"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
