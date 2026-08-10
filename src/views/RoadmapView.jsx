import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { coursesData } from '../data/courses';
import { Lock, Check, Sparkles, AlertCircle, ArrowRight } from 'lucide-react';

const RoadmapView = ({ setActiveTab }) => {
  const { currentCourseId, setCurrentCourseId, completedLessons } = useContext(AppContext);

  const activeCourse = coursesData[currentCourseId] || coursesData.python;
  const roadmap = activeCourse.roadmap || [];

  // Determine topic statuses: "completed", "current", or "locked"
  const getTopicStatus = (topicId, courseId) => {
    const completedList = completedLessons[courseId] || [];
    if (completedList.includes(topicId)) return "completed";

    // Find all topics in order across levels
    const allTopics = [];
    roadmap.forEach(lvl => {
      lvl.topics.forEach(t => allTopics.push(t));
    });

    const topicIndex = allTopics.findIndex(t => t.id === topicId);
    if (topicIndex === 0) return "current"; // First topic is current if not completed

    // If previous topic is completed, this one is unlocked (current)
    const prevTopic = allTopics[topicIndex - 1];
    if (prevTopic && completedList.includes(prevTopic.id)) {
      return "current";
    }

    return "locked";
  };

  const handleTopicClick = (topicId, status) => {
    if (status === 'locked') return;
    
    // Set lesson parameters and navigate to Classroom
    localStorage.setItem('learn_selected_lesson_id', topicId);
    setActiveTab('learn');
  };

  return (
    <div className="roadmap-view-container fade-in">
      {/* Selection Header */}
      <section className="roadmap-header glass-card">
        <div>
          <h2>A-to-Z Structured learning Path</h2>
          <p>AI designed curriculum map tracking progress from basic declarations to advanced data frameworks.</p>
        </div>
        <div className="language-selector-row">
          <label>Active Subject:</label>
          <select 
            value={currentCourseId} 
            onChange={(e) => setCurrentCourseId(e.target.value)}
            className="form-input language-dropdown"
          >
            {Object.keys(coursesData).map(key => (
              <option key={key} value={key}>{coursesData[key].name}</option>
            ))}
          </select>
        </div>
      </section>

      {/* Interactive Path Tree */}
      <div className="roadmap-path-tree">
        {roadmap.map((level, lvlIdx) => (
          <div key={level.level} className="roadmap-level-row">
            {/* Level Title card */}
            <div className="level-info-card glass-card">
              <span className="level-badge">LEVEL {level.level}</span>
              <h4>{level.title}</h4>
            </div>

            {/* Path Nodes Connector */}
            <div className="level-topics-connector">
              {level.topics.map((topic, topIdx) => {
                const status = getTopicStatus(topic.id, currentCourseId);
                return (
                  <div 
                    key={topic.id} 
                    className={`topic-node-container ${status}`}
                    onClick={() => handleTopicClick(topic.id, status)}
                  >
                    <div className="node-marker">
                      {status === 'completed' && <Check size={14} className="node-icon" />}
                      {status === 'current' && <span className="current-pulse-dot"></span>}
                      {status === 'locked' && <Lock size={12} className="node-icon" />}
                    </div>
                    <div className="node-content glass-card">
                      <h5>{topic.name}</h5>
                      <div className="node-status-row">
                        <span className={`node-status-txt ${status}`}>
                          {status.toUpperCase()}
                        </span>
                        {status !== 'locked' && <ArrowRight size={14} className="arrow-go" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .roadmap-view-container {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .roadmap-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 24px;
        }

        @media (max-width: 768px) {
          .roadmap-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }
        }

        .language-selector-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .language-dropdown {
          width: 180px;
          padding: 8px 12px;
        }

        /* Roadmap Tree visual connection layout */
        .roadmap-path-tree {
          display: flex;
          flex-direction: column;
          gap: 32px;
          position: relative;
          padding-left: 20px;
        }

        .roadmap-path-tree::after {
          content: '';
          position: absolute;
          top: 0;
          left: 17px;
          width: 4px;
          bottom: 0;
          background: linear-gradient(to bottom, var(--color-primary), var(--color-secondary), var(--border-glass));
          z-index: 1;
        }

        .roadmap-level-row {
          display: flex;
          flex-direction: column;
          gap: 16px;
          position: relative;
          z-index: 2;
        }

        .level-info-card {
          margin-left: 38px;
          padding: 12px 20px;
          background: rgba(147, 51, 234, 0.08);
          border-color: rgba(147, 51, 234, 0.2);
          display: inline-flex;
          align-items: center;
          gap: 16px;
          width: fit-content;
        }

        .level-badge {
          background: var(--color-primary);
          color: white;
          font-size: 0.75rem;
          font-weight: 800;
          padding: 3px 8px;
          border-radius: var(--radius-sm);
        }

        .level-info-card h4 {
          font-size: 1.05rem;
          margin-bottom: 0;
        }

        /* Level topics container */
        .level-topics-connector {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-left: 0px;
        }

        .topic-node-container {
          display: flex;
          align-items: center;
          gap: 20px;
          cursor: pointer;
        }

        .node-marker {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: var(--bg-primary);
          border: 3.5px solid var(--border-glass);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 5;
          flex-shrink: 0;
          transition: all var(--transition-speed) ease;
        }

        .node-content {
          flex: 1;
          margin-right: 20px;
          padding: 14px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: var(--bg-glass);
          border-color: var(--border-glass);
          transition: all var(--transition-speed) ease;
        }

        @media (max-width: 640px) {
          .node-content {
            margin-right: 0;
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
          }
        }

        /* Completed Status style */
        .completed .node-marker {
          background: var(--color-success);
          border-color: rgba(16, 185, 129, 0.4);
          color: white;
        }

        .completed .node-content {
          border-color: rgba(16, 185, 129, 0.3);
          background: rgba(16, 185, 129, 0.03);
        }

        .completed:hover .node-content {
          background: rgba(16, 185, 129, 0.08);
        }

        /* Current Active status style */
        .current .node-marker {
          background: var(--color-primary);
          border-color: var(--color-primary-light);
          position: relative;
        }

        .current-pulse-dot {
          width: 8px;
          height: 8px;
          background: white;
          border-radius: 50%;
          animation: node-ping 1.5s infinite;
        }

        .current .node-content {
          border-color: var(--color-primary-light);
          background: rgba(147, 51, 234, 0.05);
          box-shadow: 0 0 15px rgba(147, 51, 234, 0.15);
        }

        .current:hover .node-content {
          background: rgba(147, 51, 234, 0.1);
        }

        /* Locked status style */
        .locked {
          cursor: not-allowed;
        }

        .locked .node-marker {
          background: #000;
          color: var(--text-muted);
          border-color: var(--border-glass);
        }

        .locked .node-content {
          opacity: 0.5;
        }

        .node-content h5 {
          font-size: 0.95rem;
          margin-bottom: 0;
          font-weight: 600;
        }

        .node-status-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .node-status-txt {
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.05em;
        }

        .node-status-txt.completed { color: var(--color-success); }
        .node-status-txt.current { color: var(--color-primary-light); }
        .node-status-txt.locked { color: var(--text-muted); }

        .arrow-go {
          color: var(--text-muted);
          transition: transform var(--transition-speed) ease;
        }

        .topic-node-container:hover .arrow-go {
          transform: translateX(4px);
          color: var(--text-primary);
        }

        @keyframes node-ping {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.3); opacity: 0.5; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default RoadmapView;
