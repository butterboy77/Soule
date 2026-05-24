import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'About', 'Services', 'Contact'];

  const handleNav = (page: string) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-sage-900/96 backdrop-blur-md shadow-lg shadow-sage-900/20 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => handleNav('Home')} className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-blush to-mid-sage rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-blush/40 transition-shadow duration-300">
              <span className="text-sage-900 font-black text-sm font-['Montserrat']">S</span>
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-blush rounded-full animate-pulse-slow"></div>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-cream font-black text-xl tracking-[0.15em] font-['Montserrat']">SOULE</span>
            <span className="text-mid-sage text-[9px] tracking-[0.25em] uppercase font-medium">Smart Urban Living</span>
          </div>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => handleNav(item)}
              className={`nav-link text-sm font-semibold tracking-widest uppercase transition-colors duration-200 ${
                currentPage === item ? 'text-blush active' : 'text-sage-200 hover:text-cream'
              }`}
            >
              {item}
            </button>
          ))}
          <button
            onClick={() => handleNav('Contact')}
            className="ml-4 px-5 py-2.5 bg-blush hover:bg-sage-100 text-sage-900 text-sm font-bold tracking-wider uppercase rounded-lg transition-all duration-300 shadow-lg shadow-blush/25 hover:shadow-blush/40 hover:-translate-y-0.5"
          >
            Get In Touch
          </button>
        </div>

        {/* Mobile button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-cream p-2 rounded-lg hover:bg-white/10 transition-colors"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-sage-900/98 backdrop-blur-md border-t border-sage-700/40 px-6 py-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => handleNav(item)}
              className={`text-left py-3 px-4 rounded-lg text-sm font-semibold tracking-widest uppercase transition-all duration-200 ${
                currentPage === item
                  ? 'text-blush bg-blush/10'
                  : 'text-sage-200 hover:text-cream hover:bg-white/5'
              }`}
            >
              {item}
            </button>
          ))}
          <button
            onClick={() => handleNav('Contact')}
            className="mt-2 py-3 px-4 bg-blush text-sage-900 text-sm font-bold tracking-wider uppercase rounded-lg text-center"
          >
            Get In Touch
          </button>
        </div>
      </div>
    </nav>
  );
}
