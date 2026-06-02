import { useState, ChangeEvent } from "react";
import { Menu, Search, X, ShieldAlert, Cpu, Wrench, FileText, FileCheck } from "lucide-react";

interface HeaderProps {
  activeView: string;
  setActiveView: (view: string) => void;
  onSearch: (searchTerm: string) => void;
  projectsCount: number;
}

export default function Header({
  activeView,
  setActiveView,
  onSearch,
  projectsCount,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");

  const navigationItems = [
    { id: "OVERVIEW", label: "HOME & PORTFOLIO", icon: FileCheck },
    { id: "SIMULATOR", label: "STRESS SIMULATOR", icon: Cpu },
    { id: "BLUEPRINT_LAB", label: "BLUEPRINT LAB", icon: Wrench },
    { id: "CONSULTATION", label: "CONSULTATION", icon: FileText },
  ];

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchVal(val);
    onSearch(val);
  };

  const clearSearch = () => {
    setSearchVal("");
    onSearch("");
    setIsSearchOpen(false);
  };

  return (
    <header id="site_header" className="fixed top-0 w-full h-16 bg-white z-50 border-b border-hairline">
      <div className="flex justify-between items-center px-6 md:px-12 max-w-[1440px] mx-auto h-full">
        {/* Left Section: Menu Toggle & Title */}
        <div className="flex items-center gap-4">
          <button
            id="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden hover:text-primary transition-colors p-1"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? (
              <X size={20} className="stroke-[2.5]" />
            ) : (
              <Menu size={20} className="stroke-[2.5]" />
            )}
          </button>
          
          <div 
            className="hidden md:flex items-center text-primary cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu size={18} className="stroke-[2.5]" />
          </div>

          <span
            id="brand_logo"
            onClick={() => setActiveView("OVERVIEW")}
            className="font-sans text-lg md:text-xl font-bold text-ink-primary uppercase tracking-tighter cursor-pointer hover:opacity-90 select-none"
          >
            ENGINEERED PORTFOLIO
          </span>
        </div>

        {/* Center Section: Desktop Nav Links */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-8 h-full">
          {navigationItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id.toLowerCase()}`}
                onClick={() => {
                  setActiveView(item.id);
                  isSearchOpen && clearSearch();
                }}
                className={`font-sans text-xs tracking-[0.12em] font-bold h-full flex items-center px-1 transition-all border-b-2 hover:text-primary ${
                  isActive
                    ? "border-primary text-primary"
                    : "border-transparent text-secondary hover:border-hairline"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Section: Interactive Search Toggle */}
        <div className="flex items-center gap-4">
          {isSearchOpen ? (
            <div className="relative flex items-center bg-surface-soft border border-hairline px-3 h-10 w-44 md:w-64 animate-fade-in">
              <input
                id="header-search-input"
                type="text"
                autoFocus
                placeholder="Search specs, parts, materials..."
                value={searchVal}
                onChange={handleSearchChange}
                className="w-full bg-transparent text-xs font-mono text-ink-primary placeholder:text-secondary focus:outline-none"
              />
              <button onClick={clearSearch} className="text-secondary hover:text-ink-primary">
                <X size={14} />
              </button>
            </div>
          ) : (
            <button
              id="search-toggle-btn"
              onClick={() => setIsSearchOpen(true)}
              className="text-secondary hover:text-primary transition-colors p-2"
              title="Search Technical Dossiers"
            >
              <Search size={18} className="stroke-[2.5]" />
            </button>
          )}

          <div className="hidden lg:flex items-center gap-2 border-l border-hairline pl-4 text-xs font-mono text-secondary">
            <span className="w-2 h-2 bg-emerald-500 animate-pulse"></span>
            <span>SECURE SYSTEM</span>
          </div>
        </div>
      </div>

      {/* Slide-out Mobile & Side Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-16 bg-black/40 backdrop-blur-xs z-40 animate-fade-in" onClick={() => setIsMobileMenuOpen(false)}>
          <div
            id="side-drawer"
            className="absolute left-0 top-0 w-80 max-w-full h-full bg-white border-r border-hairline p-8 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-8">
              <div>
                <p className="text-[10px] tracking-[0.2em] font-bold text-primary uppercase mb-2">SYSTEM NAVIGATION</p>
                <h3 className="font-sans text-lg font-bold text-ink-primary uppercase tracking-tight">ENGINEERING REGISTRY</h3>
              </div>

              {/* Navigation Items in Drawer */}
              <div className="space-y-2">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeView === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveView(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-4 py-3 px-4 transition-all text-left ${
                        isActive
                          ? "bg-primary text-white font-bold"
                          : "bg-surface-soft hover:bg-surface-container text-ink-body font-light"
                      }`}
                    >
                      <Icon size={16} />
                      <span className="text-xs uppercase tracking-wider">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Quick Specs Overview in Drawer */}
              <div className="border border-hairline p-4 bg-surface-card space-y-3 font-mono text-[11px] text-ink-body">
                <p className="font-bold text-primary border-b border-hairline pb-2 uppercase flex items-center gap-2">
                  <ShieldAlert size={12} /> Live Registry Dossier
                </p>
                <div className="flex justify-between">
                  <span>TOTAL ARCHIVES:</span>
                  <span className="font-bold">{projectsCount} Entries</span>
                </div>
                <div className="flex justify-between">
                  <span>COMPLIANCE STATUS:</span>
                  <span className="text-emerald-600 font-bold">AS9100/ISO9001</span>
                </div>
                <div className="flex justify-between">
                  <span>SECURITY PROTOCOL:</span>
                  <span className="font-bold">AES-256 SECURE</span>
                </div>
              </div>
            </div>

            <div className="text-[10px] font-mono text-secondary space-y-1">
              <p>PRECISION WORKSPACE v3.14</p>
              <p>© 2026 PRECISION ENGINEERING</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
