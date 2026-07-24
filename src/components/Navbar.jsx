import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navItems = [
    { name: 'Home', href: '#home', dropdown: [] },
    { 
      name: 'About', 
      href: '#about', 
      dropdown: ['Our Philosophy', 'Meet Vinodhan', 'Our Lineage'] 
    },
    { 
      name: 'Teachings', 
      href: '#teachings', 
      dropdown: ['Foundation Stage', 'Core Practices', 'Advanced Practices'] 
    },
    { 
      name: 'Classes', 
      href: '#classes', 
      dropdown: ['Upcoming Events', 'Online Classes', 'In-Person Classes'] 
    },
    { 
      name: 'Resources', 
      href: '#resources', 
      dropdown: ['Videos', 'Articles & Blog', 'Guided Meditations'] 
    },
    { 
      name: 'Community', 
      href: '#community', 
      dropdown: ['YouTube Channel', 'Testimonials', 'Contact'] 
    },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-700 font-poppins px-3 sm:px-6 pt-3 sm:pt-6">
        
        {/* --- MAIN NAV BAR CONTAINER --- */}
        <div
          className={`
            relative flex items-center justify-between
            transition-all duration-700 ease-[0.22,1,0.36,1]
            ${isScrolled 
              ? 'w-full max-w-[1020px] bg-white/95 backdrop-blur-xl border border-stone-200/95 shadow-2xl shadow-stone-900/10 rounded-2xl py-3 px-4 sm:px-7' 
              : 'w-full max-w-[1600px] px-4 sm:px-6 lg:px-12 bg-transparent border-transparent py-2 sm:py-4'
            }
          `}
        >
          {/* --- LEFT: LOGO --- */}
          <a 
            href="#home" 
            className="flex items-center gap-2.5 sm:gap-3.5 group shrink-0"
          >
            {/* Logo Mark */}
            <div className={`
              flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl transition-all duration-500 font-poppins font-bold shadow-md
              ${isScrolled ? 'bg-amber-500 text-white shadow-amber-500/25' : 'bg-stone-900 text-white shadow-stone-900/20'}
            `}>
              <span className="text-base sm:text-lg leading-none pt-0.5 tracking-wider">V</span>
            </div>
            
            {/* Logo Text */}
            <span className="font-poppins font-bold text-stone-900 text-base sm:text-lg tracking-tight">
              Vinodhan
            </span>
          </a>

          {/* --- CENTER: DESKTOP NAV --- */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2.5 absolute left-1/2 -translate-x-1/2">
            {navItems.map((item) => {
              const hasDropdown = item.dropdown && item.dropdown.length > 0;
              return (
                <div 
                  key={item.name}
                  className="relative group py-2"
                  onMouseEnter={() => hasDropdown && setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a
                    href={item.href}
                    className="px-3 xl:px-4 py-2 text-xs xl:text-sm font-poppins font-medium tracking-wide text-stone-800 hover:text-amber-600 rounded-xl hover:bg-stone-100/80 transition-all flex items-center gap-1 whitespace-nowrap"
                  >
                    {item.name}
                    {hasDropdown && <ChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-amber-600 group-hover:rotate-180 transition-transform duration-300" />}
                  </a>

                  {/* Dropdown Menu */}
                  {hasDropdown && activeDropdown === item.name && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 w-60 xl:w-64 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="bg-white/95 backdrop-blur-2xl border border-stone-200/90 shadow-2xl shadow-stone-900/10 rounded-2xl p-2.5 xl:p-3 flex flex-col gap-1">
                        {item.dropdown.map((subItem) => (
                          <a
                            key={subItem}
                            href={`#${subItem.toLowerCase().replace(/[\s&]+/g, '-')}`}
                            className="px-3.5 xl:px-4 py-2.5 xl:py-3 text-xs font-poppins font-medium tracking-wide text-stone-700 hover:text-stone-950 hover:bg-amber-50/60 rounded-xl transition-all flex items-center justify-between group/sub"
                          >
                            <span>{subItem}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover/sub:opacity-100 group-hover/sub:translate-x-0 transition-all text-amber-500 shrink-0" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* --- RIGHT: ACTIONS --- */}
          <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 shrink-0">
            
            {/* Login / Register Link */}
            <a 
              href="#login"
              className={`
                hidden xl:block text-sm font-poppins font-medium tracking-wide text-stone-700 hover:text-stone-950 transition-all duration-500 whitespace-nowrap
                ${isScrolled ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100 mr-1'}
              `}
            >
              Login / Register
            </a>

            {/* CTA Button with Proper Icon Alignment */}
            <a 
              href="#classes"
              className={`
                group flex items-center gap-2 bg-stone-900 text-stone-50 rounded-xl transition-all duration-300 hover:bg-stone-800 shadow-md shadow-stone-900/15 hover:scale-[1.02] active:scale-95 whitespace-nowrap
                ${isScrolled 
                  ? 'px-3.5 py-2 sm:px-4.5 sm:py-2.5 text-xs sm:text-sm font-medium tracking-wide' 
                  : 'px-4 py-2.5 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-medium tracking-wide'
                }
              `}
            >
              <span className="tracking-wide">Explore Classes</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 group-hover:translate-x-1 transition-transform duration-300 shrink-0" />
            </a>

            {/* Mobile / Tablet Toggle */}
            <button
              className="lg:hidden p-2 sm:p-2.5 text-stone-800 hover:bg-stone-100 rounded-xl transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* --- MOBILE & TABLET OVERLAY (Modern Card Style) --- */}
      <div 
        className={`
          fixed inset-0 z-40 bg-stone-950/40 backdrop-blur-md transition-opacity duration-300 lg:hidden overflow-y-auto font-poppins px-3 py-6 sm:p-6 flex items-center justify-center
          ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div 
          className={`
            w-full max-w-lg bg-white rounded-3xl p-5 sm:p-6 shadow-2xl transform transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) border border-stone-100 my-auto
            ${isMobileMenuOpen ? 'translate-y-0 scale-100' : '-translate-y-10 scale-95'}
          `}
          onClick={e => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-5 pb-3 border-b border-stone-100">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center font-poppins font-bold text-base shadow-md shadow-amber-500/25">V</div>
              <span className="font-poppins font-bold text-stone-900 text-lg tracking-tight">Navigation</span>
            </div>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 bg-stone-100 rounded-full text-stone-700 hover:bg-stone-200 transition-colors"
              aria-label="Close Menu"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex flex-col gap-2 max-h-[50vh] overflow-y-auto pr-1">
            {navItems.map((item) => {
              const hasDropdown = item.dropdown && item.dropdown.length > 0;
              const isSubOpen = openMobileSubmenu === item.name;

              return (
                <div key={item.name} className="flex flex-col bg-stone-50/80 rounded-2xl border border-stone-200/60 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 text-stone-900">
                    <a
                      href={item.href}
                      className="text-sm sm:text-base font-poppins font-medium tracking-wide flex-1 text-stone-800"
                      onClick={() => !hasDropdown && setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                    {hasDropdown && (
                      <button 
                        onClick={() => setOpenMobileSubmenu(isSubOpen ? null : item.name)}
                        className="p-2 text-stone-600 hover:text-stone-900 rounded-xl hover:bg-stone-200/60 transition-colors"
                        aria-label={`Toggle submenu for ${item.name}`}
                      >
                        <ChevronDown className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 ${isSubOpen ? 'rotate-180' : ''}`} />
                      </button>
                    )}
                  </div>

                  {/* Mobile Submenu Accordion */}
                  {hasDropdown && isSubOpen && (
                    <div className="flex flex-col gap-1 px-3 pb-3 pt-1 border-t border-stone-200/60 bg-white">
                      {item.dropdown.map((subItem) => (
                        <a
                          key={subItem}
                          href={`#${subItem.toLowerCase().replace(/[\s&]+/g, '-')}`}
                          className="py-2.5 px-3 text-xs sm:text-sm font-poppins font-medium tracking-wide text-stone-600 hover:text-stone-950 hover:bg-amber-50/60 rounded-xl transition-all flex items-center justify-between group/sub"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <span>{subItem}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-stone-100 flex flex-col gap-2.5">
             <a
               href="#login"
               className="w-full py-3 text-center bg-stone-100 text-stone-900 rounded-xl font-poppins font-medium tracking-wide text-sm hover:bg-stone-200 transition-colors"
               onClick={() => setIsMobileMenuOpen(false)}
             >
               Login / Register
             </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;