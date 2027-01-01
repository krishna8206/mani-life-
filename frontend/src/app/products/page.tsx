"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { API_BASE_URL } from "@/lib/config";
import {
  Sparkles,
  Search,
  ArrowRight,
  ShieldCheck,
  Package,
  Layers,
  FlaskConical,
  CheckCircle2,
  Phone,
  Check,
  X,
  Droplets,
  Sun,
  Eye,
  Smile,
  Target,
  RefreshCw,
  Feather,
  Pipette,
  Heart,
} from "lucide-react";
import QuoteModal from "@/components/QuoteModal";
import TactileCategoryCard from "@/components/TactileCategoryCard";
import CosmeticAmbientBackground from "@/components/CosmeticAmbientBackground";

// --- CUSTOM SVG CATEGORY ICONS MATCHING REFERENCE EXACTLY ---

function ShampooIcon({ className = "w-5 h-5 text-[#164666]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6" />
      <path d="M12 3v3" />
      <path d="M7 6h10a1 1 0 0 1 1 1v13a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V7a1 1 0 0 1 1-1z" />
      <path d="M10 12a2 2 0 1 0 4 0 2 2 0 0 0-4 0z" />
      <path d="M18 17a2 2 0 0 1 2 2" />
    </svg>
  );
}

function LotionIcon({ className = "w-5 h-5 text-[#164666]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6" />
      <path d="M12 3v3" />
      <path d="M8 6h8a2 2 0 0 1 2 2v11a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V8a2 2 0 0 1 2-2z" />
      <path d="M12 11c-1 1.5-2 2.5-2 4a2 2 0 0 0 4 0c0-1.5-1-2.5-2-4z" />
    </svg>
  );
}

function SunscreenIcon({ className = "w-5 h-5 text-[#164666]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="M4.93 4.93l1.41 1.41" />
      <path d="M17.66 17.66l1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="M4.93 19.07l1.41-1.41" />
      <path d="M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function ScrubIcon({ className = "w-5 h-5 text-[#164666]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 11h16a1 1 0 0 1 1 1v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-7a1 1 0 0 1 1-1z" />
      <path d="M7 11V8a5 5 0 0 1 10 0v3" />
      <circle cx="12" cy="16" r="1.5" />
    </svg>
  );
}

function DropletIcon({ className = "w-5 h-5 text-[#164666]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      <path d="M12 8a4 4 0 0 1 4 4" />
    </svg>
  );
}

function BathSaltIcon({ className = "w-5 h-5 text-[#164666]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11h18c-1 6-4 10-9 10s-8-4-9-10z" />
      <path d="M7 11c0-2 2-4 5-4s5 2 5 4" />
      <circle cx="10" cy="5" r="1" />
      <circle cx="14" cy="5" r="1" />
      <circle cx="12" cy="3" r="1" />
    </svg>
  );
}

// Icon Resolver Mapping Strings to Components
const getCategoryIcon = (iconName: string): React.ComponentType<{ className?: string }> => {
  switch (iconName) {
    case "ShampooIcon":
      return ShampooIcon;
    case "LotionIcon":
      return LotionIcon;
    case "SunscreenIcon":
      return SunscreenIcon;
    case "ScrubIcon":
      return ScrubIcon;
    case "DropletIcon":
      return DropletIcon;
    case "BathSaltIcon":
      return BathSaltIcon;
    case "Sparkles":
      return Sparkles;
    case "Layers":
      return Layers;
    case "Pipette":
      return Pipette;
    case "Feather":
      return Feather;
    case "Sun":
      return Sun;
    case "Smile":
      return Smile;
    case "Target":
      return Target;
    case "Eye":
      return Eye;
    case "Heart":
      return Heart;
    case "RefreshCw":
      return RefreshCw;
    case "ShieldCheck":
      return ShieldCheck;
    case "Droplets":
    default:
      return Droplets;
  }
};

interface PersonalCareCard {
  id: string;
  title: string;
  archImage: string;
  categorySlug: string;
  icon: string;
  items: string[];
}

interface SkinCareCategory {
  id: string;
  title: string;
  categorySlug: string;
  archImage: string;
  icon: string;
  tag: string;
  items: string[];
}

const defaultRangeData = {
  hero: {
    kicker: "Certified Cosmetics Manufacturer • Ahmedabad, India",
    headlinePart1: "All Product ",
    headlineHighlight: "Range.",
    subtitle: "Explore our comprehensive formulations for your brand.",
    introBox:
      "Whether you are seeking contract manufacturing, private label, or starting your own start-up brand, we offer tailored formulations across all product ranges for your brand.",
    searchPlaceholder: "Search formulations across all ranges (Shampoo, Serum, Scrub)...",
  },
  personalCareSection: {
    eyebrow: "Signature Collection",
    title: "Personal Care ",
    highlight: "Range",
    description:
      "Thoughtfully formulated essentials for everyday care — crafted with nature’s best and the science of skincare.",
    cards: [
      {
        id: "hair-care",
        title: "Hair Care",
        archImage: "/images/range/arch-uniform-hair-care.png",
        categorySlug: "haircare-treatments",
        icon: "ShampooIcon",
        items: ["Shampoo", "Conditioner", "Mist"],
      },
      {
        id: "body-care",
        title: "Body Care",
        archImage: "/images/range/arch-uniform-body-care.png",
        categorySlug: "body-bath-wellness",
        icon: "LotionIcon",
        items: ["Body Shower", "Lotion", "Slimming Cream", "Bust Up Gel"],
      },
      {
        id: "body-sunscreen",
        title: "Body Sunscreen",
        archImage: "/images/range/arch-uniform-body-sunscreen.png",
        categorySlug: "suncare-moisturizers",
        icon: "SunscreenIcon",
        items: ["Brightening Sunscreen", "Moisturizing Sunscreen"],
      },
      {
        id: "scrub",
        title: "Scrub",
        archImage: "/images/range/arch-uniform-scrub.png",
        categorySlug: "cleansers-toners",
        icon: "ScrubIcon",
        items: ["Body Refining Scrub", "Body Exfoliating Gel"],
      },
      {
        id: "essential-oil",
        title: "Essential Oil",
        archImage: "/images/range/arch-uniform-essential-oil.png",
        categorySlug: "body-bath-wellness",
        icon: "DropletIcon",
        items: ["Body Massage Oil", "Aromatherapy Essence"],
      },
      {
        id: "bath-salt",
        title: "Bath Salt",
        archImage: "/images/range/arch-uniform-bath-salt.png",
        categorySlug: "body-bath-wellness",
        icon: "BathSaltIcon",
        items: ["Relaxing Bath Salt", "Calming Bath Salt"],
      },
    ] as PersonalCareCard[],
  },
  skinCareSection: {
    eyebrow: "Dermatological & Cosmetic Actives",
    title: "Skin Care ",
    highlight: "Range",
    description:
      "From clarifying AHA/BHA cleansers and stabilized vitamin serums to broad-spectrum sunscreens, custom compounded for clinical efficacy.",
    categories: [
      {
        id: "cleansers",
        title: "Cleansers",
        categorySlug: "cleansers-toners",
        archImage: "/images/skincare/arch-skincare-cleansers.png",
        icon: "Droplets",
        tag: "Purifying & Barrier",
        items: [
          "Foaming Face Wash",
          "Cleanser Cream",
          "Pimple Control Face Wash",
          "Micellar Cleanser",
          "Scrubs & Exfoliations",
          "Facial Wipes",
          "Makeup Remover",
          "Waterless Face Cleanser",
        ],
      },
      {
        id: "toners-mists",
        title: "Toners & Mists",
        categorySlug: "cleansers-toners",
        archImage: "/images/skincare/arch-skincare-toners-mists.png",
        icon: "Sparkles",
        tag: "pH Balance & Hydration",
        items: [
          "Skin Tonics",
          "Rose Water Toner",
          "Various Herbal Ext. Toners",
          "Alcohol & Oil Free Toners",
          "Stronger Toners",
          "Toner for Dry Skin",
          "Toner for Blemished Skin",
          "Toner for Mild Exfoliation",
        ],
      },
      {
        id: "exfoliators",
        title: "Exfoliators",
        categorySlug: "cleansers-toners",
        archImage: "/images/skincare/arch-skincare-exfoliators.png",
        icon: "Layers",
        tag: "Micro-Exfoliation",
        items: ["Scrub (Physical)", "AHA/BHA Exfoliants"],
      },
      {
        id: "serums",
        title: "Serums",
        categorySlug: "skincare-serums",
        archImage: "/images/skincare/arch-skincare-serums.png",
        icon: "Pipette",
        tag: "Active Concentrates",
        items: ["Vitamin C Serum", "Hyaluronic Acid Serum", "Niacinamide Serum"],
      },
      {
        id: "moisturizers",
        title: "Moisturizers",
        categorySlug: "suncare-moisturizers",
        archImage: "/images/skincare/arch-skincare-moisturizers.png",
        icon: "Feather",
        tag: "Barrier Lipid Lock",
        items: [
          "Face Moisture",
          "Serums & Essence",
          "Night Cream",
          "Face Oil",
          "With Ceramides",
          "Toner for Dry Skin",
          "Instant Moisturizer",
          "After Shave Moisturizers",
        ],
      },
      {
        id: "sunscreens",
        title: "Sunscreens",
        categorySlug: "suncare-moisturizers",
        archImage: "/images/skincare/arch-skincare-sunscreens.png",
        icon: "Sun",
        tag: "Broad Spectrum UV",
        items: [
          "Face Sunscreen",
          "Body Sunscreen",
          "Broad Spectrum Sunscreen",
          "Hybrid Sunscreen",
          "Sunscreen with Moisturiser",
          "Mineral Sunscreen",
          "Hair Product with Sunscreen",
          "Organic & Inorganic UV Filters",
          "Sunscreen with Antioxidants & Anti-Aging",
        ],
      },
      {
        id: "face-masks",
        title: "Face Masks",
        categorySlug: "cleansers-toners",
        archImage: "/images/skincare/arch-skincare-face-masks.png",
        icon: "Smile",
        tag: "Intensive Compounding",
        items: ["Peel-Off Mask", "Clay Mask", "Sheet Mask"],
      },
      {
        id: "spot-treatments",
        title: "Spot Treatments",
        categorySlug: "skincare-serums",
        archImage: "/images/skincare/arch-skincare-spot-treatments.png",
        icon: "Target",
        tag: "Targeted Blemishes",
        items: ["Anti-Acne Gel", "Dark Spot Corrector", "Pigmentation Serum"],
      },
      {
        id: "eye-care",
        title: "Eye Care",
        categorySlug: "skincare-serums",
        archImage: "/images/skincare/arch-skincare-eye-care.png",
        icon: "Eye",
        tag: "Delicate Periorbital",
        items: [
          "Eye Mask",
          "Puffiness",
          "Eye Makeup Remover",
          "Under Eye Cream & Serum",
          "Dark Circles & Wrinkles Care",
        ],
      },
      {
        id: "lip-care",
        title: "Lip Care",
        categorySlug: "body-bath-wellness",
        archImage: "/images/skincare/arch-skincare-lip-care.png",
        icon: "Heart",
        tag: "Emollient Conditioning",
        items: ["Lip Balm", "Lip Scrub", "Lip Mask", "Lip Gloss", "Lip Oil"],
      },
      {
        id: "makeup-removers",
        title: "Makeup Removers",
        categorySlug: "cleansers-toners",
        archImage: "/images/skincare/arch-skincare-makeup-removers.png",
        icon: "RefreshCw",
        tag: "Gentle Micellar",
        items: ["Oil-Based Remover", "Cleansing Balm", "Makeup Removing Wipes"],
      },
      {
        id: "feminine-maternity-care",
        title: "Feminine & Maternity Care",
        categorySlug: "body-bath-wellness",
        archImage: "/images/skincare/arch-skincare-body-care.png",
        icon: "ShieldCheck",
        tag: "Gentle & Safe Care",
        items: [
          "Intimate Hygiene",
          "Anti Stretch Mark",
          "Nipple Cream",
          "Skin Care Oil",
          "Body Butters & Others",
          "Belly Balm",
          "Firming Lotion",
          "Antiacne Face Wash",
          "Intimate Lightening Cream",
          "Feminine Wipes",
        ],
      },
    ] as SkinCareCategory[],
  },
  ctaSection: {
    badge: "Proudly Made in India • End-to-End Manufacturing • Low MOQ from 500 Units",
    heading: "Ready to Build Your Dream",
    highlight: "Personal Care Brand in India?",
    description:
      "Our state-of-the-art Ahmedabad (Gujarat, India) compounding campus develops custom formulations, bespoke active percentages, and complete finished packaging for Indian and global brands.",
    primaryButtonText: "Submit Enquiry",
    secondaryButtonText: "Call +91 97246 81096",
    phone: "+91 97246 81096",
  },
};

// Complete route map for all Personal Care (6 cards) and Skin Care (12 cards) categories & sub-pages
const RANGE_CARD_ROUTES: Record<
  string,
  { categoryHref: string; itemLinks: Record<string, string> }
> = {
  // --- Personal Care Range ---
  "hair-care": {
    categoryHref: "/products/hair-care",
    itemLinks: {
      Shampoo: "/products/hair-care/shampoo",
      Conditioner: "/products/hair-care/conditioner",
      Mist: "/products/hair-care/hair-mist",
    },
  },
  "body-care": {
    categoryHref: "/products/body-care",
    itemLinks: {
      "Body Shower": "/products/body-care/body-shower",
      Lotion: "/products/body-care/body-lotion",
      "Slimming Cream": "/products/body-care/slimming-cream",
      "Bust Up Gel": "/products/body-care/bust-up-gel",
    },
  },
  "body-sunscreen": {
    categoryHref: "/products/body-sunscreen",
    itemLinks: {
      "Brightening Sunscreen": "/products/body-sunscreen/brightening-sunscreen",
      "Moisturizing Sunscreen": "/products/body-sunscreen/moisturizing-sunscreen",
    },
  },
  scrub: {
    categoryHref: "/products/scrub",
    itemLinks: {
      "Body Refining Scrub": "/products/scrub/body-refining-scrub",
      "Body Exfoliating Gel": "/products/scrub/body-exfoliating-gel",
    },
  },
  "essential-oil": {
    categoryHref: "/products/body-bath-wellness",
    itemLinks: {
      "Body Massage Oil": "/products/body-bath-wellness/body-massage-oil",
      "Aromatherapy Essence": "/products/body-bath-wellness/aromatherapy-essence",
    },
  },
  "bath-salt": {
    categoryHref: "/products/bath-salt",
    itemLinks: {
      "Relaxing Bath Salt": "/products/bath-salt/relaxing-bath-salt",
      "Calming Bath Salt": "/products/bath-salt/calming-bath-salt",
    },
  },

  // --- Skin Care Range ---
  cleansers: {
    categoryHref: "/products/cleansers",
    itemLinks: {
      "Foaming Face Wash": "/products/cleansers/foaming-face-wash",
      "Cleanser Cream": "/products/cleansers/cleanser-cream",
      "Pimple Control Face Wash": "/products/cleansers/pimple-control-face-wash",
      "Micellar Cleanser": "/products/cleansers/micellar-cleanser",
      "Scrubs & Exfoliations": "/products/cleansers/scrubs-exfoliations",
      "Facial Wipes": "/products/cleansers/facial-wipes",
      "Makeup Remover": "/products/cleansers/makeup-remover",
      "Waterless Face Cleanser": "/products/cleansers/waterless-face-cleanser",
    },
  },
  "toners-mists": {
    categoryHref: "/products/toners-mists",
    itemLinks: {
      "Skin Tonics": "/products/toners-mists/skin-tonics",
      "Rose Water Toner": "/products/toners-mists/rose-water-toner",
      "Various Herbal Ext. Toners": "/products/toners-mists/herbal-extract-toners",
      "Alcohol & Oil Free Toners": "/products/toners-mists/alcohol-oil-free-toners",
      "Stronger Toners": "/products/toners-mists/stronger-toners",
      "Toner for Dry Skin": "/products/toners-mists/toner-for-dry-skin",
      "Toner for Blemished Skin": "/products/toners-mists/toner-for-blemished-skin",
      "Toner for Mild Exfoliation": "/products/toners-mists/toner-for-mild-exfoliation",
    },
  },
  exfoliators: {
    categoryHref: "/products/exfoliators",
    itemLinks: {
      "Scrub (Physical)": "/products/exfoliators/physical-scrub",
      "AHA/BHA Exfoliants": "/products/exfoliators/aha-bha-exfoliants",
    },
  },
  serums: {
    categoryHref: "/products/skincare-serums",
    itemLinks: {
      "Vitamin C Serum": "/products/skincare-serums/vitamin-c-serum",
      "Hyaluronic Acid Serum": "/products/skincare-serums/hyaluronic-acid-serum",
      "Niacinamide Serum": "/products/skincare-serums/niacinamide-serums",
    },
  },
  moisturizers: {
    categoryHref: "/products/suncare-moisturizers",
    itemLinks: {
      "Face Moisture": "/products/suncare-moisturizers/face-moisture",
      "Serums & Essence": "/products/suncare-moisturizers/serums-essence",
      "Night Cream": "/products/suncare-moisturizers/night-cream",
      "Face Oil": "/products/suncare-moisturizers/face-oil",
      "With Ceramides": "/products/suncare-moisturizers/ceramide-moisturizer",
      "Toner for Dry Skin": "/products/suncare-moisturizers/moisturizing-dry-skin-toner",
      "Instant Moisturizer": "/products/suncare-moisturizers/instant-moisturizer",
      "After Shave Moisturizers": "/products/suncare-moisturizers/after-shave-moisturizers",
    },
  },
  sunscreens: {
    categoryHref: "/products/sunscreens",
    itemLinks: {
      "Face Sunscreen": "/products/sunscreens/face-sunscreen",
      "Body Sunscreen": "/products/sunscreens/sun-care-body-sunscreen",
      "Broad Spectrum Sunscreen": "/products/sunscreens/broad-spectrum-sunscreen",
      "Hybrid Sunscreen": "/products/sunscreens/hybrid-sunscreen",
      "Sunscreen with Moisturiser": "/products/sunscreens/sunscreen-with-moisturizer",
      "Mineral Sunscreen": "/products/sunscreens/mineral-sunscreen",
      "Hair Product with Sunscreen": "/products/sunscreens/hair-product-with-sunscreen",
      "Organic & Inorganic UV Filters": "/products/sunscreens/organic-inorganic-uv-filters",
      "Sunscreen with Antioxidants & Anti-Aging": "/products/sunscreens/antioxidant-anti-aging-sunscreen",
    },
  },
  "face-masks": {
    categoryHref: "/products/face-masks",
    itemLinks: {
      "Peel-Off Mask": "/products/face-masks/peel-off-mask",
      "Clay Mask": "/products/face-masks/clay-mask",
      "Sheet Mask": "/products/face-masks/sheet-mask",
    },
  },
  "spot-treatments": {
    categoryHref: "/products/spot-treatments",
    itemLinks: {
      "Anti-Acne Gel": "/products/spot-treatments/anti-acne-gel",
      "Dark Spot Corrector": "/products/spot-treatments/dark-spot-corrector",
      "Pigmentation Serum": "/products/spot-treatments/pigmentation-serum",
    },
  },
  "eye-care": {
    categoryHref: "/products/eye-care",
    itemLinks: {
      "Eye Mask": "/products/eye-care/eye-mask",
      Puffiness: "/products/eye-care/eye-puffiness-relief",
      "Eye Makeup Remover": "/products/eye-care/eye-makeup-remover",
      "Under Eye Cream & Serum": "/products/eye-care/under-eye-cream-serum",
      "Dark Circles & Wrinkles Care": "/products/eye-care/dark-circles-wrinkles-care",
    },
  },
  "lip-care": {
    categoryHref: "/products/lip-care",
    itemLinks: {
      "Lip Balm": "/products/lip-care/lip-balm",
      "Lip Scrub": "/products/lip-care/lip-scrub",
      "Lip Mask": "/products/lip-care/lip-mask",
      "Lip Gloss": "/products/lip-care/lip-gloss",
      "Lip Oil": "/products/lip-care/lip-oil",
    },
  },
  "makeup-removers": {
    categoryHref: "/products/makeup-removers",
    itemLinks: {
      "Oil-Based Remover": "/products/makeup-removers/oil-based-remover",
      "Cleansing Balm": "/products/makeup-removers/cleansing-balm",
      "Makeup Removing Wipes": "/products/makeup-removers/makeup-removing-wipes",
    },
  },
  "feminine-maternity-care": {
    categoryHref: "/products/feminine-maternity-care",
    itemLinks: {
      "Intimate Hygiene": "/products/feminine-maternity-care/intimate-hygiene",
      "Anti Stretch Mark": "/products/feminine-maternity-care/anti-stretch-mark",
      "Nipple Cream": "/products/feminine-maternity-care/nipple-cream",
      "Skin Care Oil": "/products/feminine-maternity-care/skin-care-oil",
      "Body Butters & Others": "/products/feminine-maternity-care/maternity-body-butters",
      "Belly Balm": "/products/feminine-maternity-care/belly-balm",
      "Firming Lotion": "/products/feminine-maternity-care/firming-lotion",
      "Antiacne Face Wash": "/products/feminine-maternity-care/maternity-antiacne-face-wash",
      "Intimate Lightening Cream": "/products/feminine-maternity-care/intimate-lightening-cream",
      "Feminine Wipes": "/products/feminine-maternity-care/feminine-wipes",
    },
  },
};

function getRangeCardRoute(card: { id?: string; title?: string }) {
  const normalizedTitle = (card.title || "").toLowerCase().trim().replace(/\s+/g, "-");
  return (
    (card.id ? RANGE_CARD_ROUTES[card.id] : undefined) ||
    RANGE_CARD_ROUTES[normalizedTitle]
  );
}

export default function ProductsPage() {
  const [cms, setCms] = useState(defaultRangeData);
  const [isCmsLoaded, setIsCmsLoaded] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedProductForQuote, setSelectedProductForQuote] = useState<string>("Personal Care Formulations");
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch dynamic CMS data from MongoDB Atlas
  useEffect(() => {
    fetch(`${API_BASE_URL}/api/product-range-page`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.hero) {
          setCms((prev) => ({
            ...prev,
            ...data,
            hero: { ...prev.hero, ...(data.hero || {}) },
            personalCareSection: {
              ...prev.personalCareSection,
              ...(data.personalCareSection || {}),
              cards:
                data.personalCareSection?.cards && data.personalCareSection.cards.length > 0
                  ? data.personalCareSection.cards
                  : prev.personalCareSection.cards,
            },
            skinCareSection: {
              ...prev.skinCareSection,
              ...(data.skinCareSection || {}),
              categories: prev.skinCareSection.categories.map((defaultCat) => {
                const cmsCat = Array.isArray(data.skinCareSection?.categories)
                  ? data.skinCareSection.categories.find(
                      (c: SkinCareCategory) => c.id === defaultCat.id
                    )
                  : undefined;
                return cmsCat
                  ? { ...cmsCat, items: defaultCat.items }
                  : defaultCat;
              }),
            },
            ctaSection: { ...prev.ctaSection, ...(data.ctaSection || {}) },
          }));
        }
      })
      .catch((err) => {
        console.warn("Using default product range data fallback:", err);
      })
      .finally(() => {
        setIsCmsLoaded(true);
      });
  }, []);

  const handleOpenQuote = (title: string) => {
    setSelectedProductForQuote(title);
    setIsQuoteOpen(true);
  };

  const personalCards = cms.personalCareSection?.cards || [];
  const skinCategories = (cms.skinCareSection?.categories || []).filter(
    (cat) => cat.id !== "body-care-skin"
  );

  const filteredPersonalCare = personalCards.filter((card) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      card.title.toLowerCase().includes(q) ||
      (card.items && card.items.some((i) => i.toLowerCase().includes(q)))
    );
  });

  const filteredSkinCare = skinCategories.filter((cat) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      cat.title.toLowerCase().includes(q) ||
      (cat.tag && cat.tag.toLowerCase().includes(q)) ||
      (cat.items && cat.items.some((i) => i.toLowerCase().includes(q)))
    );
  });

  const ctaPhoneClean = (cms.ctaSection?.phone || "+91 97246 81096").replace(/[^0-9]/g, "");

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a] selection:bg-[#164666] selection:text-white relative overflow-x-clip">
      {/* --- PREMIUM ZERO-LAG COSMETIC AMBIENT BACKGROUND ANIMATION --- */}
      <CosmeticAmbientBackground />

      {/* --- 1. HERO SECTION (THEMED WITH HOMEPAGE DESIGN SYSTEM) --- */}
      <section className="relative w-full pt-22 pb-10 sm:pt-24 sm:pb-12 text-center bg-white/65 border-b border-sky-200/40 px-4">
        <div className="max-w-4xl mx-auto space-y-4">
          {/* Master Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[3.2rem] xl:text-[3.55rem] font-heading font-medium text-[#091e2f] tracking-[-0.025em] leading-[1.12]">
            {cms.hero.headlinePart1}
            <span className="font-heading font-semibold text-[#164666]">
              {cms.hero.headlineHighlight}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-[17px] text-[#475569] max-w-2xl mx-auto font-normal">
            {cms.hero.subtitle}
          </p>

          {/* Intro Text Box */}
          <div className="pt-1 max-w-2xl mx-auto">
            <div className="p-4 sm:p-5 rounded-2xl bg-white/95 border border-[#c8d9e6] shadow-xs text-xs sm:text-sm text-[#475569] leading-relaxed text-center">
              {cms.hero.introBox}
            </div>
          </div>

          {/* Live Formulation Search */}
          <div className="pt-2 max-w-md mx-auto">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={cms.hero.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-9 py-2.5 text-xs bg-white border border-[#c8d9e6] rounded-full text-[#0f172a] placeholder-slate-400 focus:outline-none focus:border-[#164666] shadow-xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* --- 2. PERSONAL CARE RANGE --- */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 relative z-10 overflow-hidden">
        <div className="text-center mb-7 sm:mb-9 space-y-2">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.55rem] font-heading font-medium text-[#091e2f] tracking-[-0.025em] leading-[1.18]">
            {cms.personalCareSection.title}
            <span className="font-heading font-semibold text-[#164666]">
              {cms.personalCareSection.highlight}
            </span>
          </h2>
          <div className="w-16 h-1 bg-[#164666] mx-auto rounded-full" />
          <p className="text-xs sm:text-sm md:text-[15px] text-[#475569] max-w-xl mx-auto">
            {cms.personalCareSection.description}
          </p>
        </div>

        {filteredPersonalCare.length > 0 ? (
          <div className="grid grid-cols-1 min-[860px]:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 lg:gap-8 xl:gap-10 justify-items-center">
            {filteredPersonalCare.map((card, idx) => {
              const cardRoute = getRangeCardRoute(card);
              return (
                <div
                  key={card.id || idx}
                  className="w-full flex justify-center min-w-0 [content-visibility:auto] [contain-intrinsic-size:auto_350px]"
                >
                  {isCmsLoaded ? (
                    <TactileCategoryCard
                      id={card.id}
                      title={card.title}
                      archImage={card.archImage}
                      categorySlug={card.categorySlug}
                      categoryHref={cardRoute?.categoryHref}
                      itemLinks={cardRoute?.itemLinks}
                      icon={getCategoryIcon(card.icon)}
                      items={card.items || []}
                      priority={idx < 3}
                      index={idx}
                    />
                  ) : (
                    <div className="w-full max-w-[380px] h-[348px] rounded-3xl bg-white/75 border border-slate-200/80 animate-pulse" />
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-6 text-slate-400 text-xs">
            No personal care formulations matching &ldquo;{searchQuery}&rdquo;.
          </div>
        )}
      </section>

      {/* --- 3. SKIN CARE RANGE --- */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-12 relative z-10 overflow-hidden">
        <div className="text-center mb-7 sm:mb-9 space-y-2">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.55rem] font-heading font-medium text-[#091e2f] tracking-[-0.025em] leading-[1.18]">
            {cms.skinCareSection.title}
            <span className="font-heading font-semibold text-[#164666]">
              {cms.skinCareSection.highlight}
            </span>
          </h2>
          <div className="w-16 h-1 bg-[#164666] mx-auto rounded-full" />
          <p className="text-xs sm:text-sm md:text-[15px] text-[#475569] max-w-2xl mx-auto">
            {cms.skinCareSection.description}
          </p>
        </div>

        {filteredSkinCare.length > 0 ? (
          <div className="grid grid-cols-1 min-[860px]:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 lg:gap-8 xl:gap-10 justify-items-center">
            {filteredSkinCare.map((category, idx) => {
              const cardRoute = getRangeCardRoute(category);
              return (
                <div
                  key={category.id || idx}
                  className="w-full flex justify-center min-w-0 [content-visibility:auto] [contain-intrinsic-size:auto_350px]"
                >
                  <TactileCategoryCard
                    id={category.id}
                    title={category.title}
                    archImage={category.archImage}
                    categorySlug={category.categorySlug}
                    categoryHref={cardRoute?.categoryHref}
                    itemLinks={cardRoute?.itemLinks}
                    icon={getCategoryIcon(category.icon)}
                    items={category.items || []}
                    tag={category.tag}
                    priority={idx < 3}
                    index={idx}
                  />
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-400 text-xs">
            No skin care formulations matching &ldquo;{searchQuery}&rdquo;.
          </div>
        )}
      </section>

      {/* --- 4. SIGNATURE BLUE CTA SECTION --- */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-12 relative z-10">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#10364f] via-[#164666] to-[#0a2333] text-white p-8 sm:p-12 md:p-14 text-center shadow-2xl shadow-[#164666]/25 border border-sky-400/20">
          {/* Subtle Ambient Background Radiance */}
          <div
            className="absolute -top-16 -right-16 w-96 h-96 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(56,189,248,0.22) 0%, transparent 70%)" }}
          />
          <div
            className="absolute -bottom-16 -left-16 w-96 h-96 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(45,212,191,0.16) 0%, transparent 70%)" }}
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.45rem] font-heading font-medium text-white tracking-[-0.025em] leading-[1.18]">
              {cms.ctaSection.heading}
              <br />
              <span className="font-heading font-semibold text-sky-200">
                {cms.ctaSection.highlight}
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-sky-100/80 leading-relaxed max-w-xl mx-auto">
              {cms.ctaSection.description}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
              <button
                onClick={() => handleOpenQuote("All Product Range General RFQ")}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-[#164666] hover:bg-sky-50 text-xs sm:text-sm font-bold rounded-xl shadow-lg shadow-black/20 transition-transform hover:scale-102 cursor-pointer"
              >
                <span>{cms.ctaSection.primaryButtonText}</span>
                <ArrowRight className="w-4 h-4 text-[#164666]" />
              </button>

              <a
                href={`tel:${ctaPhoneClean}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/18 text-white border border-white/25 text-xs sm:text-sm font-semibold rounded-xl transition-colors hover:border-white/40"
              >
                <Phone className="w-4 h-4 text-sky-300" />
                <span>{cms.ctaSection.secondaryButtonText}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* RFQ / Formulation Sample Modal */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        preselectedCategory={selectedProductForQuote}
      />
    </div>
  );
}
