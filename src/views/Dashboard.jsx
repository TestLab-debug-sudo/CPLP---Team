import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { translations } from '../data/translation';
import { coursesData } from '../data/courses';
import { 
  Play, CheckCircle, Clock, Calendar, Sparkles, Award, 
  Flame, TrendingUp, Target, ListTodo, Activity
} from 'lucide-react';

const Dashboard = ({ setActiveTab }) => {
  const { 
    user, streak, dailyGoals, completedLessons, completedCourses, 
    currentCourseId, setCurrentCourseId, recentActivities, language, notifications
  } = useContext(AppContext);

  const t = translations[language] || translations.en;

  // Calculate course completion percentage
  const getCourseProgress = (courseId) => {
    const totalLessons = coursesData[courseId]?.lessonsCount || 10;
    const completedCount = completedLessons[courseId]?.length || 0;
    return Math.min(Math.round((completedCount / totalLessons) * 100), 100);
  };

  const activeCourse = coursesData[currentCourseId] || coursesData.python;
  const activeCourseProgress = getCourseProgress(currentCourseId);
  const nextLesson = activeCourse.lessons.find(
    lesson => !(completedLessons[currentCourseId] || []).includes(lesson.id)
  ) || activeCourse.lessons[0];

  // SVG Chart data points simulation
  const chartPoints = [
    { label: "Mon", val: 20 },
    { label: "Tue", val: 40 },
    { label: "Wed", val: 35 },
    { label: "Thu", val: 65 },
    { label: "Fri", val: 80 },
    { label: "Sat", val: 75 },
    { label: "Sun", val: 100 }
  ];

  // Map charts coordinates
  const chartWidth = 500;
  const chartHeight = 150;
  const padding = 30;
  const pointsString = chartPoints.map((p, idx) => {
    const x = padding + (idx * (chartWidth - padding * 2)) / (chartPoints.length - 1);
    const y = chartHeight - padding - (p.val / 100) * (chartHeight - padding * 2);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="dashboard-view fade-in">
      {/* Welcome Banner */}
      <section className="welcome-banner glass-card">
        <div className="welcome-left">
          <span className="welcome-avatar">{user.avatar}</span>
          <div className="welcome-texts">
            <h2>{t.welcomeBack} {user.name}!</h2>
            <p className="goal-text">🎯 <strong>Career Goal:</strong> {user.career} | <strong>Current Focus:</strong> {user.goals}</p>
          </div>
        </div>
        <div className="welcome-stats">
          <div className="stat-pill">
            <Flame className="stat-icon flame" />
            <div>
              <span className="stat-number">{streak}</span>
              <span className="stat-label">Days Streak</span>
            </div>
          </div>
          <div className="stat-pill">
            <Award className="stat-icon cup" />
            <div>
              <span className="stat-number">{completedCourses.length}</span>
              <span className="stat-label">Courses Passed</span>
            </div>
          </div>
        </div>
      </section>

      <div className="dashboard-grid">
        {/* Left Column */}
        <div className="dashboard-left-col">
          {/* Continue Learning card */}
          <div className="glass-card continue-learning-card">
            <div className="card-header-row">
              <span className="badge badge-primary">{activeCourse.difficulty}</span>
              <span className="progress-percentage">{activeCourseProgress}% Done</span>
            </div>
            
            <h3>{activeCourse.name} Programming</h3>
            <p className="lesson-subtitle">Next Topic: {nextLesson?.title || "Course Completed"}</p>
            
            <div className="progress-bar-container">
              <div className="progress-bar-fill" style={{ width: `${activeCourseProgress}%` }}></div>
            </div>

            <div className="card-footer-row">
              <span className="duration-label">⏱️ {activeCourse.duration} total</span>
              <button 
                className="btn btn-accent btn-sm"
                onClick={() => {
                  setActiveTab('learn');
                }}
              >
                <Play size={14} /> {t.continue}
              </button>
            </div>
          </div>

          {/* Performance chart */}
          <div className="glass-card analytics-card">
            <div className="card-title-row">
              <TrendingUp className="card-icon cyan" />
              <h3>Weekly Skill Progression</h3>
            </div>
            <p className="card-description">Interactive tracker mapping coding test performance.</p>
            
            <div className="svg-chart-container">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="svg-chart">
                {/* Grid Lines */}
                <line x1={padding} y1={padding} x2={chartWidth - padding} y2={padding} stroke="var(--border-glass)" />
                <line x1={padding} y1={chartHeight - padding} x2={chartWidth - padding} y2={chartHeight - padding} stroke="var(--border-glass)" />
                
                {/* SVG Gradient */}
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-secondary)" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="var(--color-secondary)" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Shaded Area */}
                <path
                  d={`M ${padding},${chartHeight - padding} L ${pointsString} L ${chartWidth - padding},${chartHeight - padding} Z`}
                  fill="url(#chartGrad)"
                />

                {/* Line Path */}
                <polyline
                  fill="none"
                  stroke="var(--color-secondary)"
                  strokeWidth="3"
                  points={pointsString}
                  className="chart-polyline"
                />

                {/* Data Points circles */}
                {chartPoints.map((p, idx) => {
                  const x = padding + (idx * (chartWidth - padding * 2)) / (chartPoints.length - 1);
                  const y = chartHeight - padding - (p.val / 100) * (chartHeight - padding * 2);
                  return (
                    <g key={idx} className="chart-dot-group">
                      <circle cx={x} cy={y} r="5" fill="var(--color-secondary-light)" />
                      <text x={x} y={y - 10} textAnchor="middle" className="chart-dot-value">{p.val}%</text>
                      <text x={x} y={chartHeight - 10} textAnchor="middle" className="chart-axis-label">{p.label}</text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Languages selection cards */}
          <div className="languages-selection-section">
            <h3>Programming Courses</h3>
            <div className="languages-grid">
              {Object.keys(coursesData).map(key => {
                const c = coursesData[key];
                const progress = getCourseProgress(key);
                return (
                  <div key={key} className="glass-card language-progress-card">
                    <div className="lang-card-header">
                      <div className="lang-avatar">💻</div>
                      <div>
                        <h4>{c.name}</h4>
                        <span className="difficulty-txt">{c.difficulty}</span>
                      </div>
                    </div>
                    
                    <div className="progress-bar-container">
                      <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
                    </div>
                    
                    <div className="lang-card-footer">
                      <span className="lessons-txt">{c.lessonsCount} {t.lessons}</span>
                      <button 
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setCurrentCourseId(key);
                          setActiveTab('learn');
                        }}
                      >
                        {progress > 0 ? t.continue : t.start}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="dashboard-right-col">
          {/* AI recommendations panel */}
          <div className="glass-card ai-recs-card">
            <div className="card-title-row">
              <Sparkles className="card-icon gold" />
              <h3>{t.aiRecommendations}</h3>
            </div>
            
            <div className="ai-rec-items">
              <div className="ai-rec-item">
                <span className="rec-bullet-icon">📚</span>
                <div>
                  <h5>Next recommended lesson</h5>
                  <p>Read: <strong>{nextLesson?.title || "Complete"}</strong> in {activeCourse.name}. Recommended to fulfill goals.</p>
                </div>
              </div>
              <div className="ai-rec-item">
                <span className="rec-bullet-icon">🧠</span>
                <div>
                  <h5>Interactive coding practice</h5>
                  <p>Aura advises practicing coding loops variables in JavaScript to strengthen algorithmic logic.</p>
                </div>
              </div>
              <div className="ai-rec-item">
                <span className="rec-bullet-icon">⚡</span>
                <div>
                  <h5>Weak topic detected</h5>
                  <p>OOP Classes & Objects has lower quiz correct rates. Try review notes & cheat sheets.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Daily Goals */}
          <div className="glass-card goals-card">
            <div className="card-title-row">
              <Target className="card-icon violet" />
              <h3>{t.dailyGoals}</h3>
            </div>
            <p className="card-description">Solve target exercises today to keep your streak active.</p>

            <div className="goals-list">
              <div className={`goal-item ${dailyGoals.completedLessons >= dailyGoals.targetLessons ? 'completed' : ''}`}>
                <CheckCircle className="check-icon" />
                <div className="goal-detail">
                  <span>Complete Lesson ({dailyGoals.completedLessons}/{dailyGoals.targetLessons})</span>
                </div>
              </div>
              <div className={`goal-item ${dailyGoals.completedMCQs >= dailyGoals.targetMCQs ? 'completed' : ''}`}>
                <CheckCircle className="check-icon" />
                <div className="goal-detail">
                  <span>Correct MCQs ({dailyGoals.completedMCQs}/{dailyGoals.targetMCQs})</span>
                </div>
              </div>
              <div className={`goal-item ${dailyGoals.completedCodes >= dailyGoals.targetCodes ? 'completed' : ''}`}>
                <CheckCircle className="check-icon" />
                <div className="goal-detail">
                  <span>Save Sandbox Code ({dailyGoals.completedCodes}/{dailyGoals.targetCodes})</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activities */}
          <div className="glass-card activities-card">
            <div className="card-title-row">
              <Activity className="card-icon green" />
              <h3>{t.recentActivities}</h3>
            </div>

            <div className="activity-list">
              {recentActivities.slice(0, 5).map(act => (
                <div key={act.id} className="activity-item">
                  <span className="act-bullet"></span>
                  <div className="act-detail">
                    <p className="act-text">{act.text}</p>
                    <span className="act-time">{new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .dashboard-view {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .welcome-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 28px 32px;
          background: linear-gradient(135deg, rgba(147, 51, 234, 0.15), rgba(6, 182, 212, 0.05));
          border-color: var(--border-glass-focus);
        }

        .welcome-left {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .welcome-avatar {
          font-size: 3rem;
          background: rgba(255, 255, 255, 0.06);
          padding: 8px;
          border-radius: 50%;
          border: 1px solid var(--border-glass);
        }

        .welcome-texts h2 {
          font-size: 1.6rem;
          margin-bottom: 6px;
        }

        .goal-text {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin-bottom: 0;
        }

        .welcome-stats {
          display: flex;
          gap: 16px;
        }

        .stat-pill {
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          padding: 10px 20px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .stat-icon {
          width: 24px;
          height: 24px;
        }

        .stat-icon.flame { color: #f59e0b; }
        .stat-icon.cup { color: var(--color-secondary-light); }

        .stat-number {
          display: block;
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .stat-label {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        /* Grid */
        .dashboard-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          gap: 24px;
        }

        @media (max-width: 1024px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }
        }

        .dashboard-left-col, .dashboard-right-col {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .card-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .progress-percentage {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--color-primary-light);
        }

        .lesson-subtitle {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 16px;
        }

        .card-footer-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 16px;
        }

        .duration-label {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .card-title-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .card-icon {
          width: 24px;
          height: 24px;
        }

        .card-icon.cyan { color: var(--color-secondary-light); }
        .card-icon.gold { color: #f59e0b; }
        .card-icon.violet { color: var(--color-primary-light); }
        .card-icon.green { color: var(--color-success); }

        .card-description {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 16px;
        }

        /* SVG Chart CSS */
        .svg-chart-container {
          background: rgba(0, 0, 0, 0.15);
          border-radius: var(--radius-sm);
          padding: 10px;
          border: 1px solid var(--border-glass);
        }

        .svg-chart {
          width: 100%;
          height: auto;
          overflow: visible;
        }

        .chart-polyline {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: draw-chart 2.5s forwards ease-in-out;
        }

        .chart-dot-group circle {
          transition: transform 0.2s ease;
        }

        .chart-dot-group:hover circle {
          transform: scale(1.4);
        }

        .chart-dot-value {
          font-size: 10px;
          font-weight: 700;
          fill: var(--text-primary);
          opacity: 0;
          transition: opacity 0.2s ease;
        }

        .chart-dot-group:hover .chart-dot-value {
          opacity: 1;
        }

        .chart-axis-label {
          font-size: 10px;
          fill: var(--text-muted);
          font-weight: 600;
        }

        @keyframes draw-chart {
          to { stroke-dashoffset: 0; }
        }

        /* Language progress card */
        .languages-selection-section {
          margin-top: 12px;
        }

        .languages-selection-section h3 {
          margin-bottom: 16px;
        }

        .languages-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        @media (max-width: 640px) {
          .languages-grid {
            grid-template-columns: 1fr;
          }
        }

        .language-progress-card {
          padding: 16px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 160px;
        }

        .lang-card-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .lang-avatar {
          font-size: 1.5rem;
          background: rgba(255, 255, 255, 0.05);
          padding: 6px;
          border-radius: var(--radius-sm);
        }

        .lang-card-header h4 {
          font-size: 1rem;
          margin-bottom: 2px;
        }

        .difficulty-txt {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .lang-card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 12px;
        }

        .lessons-txt {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        /* AI Rec items */
        .ai-rec-items {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .ai-rec-item {
          display: flex;
          gap: 14px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-glass);
          padding: 12px 16px;
          border-radius: var(--radius-sm);
        }

        .rec-bullet-icon {
          font-size: 1.3rem;
        }

        .ai-rec-item h5 {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--color-primary-light);
          margin-bottom: 4px;
        }

        .ai-rec-item p {
          font-size: 0.85rem;
          margin-bottom: 0;
          line-height: 1.4;
        }

        /* Goals Checklist */
        .goals-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .goal-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 14px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-glass);
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
          transition: all var(--transition-speed) ease;
        }

        .goal-item .check-icon {
          color: var(--text-muted);
          width: 18px;
          height: 18px;
          flex-shrink: 0;
        }

        .goal-item.completed {
          background: rgba(16, 185, 129, 0.08);
          border-color: rgba(16, 185, 129, 0.2);
          color: var(--color-success);
          text-decoration: line-through;
        }

        .goal-item.completed .check-icon {
          color: var(--color-success);
          fill: rgba(16, 185, 129, 0.1);
        }

        .goal-detail {
          font-size: 0.9rem;
          font-weight: 600;
        }

        /* Activities list */
        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .activity-item {
          display: flex;
          gap: 12px;
          align-items: flex-start;
        }

        .act-bullet {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--color-secondary);
          margin-top: 6px;
          flex-shrink: 0;
        }

        .act-detail {
          display: flex;
          flex-direction: column;
        }

        .act-text {
          font-size: 0.85rem;
          color: var(--text-primary);
          margin-bottom: 2px;
          line-height: 1.3;
        }

        .act-time {
          font-size: 0.7rem;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
