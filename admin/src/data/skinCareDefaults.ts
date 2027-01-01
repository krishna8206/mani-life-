import {
  PersonalCareDetailPage,
  makeSubDetail,
} from './personalCareDefaults';
import { LIVE_CATEGORIES_SEED } from './liveCategoriesSeed';
import { LIVE_FORMULATIONS_SEED } from './liveFormulationsSeed';

const SKIN_CARE_ITEM_SLUGS: Record<string, string> = {
  'Foaming Face Wash': 'foaming-face-wash',
  'Cleanser Cream': 'cleanser-cream',
  'Pimple Control Face Wash': 'pimple-control-face-wash',
  'Micellar Cleanser': 'micellar-cleanser',
  'Scrubs & Exfoliations': 'scrubs-exfoliations',
  'Facial Wipes': 'facial-wipes',
  'Makeup Remover': 'makeup-remover',
  'Waterless Face Cleanser': 'waterless-face-cleanser',
  'Skin Tonics': 'skin-tonics',
  'Rose Water Toner': 'rose-water-toner',
  'Various Herbal Ext. Toners': 'herbal-extract-toners',
  'Alcohol & Oil Free Toners': 'alcohol-oil-free-toners',
  'Stronger Toners': 'stronger-toners',
  'Toner for Dry Skin': 'toner-for-dry-skin',
  'Toner for Blemished Skin': 'toner-for-blemished-skin',
  'Toner for Mild Exfoliation': 'toner-for-mild-exfoliation',
  'Scrub (Physical)': 'physical-scrub',
  'AHA/BHA Exfoliants': 'aha-bha-exfoliants',
  'Vitamin C Serum': 'vitamin-c-serum',
  'Hyaluronic Acid Serum': 'hyaluronic-acid-serum',
  'Niacinamide Serum': 'niacinamide-serums',
  'Face Moisture': 'face-moisture',
  'Serums & Essence': 'serums-essence',
  'Night Cream': 'night-cream',
  'Face Oil': 'face-oil',
  'With Ceramides': 'ceramide-moisturizer',
  'Instant Moisturizer': 'instant-moisturizer',
  'After Shave Moisturizers': 'after-shave-moisturizers',
  'Face Sunscreen': 'face-sunscreen',
  'Body Sunscreen': 'sun-care-body-sunscreen',
  'Broad Spectrum Sunscreen': 'broad-spectrum-sunscreen',
  'Hybrid Sunscreen': 'hybrid-sunscreen',
  'Sunscreen with Moisturiser': 'sunscreen-with-moisturizer',
  'Mineral Sunscreen': 'mineral-sunscreen',
  'Hair Product with Sunscreen': 'hair-product-with-sunscreen',
  'Organic & Inorganic UV Filters': 'organic-inorganic-uv-filters',
  'Sunscreen with Antioxidants & Anti-Aging': 'antioxidant-anti-aging-sunscreen',
  'Peel-Off Mask': 'peel-off-mask',
  'Clay Mask': 'clay-mask',
  'Sheet Mask': 'sheet-mask',
  'Anti-Acne Gel': 'anti-acne-gel',
  'Dark Spot Corrector': 'dark-spot-corrector',
  'Pigmentation Serum': 'pigmentation-serum',
  'Eye Mask': 'eye-mask',
  Puffiness: 'eye-puffiness-relief',
  'Eye Makeup Remover': 'eye-makeup-remover',
  'Under Eye Cream & Serum': 'under-eye-cream-serum',
  'Dark Circles & Wrinkles Care': 'dark-circles-wrinkles-care',
  'Lip Balm': 'lip-balm',
  'Lip Scrub': 'lip-scrub',
  'Lip Mask': 'lip-mask',
  'Lip Gloss': 'lip-gloss',
  'Lip Oil': 'lip-oil',
  'Oil-Based Remover': 'oil-based-remover',
  'Cleansing Balm': 'cleansing-balm',
  'Makeup Removing Wipes': 'makeup-removing-wipes',
  'Intimate Hygiene': 'intimate-hygiene',
  'Anti Stretch Mark': 'anti-stretch-mark',
};

const toSlug = (name: string) =>
  SKIN_CARE_ITEM_SLUGS[name] ||
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export function buildDefaultSkinDetailPage(cat: {
  id: string;
  title: string;
  categorySlug?: string;
  tag?: string;
  archImage: string;
  items?: string[];
}): PersonalCareDetailPage {
  const liveSeed =
    (cat.categorySlug ? LIVE_CATEGORIES_SEED[cat.categorySlug] : undefined) ||
    LIVE_CATEGORIES_SEED[cat.id];
  if (liveSeed) {
    return {
      ...liveSeed,
      productRange: {
        ...liveSeed.productRange,
        items: (liveSeed.productRange.items || []).map((it) => ({
          ...it,
          detail:
            it.detail ||
            LIVE_FORMULATIONS_SEED[it.slug] ||
            makeSubDetail(it.name, it.format, it.target, it.image || cat.archImage, it.slug),
        })),
      },
    };
  }

  const subtitle = cat.tag
    ? `${cat.tag} — Custom clinical & dermatological ${cat.title.toLowerCase()} formulations.`
    : `Custom clinical & dermatological ${cat.title.toLowerCase()} formulations.`;

  return {
    hero: {
      title: cat.title,
      subtitle,
      bgImage: cat.archImage,
    },
    manufacturerSection: {
      title: `Top ${cat.title} Manufacturers in India.`,
      subtitle: `Private Label & Contract Manufacturing for ${cat.title}`,
      image: cat.archImage,
      quickJumpLabel: `Recommended ${cat.title} Formulations`,
      primaryCtaText: 'Request Custom Formulation Quote',
      phoneCtaText: 'Call: +91 97246 81096',
      phone: '+919724681096',
      paragraphs: [
        {
          text: `Mani Lifestyle is a specialized Private Label ${cat.title} Manufacturer in Ahmedabad, formulating clinical-grade and botanical skincare products tailored for D2C brands, dermatologists, and retail chains.`,
        },
        {
          text: `Compounded in ISO 22716 and WHO-GMP cleanrooms with stabilized active concentrations, pH calibration, and low MOQ starting at 500 units.`,
        },
      ],
      highlights: [
        'Dermatologically Tested & pH-Balanced Bases',
        'Custom Active Concentrations & Botanical Extracts',
        'Low MOQ Starting at 500 Units',
        'ISO 22716 & WHO-GMP Cleanroom Manufacturing',
      ],
    },
    productRange: {
      title: `${cat.title} Product Range.`,
      description:
        'Select any formulation below to request laboratory bench samples, COA documentation, and pilot batch quotes.',
      customDescription:
        'Select any formulation below to request laboratory bench samples, COA documentation, and pilot batch quotes.',
      inquiryNote:
        'Looking for a custom active concentration, herbal blend, or packaging concept not listed above?',
      items: (cat.items || []).map((name, idx) => {
        const slug = toSlug(name);
        return {
          id: `${cat.id}-${idx + 1}`,
          name,
          slug,
          format: cat.tag || 'Clinical Dermal Formula',
          target: `${cat.title} Care`,
          moq: '500 Units',
          image: cat.archImage,
          detail: makeSubDetail(
            name,
            cat.tag || 'Clinical Dermal Formula',
            `${cat.title} Care`,
            cat.archImage,
            slug
          ),
        };
      }),
    },
    bottomCta: {
      title: 'Ready to Build Your Dream',
      highlight: 'Personal Care Brand Together?',
      description:
        'Mani Lifestyle is a certified cosmetics manufacturing company based in Ahmedabad, India. We specialize in developing custom and white-label skincare and haircare products for startups, salons, and brands across India.',
      buttonText: 'Request Custom Formulation Quote',
    },
  };
}
