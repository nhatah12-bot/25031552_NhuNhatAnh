import React, { useState } from 'react';
import { Menu, PencilLine, Check, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  isEditMode: boolean;
  onToggleEditMode: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'projects', label: 'Projects' },
  { id: 'reflection', label: 'Reflection' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isEditMode,
  onToggleEditMode,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#185C3A]/12 bg-[#F8F7F2]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="whitespace-nowrap shrink-0 text-base font-bold tracking-tight text-[#14261C] hover:text-[#185C3A] transition-colors"
        >
          NHỮ NHẬT ANH
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors border-b-2 ${
                  isActive
                    ? 'border-[#185C3A] text-[#185C3A]'
                    : 'border-transparent text-[#4A5D52] hover:text-[#14261C] hover:border-[#185C3A]/30'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#185C3A]/20 p-2.5 text-[#14261C] hover:bg-[#DCE9DF]/50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#185C3A]/12 bg-[#F8F7F2] px-4 py-4">
          <nav aria-label="Điều hướng di động" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#DCE9DF]/70 text-[#185C3A]'
                      : 'text-[#14261C] hover:bg-[#E8E3D8]/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                onToggleEditMode();
                setMobileMenuOpen(false);
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#185C3A] px-4 py-2.5 text-sm font-semibold text-[#F8F7F2] hover:bg-[#11442B] transition-colors cursor-pointer"
            >
              {isEditMode ? <Check className="h-4 w-4" /> : <PencilLine className="h-4 w-4" />}
              <span>{isEditMode ? 'Hoàn tất sửa' : 'Chỉnh sửa nội dung'}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
