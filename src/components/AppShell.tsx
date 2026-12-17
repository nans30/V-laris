import { useState, type ReactNode } from 'react';
import {
  BookPathIcon,
  CollapseRailIcon,
  MoonIcon,
  NotebookIcon,
  RepeatCycleIcon,
  SlidersIcon,
  SunIcon,
  VolarisMark
} from './Icons';

export type NavTab = 'learn' | 'review' | 'glossary';

interface AppShellProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  dueReviewCount: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenSettings: () => void;
  activeLanguageCode: string;
  children: ReactNode;
}

export function AppShell({
  activeTab,
  onSelectTab,
  dueReviewCount,
  theme,
  onToggleTheme,
  onOpenSettings,
  activeLanguageCode,
  children
}: AppShellProps) {
  const [railCollapsed, setRailCollapsed] = useState(false);

  const navItems: Array<{
    id: NavTab;
    label: string;
    icon: ReactNode;
    badge?: number;
  }> = [
    { id: 'learn', label: 'Belajar', icon: <BookPathIcon size={20} /> },
    {
      id: 'review',
      label: 'Ulangi',
      icon: <RepeatCycleIcon size={20} />,
      badge: dueReviewCount > 0 ? dueReviewCount : undefined
    },
    { id: 'glossary', label: 'Kamus Saya', icon: <NotebookIcon size={20} /> }
  ];

  const themeLabel = theme === 'light' ? 'Mode Gelap' : 'Mode Terang';

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Langsung ke konten utama
      </a>

      {/* Mobile & Tablet Top Bar */}
      <header className="top-bar">
        <a
          className="brand-wordmark"
          href="#main-content"
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('learn');
          }}
        >
          <VolarisMark size={28} />
          <span className="brand-name">Vólaris</span>
          <span className="brand-edition">{activeLanguageCode.toUpperCase()}</span>
        </a>

        <nav className="tablet-nav" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`tablet-nav-btn${activeTab === item.id ? ' is-active' : ''}`}
              aria-current={activeTab === item.id ? 'page' : undefined}
              onClick={() => onSelectTab(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span className="nav-count-badge" aria-label={`${item.badge} perlu diulang`}>
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="top-bar-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onOpenSettings}
            aria-label="Atur target harian"
          >
            <SlidersIcon size={18} />
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Ubah ke ${themeLabel}`}
          >
            {theme === 'light' ? <MoonIcon size={18} /> : <SunIcon size={18} />}
          </button>
        </div>
      </header>

      {/* Desktop Left Rail */}
      <aside
        className={`desktop-rail${railCollapsed ? ' is-collapsed' : ''}`}
        aria-label="Navigasi samping"
      >
        <div className="rail-header">
          <a
            className="brand-wordmark"
            href="#main-content"
            onClick={(e) => {
              e.preventDefault();
              onSelectTab('learn');
            }}
          >
            <VolarisMark size={28} />
            {!railCollapsed && (
              <>
                <span className="brand-name">Vólaris</span>
                <span className="brand-edition">{activeLanguageCode.toUpperCase()}</span>
              </>
            )}
          </a>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setRailCollapsed((prev) => !prev)}
            aria-expanded={!railCollapsed}
            aria-label={railCollapsed ? 'Perlebar menu samping' : 'Ringkas menu samping'}
          >
            <CollapseRailIcon size={18} />
          </button>
        </div>

        <nav aria-label="Menu belajar">
          <p className="rail-group-label">Ruang Belajar</p>
          <div className="rail-nav-list">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`rail-nav-btn${activeTab === item.id ? ' is-active' : ''}`}
                aria-current={activeTab === item.id ? 'page' : undefined}
                aria-label={railCollapsed ? item.label : undefined}
                onClick={() => onSelectTab(item.id)}
              >
                <span className="rail-nav-btn-left">
                  {item.icon}
                  <span className="rail-nav-label">{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span className="nav-count-badge" aria-label={`${item.badge} perlu diulang`}>
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </nav>

        <div className="rail-footer">
          <button
            type="button"
            className="rail-nav-btn"
            onClick={onOpenSettings}
            aria-label={railCollapsed ? 'Target Harian' : undefined}
          >
            <span className="rail-nav-btn-left">
              <SlidersIcon size={18} />
              <span className="rail-nav-label">Target Harian</span>
            </span>
          </button>
          <button
            type="button"
            className="rail-nav-btn"
            onClick={onToggleTheme}
            aria-label={railCollapsed ? `Ubah ke ${themeLabel}` : undefined}
          >
            <span className="rail-nav-btn-left">
              {theme === 'light' ? <MoonIcon size={18} /> : <SunIcon size={18} />}
              <span className="rail-nav-label">{themeLabel}</span>
            </span>
          </button>
        </div>
      </aside>

      <main id="main-content" className="app-main" tabIndex={-1}>
        {children}
      </main>

      {/* Mobile Fixed Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="Navigasi bawah">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`bottom-nav-btn${activeTab === item.id ? ' is-active' : ''}`}
            aria-current={activeTab === item.id ? 'page' : undefined}
            onClick={() => onSelectTab(item.id)}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.badge !== undefined && (
              <span className="nav-count-badge" aria-label={`${item.badge} perlu diulang`}>
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>
    </div>
  );
}
