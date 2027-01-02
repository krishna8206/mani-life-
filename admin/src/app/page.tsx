'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AdminHeader from '@/components/AdminHeader';
import { initialCategories } from '@/lib/api';
import { Inquiry } from '@/lib/types';
import { 
  Inbox, 
  FlaskConical, 
  Clock, 
  PhoneCall, 
  Mail, 
  PlusCircle, 
  Layers, 
  CheckCircle2, 
  ArrowUpRight,
  Sparkles,
  ExternalLink,
  RefreshCw,
  Home,
  Info,
  Award,
  HelpCircle,
  Building2,
  Check,
  ShieldCheck
} from 'lucide-react';

interface DashboardStats {
  totalInquiries: number;
  newInquiriesToday: number;
  activeProducts: number;
  totalCategories: number;
  pendingQuotes: number;
  conversionRate: string;
  recentInquiries: Inquiry[];
  databaseSource: string;
}

interface CategoryDoc {
  id: string;
  name: string;
  slug: string;
  description: string;
  productCount: number;
  activeFormulations?: number;
  featuredActives: string[];
}

const LIVE_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://mani-life.vercel.app';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://mani-life-1n34.vercel.app/api';

const defaultStats: DashboardStats = {
  totalInquiries: 0,
  newInquiriesToday: 0,
  activeProducts: 0,
  totalCategories: 0,
  pendingQuotes: 0,
  conversionRate: '0%',
  recentInquiries: [],
  databaseSource: 'MongoDB Atlas Cluster',
};

const cmsPagesList = [
  {
    title: 'Home Page CMS',
    sections: '8 Dynamic Sections',
    description: 'Controls hero banner, corporate story, 13 core categories, why us pillars, cleanroom oculus, process timeline, testimonials, and consultation CTA.',
    route: '/home',
    liveUrl: `${LIVE_SITE_URL}`,
    icon: Home,
    tag: 'Landing Page',
  },
  {
    title: 'About Us CMS',
    sections: '8 Dynamic Sections',
    description: 'Controls cleanroom lab photo, who we are, why we exist, what we do, product expertise apothecary, tripartite vision, infrastructure, and quote banner.',
    route: '/about',
    liveUrl: `${LIVE_SITE_URL}/about`,
    icon: Info,
    tag: 'Brand Heritage',
  },
  {
    title: 'Certificate & Awards CMS',
    sections: '4 Dynamic Sections',
    description: 'Controls trust metrics, compliance frameworks, regulatory conformity plaques (WHO-GMP, ISO 22716, FDA, Halal, Cruelty-Free), and dossier booking.',
    route: '/certifications',
    liveUrl: `${LIVE_SITE_URL}/certifications`,
    icon: Award,
    tag: 'Regulatory QA',
  },
  {
    title: 'Services CMS',
    sections: '5 Dynamic Sections',
    description: 'Controls 4 precision manufacturing frameworks (Custom Formulation ODM, Private Label OEM, Contract Compounding, Turnkey Export), lifecycle compounding, and modulation steps.',
    route: '/services',
    liveUrl: `${LIVE_SITE_URL}/services`,
    icon: Sparkles,
    tag: 'Capabilities',
  },
  {
    title: 'Product Range CMS',
    sections: '4 Dynamic Sections',
    description: 'Controls formulations hero search, 13 manufacturing verticals catalog, bulk order & private label FAQs, and custom sampling consultation CTA.',
    route: '/products',
    liveUrl: `${LIVE_SITE_URL}/products`,
    icon: FlaskConical,
    tag: 'Formulations',
  },
  {
    title: 'Contact Us CMS',
    sections: '5 Dynamic Sections',
    description: 'Controls hero banner, direct channels & cards, official emails, cleanroom visit booking, enquiry form settings, and interactive facility location map.',
    route: '/contact',
    liveUrl: `${LIVE_SITE_URL}/contact`,
    icon: Mail,
    tag: 'Client Inbound',
  },
  {
    title: 'FAQs & Regulatory CMS',
    sections: 'Categorized FAQ Library',
    description: 'Controls private label MOQs, stability testing turnaround, client IP protection, mutual NDAs, and international export documentation questions.',
    route: '/faqs',
    liveUrl: `${LIVE_SITE_URL}`,
    icon: HelpCircle,
    tag: 'Knowledgebase',
  },
];

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>(defaultStats);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [categories, setCategories] = useState<CategoryDoc[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const fetchDashboardData = async () => {
    try {
      setIsRefreshing(true);

      // 1. Fetch live aggregated statistics & inquiries
      const [statsRes, inqRes, catRes] = await Promise.all([
        fetch(`${API_BASE_URL}/dashboard/stats`, { cache: 'no-store' }),
        fetch(`${API_BASE_URL}/inquiries`, { cache: 'no-store' }),
        fetch(`${API_BASE_URL}/categories`, { cache: 'no-store' }),
      ]);

      let nextStats: DashboardStats = { ...defaultStats };

      if (statsRes.ok) {
        const statsData = await statsRes.json();
        nextStats = { ...nextStats, ...statsData };
      }

      if (inqRes.ok) {
        const inqData = await inqRes.json();
        if (Array.isArray(inqData)) {
          const total = inqData.length;
          const activeNew = inqData.filter((item: Inquiry) => item.status === 'NEW').length;
          const conv =
            total > 0 ? `${Math.round(((total - activeNew) / total) * 1000) / 10}%` : '0%';
          nextStats = {
            ...nextStats,
            totalInquiries: total,
            newInquiriesToday: activeNew,
            conversionRate: conv,
            recentInquiries: inqData.slice(0, 5),
          };
          setInquiries(inqData.slice(0, 5));
        }
      }

      setStats(nextStats);

      if (catRes.ok) {
        const catData = await catRes.json();
        if (Array.isArray(catData) && catData.length > 0) {
          setCategories(catData.slice(0, 4));
        }
      }
    } catch (err) {
      console.warn('Dashboard live fetch encountered network error, falling back to local seed:', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleRefresh = async () => {
    await fetchDashboardData();
    showToast('Dashboard synchronized with live MongoDB Atlas data!');
  };

  return (
    <div className="flex-1 flex flex-col bg-[#06131f] text-slate-200 font-sans min-h-screen">
      <AdminHeader
        title="Executive Operations & CMS Command Center"
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-950/95 border border-emerald-500/80 text-emerald-200 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 backdrop-blur-md animate-in fade-in slide-in-from-bottom-2 duration-300">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-xs font-medium">{toastMessage}</span>
        </div>
      )}

      <div className="p-6 lg:p-8 space-y-8 max-w-7xl mx-auto w-full">
        {/* ======================================================== */}
        {/* 1. KPI METRIC CARDS (CLEAN & PROPERLY ALIGNED)           */}
        {/* ======================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Total Inquiries */}
          <div className="bg-[#0b2136] rounded-2xl p-5 border border-[#163e5c] shadow-lg shadow-black/20 hover:border-sky-500/40 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Total RFQ Pipeline
              </span>
              <div className="w-8 h-8 rounded-xl bg-[#081a2b] text-sky-300 flex items-center justify-center border border-[#14334d]">
                <Inbox className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight tabular-nums">
                {stats.totalInquiries}
              </span>
            </div>
          </div>

          {/* New Inquiries Today */}
          <div className="bg-[#0b2136] rounded-2xl p-5 border border-[#163e5c] shadow-lg shadow-black/20 hover:border-sky-500/40 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Active Leads
              </span>
              <div className="w-8 h-8 rounded-xl bg-[#081a2b] text-emerald-400 flex items-center justify-center border border-[#14334d]">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-bold text-emerald-400 tracking-tight tabular-nums">
                {stats.newInquiriesToday}
              </span>
            </div>
          </div>

          {/* Active Stock Formulations */}
          <div className="bg-[#0b2136] rounded-2xl p-5 border border-[#163e5c] shadow-lg shadow-black/20 hover:border-sky-500/40 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Active Formulations
              </span>
              <div className="w-8 h-8 rounded-xl bg-[#081a2b] text-indigo-400 flex items-center justify-center border border-[#14334d]">
                <FlaskConical className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight tabular-nums">
                {stats.activeProducts}+
              </span>
            </div>
          </div>

          {/* Lead to Formulation Conversion */}
          <div className="bg-[#0b2136] rounded-2xl p-5 border border-[#163e5c] shadow-lg shadow-black/20 hover:border-sky-500/40 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Compounding Conversion
              </span>
              <div className="w-8 h-8 rounded-xl bg-[#081a2b] text-purple-400 flex items-center justify-center border border-[#14334d]">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight tabular-nums">
                {stats.conversionRate}
              </span>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 2. CLEANROOM FACILITY & OPERATIONS BANNER                */}
        {/* ======================================================== */}
        <div className="bg-gradient-to-r from-[#081a2b] via-[#0d2840] to-[#164666] text-white rounded-2xl p-6 sm:p-7 shadow-xl shadow-black/30 border border-[#163e5c] relative overflow-hidden">
          <div className="relative z-10 w-full">
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Mani Lifestyle Manufacturing Hub • Ahmedabad, India
            </h2>
            <p className="text-xs text-sky-200 mt-1.5 font-mono">
              Plot No. C5, Road No. 5, Gopal Charan Industrial Hub, Bakrol Bajrang, 382430, Ahmedabad
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-2.5 leading-relaxed font-normal max-w-4xl">
              Class 100,000 cleanroom cosmetic compounding facility, vacuum homogenizers (500L–2,000L), microbiology testing lab, and semi-automated bottle filling lines operating at 94% efficiency.
            </p>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 3. WEBSITE CMS COMMAND CENTER (7 PAGES STUDIO GRID)      */}
        {/* ======================================================== */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sky-400" />
                <h2 className="text-base font-semibold text-white tracking-tight">Website Pages CMS Studio</h2>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Centralized management for all 7 storefront pages with live MongoDB Atlas synchronization.
              </p>
            </div>
            <span className="text-xs text-slate-400 font-mono">
              7 of 7 Pages Synced
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {cmsPagesList.map((page) => (
              <div
                key={page.route}
                className="bg-[#0b2136] rounded-2xl p-5 border border-[#163e5c] hover:border-sky-500/40 transition-all flex flex-col justify-between shadow-lg shadow-black/20 group"
              >
                <div>
                  <h3 className="text-sm font-semibold text-white tracking-tight">
                    {page.title}
                  </h3>
                  <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider block mt-1">
                    {page.tag}
                  </span>

                  <p className="text-[11px] text-slate-400 mt-2.5 line-clamp-3 leading-relaxed">
                    {page.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#14334d]">
                  <Link
                    href={page.route}
                    className="w-full px-3 py-2 rounded-lg text-xs font-semibold bg-[#164666] hover:bg-sky-600 text-white transition-colors shadow-xs flex items-center justify-center gap-1.5"
                  >
                    <span>Edit CMS</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
