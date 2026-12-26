import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, Shield } from 'lucide-react';
import { NAV_SECTIONS } from '../../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
  isProjectPage: boolean;
}

export function Navbar({ activeSection, onNavigateSection, isProjectPage }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleLink = (id: string) => {
    setDrawerOpen(false);
    onNavigateSection(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 ${
          scrolled || isProjectPage
            ? 'border-b border-blue-300/12 bg-[#02060f]/82 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
        style={{ height: 'var(--nav-height)' }}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => handleLink('home')}
            className="flex shrink-0 items-center gap-2.5 text-left transition-opacity hover:opacity-85"
            aria-label="Aditya Ola — Return to Home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-400/10 text-cyan-300">
              <Shield className="h-4 w-4" strokeWidth={1.8} />
            </span>
            <span className="font-[var(--font-display)] text-sm font-semibold tracking-wide text-[#e8f1ff]">
              Aditya Ola
            </span>
          </button>

          {/* Desktop single-line navigation showing all 10 exact sections on xl+ */}
          <nav
            className="hidden items-center gap-1 2xl:flex xl:flex"
            aria-label="Primary navigation"
          >
            {NAV_SECTIONS.map((item) => {
              const active = !isProjectPage && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLink(item.id)}
                  className={`relative whitespace-nowrap rounded-md px-2.5 py-1.5 text-[12.5px] font-medium transition-colors duration-150 ${
                    active
                      ? 'text-cyan-300'
                      : 'text-[#a3b9d8] hover:text-[#e8f1ff]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-2.5 -bottom-[2px] h-[2px] rounded-full bg-gradient-to-r from-[#2588ff] to-[#22d3ee]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Compact tablet/mobile/laptop drawer trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-lg border border-blue-300/20 bg-[#0a1832]/70 px-3 py-2 text-xs font-medium text-[#e8f1ff] transition-colors hover:border-cyan-400/50 xl:hidden"
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>Menu</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-[#02060f]/75 backdrop-blur-sm xl:hidden"
          >
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: [0.32, 0.72, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-xs flex-col border-l border-cyan-400/20 bg-[#040c1d]/96 px-6 py-6 shadow-2xl"
              aria-label="Mobile navigation"
            >
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-[var(--font-display)] text-sm font-semibold text-[#e8f1ff]">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-col gap-1 overflow-y-auto">
                {NAV_SECTIONS.map((item) => {
                  const active = !isProjectPage && activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleLink(item.id)}
                      className={`rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                        active
                          ? 'bg-cyan-400/12 text-cyan-300 border border-cyan-400/25'
                          : 'text-[#b6c8e2] hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
