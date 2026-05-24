import { ArrowRight, Cpu, Globe, ShieldCheck, Zap, Star, ChevronRight, ExternalLink } from 'lucide-react';
import { useInView } from '../hooks/useIntersectionObserver';

interface HomeProps {
  onNavigate: (page: string) => void;
}

const projects = [
  {
    name: 'Sunrise Avenue',
    location: 'Australia',
    category: 'Multi Residential',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
  },
  {
    name: 'Singapore Skyrise',
    location: 'Singapore',
    category: 'Commercial Tower',
    image: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?w=800&q=80',
  },
  {
    name: 'St Lucia Sunsets',
    location: 'Brisbane',
    category: 'Luxury Residential',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
  },
  {
    name: 'Danish Modernity',
    location: 'Copenhagen',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
  },
  {
    name: 'West Shinjuku',
    location: 'Tokyo',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=800&q=80',
  },
  {
    name: 'Manchester Airport',
    location: 'UK',
    category: 'Transport Hub',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80',
  },
];

const partners = ['Apple', 'Niveo', 'Ruckus', 'Clearline', 'HP', 'Dell', 'Savant', 'Lutron', 'Dahua', 'Sonos', 'Sonance', 'Trufig'];

const visionItems = [
  {
    icon: Cpu,
    title: 'SOULE Smart Grid',
    desc: 'The SOULE Smart Grid gives you all the connectivity and roadways to a more complete and simplified living experience. An open highway ready for anything from the latest tech to future innovations.',
    delay: 'delay-100',
  },
  {
    icon: Globe,
    title: 'Simplifying the Solution',
    desc: 'Strategic alliances with Internet Service Providers, Pay TV providers, and concierge solutions. SOULE takes the hassle out of research, setup, and ongoing support with flexible maintenance contracts.',
    delay: 'delay-300',
  },
  {
    icon: ShieldCheck,
    title: 'Emerging Technologies',
    desc: 'We work with the latest technology and leading brands including Apple, Ruckus, Savant, Lutron, Sonos and more, to deliver stunningly customised solutions that run 365 days a year, 24/7.',
    delay: 'delay-500',
  },
];

function HeroSection({ onNavigate }: HomeProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=1920&q=85"
          alt="Sydney city skyline"
          className="w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0"></div>
        <div className="grid-pattern absolute inset-0 opacity-50"></div>
      </div>

      <div className="absolute top-1/4 right-20 w-64 h-64 bg-blush/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/3 left-10 w-48 h-48 bg-mid-sage/10 rounded-full blur-2xl pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-blush/25 mb-8 animate-fade-in">
            <div className="w-1.5 h-1.5 bg-blush rounded-full animate-pulse"></div>
            <span className="text-sage-200 text-xs font-semibold tracking-[0.2em] uppercase">Award-Winning Smart Solutions</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-cream leading-[1.05] mb-6 animate-fade-in-up">
            Smart Open<br />
            <span className="gradient-text">Urban Living</span><br />
            Environments
          </h1>

          <p className="text-sage-300 text-lg leading-relaxed mb-10 max-w-xl animate-fade-in-up delay-200">
            From concept through to management and support, SOULE creates exceptional solutions for residential and commercial developments built for now and ready for the future.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in-up delay-300">
            <button
              onClick={() => onNavigate('Services')}
              className="group flex items-center gap-2 px-7 py-3.5 bg-deep-sage hover:bg-sage-500 text-cream font-semibold tracking-wider uppercase text-sm rounded-lg transition-all duration-300 shadow-xl shadow-sage-900/40 hover:-translate-y-0.5"
            >
              Our Services
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('About')}
              className="group flex items-center gap-2 px-7 py-3.5 bg-blush/15 hover:bg-blush/25 text-cream font-semibold tracking-wider uppercase text-sm rounded-lg border border-blush/30 hover:border-blush/50 transition-all duration-300 backdrop-blur-sm"
            >
              Learn More
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in-up delay-500">
          {[
            { value: '10+', label: 'Years Experience' },
            { value: '200+', label: 'Projects Delivered' },
            { value: '6', label: 'Countries' },
            { value: '24/7', label: 'Support & Monitoring' },
          ].map((stat) => (
            <div key={stat.label} className="glass border border-cream/10 rounded-xl p-5 text-center">
              <div className="text-3xl font-black text-blush mb-1">{stat.value}</div>
              <div className="text-sage-400 text-xs tracking-wider uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in delay-700">
        <div className="w-px h-12 bg-gradient-to-b from-blush/0 via-blush/50 to-blush/0 animate-pulse"></div>
        <span className="text-sage-500 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
      </div>
    </section>
  );
}

function IntroSection({ onNavigate }: HomeProps) {
  const { ref, inView } = useInView();
  return (
    <section ref={ref} className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className={inView ? 'animate-slide-in-left' : 'opacity-0-init'}>
            <p className="text-deep-sage text-xs font-bold tracking-[0.3em] uppercase mb-3">Who We Are</p>
            <h2 className="text-4xl md:text-5xl font-black text-sage-800 leading-tight mb-6 line-accent">
              Delivering Perfection
            </h2>
            <p className="text-sage-600 leading-relaxed mb-5">
              SOULE is an award-winning company with a reputation for consistent innovation at the highest level of consultancy, design, delivery, and ongoing support.
            </p>
            <p className="text-sage-600 leading-relaxed mb-8">
              An international firm of consultants, planners, project managers, and engineers specialising in a wide range of commercial, residential, public and defence sector projects. The team at SOULE believes in an end-to-end solution, fully designed, specified, quoted, and delivered to your functional specification.
            </p>
            <button
              onClick={() => onNavigate('About')}
              className="group inline-flex items-center gap-2 text-deep-sage font-semibold text-sm tracking-wider uppercase hover:text-sage-500 transition-colors"
            >
              About SOULE
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className={`relative ${inView ? 'animate-slide-in-right' : 'opacity-0-init'}`}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-sage-300/40">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                alt="Modern building interior"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sage-900/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-deep-sage/90 rounded-lg text-cream text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
                  <Star size={11} fill="currentColor" />
                  Award-Winning Innovation
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-cream rounded-xl shadow-xl p-5 border border-pale-sage/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-pale-sage rounded-lg flex items-center justify-center">
                  <Zap size={18} className="text-deep-sage" />
                </div>
                <div>
                  <div className="text-xs text-sage-500 uppercase tracking-wider">Smart Grid</div>
                  <div className="text-sm font-bold text-sage-800">Always Connected</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function VisionSection({ onNavigate }: HomeProps) {
  const { ref, inView } = useInView();
  return (
    <section ref={ref} className="py-24 bg-sage-900 relative overflow-hidden">
      <div className="grid-pattern absolute inset-0 opacity-40"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-blush/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className={`text-center max-w-3xl mx-auto mb-16 ${inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}>
          <p className="text-mid-sage text-xs font-bold tracking-[0.3em] uppercase mb-3">Our Vision</p>
          <h2 className="text-4xl md:text-5xl font-black text-cream leading-tight mb-6 line-accent-center">
            SOULE's Vision
          </h2>
          <p className="text-sage-400 leading-relaxed">
            Deliver technology that enhances and simplifies the end user experience, increasing customer satisfaction and ultimately demand for the developer and builder alike.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {visionItems.map(({ icon: Icon, title, desc, delay }) => (
            <div
              key={title}
              className={`card-lift glass border border-mid-sage/15 rounded-2xl p-8 ${inView ? `animate-fade-in-up ${delay}` : 'opacity-0-init'}`}
            >
              <div className="w-12 h-12 bg-mid-sage/15 border border-mid-sage/25 rounded-xl flex items-center justify-center mb-5">
                <Icon size={22} className="text-mid-sage" />
              </div>
              <h3 className="text-cream font-bold text-lg mb-3">{title}</h3>
              <p className="text-sage-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className={`text-center mt-10 ${inView ? 'animate-fade-in-up delay-600' : 'opacity-0-init'}`}>
          <button
            onClick={() => onNavigate('Services')}
            className="group inline-flex items-center gap-2 px-7 py-3.5 bg-deep-sage hover:bg-sage-500 text-cream font-semibold tracking-wider uppercase text-sm rounded-lg transition-all duration-300 shadow-xl shadow-sage-950/40 hover:-translate-y-0.5"
          >
            Find Out More About SOULE Smart Grid
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection({ onNavigate }: HomeProps) {
  const { ref, inView } = useInView();
  return (
    <section ref={ref} className="py-24 bg-pale-sage/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`flex flex-col md:flex-row justify-between items-start md:items-end mb-14 ${inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}>
          <div>
            <p className="text-deep-sage text-xs font-bold tracking-[0.3em] uppercase mb-3">Portfolio</p>
            <h2 className="text-4xl md:text-5xl font-black text-sage-800 leading-tight line-accent">
              Recent Projects
            </h2>
          </div>
          <button
            onClick={() => onNavigate('About')}
            className="group mt-4 md:mt-0 inline-flex items-center gap-2 text-deep-sage font-semibold text-sm tracking-wider uppercase hover:text-sage-500 transition-colors"
          >
            View All
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.name}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer card-lift ${inView ? 'animate-scale-in' : 'opacity-0-init'}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sage-900/85 via-sage-900/20 to-transparent"></div>
                <div className="absolute inset-0 bg-blush/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="mb-2">
                  <span className="inline-block px-2.5 py-1 bg-deep-sage/80 rounded text-cream text-[10px] font-bold tracking-[0.15em] uppercase backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-cream font-bold text-lg leading-tight">{project.name}</h3>
                <p className="text-sage-300 text-sm">{project.location}</p>
              </div>
              <div className="absolute top-4 right-4 w-8 h-8 bg-blush/20 backdrop-blur-sm border border-blush/30 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                <ExternalLink size={13} className="text-cream" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PartnersSection() {
  const { ref, inView } = useInView();
  return (
    <section ref={ref} className="py-16 bg-cream border-t border-pale-sage/60">
      <div className="max-w-7xl mx-auto px-6">
        <p className={`text-center text-mid-sage text-xs font-bold tracking-[0.3em] uppercase mb-10 ${inView ? 'animate-fade-in' : 'opacity-0-init'}`}>
          Trusted Partners
        </p>
        <div className={`flex flex-wrap justify-center gap-x-10 gap-y-4 ${inView ? 'animate-fade-in-up delay-200' : 'opacity-0-init'}`}>
          {partners.map((p) => (
            <span key={p} className="text-sage-300 hover:text-deep-sage font-bold text-sm tracking-widest uppercase transition-colors duration-200 cursor-default">
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection({ onNavigate }: HomeProps) {
  const { ref, inView } = useInView();
  return (
    <section ref={ref} className="py-24 bg-sage-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=60"
          alt=""
          className="w-full h-full object-cover opacity-8"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-sage-900 via-sage-900/95 to-sage-900/85"></div>
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className={inView ? 'animate-fade-in-up' : 'opacity-0-init'}>
          <p className="text-mid-sage text-xs font-bold tracking-[0.3em] uppercase mb-4">Ready to Start?</p>
          <h2 className="text-4xl md:text-5xl font-black text-cream mb-6">
            Let us Build Something<br />
            <span className="gradient-text">Exceptional Together</span>
          </h2>
          <p className="text-sage-400 leading-relaxed mb-10 max-w-xl mx-auto">
            Whether you are planning a new development or looking to upgrade your existing infrastructure, SOULE has the expertise to deliver a smarter future.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onNavigate('Contact')}
              className="group flex items-center gap-2 px-8 py-4 bg-blush hover:bg-sage-100 text-sage-900 font-bold tracking-wider uppercase text-sm rounded-lg transition-all duration-300 shadow-xl shadow-blush/20 hover:-translate-y-0.5"
            >
              Get In Touch
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('Services')}
              className="group flex items-center gap-2 px-8 py-4 bg-transparent hover:bg-cream/5 text-cream font-bold tracking-wider uppercase text-sm rounded-lg border border-sage-600 hover:border-mid-sage/60 transition-all duration-300"
            >
              Our Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <>
      <HeroSection onNavigate={onNavigate} />
      <IntroSection onNavigate={onNavigate} />
      <VisionSection onNavigate={onNavigate} />
      <ProjectsSection onNavigate={onNavigate} />
      <PartnersSection />
      <CtaSection onNavigate={onNavigate} />
    </>
  );
}
