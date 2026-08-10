import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { translations } from '../data/translation';
import { 
  Settings as SettingsIcon, Mail, Phone, Lock, Eye, EyeOff, 
  Trash2, ShieldAlert, Sparkles, Languages, Check, ZoomIn
} from 'lucide-react';

const Settings = () => {
  const { 
    user, setUser, theme, setTheme, language, setLanguage, 
    accessibility, setAccessibility, resetProgress, notify 
  } = useContext(AppContext);

  const t = translations[language] || translations.en;

  // Account inputs
  const [emailVal, setEmailVal] = useState(user.email);
  const [phoneVal, setPhoneVal] = useState(user.phone);
  const [passVal, setPassVal] = useState("");
  const [showPass, setShowPass] = useState(false);

  // Notification checkbox states
  const [notifPreferences, setNotifPreferences] = useState({
    lessons: true,
    achieve: true,
    recommend: true,
    streaks: true
  });

  const handleAccountSubmit = (e) => {
    e.preventDefault();
    setUser({
      ...user,
      email: emailVal,
      phone: phoneVal
    });
    notify("Account credentials updated successfully!", "success");
  };

  const handleNotifToggle = (key) => {
    setNotifPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
    notify("Notification preferences updated.", "info");
  };

  const handleDeleteAccountClick = () => {
    if (confirm("WARNING: This will delete your account permanently. All completed lessons, certificates, and saved codes will be lost forever. Do you wish to proceed?")) {
      resetProgress();
    }
  };

  const toggleHighContrast = () => {
    setAccessibility({
      ...accessibility,
      highContrast: !accessibility.highContrast
    });
  };

  const toggleReducedMotion = () => {
    setAccessibility({
      ...accessibility,
      reducedMotion: !accessibility.reducedMotion
    });
  };

  const adjustFontSize = (sz) => {
    setAccessibility({
      ...accessibility,
      fontSize: sz
    });
  };

  return (
    <div className="settings-view fade-in">
      <section className="settings-header glass-card">
        <h2>{t.settings} Panel</h2>
        <p>Manage security credentials, accessibility overrides, notifications, and language translations.</p>
      </section>

      <div className="grid-2 settings-grid">
        {/* Left Column: Account Settings */}
        <div className="settings-column">
          {/* Credentials */}
          <div className="glass-card settings-card">
            <h3>Account Details</h3>
            <form onSubmit={handleAccountSubmit}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input 
                  type="email" 
                  value={emailVal} 
                  onChange={(e) => setEmailVal(e.target.value)} 
                  className="form-input" 
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input 
                  type="tel" 
                  value={phoneVal} 
                  onChange={(e) => setPhoneVal(e.target.value)} 
                  className="form-input" 
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Update Password</label>
                <div className="input-with-icon" style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
                  <input 
                    type={showPass ? "text" : "password"} 
                    value={passVal} 
                    onChange={(e) => setPassVal(e.target.value)} 
                    placeholder="Enter new password"
                    className="form-input" 
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPass(!showPass)}
                    style={{ position: 'absolute', right: '14px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-sm">Update Details</button>
            </form>
          </div>

          {/* Preferences */}
          <div className="glass-card settings-card">
            <h3>Notification Preferences</h3>
            <div className="checkbox-list">
              <label className="checkbox-setting-row">
                <input 
                  type="checkbox" 
                  checked={notifPreferences.lessons} 
                  onChange={() => handleNotifToggle('lessons')}
                />
                <div>
                  <span className="checkbox-label">Lesson Reminders</span>
                  <p className="checkbox-desc">Daily reminder notifications to complete target syllabi.</p>
                </div>
              </label>

              <label className="checkbox-setting-row">
                <input 
                  type="checkbox" 
                  checked={notifPreferences.achieve} 
                  onChange={() => handleNotifToggle('achieve')}
                />
                <div>
                  <span className="checkbox-label">Certificates & Achievements</span>
                  <p className="checkbox-desc">Receive alert messages when dynamic certifications issue.</p>
                </div>
              </label>

              <label className="checkbox-setting-row">
                <input 
                  type="checkbox" 
                  checked={notifPreferences.recommend} 
                  onChange={() => handleNotifToggle('recommend')}
                />
                <div>
                  <span className="checkbox-label">AI Learning Suggestions</span>
                  <p className="checkbox-desc">Suggestions on next lesson and weak topics from Aura.</p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Style, Language, and Accessibility */}
        <div className="settings-column">
          {/* Display themes */}
          <div className="glass-card settings-card">
            <h3>Theme and Language</h3>
            
            <div className="form-group">
              <label className="form-label">{t.theme}</label>
              <div className="select-buttons-grid">
                {['dark', 'light'].map(thm => (
                  <button 
                    key={thm}
                    className={`select-card ${theme === thm ? 'active' : ''}`}
                    onClick={() => setTheme(thm)}
                  >
                    <span>{thm.toUpperCase()} MODE</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{t.language}</label>
              <div className="select-list">
                {[
                  { code: 'en', label: 'English' },
                  { code: 'ta', label: 'தமிழ் (Tamil)' },
                  { code: 'hi', label: 'हिन्दी (Hindi)' }
                ].map(langItem => (
                  <button
                    key={langItem.code}
                    className={`select-list-item ${language === langItem.code ? 'active' : ''}`}
                    onClick={() => setLanguage(langItem.code)}
                  >
                    <span>{langItem.label}</span>
                    {language === langItem.code && <Check size={16} className="checked-icon" />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Accessibility Settings */}
          <div className="glass-card settings-card">
            <h3>Accessibility Overrides</h3>
            
            <div className="form-group">
              <label className="form-label">Font Scaling</label>
              <div className="select-buttons-grid">
                {['sm', 'md', 'lg', 'xl'].map(sz => (
                  <button
                    key={sz}
                    className={`select-card ${accessibility.fontSize === sz ? 'active' : ''}`}
                    onClick={() => adjustFontSize(sz)}
                  >
                    <span>{sz.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="checkbox-list">
              <label className="checkbox-setting-row">
                <input 
                  type="checkbox" 
                  checked={accessibility.highContrast} 
                  onChange={toggleHighContrast}
                />
                <div>
                  <span className="checkbox-label">High Contrast Colors</span>
                  <p className="checkbox-desc">Increases clarity with pure white elements and black backgrounds.</p>
                </div>
              </label>

              <label className="checkbox-setting-row">
                <input 
                  type="checkbox" 
                  checked={accessibility.reducedMotion} 
                  onChange={toggleReducedMotion}
                />
                <div>
                  <span className="checkbox-label">Reduced Motion</span>
                  <p className="checkbox-desc">Deactivates CSS loops and dashboard animations.</p>
                </div>
              </label>
            </div>
          </div>

          {/* Delete section */}
          <div className="glass-card settings-card danger-card">
            <h3>Account Management</h3>
            <p className="card-description">Proceed with caution. Deleting account cleans mock training sets completely.</p>
            <button className="btn btn-danger btn-sm" onClick={handleDeleteAccountClick}>
              <Trash2 size={14} /> Delete Account
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .settings-view {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .settings-header {
          padding: 20px 24px;
        }

        .settings-grid {
          gap: 24px;
        }

        .settings-column {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .settings-card h3 {
          font-size: 1.15rem;
          margin-bottom: 16px;
          border-bottom: 1px solid var(--border-glass);
          padding-bottom: 8px;
        }

        .checkbox-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .checkbox-setting-row {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          cursor: pointer;
        }

        .checkbox-setting-row input {
          margin-top: 4px;
          cursor: pointer;
        }

        .checkbox-label {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .checkbox-desc {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 0;
          line-height: 1.4;
        }

        .danger-card {
          border-color: var(--color-error);
          background: rgba(239, 68, 68, 0.02);
        }

        .danger-card h3 {
          color: var(--color-error);
          border-color: rgba(239, 68, 68, 0.15);
        }
      `}</style>
    </div>
  );
};

export default Settings;
