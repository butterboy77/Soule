import { ArrowRight, Building2, Cpu, Settings, Wifi, Shield, Monitor, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { useInView } from '../hooks/useIntersectionObserver';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

const services = [
  {
    icon: Building2,
    title: 'Multi Residential Developments',
    summary: 'Complete smart solutions for apartment complexes, townhouses, and large residential communities.',
    details: [
      'High-speed commercial-grade internet infrastructure',
      'Reduced electrical costs through intelligent management',
      'Digital entertainment network integration (Foxtel, Sky TV, Bright House)',
      'Building-wide security and access control',
      'Resident app and concierge integration',
      'Future-ready infrastructure for emerging technologies',
    ],
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
  },
  {
    icon: Cpu,
    title: 'SOULE Smart Grid',
    summary: "The backbone of every modern development, an open and intelligent highway for all your building's technology.",
    details: [
      'Open-platform architecture, no vendor lock-in',
      'Compatible with all modern and legacy systems',
      'Scalable to meet future technology demands',
      'Centralised management dashboard',
      'Real-time monitoring and analytics',
      'Integration with Apple, Savant, Lutron, Sonos and more',
    ],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  },
  {
    icon: Settings,
    title: 'Project Management',
    summary: 'From concept to commissioning, SOULE manages every phase of your technology project with precision.',
    details: [
      'Full project scoping and functional specification',
      'Design, engineering and documentation',
      'Procurement from leading global suppliers',
      'On-site installation and commissioning',
      'Training and handover for building managers',
      'Post-delivery support and warranty management',
    ],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
  },
  {
    icon: Monitor,
    title: 'Ongoing Management & Support',
    summary: 'We monitor, manage and support your system long after delivery, so you never have to worry.',
    details: [
      '24/7 remote monitoring and fault detection',
      'Proactive maintenance and system updates',
      'Flexible support contract tiers',
      'On-call technical support team',
      'Regular system health reporting',
      'Upgrade pathways as new technology emerges',
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
  },
  {
    icon: Wifi,
    title: 'Network Infrastructure',
    summary: 'Enterprise-grade connectivity designed for the demands of modern residential and commercial buildings.',
    details: [
      'Structured cabling and fibre backbone',
      'Enterprise Wi-Fi (Ruckus, Niveo, HP) deployment',
      'Network switching and routing architecture',
      'ISP coordination and provisioning',
      'Redundant connectivity options',
      'Network security and firewall management',
    ],
    image: 'https://images.unsplash.com/photo-1520869562399-e772f042f422?w=800&q=80',
  },
  {
    icon: Shield,
    title: 'Security & Access Control',
    summary: 'Comprehensive security systems including CCTV, access control, and integrated alarm management.',
    details: [
      'IP CCTV with Dahua analytics',
      'Access control: cards, fobs, mobile',
      'Intercom and video doorbell systems',
      'Integrated alarm monitoring',
      'Visitor management platforms',
      'Remote access and management',
    ],
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80',
  },
];

const faqs = [
  {
    q: 'What types of projects does SOULE work on?',
    a: 'SOULE works across multi-residential developments, commercial buildings, hospitality, transport hubs, and defence projects. We tailor our solutions to the specific requirements of each building type and client.',
  },
  {
    q: 'Can SOULE integrate with existing building infrastructure?',
    a: 'Absolutely. The SOULE Smart Grid is designed as an open-platform solution that can interface with existing legacy systems as well as the latest smart building technologies. We conduct a thorough audit before any installation.',
  },
  {
    q: 'What ongoing support does SOULE provide?',
    a: 'We offer tiered maintenance and support contracts ranging from standard business hours support to full 24/7 monitoring, proactive maintenance, remote management, and on-site response. Your solution is never left to fend for itself.',
  },
  {
    q: 'Which brands and technologies does SOULE work with?',
    a: 'SOULE partners with leading global manufacturers including Apple, Ruckus, Niveo, Clearline, HP, Dell, Savant, Lutron, Dahua, Sonos, Sonance, and Trufig. We select the right technology for each application rather than pushing a single brand.',
  },
  {
    q: 'How does SOULE approach future-proofing?',
    a: 'Future-proofing is at the core of every SOULE solution. The Smart Grid uses open-standard protocols and modular infrastructure, meaning as new technologies emerge they can be adopted without requiring costly re-installation.',
  },
];

function ServiceCard({ service, index, inView }: { service: typeof services[0]; index: number; inView: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = service.icon;

  return (
    <div
      className={`bg-cream rounded-2xl border border-pale-sage/80 shadow-sm overflow-hidden card-lift ${inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="relative h-48 overflow-hidden">
        <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-sage-900/70 to-transparent"></div>
        <div className="absolute top-4 left-4 w-10 h-10 bg-deep-sage/90 backdrop-blur-sm rounded-lg flex items-center justify-center shadow-lg shadow-sage-900/30">
          <Icon size={18} className="text-cream" />
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-sage-800 font-bold text-lg mb-2">{service.title}</h3>
        <p className="text-sage-500 text-sm leading-relaxed mb-4">{service.summary}</p>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-deep-sage text-sm font-semibold tracking-wider uppercase hover:text-sage-500 transition-colors"
        >
          {expanded ? 'Less Detail' : 'View Details'}
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        <div className={`overflow-hidden transition-all duration-400 ${expanded ? 'max-h-80 mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
          <ul className="space-y-2 border-t border-pale-sage/80 pt-4">
            {service.details.map((d) => (
              <li key={d} className="flex items-start gap-2.5 text-sage-600 text-sm">
                <CheckCircle2 size={14} className="text-deep-sage mt-0.5 shrink-0" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Services({ onNavigate }: ServicesProps) {
  const hero = useInView(0);
  const servicesSection = useInView();
  const smartGrid = useInView();
  const faqSection = useInView();

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-sage-900 overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-40"></div>
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-blush/5 rounded-full blur-3xl pointer-events-none"></div>

        <div ref={hero.ref} className="relative z-10 max-w-7xl mx-auto px-6">
          <div className={hero.inView ? 'animate-fade-in-up' : 'opacity-0-init'}>
            <p className="text-mid-sage text-xs font-bold tracking-[0.3em] uppercase mb-4">What We Do</p>
            <h1 className="text-5xl md:text-6xl font-black text-cream leading-tight mb-6">
              Comprehensive Smart<br />
              <span className="gradient-text">Building Solutions</span>
            </h1>
            <p className="text-sage-400 text-lg leading-relaxed max-w-2xl">
              From concept and design through to delivery, ongoing management, and support, SOULE provides an end-to-end suite of services tailored to your project needs.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-pale-sage/30">
        <div ref={servicesSection.ref} className="max-w-7xl mx-auto px-6">
          <div className={`text-center mb-14 ${servicesSection.inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}>
            <p className="text-deep-sage text-xs font-bold tracking-[0.3em] uppercase mb-3">Our Capabilities</p>
            <h2 className="text-4xl font-black text-sage-800 line-accent-center">Services</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} inView={servicesSection.inView} />
            ))}
          </div>
        </div>
      </section>

      {/* Smart Grid Spotlight */}
      <section className="py-24 bg-sage-900 relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-40"></div>
        <div ref={smartGrid.ref} className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className={smartGrid.inView ? 'animate-slide-in-left' : 'opacity-0-init'}>
              <p className="text-mid-sage text-xs font-bold tracking-[0.3em] uppercase mb-3">Signature Technology</p>
              <h2 className="text-4xl font-black text-cream leading-tight mb-6 line-accent">
                The SOULE Smart Grid
              </h2>
              <p className="text-sage-400 leading-relaxed mb-5">
                The SOULE Smart Grid gives you all the connectivity and roadways to a more complete and simplified living experience. Like a super highway, you can drive whatever you like, from a Humvee to a Tesla. The Smart Grid does not discriminate.
              </p>
              <p className="text-sage-400 leading-relaxed mb-8">
                Using intelligent technologies that provide an open path highway for both proprietary and open-source systems and applications, your building is ready for now and also the future.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { label: 'Open Platform', desc: 'No vendor lock-in' },
                  { label: 'Scalable', desc: 'Grows with your needs' },
                  { label: 'Future-Ready', desc: 'Built for tomorrow' },
                  { label: '24/7 Managed', desc: 'Always operational' },
                ].map((item) => (
                  <div key={item.label} className="glass border border-mid-sage/15 rounded-xl p-4">
                    <div className="text-mid-sage font-bold text-sm mb-1">{item.label}</div>
                    <div className="text-sage-400 text-xs">{item.desc}</div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => onNavigate('Contact')}
                className="group inline-flex items-center gap-2 px-6 py-3 bg-deep-sage hover:bg-sage-500 text-cream font-semibold tracking-wider uppercase text-sm rounded-lg transition-all duration-300 shadow-lg shadow-sage-950/40"
              >
                Learn More
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className={`relative ${smartGrid.inView ? 'animate-slide-in-right' : 'opacity-0-init'}`}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-sage-950/30 border border-mid-sage/15">
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                  alt="Smart grid technology"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sage-950/80 via-sage-900/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass border border-mid-sage/20 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 bg-mid-sage rounded-full animate-pulse"></div>
                      <span className="text-cream text-sm font-semibold">Smart Grid Active</span>
                    </div>
                    <div className="mt-2 flex gap-4 text-xs text-sage-400">
                      <span>All systems operational</span>
                      <span className="text-mid-sage">365/24/7</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-cream">
        <div ref={faqSection.ref} className="max-w-3xl mx-auto px-6">
          <div className={`text-center mb-14 ${faqSection.inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}>
            <p className="text-deep-sage text-xs font-bold tracking-[0.3em] uppercase mb-3">Common Questions</p>
            <h2 className="text-4xl font-black text-sage-800 line-accent-center">FAQs</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`border border-pale-sage/80 rounded-xl overflow-hidden transition-all duration-200 ${faqSection.inView ? 'animate-fade-in-up' : 'opacity-0-init'} ${openFaq === i ? 'shadow-sm' : ''}`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-pale-sage/30 transition-colors duration-200"
                >
                  <span className="text-sage-800 font-semibold text-sm">{faq.q}</span>
                  <span className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${openFaq === i ? 'bg-deep-sage text-cream rotate-180' : 'bg-pale-sage text-sage-600'}`}>
                    <ChevronDown size={13} />
                  </span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-48' : 'max-h-0'}`}>
                  <p className="px-6 pb-5 text-sage-500 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-deep-sage">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-cream mb-4">Have a Project in Mind?</h2>
          <p className="text-sage-200 mb-8 text-lg">Tell us about your development and we will design the perfect solution.</p>
          <button
            onClick={() => onNavigate('Contact')}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-blush hover:bg-cream text-sage-900 font-bold tracking-wider uppercase text-sm rounded-lg transition-all duration-300 shadow-xl shadow-sage-900/30"
          >
            Get In Touch
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </>
  );
}
