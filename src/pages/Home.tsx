import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Smartphone, Laptop, Gamepad2, Watch, Headphones, Monitor, Zap, ShieldCheck, RefreshCw, ChevronLeft, ChevronRight, Truck} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import { ALL_PRODUCTS } from '../data/products';

// Each category card now maps to the exact URL that filters products correctly
const categories = [
  { name: 'iPhones',  to: '/products?category=Phones&brand=Apple', icon: Smartphone, color: 'bg-blue-500' },
  { name: 'Android',  to: '/products?category=Phones',             icon: Smartphone, color: 'bg-green-600' },
  { name: 'Laptops',  to: '/products?category=Laptops',            icon: Laptop,     color: 'bg-purple-500' },
  { name: 'Gaming',   to: '/products?category=Gaming',             icon: Gamepad2,   color: 'bg-red-500' },
  { name: 'Watches',  to: '/products?category=Watches',            icon: Watch,      color: 'bg-orange-500' },
  { name: 'Audio',    to: '/products?category=Audio',              icon: Headphones, color: 'bg-green-500' },
  { name: 'Monitors', to: '/products?category=Monitors',           icon: Monitor,    color: 'bg-cyan-500' },
  { name: 'Power',    to: '/products?category=Power',              icon: Zap,        color: 'bg-yellow-500' },
];

const brands = [
  'Apple', 'Samsung', 'Google', 'Xiaomi', 'Infinix', 'Tecno', 'Redmi',
  'MSI', 'ASUS', 'HP', 'Dell', 'JBL', 'Lenovo', 'PlayStation', 'Harman Kardon',
  'EcoFlow', 'Anker', 'Baseus', 'Itel',
];

// ─── Hero slides — full-bleed responsive banners (desktop + mobile) ──────────
interface HeroSlide {
  headline: string;
  sub: string;
  ctaLabel: string;
  ctaTo: string;
  ctaSecLabel: string;
  ctaSecTo: string;
  bg: string;
  accentColor: string;
  glow: string;
  theme: 'light' | 'dark';
  layout: 'fullbleed' | 'split';
  desktopImage: string;
  mobileImage?: string;
  phoneAlt: string;
  blendMultiply?: boolean;
}

const heroSlides: HeroSlide[] = [
  {
    headline: 'iPhone 18 Pro & Pro Max',
    sub: 'A20 Pro chip. Variable aperture camera. Built for what\'s next.',
    ctaLabel: 'Shop iPhone 18',
    ctaTo: '/products?category=Phones&brand=Apple',
    ctaSecLabel: 'Compare Models',
    ctaSecTo: '/compare',
    bg: '#f5f5f7',
    accentColor: '#6b1e2f',
    glow: 'radial-gradient(ellipse at 50% 45%, rgba(107,30,47,0.08) 0%, transparent 65%)',
    theme: 'light',
    layout: 'fullbleed',
    desktopImage: '/images/hero/iphone-18-pro-desktop.jpg',
    mobileImage: '/images/hero/iphone-18-pro-mobile.jpg',
    phoneAlt: 'iPhone 18 Pro Burgundy',
  },
  {
    headline: 'Meet iPhone Duo.',
    sub: 'Apple\'s first foldable. 7.6″ inner display. Grade 5 titanium.',
    ctaLabel: 'Explore iPhone Duo',
    ctaTo: '/product/iphone-duo',
    ctaSecLabel: 'Shop All Apple',
    ctaSecTo: '/products?category=Phones&brand=Apple',
    bg: '#f5f5f7',
    accentColor: '#1a3dc4',
    glow: 'radial-gradient(ellipse at 70% 50%, rgba(26,61,196,0.08) 0%, transparent 65%)',
    theme: 'light',
    layout: 'fullbleed',
    desktopImage: '/images/hero/iphone-duo-desktop.jpg',
    mobileImage: '/images/hero/iphone-duo-mobile.jpg',
    phoneAlt: 'iPhone Duo Foldable',
  },
  {
    headline: 'Galaxy S26 Series.',
    sub: 'Next-gen Galaxy AI. Titanium precision. S Pen built in.',
    ctaLabel: 'Shop Samsung',
    ctaTo: '/products?category=Phones&brand=Samsung',
    ctaSecLabel: 'Sell or Swap',
    ctaSecTo: '/sell',
    bg: 'linear-gradient(135deg, #060d1f 0%, #0f1f4a 50%, #1a3dc4 100%)',
    accentColor: '#f5a623',
    glow: 'radial-gradient(ellipse at 72% 45%, rgba(99,149,255,0.38) 0%, transparent 60%)',
    theme: 'dark',
    layout: 'split',
    desktopImage: '/images/hero/galaxy-s26-ultra.png',
    phoneAlt: 'Samsung Galaxy S26 Ultra',
  },
  {
    headline: 'JBL PartyBox 310.',
    sub: '240W RMS power. Dynamic light show. 18 hours of pure sound.',
    ctaLabel: 'Shop JBL Audio',
    ctaTo: '/product/jbl-partybox-310',
    ctaSecLabel: 'All Speakers',
    ctaSecTo: '/products?category=Audio',
    bg: 'linear-gradient(135deg, #f7f7f9 0%, #ffffff 55%, #fff0e5 100%)',
    accentColor: '#f96900',
    glow: 'radial-gradient(ellipse at 72% 50%, rgba(249,105,0,0.16) 0%, transparent 62%)',
    theme: 'light',
    layout: 'split',
    desktopImage: '/images/apple-pdp/jbl-partybox-310.png',
    phoneAlt: 'JBL PartyBox 310 Speaker',
    blendMultiply: true,
  },
];

// ─── Feed Carousel brand banners ────────────────────────────────────────────
// Official or high-quality brand promotional images — the same style
// Revenes uses for their "Feed Carousel" section.
const feedBanners = [
  {
    brand: 'Apple',
    title: 'iPhone 18 Pro Max',
    sub: 'A20 Pro. Variable aperture. 3 000 nits.',
    image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-18-pro-finish-select-202609-6-9inch-black?wid=600&hei=400&fmt=jpeg&qlt=90',
    bg: '#1d1d1f',
    textColor: '#f5f5f7',
    to: '/products?category=Phones&brand=Apple',
  },
  {
    brand: 'Apple',
    title: 'iPhone 18 Pro',
    sub: 'Compact. Powerful. Pro.',
    image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-18-pro-finish-select-202609-6-3inch-glacier?wid=600&hei=400&fmt=jpeg&qlt=90',
    bg: '#1a2d3d',
    textColor: '#f5f5f7',
    to: '/products?category=Phones&brand=Apple',
  },
  {
    brand: 'Apple',
    title: 'iPhone Duo',
    sub: 'Apple\'s first foldable. Titanium. 7.6-inch inner screen.',
    image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-duo-finish-select-202610-7-6inch-nightsky?wid=600&hei=400&fmt=jpeg&qlt=90',
    bg: '#0d1a2e',
    textColor: '#f5f5f7',
    to: '/products?category=Phones&brand=Apple',
  },
  {
    brand: 'Google',
    title: 'Pixel 11 Pro',
    sub: 'Tensor G5. The smartest Pixel yet.',
    image: 'https://images.unsplash.com/photo-1574944985070-8f3ebacd55a2?auto=format&fit=crop&q=90&w=600&h=400',
    bg: '#174ea6',
    textColor: '#ffffff',
    to: '/products?category=Phones&brand=Google',
  },
  {
    brand: 'Samsung',
    title: 'Galaxy S26 Ultra',
    sub: 'Intelligence. Redefined for 2026.',
    image: '/images/hero/galaxy-s26-ultra.png',
    bg: '#1a2342',
    textColor: '#ffffff',
    to: '/products?category=Phones&brand=Samsung',
  },
  {
    brand: 'Samsung',
    title: 'Galaxy Z Flip 7',
    sub: 'Flip into something new.',
    image: 'https://images.samsung.com/is/image/samsung/p6pim/uk/2507/gallery/uk-galaxy-z-flip7-sm-f741bzkgeub-thumb-540218610?wid=600&hei=400&fmt=jpeg&qlt=90',
    bg: '#2d1b4e',
    textColor: '#ffffff',
    to: '/products?category=Phones&brand=Samsung',
  },
  {
    brand: 'JBL',
    title: 'Premium Audio',
    sub: 'Feel every beat.',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=90&w=600&h=400',
    bg: '#f96900',
    textColor: '#ffffff',
    to: '/products?category=Audio',
  },
  {
    brand: 'Apple',
    title: 'MacBook Pro M4',
    sub: 'Built for what\'s next.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=90&w=600&h=400',
    bg: '#1d1d1f',
    textColor: '#f5f5f7',
    to: '/products?category=Laptops&brand=Apple',
  },
];

const trustBadges = [
  { icon: Truck, label: 'Same-Day Delivery', sub: 'Within Lagos on orders before 2PM' },
  { icon: RefreshCw, label: 'Easy Returns', sub: '7-day hassle-free return guarantee' },
  { icon: ShieldCheck, label: 'Verified Quality', sub: '50-point inspection on every item' },
  { icon: Zap, label: '24/7 Support', sub: 'Chat, call or WhatsApp us anytime' },
];



export default function Home() {
  const [recentlyViewed, setRecentlyViewed] = useState<typeof ALL_PRODUCTS>([]);
  const [heroIndex, setHeroIndex] = useState(0);
  const [newStartIdx, setNewStartIdx] = useState(0);
  const [popStartIdx, setPopStartIdx] = useState(0);
  const heroIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const feedRef = useRef<HTMLDivElement>(null);

  const newArrivals = ALL_PRODUCTS.filter(p => p.condition === 'New').slice(0, 8);

  // 'Popular on Gabby's' — pin the latest flagship heroes first (iPhone 18 Pro Max, 18 Pro, Duo,
  // Pixel 11 Pro, S26 Ultra), then fill with highest-priced in-stock items.
  const PINNED_IDS = [
    'iphone-18-pro-max', 'iphone-18-pro', 'iphone-duo',
    'pixel-11-pro', 'pixel-11',
    'samsung-s26-ultra', 'samsung-s26-plus',
  ];
  const pinned = PINNED_IDS
    .map(id => ALL_PRODUCTS.find(p => p.id === id))
    .filter(Boolean) as typeof ALL_PRODUCTS;
  const rest = [...ALL_PRODUCTS]
    .filter(p => !PINNED_IDS.includes(p.id))
    .sort((a, b) => {
      const aPrice = a.storageVariants[0]?.price ?? 0;
      const bPrice = b.storageVariants[0]?.price ?? 0;
      return bPrice - aPrice;
    });
  const popularItems = [...pinned, ...rest].slice(0, 8);
  const CARDS_PER_VIEW = 4;

  const nextHero = () => setHeroIndex(i => (i + 1) % heroSlides.length);
  const prevHero = () => setHeroIndex(i => (i - 1 + heroSlides.length) % heroSlides.length);

  useEffect(() => {
    heroIntervalRef.current = setInterval(nextHero, 6000);
    return () => { if (heroIntervalRef.current) clearInterval(heroIntervalRef.current); };
  }, []);

  const resetHeroTimer = () => {
    if (heroIntervalRef.current) clearInterval(heroIntervalRef.current);
    heroIntervalRef.current = setInterval(nextHero, 6000);
  };

  useEffect(() => {
    const ids: string[] = JSON.parse(localStorage.getItem('gg_recently_viewed') || '[]');
    const products = ids
      .map(id => ALL_PRODUCTS.find(p => p.id === id))
      .filter(Boolean)
      .slice(0, 4) as typeof ALL_PRODUCTS;
    setRecentlyViewed(products);
  }, []);

  const scrollFeed = (dir: 'left' | 'right') => {
    if (feedRef.current) {
      feedRef.current.scrollBy({ left: dir === 'right' ? 340 : -340, behavior: 'smooth' });
    }
  };

  const slide = heroSlides[heroIndex];
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <SEO
        title="Home"
        description="Gabby's Gadget — Nigeria's best place to buy, sell and swap premium smartphones, laptops, gaming gear and accessories. Fast delivery within Lagos."
      />

      <main>
        {/* ── HERO: Responsive Full-Bleed & Split Showcase Carousel ─────────── */}
        <section className="relative w-full overflow-hidden min-h-[560px] h-[82vh] max-h-[780px] md:h-[86vh]">
          <AnimatePresence mode="wait">
            <motion.div
              key={heroIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: 'easeInOut' }}
              className="absolute inset-0"
              style={{ background: slide.bg }}
            >
              {/* Decorative radial glow */}
              <div className="absolute inset-0" style={{ background: slide.glow }} />

              {/* Full-bleed desktop/mobile banner imagery */}
              {slide.layout === 'fullbleed' && (
                <picture className="absolute inset-0 w-full h-full">
                  {slide.mobileImage && (
                    <source media="(max-width: 767px)" srcSet={slide.mobileImage} />
                  )}
                  <img
                    src={slide.desktopImage}
                    alt={slide.phoneAlt}
                    className="w-full h-full object-contain object-top md:object-center pt-4 pb-44 md:pt-0 md:pb-24"
                  />
                </picture>
              )}

              {/* Bottom fade for clean contrast behind copy */}
              <div
                className="absolute bottom-0 inset-x-0 h-56 md:h-44 pointer-events-none"
                style={{
                  background: slide.theme === 'light'
                    ? 'linear-gradient(to top, rgba(245,245,247,0.96) 35%, rgba(245,245,247,0) 100%)'
                    : 'linear-gradient(to top, rgba(6,13,31,0.75) 20%, rgba(6,13,31,0) 100%)',
                }}
              />
            </motion.div>
          </AnimatePresence>

          {/* Split-layout product cutout — visible on BOTH mobile & desktop */}
          <AnimatePresence mode="wait">
            {slide.layout === 'split' && (
              <motion.div
                key={`split-${heroIndex}`}
                initial={{ opacity: 0, x: 40, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 24, scale: 0.96 }}
                transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
                className="absolute inset-x-0 top-6 h-[48%] md:inset-x-auto md:left-auto md:right-[4%] md:top-1/2 md:-translate-y-1/2 md:w-[46%] md:h-[80%] z-10 flex items-center justify-center pointer-events-none px-6"
              >
                <img
                  src={slide.desktopImage}
                  alt={slide.phoneAlt}
                  className={`max-h-full max-w-full w-auto object-contain ${
                    slide.blendMultiply ? 'mix-blend-multiply' : ''
                  }`}
                  style={{
                    filter: slide.theme === 'dark'
                      ? 'drop-shadow(0 28px 54px rgba(0,0,0,0.55))'
                      : 'drop-shadow(0 24px 40px rgba(0,0,0,0.12))',
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Text overlay — bottom-left anchored, adapts contrast to light/dark slide */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${heroIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="absolute inset-0 flex items-end pb-14 md:pb-20 z-20 pointer-events-none"
            >
              <div className="max-w-7xl mx-auto px-6 md:px-14 w-full">
                <div className="max-w-xl pointer-events-auto">
                  <h1
                    className={`text-3xl sm:text-5xl md:text-6xl font-black leading-[1.06] mb-3 tracking-tight ${
                      slide.theme === 'light' ? 'text-[#111111]' : 'text-white'
                    }`}
                    style={slide.theme === 'dark' ? { textShadow: '0 2px 24px rgba(0,0,0,0.45)' } : undefined}
                  >
                    {slide.headline}
                  </h1>

                  <p
                    className={`text-sm sm:text-base md:text-lg mb-6 leading-relaxed max-w-md ${
                      slide.theme === 'light' ? 'text-gray-600' : 'text-white/80'
                    }`}
                  >
                    {slide.sub}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <Link
                      to={slide.ctaTo}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white text-sm transition-all hover:scale-105 hover:opacity-90 shadow-lg"
                      style={{ background: slide.accentColor }}
                    >
                      {slide.ctaLabel} <ArrowRight size={16} />
                    </Link>
                    <Link
                      to={slide.ctaSecTo}
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all ${
                        slide.theme === 'light'
                          ? 'text-[#111111] bg-black/5 border border-black/15 hover:bg-black/10'
                          : 'text-white bg-white/10 border border-white/25 backdrop-blur-sm hover:bg-white/20'
                      }`}
                    >
                      {slide.ctaSecLabel}
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide indicators — bottom centre */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-30">
            {heroSlides.map((s, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}: ${s.headline}`}
                onClick={() => { setHeroIndex(i); resetHeroTimer(); }}
                className={`rounded-full transition-all duration-300 ${
                  i === heroIndex
                    ? slide.theme === 'light' ? 'w-9 h-[4px] bg-black' : 'w-9 h-[4px] bg-white'
                    : slide.theme === 'light' ? 'w-2 h-[4px] bg-black/25 hover:bg-black/50' : 'w-2 h-[4px] bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          {/* Arrow navigation */}
          <button
            aria-label="Previous slide"
            onClick={() => { prevHero(); resetHeroTimer(); }}
            className={`absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center transition-all backdrop-blur-sm ${
              slide.theme === 'light'
                ? 'bg-white/80 border border-black/10 text-[#111111] hover:bg-white shadow-sm'
                : 'bg-black/30 border border-white/20 text-white hover:bg-black/50'
            }`}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            aria-label="Next slide"
            onClick={() => { nextHero(); resetHeroTimer(); }}
            className={`absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center transition-all backdrop-blur-sm ${
              slide.theme === 'light'
                ? 'bg-white/80 border border-black/10 text-[#111111] hover:bg-white shadow-sm'
                : 'bg-black/30 border border-white/20 text-white hover:bg-black/50'
            }`}
          >
            <ChevronRight size={20} />
          </button>
        </section>

        {/* Trust Badge Strip — immediately below hero */}
        <section className="py-6 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {trustBadges.map((badge) => (
                <div key={badge.label} className="flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-full bg-[#1a3dc4]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#1a3dc4]/20 transition-colors">
                    <badge.icon size={20} className="text-[#1a3dc4]" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{badge.label}</p>
                    <p className="text-[11px] text-muted-foreground leading-tight">{badge.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Brand Strip */}
        <section className="py-10 bg-white border-y border-primary/5 overflow-hidden">
          <div className="overflow-hidden">
            <div className="flex animate-marquee gap-16 items-center whitespace-nowrap">
              {[...brands, ...brands].map((brand, i) => (
                <span key={i} className="inline-block mx-8 text-2xl font-black text-gray-200 uppercase tracking-tighter hover:text-[#1a3dc4] transition-colors cursor-default">
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-black text-foreground mb-4">Browse Categories</h2>
                <p className="text-muted-foreground">Find exactly what you're looking for</p>
              </div>
              <Link to="/products" className="text-[#1a3dc4] font-bold flex items-center gap-2 hover:gap-3 transition-all">
                View All <ArrowRight size={20} />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8 gap-4">
              {categories.map((cat) => (
                <Link to={cat.to} key={cat.name}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-white p-6 rounded-2xl border border-primary/5 shadow-sm hover:shadow-md transition-all text-center group cursor-pointer"
                  >
                  <div className={`w-14 h-14 mx-auto rounded-2xl ${cat.color} bg-opacity-10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <cat.icon className={`text-${cat.color.split('-')[1]}-600`} size={28} />
                  </div>
                  <h3 className="font-bold text-foreground text-sm">{cat.name}</h3>
                </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* New Arrivals — Horizontal Carousel */}
        <section className="py-16 bg-gray-50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl font-black text-foreground mb-1">New on Gabby's Gadget.</h2>
                <p className="text-muted-foreground text-sm">Fresh stock, just arrived</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setNewStartIdx(i => Math.max(0, i - 1))}
                  disabled={newStartIdx === 0}
                  className="w-9 h-9 rounded-full border border-primary/20 flex items-center justify-center hover:bg-[#1a3dc4] hover:text-white hover:border-[#1a3dc4] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => setNewStartIdx(i => Math.min(newArrivals.length - CARDS_PER_VIEW, i + 1))}
                  disabled={newStartIdx >= newArrivals.length - CARDS_PER_VIEW}
                  className="w-9 h-9 rounded-full border border-primary/20 flex items-center justify-center hover:bg-[#1a3dc4] hover:text-white hover:border-[#1a3dc4] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronRight size={18} />
                </button>
                <Link to="/products" className="text-sm font-bold text-[#1a3dc4] hover:underline flex items-center gap-1">
                  View All <ArrowRight size={14} />
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {newArrivals.slice(newStartIdx, newStartIdx + CARDS_PER_VIEW).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* ══ FEED CAROUSEL ══════════════════════════════════════════════════════════
            Horizontal scrolling brand promotional banners — like Revenes.
            Each banner is a rich brand marketing card with image, brand name,
            headline and CTA. Invites discovery across brands.
        ═══════════════════════════════════════════════════════════════════════════ */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            {/* Section heading */}
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-3xl font-black text-foreground">
                  <span className="text-[#f5a623]">Feed</span>{' '}
                  <span className="text-foreground">Carousel.</span>
                </h2>
                <p className="text-muted-foreground text-sm mt-1">Here are the latest and trending consumer tech brands.</p>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <button
                  onClick={() => scrollFeed('left')}
                  className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#1a3dc4] hover:text-[#1a3dc4] transition-all"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => scrollFeed('right')}
                  className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#1a3dc4] hover:text-[#1a3dc4] transition-all"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* Scrollable banner row */}
            <div
              ref={feedRef}
              className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {feedBanners.map((banner, idx) => (
                <Link
                  key={idx}
                  to={banner.to}
                  className="flex-none snap-start group"
                  style={{ width: 300, minWidth: 300 }}
                >
                  <div
                    className="relative overflow-hidden rounded-2xl h-[200px] shadow-md hover:shadow-xl transition-all duration-300 group-hover:scale-[1.02]"
                    style={{ background: banner.bg }}
                  >
                    {/* Background image */}
                    <img
                      src={banner.image}
                      alt={banner.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-70 transition-opacity duration-300"
                      onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0'; }}
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    {/* Content */}
                    <div className="absolute inset-0 p-5 flex flex-col justify-between">
                      {/* Brand label top-right */}
                      <div className="self-end">
                        <span
                          className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full"
                          style={{ background: 'rgba(255,255,255,0.15)', color: banner.textColor, backdropFilter: 'blur(4px)' }}
                        >
                          {banner.brand}
                        </span>
                      </div>

                      {/* Title & sub at bottom */}
                      <div>
                        <h3
                          className="text-base font-black leading-tight mb-0.5"
                          style={{ color: banner.textColor }}
                        >
                          {banner.title}
                        </h3>
                        <p
                          className="text-xs mb-3 opacity-80"
                          style={{ color: banner.textColor }}
                        >
                          {banner.sub}
                        </p>
                        <span
                          className="inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1.5 rounded-full transition-all group-hover:gap-2"
                          style={{ background: 'rgba(255,255,255,0.18)', color: banner.textColor, backdropFilter: 'blur(4px)' }}
                        >
                          Shop Now <ArrowRight size={11} />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Items — Horizontal Carousel */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl font-black text-foreground mb-1">Popular on Gabby's Gadget.</h2>
                <p className="text-muted-foreground text-sm">iPhone 18 Pro, 18 Pro Max, iPhone Duo &amp; customer favourites</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setPopStartIdx(i => Math.max(0, i - 1))}
                  disabled={popStartIdx === 0}
                  className="w-9 h-9 rounded-full border border-primary/20 flex items-center justify-center hover:bg-[#1a3dc4] hover:text-white hover:border-[#1a3dc4] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => setPopStartIdx(i => Math.min(popularItems.length - CARDS_PER_VIEW, i + 1))}
                  disabled={popStartIdx >= popularItems.length - CARDS_PER_VIEW}
                  className="w-9 h-9 rounded-full border border-primary/20 flex items-center justify-center hover:bg-[#1a3dc4] hover:text-white hover:border-[#1a3dc4] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronRight size={18} />
                </button>
                <Link to="/products" className="text-sm font-bold text-[#1a3dc4] hover:underline flex items-center gap-1">
                  View All <ArrowRight size={14} />
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {popularItems.slice(popStartIdx, popStartIdx + CARDS_PER_VIEW).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 bg-[#1a3dc4] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[#f5a623] skew-x-12 translate-x-1/2 opacity-10" />
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center">
                  <ShieldCheck size={32} className="text-[#f5a623]" />
                </div>
                <h3 className="text-xl font-bold">Verified Quality</h3>
                <p className="text-white/70">Every gadget undergoes a rigorous 50-point inspection before it hits our shelves.</p>
              </div>
              <div className="space-y-4">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center">
                  <RefreshCw size={32} className="text-[#f5a623]" />
                </div>
                <h3 className="text-xl font-bold">Easy Swaps</h3>
                <p className="text-white/70">Bring your old device and upgrade to the latest tech instantly with our fair valuation.</p>
              </div>
              <div className="space-y-4">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center">
                  <Zap size={32} className="text-[#f5a623]" />
                </div>
                <h3 className="text-xl font-bold">Fast Delivery</h3>
                <p className="text-white/70">Same-day delivery within Lagos and 48-hour nationwide shipping across Nigeria.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Recently Viewed */}
        {recentlyViewed.length > 0 && (
          <section className="py-16 max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black text-foreground">Recently Viewed</h2>
              <Link to="/products" className="text-sm text-[#1a3dc4] font-bold hover:underline">See all</Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {recentlyViewed.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}