import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { translations } from '../data/translation';
import { 
  Award, TrendingUp, CheckCircle, XCircle, Clock, 
  BookOpen, AlertTriangle, ArrowRight, Sparkles
} from 'lucide-react';

const Results = ({ setActiveTab }) => {
  const { assessmentHistory, language } = useContext(AppContext);
  const t = translations[language] || translations.en;

  const latestResult = assessmentHistory[0]; // Get most recent test run

  if (!latestResult) {
    return (
      <div className="glass-card no-results-wrapper fade-in">
        <AlertTriangle className="warn-icon" />
        <h2>No Assessment Records Found</h2>
        <p>You have not taken any timed examinations yet. Head to the Practice workshop to start your assessments.</p>
        <button className="btn btn-primary" onClick={() => setActiveTab('practice')}>
          Go to Practice <ArrowRight size={16} />
        </button>
        <style>{`
          .no-results-wrapper {
            max-width: 600px;
            margin: 40px auto;
            text-align: center;
            padding: 40px 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 16px;
          }
          .warn-icon {
            width: 48px;
            height: 48px;
            color: var(--color-accent);
          }
        `}</style>
      </div>
    );
  }

  const passed = latestResult.score >= 80;

  return (
    <div className="results-view fade-in">
      <section className="results-header glass-card">
        <h2>Assessment Scorecard</h2>
        <p>Detailed performance analytics from your exam on {latestResult.date} ({latestResult.language}).</p>
      </section>

      <div className="results-grid">
        {/* Score Card Widget */}
        <div className="glass-card score-stat-card">
          <div className="circular-progress-box">
            <svg viewBox="0 0 120 120" className="score-ring">
              <circle cx="60" cy="60" r="50" className="ring-bg" />
              <circle 
                cx="60" 
                cy="60" 
                r="50" 
                className="ring-fill" 
                style={{ strokeDashoffset: 314 - (314 * latestResult.score) / 100 }}
              />
              <text x="60" y="65" textAnchor="middle" className="score-percent-txt">{latestResult.score}%</text>
            </svg>
          </div>

          <div className="score-verdict-box">
            {passed ? (
              <span className="badge badge-success">Passed (Certificate Issued)</span>
            ) : (
              <span className="badge badge-error">Failed (Requires 80% to pass)</span>
            )}
            <h4>{passed ? "Excellent Knowledge!" : "Practice Required"}</h4>
          </div>

          <div className="score-metrics-row">
            <div className="metric-col">
              <CheckCircle className="metric-icon green" />
              <span>{latestResult.correct} Correct</span>
            </div>
            <div className="metric-col">
              <XCircle className="metric-icon red" />
              <span>{latestResult.incorrect} Incorrect</span>
            </div>
            <div className="metric-col">
              <Clock className="metric-icon cyan" />
              <span>{latestResult.timeTaken} Taken</span>
            </div>
          </div>
        </div>

        {/* AI Recommendations Diagnostics */}
        <div className="glass-card diagnostics-card">
          <div className="card-title-row">
            <Sparkles className="card-icon gold" />
            <h3>AI Logic Diagnostic</h3>
          </div>

          <div className="diagnostics-split">
            {/* Strengths */}
            <div className="diag-box">
              <h5 className="diag-title green-txt">Strengths</h5>
              <ul className="diag-list">
                <li>Demonstrated accurate variable declarations syntax structure.</li>
                <li>Correct conditional logic formatting loops evaluation.</li>
                <li>Clean functional definitions scope logic implementation.</li>
              </ul>
            </div>

            {/* Weaknesses */}
            <div className="diag-box">
              <h5 className="diag-title red-txt">{t.weakAreas}</h5>
              <ul className="diag-list">
                <li>OOP structural abstraction polymorphic constructs need revisions.</li>
                <li>Error handling try-except parameters bounds are loose.</li>
              </ul>
            </div>
          </div>

          <div className="ai-advice-notice-box">
            <h4><Sparkles size={14} className="gold" /> Aura AI Tutor Advice:</h4>
            <p>You did well on syntax expressions. To pass the advanced certification challenge, review object class encapsulation parameters and mock exception logic. Head over to <strong>Classroom Notes</strong> and ask the <strong>AI Assistant</strong> to generate OOP examples.</p>
          </div>
        </div>
      </div>

      {passed && (
        <div className="glass-card certificate-trigger-banner fade-in">
          <Award className="cert-banner-icon" />
          <div className="cert-banner-text">
            <h3>Congratulations! You've Earned a Certificate</h3>
            <p>Your performance satisfies professional coding credentials criteria. View and print your certificate now.</p>
          </div>
          <button className="btn btn-primary" onClick={() => setActiveTab('certificates')}>
            Claim Certificate <ArrowRight size={16} />
          </button>
        </div>
      )}

      <style>{`
        .results-view {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .results-header {
          padding: 20px 24px;
        }

        .results-grid {
          display: grid;
          grid-template-columns: 1.1fr 1.5fr;
          gap: 24px;
        }

        @media (max-width: 1024px) {
          .results-grid {
            grid-template-columns: 1fr;
          }
        }

        .score-stat-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 32px 24px;
          gap: 20px;
        }

        /* Circular Ring SVG CSS */
        .circular-progress-box {
          position: relative;
          width: 140px;
          height: 140px;
        }

        .score-ring {
          width: 100%;
          height: 100%;
          transform: rotate(-90deg);
        }

        .ring-bg {
          fill: none;
          stroke: rgba(255, 255, 255, 0.05);
          stroke-width: 8;
        }

        body.light-mode .ring-bg {
          stroke: rgba(0, 0, 0, 0.05);
        }

        .ring-fill {
          fill: none;
          stroke: url(#ringGrad);
          stroke-width: 8;
          stroke-linecap: round;
          stroke-dasharray: 314;
          transition: stroke-dashoffset 1s ease-out;
        }

        /* Set circular gradient stroke in CSS variables or fallback color */
        .ring-fill {
          stroke: var(--color-primary-light);
        }

        .score-percent-txt {
          font-size: 20px;
          font-weight: 800;
          fill: var(--text-primary);
          transform: rotate(90deg);
          transform-origin: center;
        }

        .score-verdict-box h4 {
          font-size: 1.3rem;
          margin-top: 8px;
        }

        .score-metrics-row {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
          border-top: 1px solid var(--border-glass);
          padding-top: 16px;
        }

        .metric-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .metric-icon {
          width: 18px;
          height: 18px;
        }

        .metric-icon.green { color: var(--color-success); }
        .metric-icon.red { color: var(--color-error); }
        .metric-icon.cyan { color: var(--color-secondary-light); }

        /* Diagnostics box layouts */
        .diagnostics-card {
          padding: 24px;
        }

        .diagnostics-split {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 20px;
        }

        @media (max-width: 640px) {
          .diagnostics-split {
            grid-template-columns: 1fr;
          }
        }

        .diag-box {
          display: flex;
          flex-direction: column;
        }

        .diag-title {
          font-size: 0.95rem;
          text-transform: uppercase;
          margin-bottom: 12px;
          letter-spacing: 0.05em;
          border-bottom: 1px solid var(--border-glass);
          padding-bottom: 6px;
        }

        .green-txt { color: var(--color-success); }
        .red-txt { color: var(--color-error); }

        .diag-list {
          padding-left: 16px;
        }

        .diag-list li {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 6px;
          line-height: 1.4;
        }

        .ai-advice-notice-box {
          background: rgba(147, 51, 234, 0.04);
          border: 1px solid rgba(147, 51, 234, 0.15);
          padding: 16px 20px;
          border-radius: var(--radius-sm);
        }

        .ai-advice-notice-box h4 {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--color-primary-light);
          font-size: 0.9rem;
          margin-bottom: 6px;
        }

        .ai-advice-notice-box p {
          font-size: 0.85rem;
          margin-bottom: 0;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        /* Earned certificate notification block */
        .certificate-trigger-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(147, 51, 234, 0.1));
          border-color: rgba(245, 158, 11, 0.3);
          padding: 24px 32px;
          gap: 20px;
        }

        @media (max-width: 768px) {
          .certificate-trigger-banner {
            flex-direction: column;
            text-align: center;
          }
        }

        .cert-banner-icon {
          width: 48px;
          height: 48px;
          color: #f59e0b;
          flex-shrink: 0;
        }

        .cert-banner-text {
          flex: 1;
        }

        .cert-banner-text h3 {
          font-size: 1.25rem;
          margin-bottom: 4px;
        }

        .cert-banner-text p {
          font-size: 0.9rem;
          margin-bottom: 0;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
};

export default Results;
