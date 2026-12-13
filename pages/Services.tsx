import React, { useMemo, useState } from 'react';
import { RequestReport } from '../types';
import { SERVICE_CATALOG } from '../constants';
import BentoCard from '../components/BentoCard';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import BookingForm from '../components/BookingForm';
import AirflowDiagram from '../components/AirflowDiagram';
import { ArrowRight, Calendar, Check, Phone } from '../components/Icons';

type TabType = 'home' | 'shop' | 'services' | 'checkout' | 'dashboard';

interface ServicesProps {
  onNavigate: (tab: TabType) => void;
  onBack: () => void;
  canBack: boolean;
  onAddRequest: (req: Omit<RequestReport, 'id' | 'timestamp'>) => void;
}

const process = [
  { step: '01', title: 'Select the required service', description: 'Choose from installation, repair, maintenance, cleaning, inspection, or commercial.' },
  { step: '02', title: 'Submit your details', description: 'Share location, AC details, a description of the issue, and a preferred date.' },
  { step: '03', title: 'Receive confirmation', description: 'The team reviews and confirms availability and next steps.' }
];

const Services: React.FC<ServicesProps> = ({ onNavigate, onAddRequest, onBack, canBack }) => {
  const [selectedService, setSelectedService] = useState('');
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const initialService = useMemo(() => {
    if (selectedService) return selectedService;
    return SERVICE_CATALOG[0].title;
  }, [selectedService]);

  const goToCatalogue = () => onNavigate('shop');

  return (
    <div className="bg-page">
      <section className="section-sm">
        <div className="shell">
          <Reveal>
            <BentoCard tone="dark" className="tech-dark relative overflow-hidden">
              <div className="red-glow -right-24 -top-28 h-80 w-80" />
              <div className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr]">
                <div className="card-pad">
                  <p className="eyebrow eyebrow-on-dark">Services</p>
                  <h1 className="display display-lg mt-5 text-white">
                    Expert care for
                    <span className="block text-white/65">every cooling system.</span>
                  </h1>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-white/55">
                    From installation to maintenance and troubleshooting, get the support your air
                    conditioning system needs in Blantyre, Malawi.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <button type="button" onClick={goToCatalogue} className="btn btn-on-dark">
                      Browse systems
                    </button>
                    {canBack ? (
                      <button type="button" onClick={onBack} className="btn btn-ghost text-white/70 hover:text-white">
                        Back
                      </button>
                    ) : null}
                  </div>

                  <div className="mt-8 grid gap-2 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3">
                      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
                        <Calendar className="h-4 w-4" />
                        Appointment flow
                      </div>
                      <p className="mt-1 text-[13px] text-white/75">Select service → submit details → confirmation</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3">
                      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
                        <Phone className="h-4 w-4" />
                        Direct support
                      </div>
                      <p className="mt-1 text-[13px] text-white/75">Team responds after request review</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <BentoCard tone="charcoal" className="h-full">
                    <div className="card-pad flex h-full flex-col justify-between">
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/35">
                          Technical overview
                        </p>
                        <h2 className="mt-3 font-display text-xl font-bold tracking-[-0.03em] text-white">
                          Measured work. Clear scope.
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-white/50">
                          Share symptoms and location for a focused assessment. No instant dispatch is
                          guaranteed — availability is confirmed by the team.
                        </p>
                      </div>
                      <div className="mt-6">
                        <AirflowDiagram className="h-32 w-full text-white/70" />
                      </div>
                    </div>
                  </BentoCard>
                </div>
              </div>
            </BentoCard>
          </Reveal>
        </div>
      </section>

      <section className="section pt-0">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Service catalogue"
              title={
                <>
                  Choose the right
                  <span className="block muted">service for your system.</span>
                </>
              }
              description="Select a service to prefill the booking form and request technician support."
            />
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {SERVICE_CATALOG.map((service, index) => (
              <Reveal key={service.id}>
                <ServiceCard
                  service={service}
                  index={index}
                  tone={index === 0 ? 'dark' : 'light'}
                  onRequest={(svc) => {
                    setSelectedService(svc.title);
                    setActiveCard(svc.id);
                    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Process"
              title={
                <>
                  Simple, predictable
                  <span className="block muted">service flow.</span>
                </>
              }
            />
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {process.map((item) => (
              <Reveal key={item.step}>
                <BentoCard className="p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-[0.18em] text-brand">{item.step}</span>
                    <Check className="h-4 w-4 muted-2" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.03em] text-body">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-6 muted">{item.description}</p>
                </BentoCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="booking" className="section">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-[0.98fr_1.02fr]">
            <Reveal>
              <BentoCard className="h-full">
                <div className="card-pad">
                  <p className="eyebrow">Ready to book</p>
                  <h2 className="display display-md mt-5 text-body">
                    Tell us what you need.
                  </h2>
                  <p className="mt-4 text-sm leading-7 muted">
                    Fill in the form and we’ll prepare the request for WhatsApp so the team can
                    confirm availability. You can also call directly for urgent questions.
                  </p>
                </div>

                <div className="mt-2 grid gap-2 px-6 pb-6 sm:px-8">
                  <a href="tel:+265999051513" className="bento p-4 transition-colors hover:bg-[var(--surface-2)]">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgba(229,9,20,0.08)] text-brand">
                          <Phone className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-body">Call the team</p>
                          <p className="text-[12px] muted-2">+265 999 051 513 / +265 888 999 777</p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 muted-2" />
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={goToCatalogue}
                    className="bento p-4 text-left transition-colors hover:bg-[var(--surface-2)]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--surface-2)] text-[var(--text-2)]">
                          <ArrowRight className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-body">Need a system first?</p>
                          <p className="text-[12px] muted-2">Browse the Air Conditioners catalogue</p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 muted-2" />
                    </div>
                  </button>
                </div>
              </BentoCard>
            </Reveal>

            <Reveal>
              <BookingForm
                selectedService={initialService}
                onServiceChange={setSelectedService}
                onAddRequest={onAddRequest}
              />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
