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

// ─── Hero slides — rock-solid flex/grid layout (visible on mobile & desktop) ──
interface HeroSlide {
  eyebrow: string;
  headline: string;
  sub: string;
  ctaLabel: string;
  ctaTo: string;
  ctaSecLabel: string;
  ctaSecTo: string;
  bg: string;
  accentColor: string;
  theme: 'light' | 'dark';
  images: { src: string; alt: string; className?: string }[];
  blendMultiply?: boolean;
}

const heroSlides: HeroSlide[] = [
  {
    eyebrow: 'Apple 2026 Lineup',
    headline: 'iPhone 18 Pro, Pro Max & Duo.',
    sub: 'A20 Pro chip. Variable aperture camera. Apple\'s first foldable — all brand new.',
    ctaLabel: 'Shop iPhone 18',
    ctaTo: '/products?category=Phones&brand=Apple',
    ctaSecLabel: 'Compare Models',
    ctaSecTo: '/compare',
    bg: '#f5f5f7',
    accentColor: '#6b1e2f',
    theme: 'light',
    images: [
      { src: '/images/apple-pdp/iphone-18-pro-max-burgundy.jpg', alt: 'iPhone 18 Pro Max Burgundy', className: 'w-[30%] max-w-[200px] md:max-w-[240px] z-20' },
      { src: '/images/apple-pdp/iphone-duo-nightsky.jpg',        alt: 'iPhone Duo Foldable',        className: 'w-[38%] max-w-[260px] md:max-w-[300px] z-30' },
      { src: '/images/apple-pdp/iphone-18-pro-glacier.jpg',      alt: 'iPhone 18 Pro Glacier',      className: 'w-[28%] max-w-[185px] md:max-w-[220px] z-20' },
    ],
  },
  {
    eyebrow: 'Samsung Flagship',
    headline: 'Galaxy S26 Series.',
    sub: 'Next-gen Galaxy AI. Titanium precision. S Pen built in.',
    ctaLabel: 'Shop Samsung',
    ctaTo: '/products?category=Phones&brand=Samsung',
    ctaSecLabel: 'Sell or Swap',
    ctaSecTo: '/sell',
    bg: 'linear-gradient(135deg, #060d1f 0%, #0f1f4a 52%, #1a3dc4 100%)',
    accentColor: '#f5a623',
    theme: 'dark',
    images: [
      { src: '/images/hero/galaxy-s26-ultra.png', alt: 'Samsung Galaxy S26 Ultra', className: 'max-h-[260px] md:max-h-[430px] w-auto' },
    ],
  },
  {
    eyebrow: 'Signature Sound',
    headline: 'JBL PartyBox 310.',
    sub: '240W RMS power. Dynamic light show. 18 hours of pure portable sound.',
    ctaLabel: 'Shop JBL Audio',
    ctaTo: '/product/jbl-partybox-310',
    ctaSecLabel: 'All Speakers',
    ctaSecTo: '/products?category=Audio',
    bg: 'linear-gradient(135deg, #f7f7f9 0%, #ffffff 55%, #fff0e5 100%)',
    accentColor: '#f96900',
    theme: 'light',
    blendMultiply: true,
    images: [
      { src: '/images/apple-pdp/jbl-partybox-310.png', alt: 'JBL PartyBox 310 Speaker', className: 'max-h-[260px] md:max-h-[430px] w-auto' },
    ],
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
    image: '/images/apple-pdp/iphone-18-pro-max-burgundy.jpg',
    bg: '#1d1d1f',
    textColor: '#f5f5f7',
    to: '/product/iphone-18-pro-max',
  },
  {
    brand: 'Apple',
    title: 'iPhone 18 Pro',
    sub: 'Compact. Powerful. Pro.',
    image: '/images/apple-pdp/iphone-18-pro-glacier.jpg',
    bg: '#1a2d3d',
    textColor: '#f5f5f7',
    to: '/product/iphone-18-pro',
  },
  {
    brand: 'Apple',
    title: 'iPhone Duo',
    sub: 'Apple\'s first foldable. Titanium. 7.6-inch inner screen.',
    image: '/images/apple-pdp/iphone-duo-nightsky.jpg',
    bg: '#0d1a2e',
    textColor: '#f5f5f7',
    to: '/product/iphone-duo',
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
    to: '/product/samsung-s26-ultra',
  },
  {
    brand: 'Apple',
    title: 'iPhone 17 Pro Max',
    sub: 'Cosmic Orange. A19 Pro power.',
    image: '/images/apple-pdp/iphone-17-pro-max-orange.jpg',
    bg: '#2c1810',
    textColor: '#ffffff',
    to: '/product/iphone-17-pro-max',
  },
  {
    brand: 'JBL',
    title: 'JBL PartyBox 310',
    sub: '240W sound. Feel every beat.',
    image: '/images/apple-pdp/jbl-partybox-310.png',
    bg: '#f96900',
    textColor: '#ffffff',
    to: '/product/jbl-partybox-310',
  },
  {
    brand: 'Apple',
    title: 'MacBook Pro M3 Max',
    sub: 'Built for what\'s next.',
    image: '/images/apple-pdp/mbp16-spaceblack.jpg',
    bg: '#1d1d1f',
    textColor: '#f5f5f7',
    to: '/product/macbook-m3-max',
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
        {/* ── HERO: Responsive Flex/Grid Showcase Carousel ─────────────────── */}
        <section
          className="relative w-full overflow-hidden transition-colors duration-500"
          style={{ background: slide.bg }}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-14 pt-8 pb-16 md:py-16 lg:py-20 min-h-[540px] md:min-h-[560px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={heroIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
              >
                {/* Product Visual — shown first on mobile, right side on desktop */}
                <div className="order-1 lg:order-2 lg:col-span-7 flex items-center justify-center gap-2 sm:gap-4 min-h-[220px] sm:min-h-[280px] md:min-h-[380px] px-2">
                  {slide.images.map((img, i) => (
                    <img
                      key={`${heroIndex}-${i}`}
                      src={img.src}
                      alt={img.alt}
                      className={`object-contain select-none ${
                        slide.blendMultiply ? 'mix-blend-multiply' : ''
                      } ${img.className || 'max-h-[280px] md:max-h-[420px] w-auto'}`}
                      style={
                        slide.theme === 'dark'
                          ? { filter: 'drop-shadow(0 24px 48px rgba(0,0,0,0.55))' }
                          : undefined
                      }
                    />
                  ))}
                </div>

                {/* Copy & CTAs — cleanly below image on mobile, left side on desktop */}
                <div className="order-2 lg:order-1 lg:col-span-5 text-center lg:text-left">
                  <p
                    className={`text-xs font-extrabold uppercase tracking-[0.18em] mb-3 ${
                      slide.theme === 'light' ? 'text-gray-500' : 'text-white/70'
                    }`}
                  >
                    {slide.eyebrow}
                  </p>
                  <h1
                    className={`text-3xl sm:text-5xl lg:text-6xl font-black leading-[1.06] mb-4 tracking-tight ${
                      slide.theme === 'light' ? 'text-[#111111]' : 'text-white'
                    }`}
                    style={slide.theme === 'dark' ? { textShadow: '0 2px 24px rgba(0,0,0,0.4)' } : undefined}
                  >
                    {slide.headline}
                  </h1>
                  <p
                    className={`text-sm sm:text-base md:text-lg mb-7 leading-relaxed max-w-md mx-auto lg:mx-0 ${
                      slide.theme === 'light' ? 'text-gray-600' : 'text-white/80'
                    }`}
                  >
                    {slide.sub}
                  </p>
                  <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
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
              </motion.div>
            </AnimatePresence>
          </div>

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
            className={`absolute left-2 md:left-5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center transition-all backdrop-blur-sm ${
              slide.theme === 'light'
                ? 'bg-white/85 border border-black/10 text-[#111111] hover:bg-white shadow-sm'
                : 'bg-black/30 border border-white/20 text-white hover:bg-black/50'
            }`}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            aria-label="Next slide"
            onClick={() => { nextHero(); resetHeroTimer(); }}
            className={`absolute right-2 md:right-5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center transition-all backdrop-blur-sm ${
              slide.theme === 'light'
                ? 'bg-white/85 border border-black/10 text-[#111111] hover:bg-white shadow-sm'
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