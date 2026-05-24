import { Phone, Mail, MapPin, Linkedin, Twitter, Instagram } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleNav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-sage-900 border-t border-sage-700/40">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gradient-to-br from-blush to-mid-sage rounded-lg flex items-center justify-center shadow-lg shadow-blush/20">
                <span className="text-sage-900 font-black text-sm font-['Montserrat']">S</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-cream font-black text-xl tracking-[0.15em] font-['Montserrat']">SOULE</span>
                <span className="text-mid-sage text-[9px] tracking-[0.25em] uppercase font-medium">Smart Urban Living</span>
              </div>
            </div>
            <p className="text-sage-400 text-sm leading-relaxed mb-5 max-w-xs">
              Smart Open Urban Living Environments. Creating exceptional solutions for residential and commercial developments, from concept through to ongoing management and support.
            </p>
            <div className="flex gap-3">
              {[Linkedin, Twitter, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-sage-800 hover:bg-blush/20 border border-sage-700 hover:border-blush/40 flex items-center justify-center text-sage-400 hover:text-blush transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-cream font-bold text-xs tracking-[0.2em] uppercase mb-5">Navigation</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => handleNav(item)}
                    className="text-sage-400 hover:text-blush text-sm transition-colors duration-200 text-left"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-cream font-bold text-xs tracking-[0.2em] uppercase mb-5">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone size={14} className="text-mid-sage mt-0.5 shrink-0" />
                <a href="tel:+61408299796" className="text-sage-400 hover:text-blush text-sm transition-colors duration-200">
                  +61 408 299 796
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={14} className="text-mid-sage mt-0.5 shrink-0" />
                <a href="mailto:info@soule.life" className="text-sage-400 hover:text-blush text-sm transition-colors duration-200">
                  info@soule.life
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-mid-sage mt-0.5 shrink-0" />
                <span className="text-sage-400 text-sm">Australia &amp; International</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="section-divider mb-8"></div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-sage-500">
          <p>© 2016 – 2026 SOULE Life. All Rights Reserved. Content by Soule Life.</p>
          <p>
            Website Development by <span className="text-sage-400">Red Horse DeZign</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
