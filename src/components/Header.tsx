import React, { useState } from 'react';
import { Menu, X, FileEdit } from 'lucide-react';
import { NavSection } from '../types/qms';

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
}

const PRIMARY_NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'diagnostic', label: 'Diagnostic' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'scenarios', label: 'Practice' },
  { id: 'support', label: 'Support' },
];

export const Header: React.FC<HeaderProps> = ({ activeSection, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (section: NavSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-[#FAF6EF]/95 backdrop-blur-sm border-b border-[#DDD3C2]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Subtle NHS / CNWL Brand Mark (single-line) */}
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 group"
          aria-label="CNWL QMS Hub Home"
        >
          <span className="inline-flex items-center justify-center bg-[#005EB8] text-white font-sans font-bold italic text-xs tracking-wider px-2 py-0.5 rounded-[2px]">
            NHS
          </span>
          <span className="font-serif font-semibold text-base sm:text-lg tracking-tight text-[#0F3D3E] group-hover:text-[#0A2B2C] transition-colors">
            CNWL QMS Hub
          </span>
        </button>

        {/* Zone 2: Five concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#0F3D3E]'
                    : 'text-[#43535A] hover:text-[#182328]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0F3D3E]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action — Team Workspace + Mobile Menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('workspace')}
            aria-current={activeSection === 'workspace' ? 'page' : undefined}
            className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeSection === 'workspace'
                ? 'bg-[#0A2B2C] text-[#FAF6EF] ring-2 ring-[#0F3D3E] ring-offset-2 ring-offset-[#FAF6EF]'
                : 'bg-[#0F3D3E] text-[#FAF6EF] hover:bg-[#0A2B2C]'
            }`}
          >
            <FileEdit className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Team Workspace</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#DDD3C2] bg-white text-[#182328] hover:bg-[#F3ECE0] transition-colors cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#DDD3C2] bg-[#FAF6EF] px-4 py-3 space-y-1"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left px-3 py-3 rounded-md text-sm font-medium transition-colors flex items-center justify-between cursor-pointer ${
                  isActive
                    ? 'bg-[#F3ECE0] text-[#0F3D3E] font-semibold'
                    : 'text-[#43535A] hover:bg-[#F3ECE0]/60 hover:text-[#182328]'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-2 border-t border-[#DDD3C2]">
            <button
              type="button"
              onClick={() => handleSelect('workspace')}
              aria-current={activeSection === 'workspace' ? 'page' : undefined}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-md bg-[#0F3D3E] text-[#FAF6EF] hover:bg-[#0A2B2C] transition-colors cursor-pointer"
            >
              <FileEdit className="w-4 h-4" aria-hidden="true" />
              <span>Open Team Workspace</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
