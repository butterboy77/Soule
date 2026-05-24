import { ArrowRight, Award, Users, Globe, TrendingUp, CheckCircle2, Lightbulb, Target, Handshake } from 'lucide-react';
import { useInView } from '../hooks/useIntersectionObserver';

interface AboutProps {
  onNavigate: (page: string) => void;
}

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation First',
    desc: 'We consistently push the boundaries of what is possible, delivering cutting-edge solutions that leverage emerging technologies.',
  },
  {
    icon: Target,
    title: 'Precision & Quality',
    desc: 'Every project is executed with meticulous attention to detail, ensuring your solution is robust, reliable, and future-ready.',
  },
  {
    icon: Handshake,
    title: 'Long-Term Partnership',
    desc: 'We do not just deliver and disappear. SOULE supports, monitors and manages your solution well into the future.',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    desc: 'With projects across Australia, Asia, Europe, and beyond, SOULE brings international expertise to every engagement.',
  },
];

const milestones = [
  { year: '2016', event: 'SOULE founded in Australia with a mission to simplify smart urban living' },
  { year: '2018', event: 'First international project launched in Singapore' },
  { year: '2020', event: 'SOULE Smart Grid technology deployed across 50+ buildings' },
  { year: '2022', event: 'Award recognition for innovation in smart residential technology' },
  { year: '2024', event: 'Expanded to Europe with Danish Modernity and Manchester Airport projects' },
  { year: '2026', event: 'Serving 200+ projects across 6 countries with 24/7 support' },
];

export default function About({ onNavigate }: AboutProps) {
  const hero = useInView(0);
  const mission = useInView();
  const vals = useInView();
  const team = useInView();
  const timeline = useInView();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-sage-900 overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-40"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blush/5 rounded-full blur-3xl pointer-events-none"></div>

        <div ref={hero.ref} className="relative z-10 max-w-7xl mx-auto px-6">
          <div className={hero.inView ? 'animate-fade-in-up' : 'opacity-0-init'}>
            <p className="text-mid-sage text-xs font-bold tracking-[0.3em] uppercase mb-4">About SOULE</p>
            <h1 className="text-5xl md:text-6xl font-black text-cream leading-tight mb-6">
              Built on Innovation.<br />
              <span className="gradient-text">Driven by Excellence.</span>
            </h1>
            <p className="text-sage-400 text-lg leading-relaxed max-w-2xl">
              An international firm of consultants, planners, project managers, and engineers with a reputation for consistent innovation at the highest level.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-cream">
        <div ref={mission.ref} className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className={mission.inView ? 'animate-slide-in-left' : 'opacity-0-init'}>
              <p className="text-deep-sage text-xs font-bold tracking-[0.3em] uppercase mb-3">Our Mission</p>
              <h2 className="text-4xl font-black text-sage-800 leading-tight mb-6 line-accent">
                End-to-End Solutions You Can Rely On
              </h2>
              <p className="text-sage-600 leading-relaxed mb-5">
                SOULE prides itself on keeping your solutions simple and current, and designing its systems with your future needs in mind. We not only deliver today but support, monitor and manage your solution into the future too.
              </p>
              <p className="text-sage-600 leading-relaxed mb-8">
                This way, you can focus on getting the job done, whilst we keep your system up-to-date and in top shape. Things are always getting faster. With a SOULE Smart Grid you are already in a position to leverage the latest features and benefits as they arrive.
              </p>
              <ul className="space-y-3">
                {[
                  'Full design, specification and delivery',
                  'Future-expansion architecture',
                  'Ongoing 24/7 monitoring and support',
                  'Latest technology and trusted brands',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sage-700 text-sm">
                    <CheckCircle2 size={16} className="text-deep-sage shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={`relative ${mission.inView ? 'animate-slide-in-right' : 'opacity-0-init'}`}>
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500&q=80" alt="Building" className="rounded-2xl h-48 w-full object-cover" />
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80" alt="Office" className="rounded-2xl h-48 w-full object-cover mt-8" />
                <img src="https://images.unsplash.com/photo-1565967511849-76a60a516170?w=500&q=80" alt="City" className="rounded-2xl h-48 w-full object-cover -mt-4" />
                <img src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&q=80" alt="Architecture" className="rounded-2xl h-48 w-full object-cover mt-4" />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-deep-sage text-cream rounded-xl px-5 py-4 shadow-xl shadow-deep-sage/30">
                <div className="text-3xl font-black">10+</div>
                <div className="text-pale-sage text-xs tracking-wider uppercase">Years Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-pale-sage/30">
        <div ref={vals.ref} className="max-w-7xl mx-auto px-6">
          <div className={`text-center mb-14 ${vals.inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}>
            <p className="text-deep-sage text-xs font-bold tracking-[0.3em] uppercase mb-3">What Drives Us</p>
            <h2 className="text-4xl font-black text-sage-800 line-accent-center">Core Values</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className={`card-lift bg-cream rounded-2xl p-7 border border-pale-sage/80 shadow-sm ${vals.inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                <div className="w-12 h-12 bg-pale-sage rounded-xl flex items-center justify-center mb-5 border border-mid-sage/20">
                  <Icon size={22} className="text-deep-sage" />
                </div>
                <h3 className="text-sage-800 font-bold text-base mb-3">{title}</h3>
                <p className="text-sage-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-sage-900 relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30"></div>
        <div ref={timeline.ref} className="relative z-10 max-w-5xl mx-auto px-6">
          <div className={`text-center mb-16 ${timeline.inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}>
            <p className="text-mid-sage text-xs font-bold tracking-[0.3em] uppercase mb-3">Our Journey</p>
            <h2 className="text-4xl font-black text-cream line-accent-center">SOULE Through the Years</h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-mid-sage/0 via-mid-sage/40 to-mid-sage/0 hidden md:block"></div>
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={`flex items-center gap-6 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} ${timeline.inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                    <div className="glass border border-mid-sage/15 rounded-xl p-5 inline-block text-left max-w-xs">
                      <div className="text-blush font-black text-xl mb-1">{m.year}</div>
                      <p className="text-sage-300 text-sm leading-relaxed">{m.event}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-4 h-4 bg-mid-sage rounded-full border-2 border-pale-sage shadow-lg shadow-mid-sage/40 shrink-0 z-10"></div>
                  <div className="flex-1 hidden md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-cream">
        <div ref={team.ref} className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Award, value: '200+', label: 'Projects Delivered' },
              { icon: Globe, value: '6', label: 'Countries' },
              { icon: Users, value: '50+', label: 'Expert Team Members' },
              { icon: TrendingUp, value: '10+', label: 'Years of Innovation' },
            ].map(({ icon: Icon, value, label }, i) => (
              <div
                key={label}
                className={`text-center ${team.inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-14 h-14 bg-pale-sage border border-mid-sage/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon size={24} className="text-deep-sage" />
                </div>
                <div className="text-4xl font-black text-sage-800 mb-1">{value}</div>
                <div className="text-sage-500 text-sm tracking-wider uppercase">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-deep-sage">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-cream mb-4">Ready to Work With SOULE?</h2>
          <p className="text-sage-200 mb-8 text-lg">Let us discuss how we can bring your project to life.</p>
          <button
            onClick={() => onNavigate('Contact')}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-blush hover:bg-sage-100 text-sage-900 font-bold tracking-wider uppercase text-sm rounded-lg hover:bg-cream transition-all duration-300 shadow-xl shadow-sage-900/30"
          >
            Get In Touch
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </>
  );
}
