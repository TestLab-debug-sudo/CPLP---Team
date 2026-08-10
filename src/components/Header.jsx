import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { translations } from '../data/translation';
import { 
  Bell, Sun, Moon, Search, Sparkles, Languages, Check, 
  Accessibility, Menu, X, ZoomIn, ZoomOut, Eye, RefreshCw, Trophy
} from 'lucide-react';

const Header = ({ sidebarOpen, setSidebarOpen, aiOpen, setAiOpen, setActiveTab }) => {
  const { 
    user, theme, setTheme, language, setLanguage, 
    accessibility, setAccessibility, notifications, notify, resetProgress, xp, level, role
  } = useContext(AppContext);

  const [notifOpen, setNotifOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [accessOpen, setAccessOpen] = useState(false);

  const t = translations[language] || translations.en;

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handleLangChange = (lang) => {
    setLanguage(lang);
    setLangOpen(false);
  };

  const adjustFontSize = (direction) => {
    const sizes = ['sm', 'md', 'lg', 'xl'];
    let currentIndex = sizes.indexOf(accessibility.fontSize);
    
    if (direction === 'increase' && currentIndex < sizes.length - 1) {
      setAccessibility({ ...accessibility, fontSize: sizes[currentIndex + 1] });
    } else if (direction === 'decrease' && currentIndex > 0) {
      setAccessibility({ ...accessibility, fontSize: sizes[currentIndex - 1] });
    }
  };

  const toggleContrast = () => {
    setAccessibility({ ...accessibility, highContrast: !accessibility.highContrast });
  };

  const toggleMotion = () => {
    setAccessibility({ ...accessibility, reducedMotion: !accessibility.reducedMotion });
  };

  return (
    <header className="app-header glass-card">
      <div className="header-left">
        <button 
          className="hamburger-btn btn-secondary btn-icon" 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle Navigation Sidebar"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className="search-bar">
          <Search className="search-icon" size={18} />
          <input 
            type="text" 
            placeholder={t.searchPlaceholder} 
            className="search-input"
          />
        </div>
      </div>

      <div className="header-right">
        {/* AI Assistant Quick Toggle */}
        <button 
          className={`header-action-btn pulse-glow ${aiOpen ? 'active' : ''}`}
          onClick={() => setAiOpen(!aiOpen)}
          data-tooltip={t.aiAssistant}
        >
          <Sparkles size={20} className="ai-gold" />
          <span className="hide-tablet">AI Assistant</span>
        </button>

        {/* Theme Toggle */}
        <button 
          className="header-action-btn"
          onClick={toggleTheme}
          data-tooltip="Toggle Light/Dark Theme"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Language Selector */}
        <div className="relative-dropdown">
          <button 
            className="header-action-btn"
            onClick={() => {
              setLangOpen(!langOpen);
              setNotifOpen(false);
              setAccessOpen(false);
            }}
            data-tooltip="Select Interface Language"
          >
            <Languages size={20} />
          </button>
          
          {langOpen && (
            <div className="dropdown-menu glass-card">
              <button 
                className={`dropdown-item ${language === 'en' ? 'active' : ''}`}
                onClick={() => handleLangChange('en')}
              >
                <span>English</span>
                {language === 'en' && <Check size={16} />}
              </button>
              <button 
                className={`dropdown-item ${language === 'ta' ? 'active' : ''}`}
                onClick={() => handleLangChange('ta')}
              >
                <span>தமிழ் (Tamil)</span>
                {language === 'ta' && <Check size={16} />}
              </button>
              <button 
                className={`dropdown-item ${language === 'hi' ? 'active' : ''}`}
                onClick={() => handleLangChange('hi')}
              >
                <span>हिन्दी (Hindi)</span>
                {language === 'hi' && <Check size={16} />}
              </button>
            </div>
          )}
        </div>

        {/* Accessibility Panel */}
        <div className="relative-dropdown">
          <button 
            className="header-action-btn"
            onClick={() => {
              setAccessOpen(!accessOpen);
              setNotifOpen(false);
              setLangOpen(false);
            }}
            data-tooltip="Accessibility Settings"
          >
            <Accessibility size={20} />
          </button>

          {accessOpen && (
            <div className="dropdown-menu access-menu glass-card">
              <h4 className="dropdown-header">{t.accessibility}</h4>
              
              <div className="access-control-item">
                <span>Font Scaling</span>
                <div className="btn-group-sm">
                  <button className="btn btn-secondary btn-sm" onClick={() => adjustFontSize('decrease')}><ZoomOut size={14} /></button>
                  <span className="font-size-label">{accessibility.fontSize.toUpperCase()}</span>
                  <button className="btn btn-secondary btn-sm" onClick={() => adjustFontSize('increase')}><ZoomIn size={14} /></button>
                </div>
              </div>

              <button className="dropdown-item checkbox-item" onClick={toggleContrast}>
                <span>High Contrast Mode</span>
                <input type="checkbox" checked={accessibility.highContrast} readOnly />
              </button>

              <button className="dropdown-item checkbox-item" onClick={toggleMotion}>
                <span>Reduce Motion</span>
                <input type="checkbox" checked={accessibility.reducedMotion} readOnly />
              </button>

              <button className="dropdown-item reset-btn" onClick={resetProgress}>
                <RefreshCw size={14} />
                <span>Reset All Data</span>
              </button>
            </div>
          )}
        </div>

        {/* Notification Bell */}
        <div className="relative-dropdown">
          <button 
            className="header-action-btn relative"
            onClick={() => {
              setNotifOpen(!notifOpen);
              setLangOpen(false);
              setAccessOpen(false);
            }}
            data-tooltip={t.notifications}
          >
            <Bell size={20} />
            {notifications.some(n => !n.read) && <span className="notification-dot"></span>}
          </button>

          {notifOpen && (
            <div className="dropdown-menu notification-menu glass-card">
              <h4 className="dropdown-header">{t.notifications}</h4>
              <div className="notification-list">
                {notifications.length === 0 ? (
                  <p className="no-notifications">No new updates</p>
                ) : (
                  notifications.map(n => (
                    <div key={n.id} className={`notification-item ${n.read ? 'read' : ''}`}>
                      <p className="notification-text">{n.text}</p>
                      <span className="notification-tag">{n.type.toUpperCase()}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Gamified XP and Level Badge */}
        {role !== 'admin' && (
          <div className="header-xp-badge" style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(147, 51, 234, 0.1)', border: '1px solid rgba(147, 51, 234, 0.2)', padding: '6px 12px', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', fontWeight: '700', color: 'var(--color-primary-light)' }}>
            <Trophy size={14} className="ai-gold" />
            <span>Lvl {level}</span>
            <span className="hide-tablet" style={{ fontSize: '0.75rem', opacity: 0.8 }}>({xp} XP)</span>
          </div>
        )}

        {/* Profile Avatar Badge */}
        <div 
          className="header-profile-badge"
          onClick={() => setActiveTab('profile')}
        >
          <div className="profile-avatar">{user.avatar}</div>
          <div className="profile-details hide-tablet">
            <span className="profile-name">{user.name}</span>
            <span className="profile-level">{user.programmingExp}</span>
          </div>
        </div>
      </div>

      <style>{`
        .app-header {
          position: fixed;
          top: 0;
          left: 260px;
          right: 0;
          height: 70px;
          border-radius: 0;
          border-left: none;
          border-top: none;
          border-bottom: 1px solid var(--border-glass);
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          z-index: 900;
          transition: left var(--transition-speed) ease;
        }

        @media (max-width: 1024px) {
          .app-header {
            left: 80px; /* mini-sidebar align */
          }
        }

        @media (max-width: 768px) {
          .app-header {
            left: 0;
            padding: 0 16px;
          }
        }

        .header-left, .header-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .hamburger-btn {
          display: none;
        }

        @media (max-width: 768px) {
          .hamburger-btn {
            display: inline-flex;
          }
        }

        .search-bar {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-glass);
          border-radius: var(--radius-sm);
          padding: 8px 14px;
          width: 320px;
          max-width: 100%;
        }

        body.light-mode .search-bar {
          background: rgba(0, 0, 0, 0.02);
        }

        @media (max-width: 640px) {
          .search-bar {
            display: none; /* Hide search input on mobile header */
          }
        }

        .search-icon {
          color: var(--text-muted);
        }

        .search-input {
          background: transparent;
          border: none;
          outline: none;
          color: var(--text-primary);
          font-family: var(--font-sans);
          font-size: 0.9rem;
          width: 100%;
        }

        .header-action-btn {
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          color: var(--text-primary);
          padding: 10px 16px;
          border-radius: var(--radius-sm);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-sans);
          font-size: 0.9rem;
          font-weight: 600;
          transition: all var(--transition-speed) ease;
        }

        .header-action-btn:hover {
          background: var(--bg-glass-hover);
          border-color: var(--border-glass-focus);
        }

        .header-action-btn.active {
          background: rgba(147, 51, 234, 0.15);
          border-color: var(--color-primary);
        }

        .ai-gold {
          color: #f59e0b;
        }

        .relative {
          position: relative;
        }

        .notification-dot {
          position: absolute;
          top: 6px;
          right: 6px;
          width: 8px;
          height: 8px;
          background: var(--color-error);
          border-radius: 50%;
          border: 1.5px solid var(--bg-primary);
        }

        .relative-dropdown {
          position: relative;
        }

        .dropdown-menu {
          position: absolute;
          top: 130%;
          right: 0;
          width: 220px;
          padding: 8px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          z-index: 1001;
          box-shadow: var(--shadow-lg);
          border-radius: var(--radius-sm);
          animation: dropdown-fade 0.2s ease;
        }

        .dropdown-menu.notification-menu {
          width: 320px;
          max-height: 400px;
          overflow-y: auto;
        }

        .dropdown-menu.access-menu {
          width: 280px;
        }

        .dropdown-header {
          padding: 8px 12px;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          border-bottom: 1px solid var(--border-glass);
          margin-bottom: 8px;
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 10px 12px;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          border-radius: var(--radius-sm);
          cursor: pointer;
          font-family: var(--font-sans);
          font-size: 0.9rem;
          text-align: left;
          transition: all var(--transition-speed) ease;
        }

        .dropdown-item:hover {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-primary);
        }

        .dropdown-item.active {
          color: var(--color-primary-light);
          font-weight: 600;
        }

        .checkbox-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .checkbox-item input {
          cursor: pointer;
        }

        .access-control-item {
          padding: 8px 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .btn-group-sm {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .font-size-label {
          font-size: 0.8rem;
          font-weight: 700;
          min-width: 24px;
          text-align: center;
        }

        .reset-btn {
          color: var(--color-error);
          justify-content: center;
          gap: 8px;
          margin-top: 8px;
          border-top: 1px solid var(--border-glass);
        }

        .reset-btn:hover {
          background: rgba(239, 68, 68, 0.08);
        }

        .notification-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .notification-item {
          padding: 10px 12px;
          border-radius: var(--radius-sm);
          background: rgba(255, 255, 255, 0.02);
          border-left: 3px solid var(--color-primary);
        }

        .notification-item.read {
          opacity: 0.6;
          border-left-color: var(--text-muted);
        }

        .notification-text {
          font-size: 0.85rem;
          line-height: 1.4;
          margin-bottom: 4px;
          color: var(--text-primary);
        }

        .notification-tag {
          font-size: 0.65rem;
          font-weight: 700;
          color: var(--text-muted);
        }

        .no-notifications {
          padding: 24px;
          text-align: center;
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        .header-profile-badge {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-glass);
          padding: 6px 12px;
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: border-color var(--transition-speed) ease;
        }

        .header-profile-badge:hover {
          border-color: var(--color-primary-light);
        }

        .profile-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--color-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
        }

        .profile-details {
          display: flex;
          flex-direction: column;
          line-height: 1.2;
        }

        .profile-name {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .profile-level {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        @keyframes dropdown-fade {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 1024px) {
          .hide-tablet {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
