import React from 'react';
import Logo from './Logo';
import { BUSINESS } from '../constants';
import { ArrowUpRight, MapPin, Phone, WhatsApp } from './Icons';

type TabType = 'home' | 'shop' | 'services' | 'checkout' | 'dashboard';

interface FooterProps {
  onNavigate: (tab: TabType) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="site-footer">
      <div className="shell pt-14 pb-10 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo inverted />
            <p className="mt-5 max-w-sm text-[13px] leading-7 text-white/60">
              Precision cooling for homes, offices, and commercial spaces in Blantyre, Malawi.
              Professional installation, repair, and maintenance from an authorized McCOY dealer.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href={`tel:${BUSINESS.phoneHref}`} className="btn btn-on-dark btn-sm">
                <Phone className="h-4 w-4" />
                Call us
              </a>
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
                  'Hello Global Electronics, I would like to discuss air conditioning solutions.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-on-dark btn-sm"
              >
                <WhatsApp className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <div>
            <p className="footer-label">Catalogue</p>
            <ul className="mt-4 space-y-2">
              <li>
                <button type="button" onClick={() => onNavigate('shop')} className="footer-link">
                  Air Conditioners
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('shop')} className="footer-link">
                  Split systems
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('shop')} className="footer-link">
                  Inverter units
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('shop')} className="footer-link">
                  Request a quote
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer-label">Services</p>
            <ul className="mt-4 space-y-2">
              <li>
                <button type="button" onClick={() => onNavigate('services')} className="footer-link">
                  Installation
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('services')} className="footer-link">
                  Repair &amp; troubleshooting
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('services')} className="footer-link">
                  Preventive maintenance
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('services')} className="footer-link">
                  Commercial services
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer-label">Contact</p>
            <ul className="mt-4 space-y-3 text-[13px] text-white/60">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/40" />
                <span>{BUSINESS.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-white/40" />
                <div className="flex flex-wrap items-center gap-2">
                  <a href={`tel:${BUSINESS.phoneHref}`} className="footer-link">
                    {BUSINESS.phone}
                  </a>
                  <span className="text-white/30">/</span>
                  <a href={`tel:${BUSINESS.phoneAltHref}`} className="footer-link">
                    {BUSINESS.phoneAlt}
                  </a>
                </div>
              </li>
              <li className="text-white/40">{BUSINESS.hours}</li>
            </ul>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow mt-5 inline-flex text-white/70 hover:text-white"
            >
              Get directions
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-[11px] text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                onNavigate('home');
                window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 60);
              }}
              className="footer-link text-[11px]"
            >
              Back to top
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('home');
                window.setTimeout(() => {
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }, 80);
              }}
              className="footer-link text-[11px]"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="footer-link text-[11px] uppercase tracking-[0.12em]"
              title="Internal dashboard"
            >
              Admin
            </button>
            <span className="hidden sm:inline">Authorized McCOY dealer</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
