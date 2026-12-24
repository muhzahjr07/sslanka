import React, { useEffect, useMemo, useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import {
  AMC_PLANS,
  COMPANY,
  EXECUTIVES,
  HISTORY,
  PRODUCTS,
  SERVICES,
  TRUSTED_CLIENTS,
} from './constants';
import { CartItem, Product, ProductCategory } from './types';

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Laptops',
  'Networking',
  'Storage & Memory',
  'Monitors & Displays',
  'Peripherals',
  'Power & Accessories',
];

const CART_STORAGE_KEY = 'sslanka-cart-v1';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [filterCategory, setFilterCategory] = useState<'All' | ProductCategory>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name'>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderConfirmation, setOrderConfirmation] = useState<string | null>(null);
  const [checkoutData, setCheckoutData] = useState({
    name: '',
    address: '',
    phone: '',
    paymentMethod: 'Cash on Delivery',
  });

  // Contact Inquiry Form State
  const [inquiry, setInquiry] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'Hardware Procurement',
    message: '',
  });
  const [inquirySent, setInquirySent] = useState(false);

  // AI / Smart Advisor State
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [aiMatches, setAiMatches] = useState<Product[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiGrounding, setAiGrounding] = useState<any[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      maximumFractionDigits: 0,
    }).format(amount);

  const featuredProducts = useMemo(
    () => PRODUCTS.filter((p) => p.featured).slice(0, 8),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesCat = filterCategory === 'All' || p.category === filterCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.specs.some((s) => s.toLowerCase().includes(q))
      );
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.retailPrice - b.retailPrice);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.retailPrice - a.retailPrice);
    if (sortBy === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [filterCategory, searchTerm, sortBy]);

  const cartItemCount = useMemo(() => cart.reduce((sum, i) => sum + i.quantity, 0), [cart]);
  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.retailPrice * item.quantity, 0),
    [cart]
  );

  const addToCart = (product: Product, variant?: string, qty = 1) => {
    const chosenVariant = variant ?? product.variants?.[0];
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.selectedVariant === chosenVariant
      );
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.selectedVariant === chosenVariant
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { ...product, quantity: qty, selectedVariant: chosenVariant }];
    });
    showToast(`Added ${product.name} to cart`);
  };

  const removeFromCart = (id: string, variant?: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.id === id && item.selectedVariant === variant))
    );
  };

  const updateQuantity = (id: string, variant: string | undefined, delta: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === id && item.selectedVariant === variant) {
          return { ...item, quantity: Math.max(1, item.quantity + delta) };
        }
        return item;
      })
    );
  };

  // Intelligent local catalog advisor fallback (works 100% offline / on GitHub Pages without exposing API keys)
  const buildLocalRecommendation = (query: string) => {
    const q = query.toLowerCase();
    // Parse budget like "350k", "350,000", "under 50k"
    let maxBudget: number | null = null;
    const kMatch = q.match(/(\d+(?:\.\d+)?)\s*k\b/);
    const numMatch = q.match(/\b(\d{4,6})\b/);
    if (kMatch) maxBudget = Math.round(parseFloat(kMatch[1]) * 1000);
    else if (numMatch) maxBudget = parseInt(numMatch[1], 10);

    const scored = PRODUCTS.map((p) => {
      let score = 0;
      const hay = `${p.name} ${p.category} ${p.description} ${p.specs.join(' ')}`.toLowerCase();
      if (q.includes('gaming') || q.includes('revit') || q.includes('cad') || q.includes('3d') || q.includes('video') || q.includes('rtx')) {
        if (hay.includes('rtx') || hay.includes('gaming') || hay.includes('144hz')) score += 6;
      }
      if (q.includes('office') || q.includes('business') || q.includes('work') || q.includes('laptop') || q.includes('student')) {
        if (p.category === 'Laptops') score += 4;
      }
      if (q.includes('network') || q.includes('cable') || q.includes('lan') || q.includes('cat6') || q.includes('poe') || q.includes('patch') || q.includes('kvm')) {
        if (p.category === 'Networking') score += 6;
      }
      if (q.includes('ssd') || q.includes('nvme') || q.includes('ram') || q.includes('ddr') || q.includes('storage') || q.includes('upgrade') || q.includes('slow')) {
        if (p.category === 'Storage & Memory') score += 6;
      }
      if (q.includes('monitor') || q.includes('screen') || q.includes('display') || q.includes('panel')) {
        if (p.category === 'Monitors & Displays') score += 6;
      }
      if (q.includes('ups') || q.includes('power') || q.includes('backup') || q.includes('pos') || q.includes('printer')) {
        if (p.category === 'Power & Accessories') score += 6;
      }
      if (q.includes('mouse') || q.includes('keyboard')) {
        if (p.category === 'Peripherals') score += 6;
      }
      for (const word of q.split(/[^a-z0-9]+/)) {
        if (word.length >= 3 && hay.includes(word)) score += 2;
      }
      if (maxBudget !== null) {
        if (p.retailPrice <= maxBudget) score += 3;
        else score -= 4;
      }
      if (p.featured) score += 1;
      return { product: p, score };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((x) => x.product);

    const budgetNote = maxBudget ? ` within your ~${formatCurrency(maxBudget)} budget` : '';
    const summary = `Based on our live Colombo stock${budgetNote}, here are the top ${scored.length} Smart Solutions Lanka recommendations matched to "${query}". All units include genuine local warranty and 2–3 day islandwide delivery—click any item below to inspect specs or order via WhatsApp.`;
    return { summary, matches: scored };
  };

  const handleAiAsk = async (overridePrompt?: string) => {
    const prompt = (overridePrompt ?? aiPrompt).trim();
    if (!prompt) return;
    if (overridePrompt) setAiPrompt(overridePrompt);

    setIsAiLoading(true);
    setAiResponse('');
    setAiGrounding([]);
    const local = buildLocalRecommendation(prompt);
    setAiMatches(local.matches);

    const apiKey = process.env.API_KEY;
    if (!apiKey || apiKey === 'undefined') {
      window.setTimeout(() => {
        setAiResponse(local.summary);
        setIsAiLoading(false);
      }, 320);
      return;
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const catalogContext = local.matches
        .map((m) => `${m.name} (${formatCurrency(m.retailPrice)}): ${m.specs.join(', ')}`)
        .join(' | ');
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `You are the Smart Solutions Lanka (Colombo, Sri Lanka) IT Hardware Advisor. Customer asked: "${prompt}". Relevant in-stock items: ${catalogContext}. Give a concise, practical 3-sentence recommendation tailored to Sri Lankan power/office conditions.`,
      });
      setAiResponse(response.text || local.summary);
      setAiGrounding(response.candidates?.[0]?.groundingMetadata?.groundingChunks || []);
    } catch {
      setAiResponse(local.summary);
    } finally {
      setIsAiLoading(false);
    }
  };

  const submitOrder = () => {
    const orderId = `SSL-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const orderItems = cart
      .map(
        (i) =>
          `• ${i.name}${i.selectedVariant ? ` [${i.selectedVariant}]` : ''} x${i.quantity} (${formatCurrency(
            i.retailPrice * i.quantity
          )})`
      )
      .join('\n');

    let message = `*NEW ORDER - ${COMPANY.shortName}*\n`;
    message += `Order ID: #${orderId}\n`;
    message += `Customer: ${checkoutData.name}\n`;
    message += `Phone: ${checkoutData.phone}\n`;
    message += `Address: ${checkoutData.address}\n\n`;
    message += `*Items:*\n${orderItems}\n\n`;
    message += `*Total:* ${formatCurrency(cartTotal)}\n`;
    message += `Payment: ${checkoutData.paymentMethod}\n`;
    message += `Delivery: 2–3 Working Days\n`;

    if (checkoutData.paymentMethod === 'WhatsApp Payment Slip') {
      message += `\n_Please attach your bank transfer slip to this chat._`;
    }

    window.open(
      `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`,
      '_blank'
    );

    setCart([]);
    setIsCheckingOut(false);
    setOrderConfirmation(orderId);
  };

  const submitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `*WEBSITE INQUIRY - ${COMPANY.shortName}*\nTopic: ${inquiry.topic}\nName: ${inquiry.name}\nEmail: ${inquiry.email}\nPhone: ${inquiry.phone || 'Not provided'}\n\nMessage:\n${inquiry.message}`;
    window.open(
      `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(msg)}`,
      '_blank'
    );
    setInquirySent(true);
    setInquiry({ name: '', email: '', phone: '', topic: 'Hardware Procurement', message: '' });
  };

  const requestServiceQuote = (serviceTitle: string) => {
    const msg = `Hi Smart Solutions Lanka, we would like a quotation / consultation for: ${serviceTitle}.`;
    window.open(
      `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(msg)}`,
      '_blank'
    );
  };

  const goSection = (id: string) => {
    setActiveSection(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        cartCount={cartItemCount}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-24 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 text-sm font-semibold">
          <i className="fa-solid fa-circle-check text-emerald-400"></i>
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => goSection('cart')}
            className="ml-2 text-xs text-sky-400 hover:underline"
          >
            View Cart →
          </button>
        </div>
      )}

      <main className="flex-grow pt-20">
        {/* ================= HOME VIEW ================= */}
        {activeSection === 'home' && (
          <div>
            {/* Hero */}
            <section className="relative min-h-[82vh] flex items-center overflow-hidden bg-slate-950">
              <div className="absolute inset-0 z-0">
                <img
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1920"
                  className="w-full h-full object-cover opacity-35"
                  alt="Smart Solutions Lanka Tech Hub"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-900/40" />
              </div>

              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-white w-full">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs font-semibold tracking-wide text-blue-300 mb-6">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    Colombo, Sri Lanka · Enterprise IT &amp; Hardware Partner Since {COMPANY.founded}
                  </div>
                  <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-[1.06] tracking-tight">
                    Your Digital <span className="text-blue-400">Advantage</span>
                  </h1>
                  <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
                    Genuine business laptops, structured networking, high-speed NVMe upgrades, and 24/7 managed IT operations—delivered across Sri Lanka in 2–3 working days.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <button
                      type="button"
                      onClick={() => goSection('store')}
                      className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-blue-600/25 flex items-center gap-2"
                    >
                      Shop {PRODUCTS.length} In-Stock Items
                      <i className="fa-solid fa-arrow-right"></i>
                    </button>
                    <button
                      type="button"
                      onClick={() => goSection('services')}
                      className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/25 px-8 py-4 rounded-2xl font-bold transition-all"
                    >
                      Enterprise AMC &amp; Services
                    </button>
                  </div>
                </div>

                {/* Proof metrics */}
                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl">
                  {[
                    { value: '640+', label: 'Hardware SKUs Stocked' },
                    { value: '13+', label: 'Enterprise AMC Clients' },
                    { value: '2–3 Days', label: 'Islandwide Delivery' },
                    { value: '24/7', label: 'Managed IT Support' },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md px-5 py-4"
                    >
                      <div className="text-2xl md:text-3xl font-extrabold text-white">{m.value}</div>
                      <div className="text-xs text-slate-400 mt-1">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Featured Hardware Showcase */}
            <section className="py-20 bg-slate-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                      Featured Colombo Inventory
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2">
                      Ready-to-ship enterprise &amp; performance gear.
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => goSection('store')}
                    className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700"
                  >
                    Browse Full Catalog ({PRODUCTS.length} items)
                    <i className="fa-solid fa-arrow-right"></i>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {featuredProducts.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => setSelectedProduct(product)}
                      className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all group flex flex-col cursor-pointer"
                    >
                      <div className="relative h-48 bg-slate-50 p-4 flex items-center justify-center overflow-hidden">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 bg-white/95 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-blue-700 border border-slate-100 shadow-xs">
                          {product.category}
                        </span>
                      </div>
                      <div className="p-5 flex-grow flex flex-col">
                        <h3 className="font-bold text-slate-900 text-base line-clamp-1 group-hover:text-blue-600 transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 flex-grow">
                          {product.description}
                        </p>
                        <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-100">
                          <span className="text-lg font-extrabold text-slate-900">
                            {formatCurrency(product.retailPrice)}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              addToCart(product);
                            }}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-colors"
                          >
                            <i className="fa-solid fa-plus mr-1.5"></i>Add
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* AI / Smart Tech Advisor */}
            <section className="py-20 bg-white border-y border-slate-100">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 rounded-[2.25rem] p-8 md:p-14 text-white shadow-2xl relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="flex items-center space-x-3 mb-5">
                      <div className="w-10 h-10 bg-blue-500/20 border border-blue-400/30 rounded-xl flex items-center justify-center text-blue-300">
                        <i className="fa-solid fa-wand-magic-sparkles"></i>
                      </div>
                      <span className="font-bold tracking-widest uppercase text-xs text-blue-300">
                        AI &amp; Local Catalog Hardware Advisor
                      </span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
                      Need help picking the right gear?
                    </h2>
                    <p className="text-slate-300 mb-6 text-base md:text-lg max-w-2xl">
                      Describe your workload or LKR budget—our advisor matches genuine in-stock laptops, NVMe upgrades, networking gear, and UPS units.
                    </p>

                    {/* Quick prompt chips */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {[
                        'Best laptop for Revit & 3D under 360k',
                        'Fast NVMe SSD upgrade under 25k',
                        'Office Cat6 networking & patch panel',
                        'UPS backup for Sri Lankan power cuts',
                      ].map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => handleAiAsk(chip)}
                          className="text-xs px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-blue-100 transition-colors"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2 bg-white/10 backdrop-blur-md rounded-2xl p-2 border border-white/20">
                      <input
                        type="text"
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAiAsk()}
                        placeholder="e.g. Best business laptop under 370k or 1TB NVMe SSD..."
                        className="bg-transparent border-none flex-grow px-4 py-2.5 text-white placeholder-blue-200/70 focus:outline-none text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => handleAiAsk()}
                        disabled={isAiLoading}
                        className="bg-white text-blue-900 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 shrink-0"
                      >
                        {isAiLoading ? (
                          <i className="fa-solid fa-spinner fa-spin"></i>
                        ) : (
                          <>
                            <i className="fa-solid fa-sparkles"></i>
                            Ask Advisor
                          </>
                        )}
                      </button>
                    </div>

                    {aiResponse && (
                      <div className="mt-6 space-y-5">
                        <div className="p-5 bg-white/10 rounded-2xl border border-white/15">
                          <p className="text-sm leading-relaxed text-slate-100 whitespace-pre-wrap">
                            {aiResponse}
                          </p>
                          {aiGrounding.length > 0 && (
                            <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-2">
                              {aiGrounding.map(
                                (chunk, idx) =>
                                  chunk.web && (
                                    <a
                                      key={idx}
                                      href={chunk.web.uri}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-[11px] bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-lg truncate max-w-[180px]"
                                    >
                                      {chunk.web.title}
                                    </a>
                                  )
                              )}
                            </div>
                          )}
                        </div>

                        {aiMatches.length > 0 && (
                          <div className="grid sm:grid-cols-3 gap-4">
                            {aiMatches.map((item) => (
                              <div
                                key={item.id}
                                onClick={() => setSelectedProduct(item)}
                                className="rounded-2xl bg-white text-slate-900 p-4 flex flex-col justify-between cursor-pointer hover:ring-2 hover:ring-blue-400 transition-all"
                              >
                                <div className="flex items-center gap-3">
                                  <img
                                    src={item.imageUrl}
                                    alt={item.name}
                                    className="w-14 h-14 object-contain rounded-xl bg-slate-50 p-1 shrink-0"
                                  />
                                  <div className="min-w-0">
                                    <div className="text-[10px] font-bold uppercase text-blue-600">
                                      {item.category}
                                    </div>
                                    <div className="font-bold text-xs line-clamp-2">{item.name}</div>
                                  </div>
                                </div>
                                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                                  <span className="font-extrabold text-sm text-slate-900">
                                    {formatCurrency(item.retailPrice)}
                                  </span>
                                  <span className="text-[11px] font-bold text-blue-600">
                                    Inspect →
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Core Services Preview + Trusted Clients */}
            <section className="py-20 bg-slate-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                    Managed IT Operations
                  </span>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2">
                    Trusted by Sri Lanka&apos;s leading organizations.
                  </h2>
                  <p className="text-slate-600 mt-3">
                    End-to-end IT infrastructure, cloud operations, and security management powering corporate offices, hospitality groups, medical councils, and schools.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 mb-14">
                  {TRUSTED_CLIENTS.map((client) => (
                    <div
                      key={client}
                      className="rounded-2xl bg-white border border-slate-200/80 px-4 py-4 text-center text-xs sm:text-sm font-semibold text-slate-700 shadow-xs"
                    >
                      {client}
                    </div>
                  ))}
                </div>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => goSection('services')}
                    className="bg-slate-900 hover:bg-slate-800 text-white px-7 py-3.5 rounded-2xl font-bold text-sm transition-colors inline-flex items-center gap-2"
                  >
                    Explore AMC Plans &amp; IT Services
                    <i className="fa-solid fa-arrow-right"></i>
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================= STORE VIEW ================= */}
        {activeSection === 'store' && (
          <section className="py-14 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-10">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                      Colombo Hardware Catalog
                    </span>
                    <h1 className="text-4xl font-extrabold text-slate-900 mt-1">
                      Professional Hardware Store
                    </h1>
                    <p className="text-slate-500 mt-1">
                      Showing {filteredProducts.length} of {PRODUCTS.length} verified in-stock products · Delivered in 2–3 working days.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                    <div className="relative flex-1 sm:w-72">
                      <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                      <input
                        type="text"
                        placeholder="Search laptops, NVMe, Cat6, UPS..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-2xl pl-11 pr-4 py-3 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none shadow-xs"
                      />
                    </div>
                    <select
                      aria-label="Sort products"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                      className="bg-white border border-slate-200 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 focus:ring-2 focus:ring-blue-600 focus:outline-none shadow-xs"
                    >
                      <option value="featured">Sort: Featured</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="name">Name: A to Z</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => {
                    const count =
                      cat === 'All'
                        ? PRODUCTS.length
                        : PRODUCTS.filter((p) => p.category === cat).length;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setFilterCategory(cat)}
                        className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                          filterCategory === cat
                            ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                            : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-400'
                        }`}
                      >
                        {cat} <span className="opacity-70 ml-1">({count})</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => setSelectedProduct(product)}
                    className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all group flex flex-col cursor-pointer"
                  >
                    <div className="relative h-52 bg-slate-50 p-4 flex items-center justify-center overflow-hidden">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-white/95 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-blue-700 border border-slate-100">
                        {product.category}
                      </span>
                      {product.variants && product.variants.length > 0 && (
                        <span className="absolute bottom-3 right-3 bg-slate-900/80 text-white px-2.5 py-0.5 rounded-full text-[10px] font-semibold">
                          {product.variants.length} options
                        </span>
                      )}
                    </div>
                    <div className="p-5 flex-grow flex flex-col">
                      <h3
                        className="font-bold text-slate-900 mb-1.5 text-base line-clamp-1 group-hover:text-blue-600 transition-colors"
                        title={product.name}
                      >
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-500 mb-4 line-clamp-2">
                        {product.description}
                      </p>

                      <div className="mb-4 space-y-1 flex-grow">
                        {product.specs.slice(0, 3).map((spec) => (
                          <div key={spec} className="flex items-center text-[11px] text-slate-500">
                            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2 shrink-0"></span>
                            <span className="truncate">{spec}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                        <div>
                          <span className="text-lg font-extrabold text-slate-900 block leading-none">
                            {formatCurrency(product.retailPrice)}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {product.sku}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(product);
                          }}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-xl transition-all text-xs font-bold"
                        >
                          <i className="fa-solid fa-plus mr-1.5"></i>Add
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-slate-200">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                    <i className="fa-solid fa-box-open text-3xl"></i>
                  </div>
                  <h3 className="text-lg font-bold text-slate-700">No matching products found</h3>
                  <p className="text-sm text-slate-400 mt-1 mb-5">
                    Try another keyword or reset your filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('');
                      setFilterCategory('All');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ================= CART & CHECKOUT VIEW ================= */}
        {activeSection === 'cart' && (
          <section className="py-16 min-h-screen">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-3xl md:text-4xl font-extrabold mb-8 flex items-center gap-3">
                <i className="fa-solid fa-cart-shopping text-blue-600"></i>
                Shopping Cart
              </h1>

              {orderConfirmation && (
                <div className="mb-8 p-6 rounded-3xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-2xl text-emerald-600 mt-0.5"></i>
                    <div>
                      <h3 className="font-bold text-lg">Order #{orderConfirmation} Prepared!</h3>
                      <p className="text-sm text-emerald-800">
                        Your formatted order was opened in WhatsApp for instant confirmation with our Colombo sales desk.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOrderConfirmation(null)}
                    className="text-xs font-bold text-emerald-700 underline self-start sm:self-center"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              {cart.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-slate-100">
                  <i className="fa-solid fa-basket-shopping text-5xl text-slate-200 mb-5"></i>
                  <h3 className="text-2xl font-bold text-slate-900">Your cart is empty</h3>
                  <p className="text-slate-500 mt-2 mb-8 text-sm">
                    Explore our Colombo hardware catalog to add laptops, SSDs, networking, or UPS units.
                  </p>
                  <button
                    type="button"
                    onClick={() => goSection('store')}
                    className="bg-blue-600 text-white px-8 py-3.5 rounded-2xl font-bold shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all"
                  >
                    Browse Hardware Store
                  </button>
                </div>
              ) : !isCheckingOut ? (
                <div className="space-y-6">
                  <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-slate-100">
                    {cart.map((item) => (
                      <div
                        key={`${item.id}-${item.selectedVariant ?? ''}`}
                        className="p-5 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 last:border-0"
                      >
                        <div className="flex items-center space-x-4">
                          <img
                            src={item.imageUrl}
                            className="w-20 h-20 object-contain bg-slate-50 p-2 rounded-2xl border border-slate-100 shrink-0"
                            alt={item.name}
                          />
                          <div>
                            <h4 className="font-bold text-base text-slate-900">{item.name}</h4>
                            {item.selectedVariant && (
                              <span className="inline-block text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md mt-1">
                                Option: {item.selectedVariant}
                              </span>
                            )}
                            <p className="text-blue-600 font-bold mt-1">
                              {formatCurrency(item.retailPrice)}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end space-x-5">
                          <div className="flex items-center bg-slate-100 rounded-xl p-1">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.selectedVariant, -1)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg transition-colors"
                            >
                              <i className="fa-solid fa-minus text-xs"></i>
                            </button>
                            <span className="w-10 text-center font-bold text-sm">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.selectedVariant, 1)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg transition-colors"
                            >
                              <i className="fa-solid fa-plus text-xs"></i>
                            </button>
                          </div>
                          <span className="font-extrabold text-sm text-slate-900 w-28 text-right">
                            {formatCurrency(item.retailPrice * item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id, item.selectedVariant)}
                            aria-label="Remove item"
                            className="text-slate-300 hover:text-red-500 transition-colors p-2"
                          >
                            <i className="fa-solid fa-trash-can"></i>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white p-7 rounded-3xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-slate-500 font-medium">Subtotal ({cartItemCount} items)</span>
                      <span className="text-2xl font-extrabold text-slate-900">
                        {formatCurrency(cartTotal)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center mb-6 pb-6 border-b border-slate-100">
                      <span className="text-slate-500 font-medium">Colombo &amp; Islandwide Delivery</span>
                      <span className="text-emerald-600 font-bold uppercase text-xs tracking-wider">
                        FREE (Promotional)
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        type="button"
                        onClick={() => goSection('store')}
                        className="sm:w-1/3 border border-slate-200 text-slate-700 py-4 rounded-2xl font-bold text-sm hover:bg-slate-50 transition-colors"
                      >
                        Continue Shopping
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsCheckingOut(true)}
                        className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-bold text-base shadow-xl shadow-blue-600/20 hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
                      >
                        Proceed to WhatsApp Checkout
                        <i className="fa-solid fa-arrow-right"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                    <h3 className="text-xl font-bold mb-6">Delivery Details</h3>
                    <div className="space-y-5">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                          Full Name / Company
                        </label>
                        <input
                          type="text"
                          placeholder="Your name or company name"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                          value={checkoutData.name}
                          onChange={(e) => setCheckoutData({ ...checkoutData, name: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                          Delivery Address
                        </label>
                        <textarea
                          rows={3}
                          placeholder="No, Street, City"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                          value={checkoutData.address}
                          onChange={(e) =>
                            setCheckoutData({ ...checkoutData, address: e.target.value })
                          }
                        ></textarea>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                          Phone / WhatsApp Number
                        </label>
                        <input
                          type="tel"
                          placeholder="+94 7X XXX XXXX"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                          value={checkoutData.phone}
                          onChange={(e) =>
                            setCheckoutData({ ...checkoutData, phone: e.target.value })
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold mb-6">Payment Method</h3>
                      <div className="space-y-3">
                        {['Cash on Delivery', 'Bank Transfer', 'WhatsApp Payment Slip'].map(
                          (method) => (
                            <button
                              key={method}
                              type="button"
                              onClick={() =>
                                setCheckoutData({ ...checkoutData, paymentMethod: method })
                              }
                              className={`w-full p-4 rounded-2xl text-left border-2 transition-all flex items-center justify-between ${
                                checkoutData.paymentMethod === method
                                  ? 'border-blue-600 bg-blue-50/70'
                                  : 'border-slate-100 hover:border-slate-200'
                              }`}
                            >
                              <span
                                className={`font-bold text-sm ${
                                  checkoutData.paymentMethod === method
                                    ? 'text-blue-700'
                                    : 'text-slate-700'
                                }`}
                              >
                                {method}
                              </span>
                              {checkoutData.paymentMethod === method && (
                                <i className="fa-solid fa-circle-check text-blue-600"></i>
                              )}
                            </button>
                          )
                        )}
                      </div>

                      {checkoutData.paymentMethod === 'Bank Transfer' && (
                        <div className="mt-4 p-4 bg-slate-50 rounded-2xl text-xs space-y-1 text-slate-600 border border-slate-200/80">
                          <p className="font-bold text-slate-800">Corporate Bank Transfer</p>
                          <p>Account details &amp; pro-forma invoice will be confirmed via WhatsApp upon order submission.</p>
                        </div>
                      )}
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-100">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-500">Order Total</span>
                        <span className="font-extrabold text-slate-900">
                          {formatCurrency(cartTotal)}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm mb-6">
                        <span className="text-slate-500">Estimated Delivery</span>
                        <span className="text-blue-600 font-bold">2–3 Working Days</span>
                      </div>
                      <button
                        type="button"
                        onClick={submitOrder}
                        disabled={!checkoutData.name || !checkoutData.address || !checkoutData.phone}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-bold shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <i className="fa-brands fa-whatsapp text-lg"></i>
                        Confirm &amp; Send Order via WhatsApp
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsCheckingOut(false)}
                        className="w-full mt-3 text-slate-400 font-bold text-xs py-2 hover:text-slate-700 transition-colors"
                      >
                        ← Back to Cart
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ================= SERVICES & AMC VIEW ================= */}
        {activeSection === 'services' && (
          <section className="py-16 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mb-14">
                <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  Managed IT &amp; Infrastructure
                </span>
                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-2 mb-4">
                  Expert IT <span className="text-blue-600">Services &amp; AMC</span>
                </h1>
                <p className="text-lg text-slate-600">
                  Beyond hardware procurement, our systems engineers keep your network, cloud, servers, and workstations secure and running 24/7.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-20">
                {SERVICES.map((service) => (
                  <div
                    key={service.id}
                    className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200/80 hover:border-blue-300 hover:shadow-xl transition-all group flex flex-col h-full"
                  >
                    <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <i className={`fa-solid ${service.icon} text-2xl`}></i>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                    <p className="text-sm text-slate-600 mb-6 flex-grow leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {service.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                          <i className="fa-solid fa-check text-blue-600 text-[10px]"></i>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => requestServiceQuote(service.title)}
                      className="w-full py-3 rounded-xl border border-slate-200 hover:border-blue-600 hover:bg-blue-600 hover:text-white text-xs font-bold text-slate-700 transition-all"
                    >
                      Request Service Quote →
                    </button>
                  </div>
                ))}
              </div>

              {/* AMC Tiers */}
              <div className="mb-10 text-center max-w-2xl mx-auto">
                <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  Annual Maintenance Contracts
                </span>
                <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
                  Flexible support plans built for Sri Lankan teams.
                </h2>
              </div>

              <div className="grid md:grid-cols-3 gap-7">
                {AMC_PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    className={`rounded-3xl p-8 flex flex-col justify-between border ${
                      plan.badge
                        ? 'bg-slate-900 text-white border-blue-500 shadow-2xl'
                        : 'bg-white text-slate-900 border-slate-200 shadow-sm'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h3 className="text-xl font-extrabold">{plan.name}</h3>
                        {plan.badge && (
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-600 text-white">
                            {plan.badge}
                          </span>
                        )}
                      </div>
                      <p className={`text-xs mb-4 ${plan.badge ? 'text-slate-300' : 'text-slate-500'}`}>
                        {plan.subtitle}
                      </p>
                      <div
                        className={`text-xs font-mono px-3 py-2 rounded-xl mb-6 ${
                          plan.badge
                            ? 'bg-white/10 text-blue-300'
                            : 'bg-blue-50 text-blue-700'
                        }`}
                      >
                        SLA: {plan.sla}
                      </div>
                      <ul className="space-y-3 mb-8">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-start gap-2.5 text-sm">
                            <i
                              className={`fa-solid fa-circle-check mt-1 text-xs ${
                                plan.badge ? 'text-emerald-400' : 'text-blue-600'
                              }`}
                            ></i>
                            <span className={plan.badge ? 'text-slate-200' : 'text-slate-600'}>
                              {f}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => requestServiceQuote(`${plan.name} Proposal`)}
                      className={`w-full py-3.5 rounded-2xl font-bold text-sm transition-colors ${
                        plan.badge
                          ? 'bg-blue-600 hover:bg-blue-500 text-white'
                          : 'bg-slate-900 hover:bg-slate-800 text-white'
                      }`}
                    >
                      Get Custom AMC Quote
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ================= ABOUT VIEW ================= */}
        {activeSection === 'about' && (
          <section className="bg-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
                <div>
                  <span className="text-blue-600 font-bold uppercase tracking-widest text-xs">
                    Our Journey
                  </span>
                  <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-2 mb-6 leading-tight">
                    Powering Sri Lankan Enterprises Since {COMPANY.founded}.
                  </h1>
                  <p className="text-base md:text-lg text-slate-600 mb-8 leading-relaxed">
                    Established in 2019 in Colombo, Smart Solutions Lanka has evolved from a specialist hardware desk into a full-spectrum IT operations, cloud, security, and procurement partner trusted by corporate groups, hospitality brands, medical institutions, and schools islandwide.
                  </p>

                  <div className="space-y-5 border-l-2 border-blue-100 pl-6">
                    {HISTORY.map((h) => (
                      <div key={h.year} className="relative">
                        <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-blue-600 border-2 border-white"></span>
                        <div className="font-mono text-xs font-bold text-blue-600">{h.year}</div>
                        <h4 className="font-bold text-slate-900">{h.title}</h4>
                        <p className="text-sm text-slate-500 mt-0.5">{h.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <img
                    src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1000"
                    className="rounded-3xl shadow-2xl w-full object-cover aspect-4/3"
                    alt="Smart Solutions Lanka Operations"
                  />
                  <div className="grid grid-cols-3 gap-4">
                    <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 text-center">
                      <div className="text-2xl font-extrabold text-blue-600">2019</div>
                      <div className="text-xs text-slate-500 mt-0.5">Established</div>
                    </div>
                    <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 text-center">
                      <div className="text-2xl font-extrabold text-blue-600">13+</div>
                      <div className="text-xs text-slate-500 mt-0.5">Managed Clients</div>
                    </div>
                    <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 text-center">
                      <div className="text-2xl font-extrabold text-blue-600">640+</div>
                      <div className="text-xs text-slate-500 mt-0.5">Hardware SKUs</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Leadership */}
              <div className="pt-12 border-t border-slate-100">
                <div className="max-w-2xl mb-10">
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                    Leadership
                  </span>
                  <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
                    Executive stewardship &amp; governance.
                  </h2>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {EXECUTIVES.map((exec) => (
                    <div
                      key={exec.name}
                      className="rounded-3xl bg-slate-50 border border-slate-200/80 p-7 flex items-start gap-5"
                    >
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-extrabold text-xl flex items-center justify-center shrink-0 shadow-lg">
                        {exec.initials}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-extrabold text-lg text-slate-900">{exec.name}</h3>
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700">
                            {exec.experience}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-blue-600 mt-0.5">{exec.role}</p>
                        <p className="text-sm text-slate-600 mt-3 leading-relaxed">{exec.bio}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enterprise Clients */}
              <div className="pt-12 border-t border-slate-100">
                <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
                  Selected Enterprise Clients
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                  {TRUSTED_CLIENTS.map((client) => (
                    <div
                      key={client}
                      className="rounded-2xl bg-slate-50 border border-slate-200/70 px-4 py-3.5 text-sm font-semibold text-slate-700"
                    >
                      {client}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= CONTACT VIEW ================= */}
        {activeSection === 'contact' && (
          <section className="py-16 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                    Colombo Support &amp; Sales
                  </span>
                  <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-2 mb-6">
                    Connect <span className="text-blue-600">Now</span>
                  </h1>
                  <p className="text-lg text-slate-600 mb-10">
                    Reach our Colombo engineering and hardware sales desk for quotations, corporate AMCs, or urgent IT support.
                  </p>

                  <div className="space-y-5">
                    {[
                      {
                        icon: 'fa-location-dot',
                        title: 'Colombo Hub',
                        text: COMPANY.address,
                      },
                      {
                        icon: 'fa-phone',
                        title: 'Office Hotline',
                        text: COMPANY.hotline,
                        href: `tel:${COMPANY.hotline.replace(/\s+/g, '')}`,
                      },
                      {
                        icon: 'fa-brands fa-whatsapp',
                        title: 'WhatsApp Sales & Quick Quotes',
                        text: COMPANY.whatsappDisplay,
                        href: `https://wa.me/${COMPANY.whatsappNumber}`,
                        isBrand: true,
                      },
                      {
                        icon: 'fa-envelope',
                        title: 'Corporate Email',
                        text: COMPANY.email,
                        href: `mailto:${COMPANY.email}`,
                      },
                      {
                        icon: 'fa-clock',
                        title: 'Operating Hours',
                        text: COMPANY.hours,
                      },
                    ].map((row) => (
                      <div key={row.title} className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-white rounded-2xl shadow-xs border border-slate-200/80 flex items-center justify-center text-blue-600 shrink-0">
                          <i className={`${row.isBrand ? row.icon : `fa-solid ${row.icon}`} text-lg`}></i>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">{row.title}</h4>
                          {row.href ? (
                            <a
                              href={row.href}
                              target={row.href.startsWith('http') ? '_blank' : undefined}
                              rel={row.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                              className="text-sm text-blue-600 hover:underline font-medium"
                            >
                              {row.text}
                            </a>
                          ) : (
                            <p className="text-sm text-slate-600">{row.text}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-slate-100">
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-2">Send an Inquiry</h3>
                  <p className="text-sm text-slate-500 mb-6">
                    Submitting opens a pre-formatted WhatsApp message straight to our Colombo sales &amp; technical desk.
                  </p>

                  {inquirySent && (
                    <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
                      <i className="fa-solid fa-circle-check text-emerald-600 mr-2"></i>
                      Inquiry prepared in WhatsApp! Our team will respond shortly.
                    </div>
                  )}

                  <form className="space-y-4" onSubmit={submitInquiry}>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        value={inquiry.name}
                        onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                        placeholder="Your Name / Company *"
                      />
                      <input
                        type="tel"
                        value={inquiry.phone}
                        onChange={(e) => setInquiry({ ...inquiry, phone: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                        placeholder="Phone / WhatsApp"
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <input
                        type="email"
                        required
                        value={inquiry.email}
                        onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                        placeholder="Email Address *"
                      />
                      <select
                        value={inquiry.topic}
                        onChange={(e) => setInquiry({ ...inquiry, topic: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-700 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      >
                        <option>Hardware Procurement</option>
                        <option>Enterprise AMC Proposal</option>
                        <option>Networking &amp; Firewall Setup</option>
                        <option>Laptop Repair / Upgrade</option>
                        <option>Data Recovery</option>
                      </select>
                    </div>
                    <textarea
                      rows={4}
                      required
                      value={inquiry.message}
                      onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      placeholder="Tell us what equipment, quantity, or IT support you need..."
                    ></textarea>
                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
                    >
                      <i className="fa-brands fa-whatsapp text-lg"></i>
                      Send Inquiry via WhatsApp
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer setActiveSection={setActiveSection} />

      {/* Product Detail Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
        formatCurrency={formatCurrency}
      />

      {/* Floating WhatsApp CTA */}
      <a
        href={`https://wa.me/${COMPANY.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Smart Solutions Lanka on WhatsApp"
        className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-transform group"
      >
        <i className="fa-brands fa-whatsapp text-3xl"></i>
        <span className="absolute right-16 bg-slate-900 text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Chat with Sales
        </span>
      </a>
    </div>
  );
};

export default App;
