'use client';

import React from 'react';
import ImageUploadInput from '@/components/ImageUploadInput';
import { Trash2 } from 'lucide-react';
import {
  PersonalCareDetailPage,
  PersonalCareRangeItem,
  PersonalCareSubDetail,
} from '@/data/personalCareDefaults';

interface RangeDetailEditorProps {
  detailPage: PersonalCareDetailPage;
  fallbackImage: string;
  onChange: (next: PersonalCareDetailPage) => void;
}

export default function RangeDetailEditor({
  detailPage: dp,
  fallbackImage,
  onChange,
}: RangeDetailEditorProps) {
  const setDetailPage = onChange;

  return (
    <details className="sm:col-span-2 bg-[#0b2136] rounded-xl border border-[#163e5c] p-3 text-xs">
      <summary className="cursor-pointer font-semibold text-sky-300 select-none">
        Detail Page Content (Hero, Manufacturer Overview &amp; Sub-Categories)
      </summary>
      <div className="mt-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[10px] text-slate-400 mb-1">Detail Hero Title</label>
            <input
              type="text"
              value={dp.hero.title}
              onChange={(e) => setDetailPage({ ...dp, hero: { ...dp.hero, title: e.target.value } })}
              className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
            />
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1">Detail Hero Subtitle</label>
            <input
              type="text"
              value={dp.hero.subtitle}
              onChange={(e) => setDetailPage({ ...dp, hero: { ...dp.hero, subtitle: e.target.value } })}
              className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[10px] text-slate-400 mb-1">Manufacturer Section Heading</label>
            <input
              type="text"
              value={dp.manufacturerSection.title}
              onChange={(e) =>
                setDetailPage({
                  ...dp,
                  manufacturerSection: { ...dp.manufacturerSection, title: e.target.value },
                })
              }
              className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
            />
          </div>
        </div>

        <div>
          <ImageUploadInput
            label="Manufacturer Overview Photo"
            value={dp.manufacturerSection.image}
            onChange={(url) =>
              setDetailPage({
                ...dp,
                manufacturerSection: { ...dp.manufacturerSection, image: url },
              })
            }
            folder="mani-lifestyle/products"
          />
        </div>

        <div>
          <label className="block text-[10px] text-slate-400 mb-1">
            Manufacturer Paragraphs (one per line)
          </label>
          <textarea
            rows={3}
            value={(dp.manufacturerSection.paragraphs || []).map((p) => p.text).join('\n')}
            onChange={(e) =>
              setDetailPage({
                ...dp,
                manufacturerSection: {
                  ...dp.manufacturerSection,
                  paragraphs: e.target.value
                    .split('\n')
                    .filter(Boolean)
                    .map((text) => ({ text })),
                },
              })
            }
            className="w-full bg-[#06131f] border border-[#14334d] rounded-lg p-2.5 text-white"
          />
        </div>

        <div>
          <label className="block text-[10px] text-slate-400 mb-1">
            Manufacturer Highlights (one per line)
          </label>
          <textarea
            rows={3}
            value={(dp.manufacturerSection.highlights || []).join('\n')}
            onChange={(e) =>
              setDetailPage({
                ...dp,
                manufacturerSection: {
                  ...dp.manufacturerSection,
                  highlights: e.target.value.split('\n').filter(Boolean),
                },
              })
            }
            className="w-full bg-[#06131f] border border-[#14334d] rounded-lg p-2.5 text-white"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[10px] text-slate-400 mb-1">Quick-Jump Strip Label</label>
            <input
              type="text"
              value={dp.manufacturerSection.quickJumpLabel || ''}
              onChange={(e) =>
                setDetailPage({
                  ...dp,
                  manufacturerSection: {
                    ...dp.manufacturerSection,
                    quickJumpLabel: e.target.value,
                  },
                })
              }
              className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
            />
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1">Quote CTA Button Text</label>
            <input
              type="text"
              value={dp.manufacturerSection.primaryCtaText || ''}
              onChange={(e) =>
                setDetailPage({
                  ...dp,
                  manufacturerSection: {
                    ...dp.manufacturerSection,
                    primaryCtaText: e.target.value,
                  },
                })
              }
              className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
            />
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1">Phone CTA Button Text</label>
            <input
              type="text"
              value={dp.manufacturerSection.phoneCtaText || ''}
              onChange={(e) =>
                setDetailPage({
                  ...dp,
                  manufacturerSection: {
                    ...dp.manufacturerSection,
                    phoneCtaText: e.target.value,
                  },
                })
              }
              className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
            />
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1">Direct Phone (tel: link)</label>
            <input
              type="text"
              value={dp.manufacturerSection.phone || ''}
              onChange={(e) =>
                setDetailPage({
                  ...dp,
                  manufacturerSection: {
                    ...dp.manufacturerSection,
                    phone: e.target.value,
                  },
                })
              }
              className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
            />
          </div>
        </div>

        <div className="border-t border-[#14334d] pt-3 space-y-2.5">
          <span className="font-semibold text-sky-300 text-[11px] uppercase tracking-wider block">
            Product Range Section &amp; Bottom CTA
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[10px] text-slate-400 mb-1">Product Range Heading</label>
              <input
                type="text"
                value={dp.productRange.title || ''}
                onChange={(e) =>
                  setDetailPage({
                    ...dp,
                    productRange: { ...dp.productRange, title: e.target.value },
                  })
                }
                className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 mb-1">Product Range Subtitle</label>
              <input
                type="text"
                value={dp.productRange.customDescription ?? dp.productRange.description ?? ''}
                onChange={(e) =>
                  setDetailPage({
                    ...dp,
                    productRange: {
                      ...dp.productRange,
                      description: e.target.value,
                      customDescription: e.target.value,
                    },
                  })
                }
                className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[10px] text-slate-400 mb-1">Bottom Inquiry Note</label>
              <input
                type="text"
                value={dp.productRange.inquiryNote || ''}
                onChange={(e) =>
                  setDetailPage({
                    ...dp,
                    productRange: { ...dp.productRange, inquiryNote: e.target.value },
                  })
                }
                className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 mb-1">Bottom CTA Title</label>
              <input
                type="text"
                value={dp.bottomCta?.title || ''}
                onChange={(e) =>
                  setDetailPage({
                    ...dp,
                    bottomCta: {
                      ...(dp.bottomCta || { title: '', highlight: '', description: '', buttonText: '' }),
                      title: e.target.value,
                    },
                  })
                }
                className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 mb-1">Bottom CTA Highlight</label>
              <input
                type="text"
                value={dp.bottomCta?.highlight || ''}
                onChange={(e) =>
                  setDetailPage({
                    ...dp,
                    bottomCta: {
                      ...(dp.bottomCta || { title: '', highlight: '', description: '', buttonText: '' }),
                      highlight: e.target.value,
                    },
                  })
                }
                className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[10px] text-slate-400 mb-1">Bottom CTA Description</label>
              <textarea
                rows={2}
                value={dp.bottomCta?.description || ''}
                onChange={(e) =>
                  setDetailPage({
                    ...dp,
                    bottomCta: {
                      ...(dp.bottomCta || { title: '', highlight: '', description: '', buttonText: '' }),
                      description: e.target.value,
                    },
                  })
                }
                className="w-full bg-[#06131f] border border-[#14334d] rounded-lg p-2 text-white"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[10px] text-slate-400 mb-1">Bottom CTA Button Text</label>
              <input
                type="text"
                value={dp.bottomCta?.buttonText || ''}
                onChange={(e) =>
                  setDetailPage({
                    ...dp,
                    bottomCta: {
                      ...(dp.bottomCta || { title: '', highlight: '', description: '', buttonText: '' }),
                      buttonText: e.target.value,
                    },
                  })
                }
                className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
              />
            </div>
          </div>
        </div>

        {/* Sub-Category Items & Detail Pages */}
        <div className="border-t border-[#14334d] pt-3 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-sky-300 text-[11px] uppercase tracking-wider">
              Sub-Category Formulations ({dp.productRange.items?.length || 0})
            </span>
            <button
              type="button"
              onClick={() => {
                const newSub: PersonalCareRangeItem = {
                  id: `sub-${Date.now()}`,
                  name: 'New Formulation',
                  slug: `new-formulation-${Date.now().toString().slice(-4)}`,
                  format: 'Custom Formula',
                  target: 'All Skin & Hair Types',
                  moq: '500 Units',
                  image: fallbackImage,
                  detail: {
                    headline: 'New Formulation Manufacturers in India',
                    titleLine1: 'Private Label New Formulation',
                    titleLine2: 'Manufacturer in India.',
                    tagline: 'Custom private label formulation.',
                    image: fallbackImage,
                    imageAlt: 'New Formulation - Mani Lifestyle',
                    format: 'Custom Formula',
                    pH: '5.5 ± 0.3',
                    overviewParagraphs: [],
                    keyActives: [],
                    skinTypes: [],
                    packagingOptions: [],
                    whyChoosePoints: [],
                    expandHeadline: 'Expand Your Line with Confidence',
                    expandParagraphs: [],
                  },
                };
                setDetailPage({
                  ...dp,
                  productRange: {
                    ...dp.productRange,
                    items: [...(dp.productRange.items || []), newSub],
                  },
                });
              }}
              className="px-2.5 py-1 bg-[#06131f] hover:bg-sky-950 text-sky-300 border border-[#14334d] rounded-lg text-[11px] cursor-pointer"
            >
              + Add Sub-Category
            </button>
          </div>

          {(dp.productRange.items || []).map((sub, sIdx) => {
            const updateSub = (patch: Partial<PersonalCareRangeItem>) => {
              const nextItems = [...dp.productRange.items];
              nextItems[sIdx] = { ...nextItems[sIdx], ...patch };
              setDetailPage({
                ...dp,
                productRange: { ...dp.productRange, items: nextItems },
              });
            };
            const subDetail: PersonalCareSubDetail = sub.detail || {
              headline: `${sub.name} Manufacturers in India`,
              titleLine1: `Private Label ${sub.name}`,
              titleLine2: 'Manufacturer in India.',
              tagline: '',
              image: sub.image || fallbackImage,
              format: sub.format,
              pH: '5.5 ± 0.3',
              overviewParagraphs: [],
              keyActives: [],
              skinTypes: [],
              packagingOptions: [],
              whyChoosePoints: [],
              expandHeadline: `Expand Your ${sub.name} Line with Confidence`,
              expandParagraphs: [],
            };
            const updateSubDetail = (patch: Partial<PersonalCareSubDetail>) =>
              updateSub({ detail: { ...subDetail, ...patch } });

            return (
              <div
                key={sub.id || sIdx}
                className="bg-[#06131f] p-3 rounded-xl border border-[#14334d] space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white text-xs">
                    {sub.name} <span className="text-slate-400 font-mono">/{sub.slug}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const nextItems = dp.productRange.items.filter((_, i) => i !== sIdx);
                      setDetailPage({
                        ...dp,
                        productRange: { ...dp.productRange, items: nextItems },
                      });
                    }}
                    className="text-slate-500 hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Name"
                    value={sub.name}
                    onChange={(e) => updateSub({ name: e.target.value })}
                    className="bg-[#0b2136] border border-[#163e5c] rounded-lg px-2.5 py-1.5 text-white"
                  />
                  <input
                    type="text"
                    placeholder="Slug"
                    value={sub.slug}
                    onChange={(e) => updateSub({ slug: e.target.value })}
                    className="bg-[#0b2136] border border-[#163e5c] rounded-lg px-2.5 py-1.5 text-sky-300 font-mono"
                  />
                  <input
                    type="text"
                    placeholder="Format"
                    value={sub.format}
                    onChange={(e) => updateSub({ format: e.target.value })}
                    className="bg-[#0b2136] border border-[#163e5c] rounded-lg px-2.5 py-1.5 text-white"
                  />
                  <input
                    type="text"
                    placeholder="MOQ (e.g. 500 Units)"
                    value={sub.moq}
                    onChange={(e) => updateSub({ moq: e.target.value })}
                    className="bg-[#0b2136] border border-[#163e5c] rounded-lg px-2.5 py-1.5 text-white"
                  />
                  <input
                    type="text"
                    placeholder="Target Audience"
                    value={sub.target}
                    onChange={(e) => updateSub({ target: e.target.value })}
                    className="sm:col-span-2 bg-[#0b2136] border border-[#163e5c] rounded-lg px-2.5 py-1.5 text-white"
                  />
                </div>

                <details className="bg-[#0b2136] rounded-lg border border-[#163e5c] p-2.5">
                  <summary className="cursor-pointer text-[11px] font-semibold text-teal-300 select-none">
                    Sub-Category Detail Page (/products/.../{sub.slug})
                  </summary>
                  <div className="mt-2.5 space-y-2.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-0.5">Title Line 1</label>
                        <input
                          type="text"
                          value={subDetail.titleLine1 || ''}
                          onChange={(e) => updateSubDetail({ titleLine1: e.target.value })}
                          className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-0.5">Title Line 2 (Highlight)</label>
                        <input
                          type="text"
                          value={subDetail.titleLine2 || ''}
                          onChange={(e) => updateSubDetail({ titleLine2: e.target.value })}
                          className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-0.5">Tagline (Uppercase Sub-header)</label>
                      <input
                        type="text"
                        value={subDetail.tagline}
                        onChange={(e) => updateSubDetail({ tagline: e.target.value })}
                        className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
                      />
                    </div>
                    <ImageUploadInput
                      label="Sub-Category Detail Image"
                      value={subDetail.image}
                      onChange={(url) => updateSubDetail({ image: url })}
                      folder="mani-lifestyle/products"
                    />
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-0.5">Detail Image Alt Text</label>
                      <input
                        type="text"
                        value={subDetail.imageAlt || ''}
                        onChange={(e) => updateSubDetail({ imageAlt: e.target.value })}
                        className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-0.5">Overview Paragraphs (one per line)</label>
                      <textarea
                        rows={3}
                        value={(subDetail.overviewParagraphs || []).join('\n')}
                        onChange={(e) =>
                          updateSubDetail({
                            overviewParagraphs: e.target.value.split('\n').filter(Boolean),
                          })
                        }
                        className="w-full bg-[#06131f] border border-[#14334d] rounded-lg p-2 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-0.5">Key Active Ingredients (comma-separated)</label>
                      <input
                        type="text"
                        value={(subDetail.keyActives || []).join(', ')}
                        onChange={(e) =>
                          updateSubDetail({
                            keyActives: e.target.value
                              .split(',')
                              .map((x) => x.trim())
                              .filter(Boolean),
                          })
                        }
                        className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-0.5">Suitable Skin / Hair Types (comma-separated)</label>
                      <input
                        type="text"
                        value={(subDetail.skinTypes || []).join(', ')}
                        onChange={(e) =>
                          updateSubDetail({
                            skinTypes: e.target.value
                              .split(',')
                              .map((x) => x.trim())
                              .filter(Boolean),
                          })
                        }
                        className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-0.5">Quote CTA Text</label>
                        <input
                          type="text"
                          value={subDetail.primaryCtaText || ''}
                          onChange={(e) => updateSubDetail({ primaryCtaText: e.target.value })}
                          className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-0.5">Phone CTA Text</label>
                        <input
                          type="text"
                          value={subDetail.phoneCtaText || ''}
                          onChange={(e) => updateSubDetail({ phoneCtaText: e.target.value })}
                          className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-0.5">Direct Phone (tel:)</label>
                        <input
                          type="text"
                          value={subDetail.phone || ''}
                          onChange={(e) => updateSubDetail({ phone: e.target.value })}
                          className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
                        />
                      </div>
                    </div>

                    {/* Why Choose Points (Title + Description) */}
                    <div className="pt-2 border-t border-[#14334d] space-y-2">
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-0.5">Why Choose Section Heading</label>
                        <input
                          type="text"
                          value={subDetail.whyChooseHeading || ''}
                          onChange={(e) => updateSubDetail({ whyChooseHeading: e.target.value })}
                          className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                          Why Choose Points ({(subDetail.whyChoosePoints || []).length})
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateSubDetail({
                              whyChoosePoints: [
                                ...(subDetail.whyChoosePoints || []),
                                { title: 'New Benefit', description: 'Benefit description.' },
                              ],
                            })
                          }
                          className="text-[10px] text-sky-300 hover:underline cursor-pointer"
                        >
                          + Add Point
                        </button>
                      </div>
                      {(subDetail.whyChoosePoints || []).map((pt, ptIdx) => {
                        const pointObj =
                          typeof pt === 'string' ? { title: pt, description: '' } : pt;
                        return (
                          <div key={ptIdx} className="bg-[#06131f] p-2 rounded-lg border border-[#14334d] space-y-1.5">
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                placeholder="Point Title"
                                value={pointObj.title}
                                onChange={(e) => {
                                  const nextPts = [...(subDetail.whyChoosePoints || [])];
                                  nextPts[ptIdx] = { ...pointObj, title: e.target.value };
                                  updateSubDetail({ whyChoosePoints: nextPts });
                                }}
                                className="flex-1 bg-[#0b2136] border border-[#163e5c] rounded px-2 py-1 text-white font-semibold"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  updateSubDetail({
                                    whyChoosePoints: (subDetail.whyChoosePoints || []).filter((_, i) => i !== ptIdx),
                                  })
                                }
                                className="text-slate-500 hover:text-red-400 cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                            <textarea
                              rows={2}
                              placeholder="Point Description"
                              value={pointObj.description}
                              onChange={(e) => {
                                const nextPts = [...(subDetail.whyChoosePoints || [])];
                                nextPts[ptIdx] = { ...pointObj, description: e.target.value };
                                updateSubDetail({ whyChoosePoints: nextPts });
                              }}
                              className="w-full bg-[#0b2136] border border-[#163e5c] rounded p-1.5 text-white"
                            />
                          </div>
                        );
                      })}
                    </div>

                    <div>
                      <label className="block text-[10px] text-slate-400 mb-0.5">Expand Section Headline</label>
                      <input
                        type="text"
                        value={subDetail.expandHeadline}
                        onChange={(e) => updateSubDetail({ expandHeadline: e.target.value })}
                        className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-0.5">Expand Section Paragraphs (one per line)</label>
                      <textarea
                        rows={2}
                        value={(subDetail.expandParagraphs || []).join('\n')}
                        onChange={(e) =>
                          updateSubDetail({
                            expandParagraphs: e.target.value.split('\n').filter(Boolean),
                          })
                        }
                        className="w-full bg-[#06131f] border border-[#14334d] rounded-lg p-2 text-white"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-0.5">Inquire Button Text</label>
                        <input
                          type="text"
                          value={subDetail.inquireBtnText || ''}
                          onChange={(e) => updateSubDetail({ inquireBtnText: e.target.value })}
                          className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-0.5">Back Button Text</label>
                        <input
                          type="text"
                          value={subDetail.backBtnText || ''}
                          onChange={(e) => updateSubDetail({ backBtnText: e.target.value })}
                          className="w-full bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-white"
                        />
                      </div>
                    </div>
                  </div>
                </details>
              </div>
            );
          })}
        </div>
      </div>
    </details>
  );
}
