import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { translations } from '../data/translation';
import { 
  LayoutDashboard, BookOpen, Map, Code2, ClipboardCheck, 
  BarChart2, Award, Bookmark, FileCode, History, User, Settings, LogOut, Terminal,
  Briefcase, Trophy, ShieldAlert
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, sidebarOpen, setSidebarOpen }) => {
  const { language, handleLogout, streak, user, role, setRole, notify } = useContext(AppContext);
  const t = translations[language] || translations.en;

  let menuItems = [];
  if (role === 'admin') {
    menuItems = [
      { id: 'admin-portal', label: 'Admin Dashboard', icon: ShieldAlert }
    ];
  } else {
    menuItems = [
      { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
      { id: 'learn', label: t.learn, icon: BookOpen },
      { id: 'roadmap', label: t.roadmap, icon: Map },
      { id: 'practice', label: t.practice, icon: Code2 },
      { id: 'interview', label: 'Interview Prep', icon: Briefcase },
      { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
      { id: 'assessments', label: t.assessments, icon: ClipboardCheck },
      { id: 'results', label: t.results, icon: BarChart2 },
      { id: 'certificates', label: t.certificates, icon: Award },
      { id: 'bookmarks', label: t.bookmarks, icon: Bookmark },
      { id: 'saved-codes', label: t.savedCodes, icon: FileCode },
      { id: 'learning-history', label: t.learningHistory, icon: History },
      { id: 'profile', label: t.profile, icon: User },
      { id: 'settings', label: t.settings, icon: Settings }
    ];
  }

  return (
    <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
      <div className="sidebar-logo">
        <Terminal className="logo-icon" />
        <span className="logo-text">Aura<span className="accent">Code</span></span>
      </div>

      {role !== 'admin' && (
        <div className="sidebar-streak-badge">
          <span className="streak-icon">🔥</span>
          <span className="streak-count">{streak} Day Streak</span>
        </div>
      )}

      <nav className="sidebar-menu">
        {menuItems.map(item => {
          const IconComponent = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setSidebarOpen(false); // Close sidebar on mobile tap
              }}
              className={`menu-btn ${activeTab === item.id ? 'active' : ''}`}
            >
              <IconComponent className="menu-icon" />
              <span className="menu-label">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <button className="menu-btn logout-btn" onClick={handleLogout}>
          <LogOut className="menu-icon" />
          <span className="menu-label">{t.logout}</span>
        </button>
      </div>

      <style>{`
        .sidebar {
          width: 260px;
          height: 100vh;
          position: fixed;
          top: 0;
          left: 0;
          background: var(--bg-glass);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-right: 1px solid var(--border-glass);
          display: flex;
          flex-direction: column;
          z-index: 1000;
          transition: transform var(--transition-speed) ease;
        }

        .sidebar-logo {
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 12px;
          border-bottom: 1px solid var(--border-glass);
        }

        .logo-icon {
          width: 28px;
          height: 28px;
          color: var(--color-primary-light);
        }

        .logo-text {
          font-size: 1.35rem;
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .logo-text .accent {
          background: linear-gradient(135deg, var(--color-primary-light), var(--color-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .sidebar-streak-badge {
          margin: 16px 24px 8px 24px;
          padding: 10px 16px;
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.2);
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--color-accent);
        }

        .sidebar-menu {
          flex: 1;
          padding: 16px 16px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .menu-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 12px 16px;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          border-radius: var(--radius-sm);
          cursor: pointer;
          font-family: var(--font-sans);
          font-size: 0.95rem;
          font-weight: 500;
          text-align: left;
          transition: all var(--transition-speed) ease;
        }

        .menu-btn:hover {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-primary);
        }

        body.light-mode .menu-btn:hover {
          background: rgba(0, 0, 0, 0.03);
        }

        .menu-btn.active {
          background: linear-gradient(135deg, var(--color-primary), rgba(147, 51, 234, 0.4));
          color: white;
          border-left: 3px solid var(--color-secondary);
          font-weight: 600;
        }

        body.high-contrast .menu-btn.active {
          border: 2px solid var(--border-glass-focus);
          background: var(--bg-glass-hover);
        }

        .menu-icon {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
        }

        .sidebar-footer {
          padding: 16px;
          border-top: 1px solid var(--border-glass);
        }

        .logout-btn {
          color: var(--color-error);
        }

        .logout-btn:hover {
          background: rgba(239, 68, 68, 0.1);
          color: var(--color-error);
        }

        /* Mobile Sidebar adjustments */
        @media (max-width: 768px) {
          .sidebar {
            transform: translateX(-100%);
          }

          .sidebar.open {
            transform: translateX(0);
          }
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;
