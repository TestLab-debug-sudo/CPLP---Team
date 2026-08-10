import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { translations } from '../data/translation';
import { coursesData } from '../data/courses';
import { 
  User, History, FileCode, Edit3, Save, Trash2, 
  Search, Eye, Plus, Play, CheckCircle, Award
} from 'lucide-react';

const Profile = () => {
  const { 
    user, setUser, savedCodes, handleSaveCode, handleUpdateCode, 
    handleDeleteCode, completedLessons, completedCourses, assessmentHistory, 
    language, notify 
  } = useContext(AppContext);

  const t = translations[language] || translations.en;

  // Active section inside profile: "info" | "history" | "codes"
  const [secTab, setSecTab] = useState("info");

  // Editing profile fields
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editGoals, setEditGoals] = useState(user.goals);
  const [editPhone, setEditPhone] = useState(user.phone);
  const [editAvatar, setEditAvatar] = useState(user.avatar);

  // Saved codes filter
  const [codeSearch, setCodeSearch] = useState("");
  const [viewingCode, setViewingCode] = useState(null); // { id, title, language, code }
  const [isEditingCode, setIsEditingCode] = useState(false);
  const [editingCodeText, setEditingCodeText] = useState("");

  const avatarOptions = ["🎓", "💻", "🚀", "😺", "👾", "🦊", "🌟", "💡"];

  const handleProfileSave = (e) => {
    e.preventDefault();
    setUser({
      ...user,
      name: editName,
      goals: editGoals,
      phone: editPhone,
      avatar: editAvatar
    });
    setIsEditing(false);
    notify("Profile updated successfully!", "success");
  };

  const handleCreateNewCode = () => {
    const title = prompt("Enter script title:", "Unnamed Script");
    if (!title) return;
    const lang = prompt("Enter language (python, javascript, sql):", "python");
    if (!lang) return;
    
    handleSaveCode(title, lang.toLowerCase(), "# Write code here\n");
    notify("New script created in library!", "success");
  };

  const handleOpenCodeModal = (codeItem) => {
    setViewingCode(codeItem);
    setEditingCodeText(codeItem.code);
    setIsEditingCode(false);
  };

  const handleSaveEditedCode = () => {
    handleUpdateCode(viewingCode.id, editingCodeText);
    setViewingCode({ ...viewingCode, code: editingCodeText });
    setIsEditingCode(false);
    notify("Script saved successfully!", "success");
  };

  const handleDeleteSavedCodeClick = (id) => {
    if (confirm("Delete this code script permanently?")) {
      handleDeleteCode(id);
      setViewingCode(null);
      notify("Script deleted.", "info");
    }
  };

  const filteredCodes = savedCodes.filter(item => 
    item.title.toLowerCase().includes(codeSearch.toLowerCase()) ||
    item.language.toLowerCase().includes(codeSearch.toLowerCase())
  );

  return (
    <div className="profile-view-wrapper fade-in">
      {/* Profile Header */}
      <section className="profile-top-banner glass-card">
        <div className="profile-top-left">
          <span className="profile-top-avatar">{user.avatar}</span>
          <div className="profile-top-texts">
            <h2>{user.name}</h2>
            <p className="profile-meta-txt">{user.email} | {user.phone}</p>
            <div className="badge-row">
              <span className="badge badge-primary">{user.programmingExp} Coder</span>
              <span className="badge badge-secondary">{user.career}</span>
            </div>
          </div>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={() => { setIsEditing(true); setSecTab("info"); }}>
          <Edit3 size={14} /> Edit Profile
        </button>
      </section>

      {/* Sub tabs bar */}
      <div className="profile-sec-tabs glass-card">
        <button className={`sec-tab-btn ${secTab === 'info' ? 'active' : ''}`} onClick={() => setSecTab('info')}>
          <User size={16} /> Profile Details
        </button>
        <button className={`sec-tab-btn ${secTab === 'history' ? 'active' : ''}`} onClick={() => setSecTab('history')}>
          <History size={16} /> Learning History
        </button>
        <button className={`sec-tab-btn ${secTab === 'codes' ? 'active' : ''}`} onClick={() => setSecTab('codes')}>
          <FileCode size={16} /> {t.savedCodes} ({savedCodes.length})
        </button>
      </div>

      <div className="profile-bottom-content">
        {secTab === 'info' && (
          /* Profile Details Cards */
          <div className="profile-info-grid">
            {isEditing ? (
              <form onSubmit={handleProfileSave} className="glass-card edit-profile-form fade-in">
                <h3>Edit Student Profile</h3>
                
                <div className="avatar-picker-section">
                  <span className="form-label">Choose Avatar Emoji</span>
                  <div className="avatar-grid-picker">
                    {avatarOptions.map(av => (
                      <button 
                        key={av} 
                        type="button"
                        className={`avatar-choice ${editAvatar === av ? 'active' : ''}`}
                        onClick={() => setEditAvatar(av)}
                      >
                        {av}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input type="text" className="form-input" value={editName} onChange={(e) => setEditName(e.target.value)} required />
                </div>

                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input type="tel" className="form-input" value={editPhone} onChange={(e) => setEditPhone(e.target.value)} required />
                </div>

                <div className="form-group">
                  <label className="form-label">Learning Goals Target</label>
                  <input type="text" className="form-input" value={editGoals} onChange={(e) => setEditGoals(e.target.value)} required />
                </div>

                <div className="wizard-buttons-row">
                  <button type="button" className="btn btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary"><Save size={16} /> Save Changes</button>
                </div>
              </form>
            ) : (
              <div className="glass-card info-details-card fade-in">
                <h3>Account Objectives</h3>
                <div className="details-list-rows">
                  <div className="detail-row">
                    <span className="detail-key">Learning Goals:</span>
                    <span className="detail-val">{user.goals}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-key">Career Target:</span>
                    <span className="detail-val">{user.career}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-key">Learning Style:</span>
                    <span className="detail-val">{user.style}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-key">Status:</span>
                    <span className="detail-val text-success">Verified Active Onboarded</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {secTab === 'history' && (
          /* timelines logs */
          <div className="glass-card learning-history-timeline fade-in">
            <h3>Lesson & Exam History</h3>
            
            <div className="history-sections-split">
              {/* Passed courses */}
              <div className="history-section-col">
                <h4>Completed Courses</h4>
                {completedCourses.length === 0 ? (
                  <p className="no-history-txt">No completed courses yet. Finish all roadmap modules to earn certificates.</p>
                ) : (
                  <div className="completed-courses-history">
                    {completedCourses.map(courseId => (
                      <div key={courseId} className="history-course-card glass-card">
                        <Award size={18} className="gold" />
                        <div>
                          <h5>{coursesData[courseId]?.name || courseId} Syllabus Completed</h5>
                          <span className="history-date">Verified Academic Status</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Assessment entries */}
              <div className="history-section-col">
                <h4>Assessment Record Log</h4>
                {assessmentHistory.length === 0 ? (
                  <p className="no-history-txt">No exam submissions found.</p>
                ) : (
                  <div className="completed-courses-history">
                    {assessmentHistory.map(rec => (
                      <div key={rec.id} className="history-course-card glass-card">
                        <CheckCircle size={18} className="green" />
                        <div>
                          <h5>{rec.language} Advanced Assessment</h5>
                          <p className="history-sub-meta">Score: <strong>{rec.score}%</strong> | Time: {rec.timeTaken}</p>
                          <span className="history-date">Submitted: {rec.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {secTab === 'codes' && (
          /* Saved Codes List CRUD */
          <div className="glass-card saved-codes-manager fade-in">
            <div className="codes-header-row">
              <div className="search-bar">
                <Search size={16} />
                <input 
                  type="text" 
                  placeholder="Search code library..." 
                  value={codeSearch}
                  onChange={(e) => setCodeSearch(e.target.value)}
                  className="search-input"
                />
              </div>
              <button className="btn btn-accent btn-sm" onClick={handleCreateNewCode}>
                <Plus size={14} /> Add New Code
              </button>
            </div>

            {filteredCodes.length === 0 ? (
              <p className="no-codes-text">No code scripts match search filters.</p>
            ) : (
              <div className="grid-2 codes-library-grid">
                {filteredCodes.map(item => (
                  <div key={item.id} className="glass-card code-library-item-card">
                    <div className="code-card-header">
                      <h4>{item.title}</h4>
                      <span className="badge badge-secondary">{item.language.toUpperCase()}</span>
                    </div>
                    <pre className="code-snippet-preview">
                      <code>{item.code.substring(0, 100)}{item.code.length > 100 ? "..." : ""}</code>
                    </pre>
                    <div className="code-card-footer">
                      <span className="timestamp-txt">Edited: {new Date(item.timestamp).toLocaleDateString()}</span>
                      <button className="btn btn-secondary btn-sm" onClick={() => handleOpenCodeModal(item)}>
                        <Eye size={12} /> Open File
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Code Editor Modal view */}
      {viewingCode && (
        <div className="cert-modal-overlay fade-in">
          <div className="cert-modal-card glass-card editor-modal-card">
            <div className="modal-header-row">
              <h3>Code Viewer: {viewingCode.title}</h3>
              <div className="btn-group-sm">
                <button className="btn btn-danger btn-sm" onClick={() => handleDeleteSavedCodeClick(viewingCode.id)}>
                  <Trash2 size={14} /> Delete
                </button>
                <button className="btn btn-secondary btn-icon" onClick={() => setViewingCode(null)}>
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="code-sandbox-editor-split" style={{ padding: '24px' }}>
              <div className="sandbox-editor-box">
                <div className="editor-control-header">
                  <span>source.{viewingCode.language === 'javascript' ? 'js' : 'py'}</span>
                  {isEditingCode ? (
                    <button className="btn btn-accent btn-sm" onClick={handleSaveEditedCode}><Save size={12} /> Save</button>
                  ) : (
                    <button className="btn btn-secondary btn-sm" onClick={() => setIsEditingCode(true)}>Edit Code</button>
                  )}
                </div>
                <textarea
                  value={editingCodeText}
                  onChange={(e) => setEditingCodeText(e.target.value)}
                  className="sandbox-editor-textarea"
                  disabled={!isEditingCode}
                  spellCheck={false}
                />
              </div>

              <div className="sandbox-console-box">
                <div className="console-header">Console Simulated Output</div>
                <pre className="console-output-text">
                  Execute code or check syntax structures.
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .profile-view-wrapper {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .profile-top-banner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 32px;
        }

        @media (max-width: 640px) {
          .profile-top-banner {
            flex-direction: column;
            gap: 16px;
            align-items: flex-start;
          }
        }

        .profile-top-left {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .profile-top-avatar {
          font-size: 3.5rem;
          background: rgba(255, 255, 255, 0.05);
          padding: 10px;
          border-radius: 50%;
          border: 1px solid var(--border-glass);
        }

        .profile-top-texts h2 {
          font-size: 1.5rem;
          margin-bottom: 4px;
        }

        .profile-meta-txt {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 8px;
        }

        .badge-row {
          display: flex;
          gap: 8px;
        }

        /* Profile sub sections navigation tabs */
        .profile-sec-tabs {
          display: flex;
          padding: 8px;
          gap: 8px;
        }

        .sec-tab-btn {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          font-family: var(--font-sans);
          font-size: 0.95rem;
          font-weight: 600;
          border-radius: var(--radius-sm);
          transition: all var(--transition-speed) ease;
        }

        .sec-tab-btn:hover {
          background: rgba(255, 255, 255, 0.02);
          color: var(--text-primary);
        }

        .sec-tab-btn.active {
          background: var(--bg-primary);
          color: var(--color-primary-light);
          border: 1px solid var(--border-glass);
        }

        /* Info sheet details */
        .details-list-rows {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 16px;
        }

        .detail-row {
          display: flex;
          border-bottom: 1px solid var(--border-glass);
          padding-bottom: 8px;
        }

        .detail-key {
          font-weight: 700;
          width: 140px;
          color: var(--text-primary);
        }

        .detail-val {
          color: var(--text-secondary);
          flex: 1;
        }

        .avatar-picker-section {
          margin-bottom: 20px;
        }

        .avatar-grid-picker {
          display: flex;
          gap: 10px;
          margin-top: 8px;
        }

        .avatar-choice {
          font-size: 1.5rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-glass);
          padding: 6px;
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: border-color 0.2s ease;
        }

        .avatar-choice.active {
          border-color: var(--color-primary-light);
          background: rgba(147, 51, 234, 0.1);
        }

        /* History details list */
        .history-sections-split {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          margin-top: 16px;
        }

        @media (max-width: 768px) {
          .history-sections-split {
            grid-template-columns: 1fr;
          }
        }

        .history-section-col h4 {
          font-size: 1rem;
          margin-bottom: 12px;
          color: var(--text-primary);
          border-bottom: 1px solid var(--border-glass);
          padding-bottom: 6px;
        }

        .completed-courses-history {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .history-course-card {
          padding: 12px 16px;
          display: flex;
          gap: 14px;
          align-items: center;
        }

        .history-course-card h5 {
          font-size: 0.9rem;
          margin-bottom: 2px;
        }

        .history-sub-meta {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-bottom: 2px;
        }

        .history-date {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        /* Codes Manager lists */
        .codes-header-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 20px;
          gap: 16px;
        }

        .no-codes-text {
          text-align: center;
          padding: 40px;
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        .codes-library-grid {
          gap: 16px;
        }

        .code-library-item-card {
          padding: 16px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 180px;
        }

        .code-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }

        .code-card-header h4 {
          font-size: 0.95rem;
          margin-bottom: 0;
        }

        .code-snippet-preview {
          background: rgba(0, 0, 0, 0.3);
          padding: 8px 12px;
          border-radius: var(--radius-sm);
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--text-secondary);
          flex: 1;
          overflow: hidden;
          margin-bottom: 12px;
        }

        .code-card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .timestamp-txt {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .editor-modal-card {
          width: 900px;
        }
      `}</style>
    </div>
  );
};

export default Profile;
