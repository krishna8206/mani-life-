'use client';

import React, { useState, useEffect, useCallback } from 'react';
import AdminHeader from '@/components/AdminHeader';
import { Inquiry } from '@/lib/types';
import { 
  Inbox, 
  Search, 
  Filter, 
  Download, 
  PhoneCall, 
  Mail, 
  Eye, 
  X, 
  Calendar, 
  Building2, 
  CheckCircle, 
  Package, 
  Sparkles,
  Trash2
} from 'lucide-react';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://mani-life-1n34.vercel.app/api';

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedSource, setSelectedSource] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeInquiry, setActiveInquiry] = useState<Inquiry | null>(null);

  const fetchInquiries = useCallback(async (isRefresh = false) => {
    if (isRefresh) setIsRefreshing(true);
    try {
      const res = await fetch(`${API_BASE_URL}/inquiries`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setInquiries(data);
        }
      }
    } catch {
      // keep existing/fallback inquiries if offline
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchInquiries();
  }, [fetchInquiries]);

  const filteredInquiries = inquiries.filter((item) => {
    const matchesSource = selectedSource === 'ALL' || item.source === selectedSource;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      (item.fullName || '').toLowerCase().includes(q) ||
      (item.email || '').toLowerCase().includes(q) ||
      (item.phone || '').toLowerCase().includes(q) ||
      (item.id || '').toLowerCase().includes(q) ||
      (item.notes || '').toLowerCase().includes(q);
    return matchesSource && matchesSearch;
  });

  const handleDeleteInquiry = async (id: string) => {
    const previous = inquiries;
    setInquiries((prev) => prev.filter((item) => item.id !== id));
    if (activeInquiry?.id === id) {
      setActiveInquiry(null);
    }
    try {
      const res = await fetch(`${API_BASE_URL}/inquiries/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        setInquiries(previous);
        await fetchInquiries();
      }
    } catch {
      setInquiries(previous);
    }
  };

  const handleExportCSV = () => {
    const headers = ['RFQ ID', 'Date', 'Name', 'E-mail', 'Contact Number', 'About Your Project', 'Source'];
    const rows = filteredInquiries.map((q) => [
      q.id,
      q.createdAt,
      `"${q.fullName || ''}"`,
      q.email || '',
      q.phone || '',
      `"${(q.notes || '').replace(/"/g, '""')}"`,
      q.source || '',
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `mani_lifestyle_rfqs_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#06131f] text-slate-200">
      <AdminHeader
        title="Custom Formulation & Batch Quotes (RFQ CRM)"
        onRefresh={() => fetchInquiries(true)}
        isRefreshing={isRefreshing}
      />

      <div className="p-8 space-y-6">
        {/* Filter & Search Bar */}
        <div className="bg-[#0b2136] p-4 rounded-2xl border border-[#163e5c] shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search name, email, phone, project..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs bg-[#06131f] border border-[#14334d] rounded-lg w-64 focus:outline-hidden focus:ring-1 focus:ring-sky-400 text-slate-200 placeholder-slate-500"
              />
            </div>

            {/* Source Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-slate-400 font-medium">Source:</span>
              <select
                value={selectedSource}
                onChange={(e) => setSelectedSource(e.target.value)}
                className="text-xs bg-[#06131f] border border-[#14334d] rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-hidden"
              >
                <option value="ALL">All Inquiries ({inquiries.length})</option>
                <option value="Quote Modal">Request Custom Quote</option>
                <option value="Contact Page">Contact Us Form</option>
              </select>
            </div>
          </div>

          {/* Export Action */}
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-1.5 text-xs font-medium text-slate-200 bg-[#081a2b] hover:bg-[#0f2b45] rounded-lg transition-colors border border-[#14334d] flex items-center gap-1.5 self-start lg:self-auto"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>

        {/* Inquiries Table */}
        <div className="bg-[#0b2136] rounded-2xl border border-[#163e5c] shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#061421] border-b border-[#14334d] text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-6 py-3.5">ID & Date</th>
                  <th className="px-6 py-3.5">Name & E-mail</th>
                  <th className="px-6 py-3.5">Contact Number</th>
                  <th className="px-6 py-3.5">About Your Project</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#14334d]">
                {isLoading ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-slate-400">
                      Loading live inquiries from MongoDB Atlas...
                    </td>
                  </tr>
                ) : filteredInquiries.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-slate-500">
                      No inquiries found matching your filters.
                    </td>
                  </tr>
                ) : (
                  filteredInquiries.map((item) => (
                    <tr key={item.id} className="hover:bg-[#0f2d47]/60 transition-colors">
                      {/* ID & Date */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex flex-col">
                          <span className="font-mono font-bold text-sky-400">{item.id}</span>
                          <span className="text-[10px] text-slate-400">
                            {new Date(item.createdAt).toLocaleDateString('en-IN', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                      </td>

                      {/* Name & E-mail */}
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-semibold text-white">{item.fullName}</span>
                          <span className="text-[11px] text-sky-300 font-mono">{item.email}</span>
                        </div>
                      </td>

                      {/* Contact Number */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-mono text-xs text-slate-200">{item.phone || '—'}</span>
                      </td>

                      {/* About Your Project */}
                      <td className="px-6 py-4 max-w-md">
                        <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                          {item.notes || 'No project details provided.'}
                        </p>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setActiveInquiry(item)}
                            title="View Full Scope"
                            className="p-1.5 text-slate-300 hover:bg-[#081a2b] rounded-lg border border-[#14334d] transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <a
                            href={`https://wa.me/${item.phone.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(item.fullName)},%20Mani%20Lifestyle%20team%20received%20your%20RFQ%20for%20${encodeURIComponent(item.category)}.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Chat on WhatsApp"
                            className="p-1.5 text-emerald-400 hover:bg-emerald-950/60 rounded-lg border border-emerald-700/60 transition-colors"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                          </a>
                          <button
                            type="button"
                            onClick={() => handleDeleteInquiry(item.id)}
                            title="Delete Inquiry"
                            className="p-1.5 text-rose-400 hover:bg-rose-950/60 rounded-lg border border-rose-700/60 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Detail Slideover Modal */}
      {activeInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#0b2136] rounded-2xl max-w-xl w-full border border-[#163e5c] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="p-5 border-b border-[#14334d] flex items-center justify-between bg-[#081a2b]">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold text-sky-400">{activeInquiry.id}</span>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#0b2136] text-slate-300 border border-[#14334d]">
                  {activeInquiry.source || 'Website'}
                </span>
              </div>
              <button
                onClick={() => setActiveInquiry(null)}
                className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-xs text-slate-300">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] uppercase font-semibold text-slate-400">Name</span>
                  <p className="font-semibold text-sm text-white mt-0.5">{activeInquiry.fullName}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-semibold text-slate-400">Submitted On</span>
                  <p className="text-slate-300 mt-0.5">
                    {new Date(activeInquiry.createdAt).toLocaleString('en-IN', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-semibold text-slate-400">E-mail</span>
                  <p className="font-mono text-sky-300 mt-0.5">{activeInquiry.email}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-semibold text-slate-400">Contact Number</span>
                  <p className="font-mono text-slate-200 mt-0.5">{activeInquiry.phone || '—'}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#14334d]">
                <span className="text-[10px] uppercase font-semibold text-slate-400">About Your Project</span>
                <div className="mt-1.5 p-3.5 bg-[#081a2b] border border-[#14334d] rounded-xl text-slate-200 leading-relaxed font-sans">
                  {activeInquiry.notes || 'No project details provided.'}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-[#14334d] bg-[#081a2b] flex items-center justify-end">
              <button
                onClick={() => setActiveInquiry(null)}
                className="px-4 py-1.5 text-xs font-medium text-slate-300 bg-[#0b2136] hover:bg-[#0f2d47] rounded-lg border border-[#163e5c] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
