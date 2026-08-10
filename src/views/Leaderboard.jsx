import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Award, Flame, Users, Trophy, ShieldCheck, Lock } from 'lucide-react';

const Leaderboard = () => {
  const { user, xp, level, studentsList, badges } = useContext(AppContext);

  // Combine active user with mock students list and sort by XP descending
  const currentUserRecord = {
    id: "active-user",
    name: `${user.name} (You)`,
    email: user.email,
    xp: xp,
    level: level,
    badgeCount: badges.length
  };

  const sortedLeaderboard = [...studentsList, currentUserRecord]
    .filter((v, i, a) => a.findIndex(t => t.email === v.email) === i) // filter duplicate emails if any
    .sort((a, b) => b.xp - a.xp);

  // Available badges directory
  const badgesDirectory = [
    {
      id: "first-steps",
      title: "First Steps",
      desc: "Unlocked by default upon onboarding.",
      emoji: "🌱"
    },
    {
      id: "code-warrior",
      title: "Code Warrior",
      desc: "Reach Level 2 in programming courses.",
      emoji: "⚔️"
    },
    {
      id: "logic-master",
      title: "Logic Master",
      desc: "Reach Level 3 to prove loop & logic capability.",
      emoji: "🧠"
    },
    {
      id: "course-champion",
      title: "Course Champion",
      desc: "Finish all syllabus lessons of a course.",
      emoji: "🏆"
    },
    {
      id: "assessment-guru",
      title: "Assessment Guru",
      desc: "Pass advanced assessments with score >= 80%.",
      emoji: "🏅"
    }
  ];

  return (
    <div className="leaderboard-view-container fade-in">
      <section className="leaderboard-header glass-card">
        <h2>Global Arena & Gamification</h2>
        <p>Compare XP achievements with other learners globally and review badge milestones.</p>
      </section>

      <div className="leaderboard-grid">
        {/* Weekly Leaderboard */}
        <div className="glass-card table-card-leaderboard">
          <div className="card-title-row">
            <Trophy className="card-icon gold" />
            <h3>Weekly Standings</h3>
          </div>

          <div className="leaderboard-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Student Name</th>
                  <th>XP Score</th>
                  <th>Level</th>
                  <th>Badges</th>
                </tr>
              </thead>
              <tbody>
                {sortedLeaderboard.map((student, idx) => {
                  const isSelf = student.id === "active-user";
                  let rankBullet = String(idx + 1);
                  if (idx === 0) rankBullet = "🥇";
                  if (idx === 1) rankBullet = "🥈";
                  if (idx === 2) rankBullet = "🥉";

                  return (
                    <tr key={student.id} className={isSelf ? 'self-row-glow' : ''}>
                      <td className="rank-td">{rankBullet}</td>
                      <td className={isSelf ? 'bold self-txt' : 'bold'}>
                        {student.name}
                        {isSelf && <span className="you-label-tag">YOU</span>}
                      </td>
                      <td className="cyan-txt font-mono">{student.xp} XP</td>
                      <td><span className="badge badge-primary">Lvl {student.level}</span></td>
                      <td>🎖️ {student.badgeCount}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Badges and milestones */}
        <div className="glass-card achievements-card">
          <div className="card-title-row">
            <Award className="card-icon violet" />
            <h3>Achievements & Badges</h3>
          </div>
          <p className="card-description">XP increments automatically unlock new cybernetic status badges.</p>

          <div className="badges-list-grid">
            {badgesDirectory.map(bg => {
              const isUnlocked = badges.includes(bg.id);
              return (
                <div key={bg.id} className={`badge-item-box glass-card ${isUnlocked ? 'unlocked' : 'locked'}`}>
                  <div className="badge-avatar-wrap">
                    <span className="badge-emoji">{bg.emoji}</span>
                    {!isUnlocked && <Lock className="lock-icon-overlay" size={14} />}
                  </div>
                  <div className="badge-details">
                    <h4>{bg.title}</h4>
                    <p>{bg.desc}</p>
                    <span className={`status-pill-badge ${isUnlocked ? 'unlocked' : 'locked'}`}>
                      {isUnlocked ? "UNLOCKED" : "LOCKED"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .leaderboard-view-container {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .leaderboard-header {
          padding: 20px 24px;
        }

        .leaderboard-grid {
          display: grid;
          grid-template-columns: 1.3fr 1.2fr;
          gap: 24px;
          align-items: start;
        }

        @media (max-width: 1024px) {
          .leaderboard-grid {
            grid-template-columns: 1fr;
          }
        }

        .table-card-leaderboard {
          padding: 24px;
        }

        .rank-td {
          font-size: 1.15rem;
          font-weight: 700;
        }

        .self-row-glow {
          background: rgba(147, 51, 234, 0.08) !important;
          border: 1px solid var(--color-primary-light);
        }

        .self-row-glow td {
          color: white !important;
        }

        .self-txt {
          color: var(--color-primary-light) !important;
        }

        .you-label-tag {
          font-size: 0.65rem;
          font-weight: 800;
          color: white;
          background: var(--color-primary);
          padding: 2px 6px;
          border-radius: 4px;
          margin-left: 8px;
        }

        /* Achievements grid cards */
        .achievements-card {
          padding: 24px;
        }

        .badges-list-grid {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 16px;
        }

        .badge-item-box {
          display: flex;
          gap: 16px;
          align-items: center;
          padding: 14px 20px;
          border-color: var(--border-glass);
          background: rgba(255,255,255,0.01);
          transition: all var(--transition-speed) ease;
        }

        .badge-item-box.unlocked {
          border-color: rgba(245, 158, 11, 0.2);
          background: rgba(245, 158, 11, 0.03);
        }

        .badge-avatar-wrap {
          position: relative;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(255,255,255,0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1.5px solid var(--border-glass);
          flex-shrink: 0;
        }

        .unlocked .badge-avatar-wrap {
          background: rgba(245, 158, 11, 0.1);
          border-color: #f59e0b;
        }

        .badge-emoji {
          font-size: 1.6rem;
        }

        .locked .badge-emoji {
          filter: grayscale(1);
          opacity: 0.4;
        }

        .lock-icon-overlay {
          position: absolute;
          bottom: -2px;
          right: -2px;
          background: var(--bg-primary);
          color: var(--text-muted);
          padding: 2px;
          border-radius: 50%;
          border: 1px solid var(--border-glass);
        }

        .badge-details h4 {
          font-size: 0.95rem;
          margin-bottom: 2px;
          color: var(--text-primary);
        }

        .locked .badge-details h4 {
          color: var(--text-muted);
        }

        .badge-details p {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-bottom: 6px;
          line-height: 1.3;
        }

        .status-pill-badge {
          display: inline-block;
          font-size: 0.65rem;
          font-weight: 800;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .status-pill-badge.unlocked {
          background: rgba(16, 185, 129, 0.1);
          color: var(--color-success);
        }

        .status-pill-badge.locked {
          background: rgba(255,255,255,0.05);
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};

export default Leaderboard;
