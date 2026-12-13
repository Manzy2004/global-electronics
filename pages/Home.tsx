import React, { useEffect, useRef, useState } from 'react';
import { PRODUCTS, SERVICE_CATALOG, BUSINESS, buildWhatsAppLink, formatPrice } from '../constants';
import { RequestReport } from '../types';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import ServiceCard from '../components/ServiceCard';
import {
  ArrowRight,
  ArrowUpRight,
  Building,
  CheckCircle,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Thermometer,
  WhatsApp,
  Wrench
} from '../components/Icons';

type TabType = 'home' | 'shop' | 'services' | 'checkout' | 'dashboard';

interface HomeProps {
  onNavigate: (tab: TabType) => void;
  onAddRequest: (req: Omit<RequestReport, 'id' | 'timestamp'>) => void;
}

const trustPoints = [
  { label: 'Dealer', value: 'Authorized McCOY' },
  { label: 'Base', value: 'Blantyre, Malawi' },
  { label: 'Service', value: 'Supply, install & support' }
];

const strengths = [
  {
    icon: ShieldCheck,
    title: 'Genuine systems',
    description: 'Verified McCOY air conditioners selected for dependable performance and everyday comfort.'
  },
  {
    icon: Wrench,
    title: 'Expert installation',
    description: 'Correct sizing, neat placement and professional commissioning for the space you live or work in.'
  },
  {
    icon: Thermometer,
    title: 'Maintenance & repair',
    description: 'Responsive technical support to keep your system efficient, quiet and reliable over time.'
  },
  {
    icon: Building,
    title: 'Home & commercial',
    description: 'Practical cooling solutions for bedrooms, offices, shops and light commercial environments.'
  }
];

const process = [
  {
    number: '01',
    title: 'Choose the right system',
    description: 'Browse McCOY units or tell us about your space. We help you match capacity to real needs.'
  },
  {
    number: '02',
    title: 'Request a quote or booking',
    description: 'Share your details and location. We respond with clear guidance and the next practical step.'
  },
  {
    number: '03',
    title: 'Professional delivery & support',
    description: 'From installation to aftercare, our team handles the work with care and technical precision.'
  }
];

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const featured = PRODUCTS[0];
  const supportingProducts = PRODUCTS.slice(1);
  const services = SERVICE_CATALOG.slice(0, 4);

  const goToShop = () => onNavigate('shop');
  const goToServices = () => onNavigate('services');

  const pinnedRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [trackX, setTrackX] = useState(0);
  const [pinnedHeight, setPinnedHeight] = useState<number | undefined>(undefined);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canPin, setCanPin] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(min-width: 1024px)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const section = pinnedRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 1024px)');
    let raf = 0;

    const measure = () => {
      const viewportH = window.innerHeight;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const enabled = desktop.matches && !reduceMotion.matches && maxScroll > 8;
      setCanPin(enabled);
      setPinnedHeight(enabled ? viewportH + maxScroll : undefined);
      return { maxScroll, enabled };
    };

    const update = () => {
      raf = 0;
      const { maxScroll, enabled } = measure();
      if (!enabled) {
        setTrackX(0);
        setScrollProgress(0);
        return;
      }

      const rect = section.getBoundingClientRect();
      const stickyTop = window.innerWidth >= 1024 ? 76 : 72;
      const start = stickyTop - rect.top;
      const total = Math.max(1, section.offsetHeight - window.innerHeight);
      const progressed = Math.min(Math.max(start, 0), total);
      const ratio = progressed / total;

      // Hold position at edges so it only moves while the section is fully pinned/scrolling.
      setTrackX(-maxScroll * ratio);
      setScrollProgress(ratio);
    };

    const requestUpdate = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    measure();
    requestUpdate();

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(requestUpdate) : null;
    ro?.observe(track);
    ro?.observe(section);
    Array.from(track.children).forEach((child) => ro?.observe(child as Element));

    const onMedia = () => requestUpdate();
    desktop.addEventListener?.('change', onMedia);
    reduceMotion.addEventListener?.('change', onMedia);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      ro?.disconnect();
      desktop.removeEventListener?.('change', onMedia);
      reduceMotion.removeEventListener?.('change', onMedia);
    };
  }, []);

  return (
    <div className="bg-page">
      {/* Hero */}
      <section className="hero" aria-label="Introduction">
        <div className="hero-bg" aria-hidden="true">
          <div className="hero-bg-photo" />
          <div className="hero-bg-overlay" />
        </div>

        <div className="shell hero-shell">
          <div className="hero-layout">
            <div className="hero-copy">
              <Reveal>
                <div className="hero-eyebrow">
                  <span className="hero-eyebrow-mark" aria-hidden="true" />
                  <span className="hero-eyebrow-text">Global Electronics</span>
                  <span className="hero-eyebrow-sep" aria-hidden="true">/</span>
                  <span className="hero-eyebrow-text hero-eyebrow-text-muted">Authorized McCOY Dealer</span>
                </div>
              </Reveal>

              <Reveal delay={70}>
                <h1 className="hero-title">
                  <span className="hero-title-line">Precision cooling.</span>
                  <span className="hero-title-line hero-title-line-muted">Built around your space.</span>
                </h1>
              </Reveal>

              <Reveal delay={140}>
                <p className="hero-lead">
                  Genuine McCOY air conditioning for homes and businesses in Blantyre &mdash; supplied,
                  installed and supported by a team that cares about getting it right.
                </p>
              </Reveal>

              <Reveal delay={200}>
                <div className="hero-actions">
                  <button type="button" onClick={goToShop} className="btn btn-primary btn-lg hero-cta-primary" data-cursor="explore" data-cursor-label="Explore">
                    Explore air conditioners
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={goToServices} className="hero-cta-secondary" data-cursor="book" data-cursor-label="Book">
                    <span>Book a service</span>
                    <ArrowRight className="h-4 w-4 hero-cta-secondary-arrow" />
                  </button>
                </div>
              </Reveal>

              <Reveal delay={260}>
                <div className="hero-proof" aria-label="Key facts">
                  {trustPoints.map((point, index) => (
                    <div key={point.label} className="hero-proof-item">
                      <span className="hero-proof-index">0{index + 1}</span>
                      <div className="hero-proof-body">
                        <p className="hero-proof-label">{point.label}</p>
                        <p className="hero-proof-value">{point.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal className="hero-visual" delay={160}>
              <div className="hero-visual-frame">
                <div className="hero-visual-head">
                  <span className="hero-visual-kicker">Featured system</span>
                  <span className="hero-visual-index">McCOY Series</span>
                </div>

                <div className="hero-stage">
                  <div className="hero-stage-vignette" aria-hidden="true" />
                  <img
                    src={featured.image}
                    alt={`${featured.brand} ${featured.name} split air conditioner`}
                    className="hero-stage-image"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <div className="hero-stage-spec">
                    <span>{featured.btu.toLocaleString('en-US')} BTU</span>
                    <span className="hero-stage-spec-sep" aria-hidden="true" />
                    <span>Heating &amp; cooling</span>
                  </div>
                </div>

                <div className="hero-visual-foot">
                  <div className="hero-visual-meta">
                    <p className="hero-visual-name">{featured.name}</p>
                    <p className="hero-visual-price">
                      <span className="hero-visual-price-label">Price</span>
                      {featured.price > 0 ? formatPrice(featured.price, featured.currency) : 'Price on request'}
                    </p>
                  </div>
                  <button type="button" onClick={goToShop} className="hero-visual-link" aria-label={`View details for ${featured.name}`} data-cursor="view" data-cursor-label="View">
                    <span>View details</span>
                    <span className="hero-visual-link-icon" aria-hidden="true">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>
                </div>
              </div>

              <p className="hero-visual-note">
                <span className="hero-visual-note-mark" aria-hidden="true" />
                Professional guidance on sizing, installation and aftercare.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="shell hero-bottom-inner">
            <a className="hero-scroll" href="#featured-products">
              <span className="hero-scroll-line" aria-hidden="true" />
              <span className="hero-scroll-label">Scroll to explore</span>
            </a>
            <p className="hero-bottom-location">
              <span className="hero-bottom-location-dot" aria-hidden="true" />
              Blantyre, Malawi
            </p>
          </div>
        </div>
      </section>

      {/* Brand promise strip */}
      <div className="promise-strip">
        <div className="shell">
          <div className="promise-strip-inner">
            <p className="promise-strip-item">Genuine McCOY products</p>
            <p className="promise-strip-item">Professional installation</p>
            <p className="promise-strip-item">Local technical support</p>
            <p className="promise-strip-item">Residential &amp; commercial</p>
          </div>
        </div>
      </div>

      {/* Featured products */}
      <section id="featured-products" className="collection-section">
        <div className="shell lg:hidden">
          <Reveal>
            <SectionHeading
              title={
                <>
                  Air conditioning,
                  <span className="muted"> chosen with care.</span>
                </>
              }
              description="Explore our range of McCOY systems, built for efficient cooling and lasting comfort. Select a model to view details or add it to your quote list."
              action={
                <button type="button" onClick={goToShop} className="btn btn-outline">
                  View all products
                  <ArrowRight className="h-4 w-4" />
                </button>
              }
            />
          </Reveal>

          <div className="mt-8">
            <div className="mobile-product-rail">
              {PRODUCTS.map((product) => (
                <div key={product.id} className="mobile-product-rail-item">
                  <ProductCard
                    product={product}
                    onView={goToShop}
                    className="h-full"
                  />
                </div>
              ))}
            </div>
          </div>

          <Reveal className="mt-8">
            <div className="collection-note">
              <p className="collection-note-text">
                Need help choosing the right capacity?{' '}
                <span className="collection-note-muted">Our team can recommend the right unit for your room size.</span>
              </p>
              <button type="button" onClick={goToServices} className="link-arrow">
                Talk to a technician
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>
        </div>

        <div
          ref={pinnedRef}
          className="collection-pin hidden lg:block"
          style={pinnedHeight ? { height: `${pinnedHeight}px` } : undefined}
        >
          <div className={canPin ? 'collection-sticky' : 'collection-static'}>
            <div className="shell">
              <div className="collection-head">
                <div className="collection-head-copy">
                  <h2 className="display display-lg text-body">
                    Air conditioning,
                    <span className="muted"> chosen with care.</span>
                  </h2>
                  <p className="collection-lead">
                    Explore our range of McCOY systems, built for efficient cooling and lasting comfort.
                  </p>
                </div>
                <div className="collection-head-actions">
                  {canPin ? (
                    <div className="collection-progress" aria-hidden="true">
                      <span className="collection-progress-track">
                        <span className="collection-progress-bar" style={{ width: `${Math.max(8, scrollProgress * 100)}%` }} />
                      </span>
                      <span className="collection-progress-label">
                        {String(Math.min(PRODUCTS.length, Math.max(1, Math.round(scrollProgress * (PRODUCTS.length - 1)) + 1))).padStart(2, '0')} / {String(PRODUCTS.length).padStart(2, '0')}
                      </span>
                    </div>
                  ) : null}
                  <button type="button" onClick={goToShop} className="btn btn-outline">
                    View all products
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className={`collection-viewport ${!canPin ? 'collection-viewport-static' : ''}`}>
              <div
                ref={trackRef}
                className="collection-track"
                style={canPin ? { transform: `translate3d(${trackX}px, 0, 0)` } : undefined}
              >
                {PRODUCTS.map((product, index) => (
                  <article key={product.id} className="collection-slide">
                    <button type="button" className="collection-slide-media" onClick={goToShop} aria-label={`View ${product.name}`} data-cursor="view" data-cursor-label="View" data-cursor-magnetic="true">
                      <div className="collection-slide-media-inner">
                        <span className="collection-slide-index">0{index + 1}</span>
                        <img
                          src={product.image}
                          alt={`${product.brand} ${product.name}`}
                          className="collection-slide-image"
                          loading={index === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                        />
                        <span className="collection-slide-capacity">{product.btu.toLocaleString('en-US')} BTU</span>
                      </div>
                    </button>
                    <div className="collection-slide-body">
                      <div>
                        <p className="collection-slide-brand">{product.brand} / {product.type}</p>
                        <h3 className="collection-slide-name">{product.name}</h3>
                        <p className="collection-slide-meta">
                          {product.price > 0 ? formatPrice(product.price, product.currency) : 'Price on request'}
                        </p>
                      </div>
                      <button type="button" onClick={goToShop} className="collection-slide-link" data-cursor="view" data-cursor-label="View">
                        <span>View</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                ))}
                <article className="collection-slide collection-slide-cta">
                  <div className="collection-slide-cta-inner">
                    <p className="collection-slide-brand">Global Electronics</p>
                    <h3 className="collection-slide-cta-title">Need help choosing the right capacity?</h3>
                    <p className="collection-slide-cta-text">Our team can recommend the right McCOY unit for your room size and usage.</p>
                    <div className="collection-slide-cta-actions">
                      <button type="button" onClick={goToShop} className="btn btn-primary">
                        View all products
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <button type="button" onClick={goToServices} className="btn btn-outline">
                        Talk to a technician
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand intro / Why choose us */}
      <section className="section bg-soft" id="why-us">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <h2 className="display display-lg text-body">
                More than a sale.
                <span className="block muted">A standard of service.</span>
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-5" delay={100}>
              <p className="brand-intro-copy">
                Global Electronics is an authorized McCOY dealer based in Blantyre. We combine genuine products
                with practical technical expertise, so you get a cooling solution that works properly from day one.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-12 lg:gap-6">
            <Reveal className="lg:col-span-5">
              <div className="brand-visual">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
                  alt="Modern living room interior with clean, comfortable climate"
                  className="brand-visual-image"
                  loading="lazy"
                  decoding="async"
                />
                <div className="brand-visual-overlay" aria-hidden="true" />
                <div className="brand-visual-content">
                  <p className="brand-visual-eyebrow">Built for comfort</p>
                  <p className="brand-visual-title">
                    Cool spaces.
                    <br />
                    Clear minds.
                  </p>
                  <div className="brand-visual-foot">
                    <span className="brand-visual-foot-line" aria-hidden="true" />
                    <span className="brand-visual-foot-text">Blantyre, Malawi</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {strengths.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={index * 70}>
                    <div className="strength-card">
                      <div className="strength-card-top">
                        <div className="strength-icon">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="strength-number">0{index + 1}</span>
                      </div>
                      <h3 className="strength-title">{item.title}</h3>
                      <p className="strength-description">{item.description}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section" id="services-overview">
        <div className="shell">
          <Reveal>
            <SectionHeading
              title={
                <>
                  Expert care,
                  <span className="muted"> for every system.</span>
                </>
              }
              description="From first installation to long-term maintenance, our technicians keep your environment comfortable and your equipment performing at its best."
              action={
                <button type="button" onClick={goToServices} className="btn btn-dark">
                  All services
                  <ArrowRight className="h-4 w-4" />
                </button>
              }
            />
          </Reveal>

          <div className="mt-8 lg:mt-10">
            <div className="mobile-product-rail md:hidden">
              {services.map((service, index) => (
                <div key={service.id} className="mobile-product-rail-item">
                  <ServiceCard
                    service={service}
                    index={index}
                    tone={index === 0 ? 'dark' : 'light'}
                    onRequest={goToServices}
                  />
                </div>
              ))}
            </div>

            <div className="hidden gap-5 md:grid md:grid-cols-2 xl:grid-cols-4">
              {services.map((service, index) => (
                <Reveal key={service.id} delay={index * 70}>
                  <ServiceCard
                    service={service}
                    index={index}
                    tone={index === 0 ? 'dark' : 'light'}
                    onRequest={goToServices}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process / How it works */}
      <section className="section section-tight-top">
        <div className="shell">
          <div className="process-panel">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
              <Reveal className="lg:col-span-4">
                <h2 className="display display-md text-body">
                  A simple path
                  <span className="block muted">to better comfort.</span>
                </h2>
                <p className="mt-5 text-[14px] leading-7 muted max-w-sm">
                  No complicated process. Just clear advice, quality products and professional service.
                </p>
                <button type="button" onClick={goToShop} className="btn btn-primary mt-8">
                  Start with a product
                  <ArrowRight className="h-4 w-4" />
                </button>
              </Reveal>

              <div className="lg:col-span-8">
                <div className="process-steps">
                  {process.map((step, index) => (
                    <Reveal key={step.number} delay={index * 90}>
                      <div className="process-step">
                        <div className="process-step-head">
                          <span className="process-step-number">{step.number}</span>
                        </div>
                        <h3 className="process-step-title">{step.title}</h3>
                        <p className="process-step-description">{step.description}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section className="section" id="about">
        <div className="shell">
          <Reveal>
            <div className="cta-panel">
              <div className="cta-panel-main">
                <h2 className="display display-lg text-white">
                  Ready for a cooler,
                  <span className="block text-white/60">more comfortable space?</span>
                </h2>
                <p className="mt-5 max-w-xl text-[15px] leading-8 text-white/60">
                  Speak with our team about the right McCOY system, a professional installation, or a service visit.
                  We&apos;re here to help.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" onClick={goToServices} className="btn btn-primary btn-lg">
                    Request a service
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a href={`tel:${BUSINESS.phoneHref}`} className="btn btn-on-dark btn-lg" data-cursor="contact" data-cursor-label="Call">
                    <Phone className="h-4 w-4" />
                    Call {BUSINESS.phone}
                  </a>
                  <a
                    href={buildWhatsAppLink(
                      'Hello Global Electronics, I would like help choosing an air conditioner or booking a service.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-on-dark btn-lg"
                    data-cursor="contact"
                    data-cursor-label="Chat"
                  >
                    <WhatsApp className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="cta-panel-side">
                <div className="cta-detail">
                  <div className="cta-detail-icon">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="cta-detail-label">Showroom</p>
                    <p className="cta-detail-value">{BUSINESS.address}</p>
                    <a
                      href={BUSINESS.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-detail-link"
                    >
                      Get directions
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="cta-detail">
                  <div className="cta-detail-icon">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="cta-detail-label">Opening hours</p>
                    <p className="cta-detail-value">{BUSINESS.hours}</p>
                  </div>
                </div>

                <div className="cta-detail">
                  <div className="cta-detail-icon">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="cta-detail-label">Call us</p>
                    <p className="cta-detail-value">
                      <a href={`tel:${BUSINESS.phoneHref}`} className="cta-phone-link">{BUSINESS.phone}</a>
                      <span className="cta-phone-sep"> / </span>
                      <a href={`tel:${BUSINESS.phoneAltHref}`} className="cta-phone-link">{BUSINESS.phoneAlt}</a>
                    </p>
                  </div>
                </div>

                <div className="cta-detail cta-detail-muted">
                  <div className="cta-detail-icon">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="cta-detail-label">Service area</p>
                    <p className="cta-detail-value">Blantyre and surrounding areas</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Home;
