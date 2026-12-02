import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import logo from '@/assets/logo.png';

const services = [
  { title: 'ATM System Specifications and CONOPS', href: '/services#specifications' },
  { title: 'Transition and Change Management', href: '/services#transition' },
  { title: 'Training Design and Competency Support', href: '/services#training' },
  { title: 'Project & Stakeholder Management', href: '/services#stakeholder' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;
  const closeMenus = () => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-primary shadow-elevated' : 'bg-primary/95'
      )}
    >
      <nav className="container-max mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3" aria-label="Temp 4 Consulting home">
            <img 
              src={logo} 
              alt="Temp4 Consulting LLP" 
              width="595"
              height="339"
              className="h-9 md:h-12 w-auto flex-none"
            />
            <span className="hidden sm:inline truncate font-heading text-lg md:text-xl font-semibold text-primary-foreground">
              temp4 <span className="font-normal">consulting LLP</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={cn(
                'nav-link font-medium text-sm uppercase tracking-wide',
                isActive('/') && 'text-secondary'
              )}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={cn(
                'nav-link font-medium text-sm uppercase tracking-wide',
                isActive('/about') && 'text-secondary'
              )}
            >
              About Us
            </Link>

            {/* Services Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                onBlur={() => setTimeout(() => setIsServicesOpen(false), 150)}
                className={cn(
                  'nav-link font-medium text-sm uppercase tracking-wide flex items-center gap-1',
                  (isActive('/services') || isServicesOpen) && 'text-secondary'
                )}
                aria-expanded={isServicesOpen}
                aria-controls="desktop-services-menu"
              >
                Our Services
                <ChevronDown
                  className={cn(
                    'w-4 h-4 transition-transform duration-200',
                    isServicesOpen && 'rotate-180'
                  )}
                />
              </button>

              {isServicesOpen && (
                <div id="desktop-services-menu" className="absolute top-full left-0 mt-2 w-72 bg-card rounded-lg shadow-elevated animate-slide-down overflow-hidden">
                  <div className="py-2">
                    {services.map((service) => (
                      <Link
                        key={service.href}
                        to={service.href}
                        onClick={closeMenus}
                        className="block px-4 py-3 text-sm text-card-foreground hover:bg-accent transition-colors"
                      >
                        {service.title}
                      </Link>
                    ))}
                    <hr className="my-2 border-border" />
                    <Link
                      to="/services"
                      onClick={closeMenus}
                      className="block px-4 py-3 text-sm font-medium text-primary hover:bg-accent transition-colors"
                    >
                      View All Services →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/contact"
              className={cn(
                'nav-link font-medium text-sm uppercase tracking-wide',
                isActive('/contact') && 'text-secondary'
              )}
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-primary-foreground"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div id="mobile-navigation" className="md:hidden bg-primary border-t border-primary-foreground/10 animate-slide-down">
            <div className="py-4 space-y-1">
              <Link
                to="/"
                className="block px-4 py-3 text-primary-foreground hover:bg-primary-foreground/10 rounded"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="block px-4 py-3 text-primary-foreground hover:bg-primary-foreground/10 rounded"
              >
                About Us
              </Link>
              <div>
                <button
                  type="button"
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 text-primary-foreground hover:bg-primary-foreground/10 rounded"
                  aria-expanded={isServicesOpen}
                >
                  Our Services
                  <ChevronDown
                    className={cn(
                      'w-4 h-4 transition-transform',
                      isServicesOpen && 'rotate-180'
                    )}
                  />
                </button>
                {isServicesOpen && (
                  <div className="pl-4 space-y-1 mt-1">
                    {services.map((service) => (
                      <Link
                        key={service.href}
                        to={service.href}
                        onClick={closeMenus}
                        className="block px-4 py-2 text-sm text-primary-foreground/80 hover:text-primary-foreground"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <Link
                to="/contact"
                className="block px-4 py-3 text-primary-foreground hover:bg-primary-foreground/10 rounded"
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
