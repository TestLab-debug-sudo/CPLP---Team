import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  Users, BookOpen, BarChart3, PlusCircle, Trash2, 
  Search, Award, Sparkles, Send, FileText, Settings, ShieldAlert
} from 'lucide-react';

const Admin = () => {
  const { 
    courses, handleAddLesson, studentsList, setStudentsList, feedbackList, handleUpdateStudentXp 
  } = useContext(AppContext);

  // Active Admin Sub-tab: "overview" | "courses" | "students" | "tests" | "feedback"
  const [adminTab, setAdminTab] = useState("overview");

  // Add Lesson Form states
  const [selectedCourseId, setSelectedCourseId] = useState("python");
  const [lessonTitle, setLessonTitle] = useState("");
  const [lessonDuration, setLessonDuration] = useState("15 mins");
  const [lessonVideo, setLessonVideo] = useState("https://www.w3schools.com/html/mov_bbb.mp4");
  const [lessonContent, setLessonContent] = useState("");
  const [lessonSummary, setLessonSummary] = useState("");
  const [lessonCode, setLessonCode] = useState("");
  const [lessonOutput, setLessonOutput] = useState("");

  // Student Search
  const [studentSearch, setStudentSearch] = useState("");

  // Test Creation Form states
  const [newQuestion, setNewQuestion] = useState("");
  const [newOpt1, setNewOpt1] = useState("");
  const [newOpt2, setNewOpt2] = useState("");
  const [newOpt3, setNewOpt3] = useState("");
  const [newOpt4, setNewOpt4] = useState("");
  const [correctOpt, setCorrectOpt] = useState(0);
  const [explanation, setExplanation] = useState("");

  const handleLessonSubmit = (e) => {
    e.preventDefault();
    if (!lessonTitle || !lessonContent) return;

    const newLesson = {
      id: `lesson-${Date.now()}`,
      level: 1,
      title: lessonTitle,
      duration: lessonDuration,
      videoUrl: lessonVideo,
      content: `<h3>${lessonTitle}</h3><p>${lessonContent}</p>`,
      aiNotes: {
        summary: lessonSummary || "Lesson notes summarized by Aura AI.",
        points: ["Key concepts and terminology outlined.", "Syntax logic templates included."],
        definitions: {},
        faqs: []
      },
      codeExample: {
        syntax: lessonCode || "print('Default')",
        description: "Practice execution block.",
        initialCode: lessonCode || "# Enter code\n",
        output: lessonOutput || "Default output"
      },
      practiceQuestion: {
        question: "Does code compile correctly?",
        options: ["Yes", "No", "Depends on syntax", "None"],
        answer: 0,
        explanation: "Correct verification."
      },
      codingExercise: {
        task: "Print standard outputs.",
        initialCode: "# Start coding\n",
        testCase: { input: "", output: lessonOutput || "Default output" },
        hints: ["Review lesson declarations."]
      }
    };

    handleAddLesson(selectedCourseId, newLesson);
    
    // Reset fields
    setLessonTitle("");
    setLessonContent("");
    setLessonSummary("");
    setLessonCode("");
    setLessonOutput("");
    alert("New lesson added successfully!");
  };

  const handleCreateTestQuestion = (e) => {
    e.preventDefault();
    alert("New question registered to assessment bank!");
    setNewQuestion("");
    setNewOpt1("");
    setNewOpt2("");
    setNewOpt3("");
    setNewOpt4("");
    setExplanation("");
  };

  const handleStudentDelete = (id) => {
    if (confirm("Delete student account completely?")) {
      setStudentsList(prev => prev.filter(s => s.id !== id));
    }
  };

  const filteredStudents = studentsList.filter(s => 
    s.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
    s.email.toLowerCase().includes(studentSearch.toLowerCase())
  );

  return (
    <div className="admin-portal-view fade-in">
      <section className="admin-portal-header glass-card">
        <div className="flex-align">
          <ShieldAlert className="admin-icon-shield" />
          <div>
            <h2>Administrator Portal</h2>
            <p>Modify course configurations, adjust student metrics, append tests, and review feedback reports.</p>
          </div>
        </div>
        
        {/* Sub Navigation Tabs */}
        <div className="admin-nav-tabs">
          <button className={`admin-tab-btn ${adminTab === 'overview' ? 'active' : ''}`} onClick={() => setAdminTab('overview')}>Overview</button>
          <button className={`admin-tab-btn ${adminTab === 'courses' ? 'active' : ''}`} onClick={() => setAdminTab('courses')}>Courses</button>
          <button className={`admin-tab-btn ${adminTab === 'students' ? 'active' : ''}`} onClick={() => setAdminTab('students')}>Students</button>
          <button className={`admin-tab-btn ${adminTab === 'tests' ? 'active' : ''}`} onClick={() => setAdminTab('tests')}>Tests</button>
          <button className={`admin-tab-btn ${adminTab === 'feedback' ? 'active' : ''}`} onClick={() => setAdminTab('feedback')}>Feedback</button>
        </div>
      </section>

      <div className="admin-content-pane">
        {adminTab === 'overview' && (
          /* Dashboard overview stats */
          <div className="admin-overview-tab fade-in">
            <div className="grid-4 admin-stats-row">
              <div className="glass-card stat-card">
                <Users className="stat-card-icon violet" />
                <div>
                  <span className="stat-card-number">1,240</span>
                  <span className="stat-card-label">Total Students</span>
                </div>
              </div>
              <div className="glass-card stat-card">
                <BookOpen className="stat-card-icon cyan" />
                <div>
                  <span className="stat-card-number">8</span>
                  <span className="stat-card-label">Active Courses</span>
                </div>
              </div>
              <div className="glass-card stat-card">
                <Award className="stat-card-icon green" />
                <div>
                  <span className="stat-card-number">89.5%</span>
                  <span className="stat-card-label">Average Score</span>
                </div>
              </div>
              <div className="glass-card stat-card">
                <FileText className="stat-card-icon gold" />
                <div>
                  <span className="stat-card-number">{feedbackList.length}</span>
                  <span className="stat-card-label">Feedback Filed</span>
                </div>
              </div>
            </div>

            {/* Simulated Active User chart */}
            <div className="glass-card chart-card-admin">
              <h3>Monthly Enrollment Trends</h3>
              <p className="card-description">Displays the student sign-up rate over the last 6 months.</p>
              
              <div className="admin-svg-chart">
                <svg viewBox="0 0 500 150" style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
                  <line x1="30" y1="20" x2="470" y2="20" stroke="var(--border-glass)" />
                  <line x1="30" y1="130" x2="470" y2="130" stroke="var(--border-glass)" />
                  <polyline 
                    fill="none" 
                    stroke="var(--color-primary-light)" 
                    strokeWidth="3" 
                    points="30,120 118,95 206,105 294,60 382,45 470,25"
                  />
                  {/* labels */}
                  <g fill="var(--text-muted)" fontSize="9" textAnchor="middle">
                    <text x="30" y="145">Mar</text>
                    <text x="118" y="145">Apr</text>
                    <text x="206" y="145">May</text>
                    <text x="294" y="145">Jun</text>
                    <text x="382" y="145">Jul</text>
                    <text x="470" y="145">Aug</text>
                  </g>
                  {/* Values */}
                  <g fill="var(--text-primary)" fontSize="9" textAnchor="middle">
                    <circle cx="30" cy="120" r="4" fill="var(--color-primary)" />
                    <circle cx="118" cy="95" r="4" fill="var(--color-primary)" />
                    <circle cx="206" cy="105" r="4" fill="var(--color-primary)" />
                    <circle cx="294" cy="60" r="4" fill="var(--color-primary)" />
                    <circle cx="382" cy="45" r="4" fill="var(--color-primary)" />
                    <circle cx="470" cy="25" r="4" fill="var(--color-primary)" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        )}

        {adminTab === 'courses' && (
          /* Course CRUD creation forms */
          <div className="admin-courses-crud fade-in">
            <div className="grid-2 flex-grid">
              {/* Form card */}
              <form onSubmit={handleLessonSubmit} className="glass-card new-lesson-form">
                <h3>Add New Lesson</h3>
                
                <div className="form-group">
                  <label className="form-label">Target Course Subject</label>
                  <select 
                    value={selectedCourseId} 
                    onChange={(e) => setSelectedCourseId(e.target.value)} 
                    className="form-input"
                  >
                    {Object.keys(courses).map(key => (
                      <option key={key} value={key}>{courses[key].name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Lesson Title</label>
                  <input type="text" className="form-input" placeholder="e.g. Master Loops Structure" value={lessonTitle} onChange={(e) => setLessonTitle(e.target.value)} required />
                </div>

                <div className="form-group">
                  <label className="form-label">Study Notes Markdown</label>
                  <textarea className="form-input text-area" placeholder="Enter lesson notes and textual guidance..." value={lessonContent} onChange={(e) => setLessonContent(e.target.value)} required />
                </div>

                <div className="form-group">
                  <label className="form-label">AI Notes Summary (bulleted)</label>
                  <input type="text" className="form-input" placeholder="Summary statement" value={lessonSummary} onChange={(e) => setLessonSummary(e.target.value)} />
                </div>

                <div className="form-group">
                  <label className="form-label">Code Example Code</label>
                  <textarea className="form-input code-area" placeholder="Write code snippet..." value={lessonCode} onChange={(e) => setLessonCode(e.target.value)} />
                </div>

                <div className="form-group">
                  <label className="form-label">Target Expected Output</label>
                  <input type="text" className="form-input" placeholder="e.g. Hello" value={lessonOutput} onChange={(e) => setLessonOutput(e.target.value)} />
                </div>

                <button type="submit" className="btn btn-accent w-full"><PlusCircle size={16} /> Register Lesson</button>
              </form>

              {/* Display list card */}
              <div className="glass-card active-lessons-list">
                <h3>Syllabus Overview: {courses[selectedCourseId]?.name}</h3>
                <div className="lessons-scroll-box">
                  {courses[selectedCourseId]?.lessons.map((less, idx) => (
                    <div key={less.id} className="admin-lesson-item glass-card">
                      <span className="badge badge-primary">{idx + 1}</span>
                      <div className="lesson-details">
                        <h4>{less.title}</h4>
                        <span className="time">{less.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {adminTab === 'students' && (
          /* Student listings edit XP options */
          <div className="admin-students-portal glass-card fade-in">
            <div className="search-row-box">
              <div className="search-bar">
                <Search size={16} />
                <input 
                  type="text" 
                  placeholder="Search students by name or email..." 
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  className="search-input"
                />
              </div>
            </div>

            <div className="students-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email Address</th>
                    <th>XP Score</th>
                    <th>Level</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map(student => (
                    <tr key={student.id}>
                      <td className="bold">{student.name}</td>
                      <td>{student.email}</td>
                      <td className="cyan-txt font-mono">{student.xp} XP</td>
                      <td><span className="badge badge-primary">Lvl {student.level}</span></td>
                      <td>
                        <div className="actions-row">
                          <button className="btn btn-secondary btn-sm" onClick={() => { handleUpdateStudentXp(student.id, 100); alert("Rewarded 100 XP to student!"); }}>+100 XP</button>
                          <button className="btn btn-secondary btn-sm delete-btn" onClick={() => handleStudentDelete(student.id)}><Trash2 size={12} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {adminTab === 'tests' && (
          /* Smart quiz modifications */
          <div className="admin-tests-manager fade-in">
            <form onSubmit={handleCreateTestQuestion} className="glass-card new-test-form">
              <h3>Create Smart Quiz Question</h3>
              <p className="card-description">Adds MCQs directly to the automated assessment question pool.</p>

              <div className="form-group">
                <label className="form-label">Question Question</label>
                <input type="text" className="form-input" placeholder="e.g. What is syntax for loops in JavaScript?" value={newQuestion} onChange={(e) => setNewQuestion(e.target.value)} required />
              </div>

              <div className="grid-2 choices-grid">
                <div className="form-group">
                  <label className="form-label">Choice 1</label>
                  <input type="text" className="form-input" placeholder="Choice 1" value={newOpt1} onChange={(e) => setNewOpt1(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Choice 2</label>
                  <input type="text" className="form-input" placeholder="Choice 2" value={newOpt2} onChange={(e) => setNewOpt2(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Choice 3</label>
                  <input type="text" className="form-input" placeholder="Choice 3" value={newOpt3} onChange={(e) => setNewOpt3(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Choice 4</label>
                  <input type="text" className="form-input" placeholder="Choice 4" value={newOpt4} onChange={(e) => setNewOpt4(e.target.value)} required />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Correct Option Index</label>
                <select value={correctOpt} onChange={(e) => setCorrectOpt(parseInt(e.target.value))} className="form-input">
                  <option value={0}>Choice 1</option>
                  <option value={1}>Choice 2</option>
                  <option value={2}>Choice 3</option>
                  <option value={3}>Choice 4</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Explanation Notes</label>
                <input type="text" className="form-input" placeholder="Add study tips/explanations..." value={explanation} onChange={(e) => setExplanation(e.target.value)} />
              </div>

              <button type="submit" className="btn btn-accent"><Send size={14} /> Register Question</button>
            </form>
          </div>
        )}

        {adminTab === 'feedback' && (
          /* Feedback display logs */
          <div className="admin-feedback-manager glass-card fade-in">
            <h3>Student Feedback Reports</h3>
            <p className="card-description">Review logs and recommendations submitted directly by online students.</p>

            <div className="feedback-cards-list">
              {feedbackList.map(item => (
                <div key={item.id} className="glass-card feedback-item-card">
                  <div className="fb-header">
                    <h4>{item.studentName}</h4>
                    <span className="fb-date">{item.date}</span>
                  </div>
                  <p className="fb-text">"{item.text}"</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        .admin-portal-view {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .admin-portal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 24px;
        }

        @media (max-width: 1024px) {
          .admin-portal-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }
        }

        .admin-icon-shield {
          width: 32px;
          height: 32px;
          color: var(--color-error);
        }

        .admin-nav-tabs {
          display: flex;
          gap: 8px;
          background: rgba(255, 255, 255, 0.05);
          padding: 4px;
          border-radius: var(--radius-sm);
        }

        body.light-mode .admin-nav-tabs {
          background: rgba(0, 0, 0, 0.03);
        }

        .admin-tab-btn {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          padding: 8px 16px;
          font-family: var(--font-sans);
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
          border-radius: var(--radius-sm);
          transition: all var(--transition-speed) ease;
        }

        .admin-tab-btn.active {
          background: var(--bg-primary);
          color: var(--color-primary-light);
          box-shadow: var(--shadow-sm);
        }

        /* Overview stats */
        .admin-stats-row {
          margin-bottom: 24px;
        }

        .stat-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px;
        }

        .stat-card-icon {
          width: 32px;
          height: 32px;
        }

        .stat-card-icon.violet { color: var(--color-primary-light); }
        .stat-card-icon.cyan { color: var(--color-secondary-light); }
        .stat-card-icon.green { color: var(--color-success); }
        .stat-card-icon.gold { color: var(--color-accent); }

        .stat-card-number {
          display: block;
          font-size: 1.4rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .stat-card-label {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .chart-card-admin {
          padding: 24px;
        }

        .admin-svg-chart {
          background: rgba(0, 0, 0, 0.15);
          padding: 16px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-glass);
          margin-top: 16px;
        }

        /* Courses Form design */
        .flex-grid {
          align-items: start;
        }

        .new-lesson-form, .active-lessons-list {
          padding: 24px;
        }

        .text-area {
          height: 120px;
          font-size: 0.9rem;
          resize: none;
        }

        .code-area {
          height: 100px;
          font-family: var(--font-mono);
          font-size: 0.85rem;
          resize: none;
        }

        .lessons-scroll-box {
          height: 480px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 16px;
          padding-right: 8px;
        }

        .admin-lesson-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 12px 16px;
        }

        .lesson-details h4 {
          font-size: 0.9rem;
          margin-bottom: 2px;
        }

        .lesson-details .time {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        /* Students tables css styling */
        .search-row-box {
          margin-bottom: 20px;
          display: flex;
        }

        .search-row-box .search-bar {
          width: 400px;
        }

        .students-table-container {
          overflow-x: auto;
        }

        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .admin-table th {
          padding: 12px 16px;
          font-size: 0.8rem;
          color: var(--text-muted);
          text-transform: uppercase;
          border-bottom: 1px solid var(--border-glass);
        }

        .admin-table td {
          padding: 14px 16px;
          font-size: 0.9rem;
          color: var(--text-secondary);
          border-bottom: 1px solid var(--border-glass);
        }

        .admin-table tr:hover td {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.01);
        }

        .admin-table td.bold {
          font-weight: 600;
          color: var(--text-primary);
        }

        .actions-row {
          display: flex;
          gap: 8px;
        }

        .delete-btn {
          color: var(--color-error) !important;
        }

        .delete-btn:hover {
          background: rgba(239, 68, 68, 0.1) !important;
        }

        .cyan-txt {
          color: var(--color-secondary-light);
        }

        /* Test creator styling */
        .new-test-form {
          padding: 24px;
        }

        .choices-grid {
          margin-bottom: 12px;
        }

        /* Feedback cards list styles */
        .feedback-cards-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 16px;
        }

        .feedback-item-card {
          padding: 16px 20px;
        }

        .fb-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 6px;
        }

        .fb-header h4 {
          font-size: 0.95rem;
          margin-bottom: 0;
        }

        .fb-date {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .fb-text {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 0;
          line-height: 1.4;
          font-style: italic;
        }
      `}</style>
    </div>
  );
};

export default Admin;
