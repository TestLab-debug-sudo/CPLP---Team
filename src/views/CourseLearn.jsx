import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { translations } from '../data/translation';
import { coursesData } from '../data/courses';
import { 
  Play, Pause, Volume2, Maximize, FastForward, CheckCircle, 
  Bookmark, Download, Sparkles, Code2, BookOpen, Video, 
  ArrowLeft, ArrowRight, Clipboard, AlertCircle
} from 'lucide-react';

const CourseLearn = () => {
  const { 
    currentCourseId, setCurrentCourseId, completedLessons, 
    handleCompleteLesson, toggleBookmark, bookmarks, language, notify
  } = useContext(AppContext);

  const t = translations[language] || translations.en;
  const activeCourse = coursesData[currentCourseId] || coursesData.python;

  // Retrieve selected lesson from localStorage (set by roadmap node) or use first
  const [selectedLessonId, setSelectedLessonId] = useState(() => {
    const saved = localStorage.getItem('learn_selected_lesson_id');
    return saved || activeCourse.lessons[0].id;
  });

  // Track active tab inside the lesson content block
  const [activeSubTab, setActiveSubTab] = useState("video"); // "video" | "notes" | "code"

  // Video Simulated States
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [videoProgress, setVideoProgress] = useState(0); // 0 to 100 percentage
  const [videoDuration, setVideoDuration] = useState(180); // 3 minutes total mock duration

  // Dynamic code editor state
  const [editorText, setEditorText] = useState("");
  const [runOutput, setRunOutput] = useState("");

  const activeLesson = activeCourse.lessons.find(l => l.id === selectedLessonId) || activeCourse.lessons[0];

  // Sync editor box text when active lesson changes
  useEffect(() => {
    if (activeLesson) {
      setEditorText(activeLesson.codeExample.initialCode);
      setRunOutput("");
      setIsPlaying(false);
      setVideoProgress(0);
    }
  }, [selectedLessonId]);

  // Video progress simulator loop
  useEffect(() => {
    let interval = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setVideoProgress(prev => {
          const step = (100 / videoDuration) * playbackSpeed;
          const nextVal = Math.min(prev + step, 100);

          // Mark lesson complete when reaching 90%
          if (nextVal >= 90 && !(completedLessons[currentCourseId] || []).includes(selectedLessonId)) {
            handleCompleteLesson(currentCourseId, selectedLessonId);
          }

          if (nextVal >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return nextVal;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed, selectedLessonId]);

  const handleLessonChange = (lessonId) => {
    setSelectedLessonId(lessonId);
    localStorage.setItem('learn_selected_lesson_id', lessonId);
  };

  const handleNextLesson = () => {
    const currentIndex = activeCourse.lessons.findIndex(l => l.id === selectedLessonId);
    if (currentIndex < activeCourse.lessons.length - 1) {
      handleLessonChange(activeCourse.lessons[currentIndex + 1].id);
    }
  };

  const handlePrevLesson = () => {
    const currentIndex = activeCourse.lessons.findIndex(l => l.id === selectedLessonId);
    if (currentIndex > 0) {
      handleLessonChange(activeCourse.lessons[currentIndex - 1].id);
    }
  };

  // Compile / Run Sandbox code
  const handleRunCode = () => {
    setRunOutput("Compiling and executing code test...\n");
    setTimeout(() => {
      if (editorText.includes("print")) {
        // Extract printed parameter from python syntax
        const match = editorText.match(/print\s*\(\s*["'](.*?)["']\s*\)/);
        if (match) {
          setRunOutput(`>>> Execution Output:\n${match[1]}`);
        } else {
          // Check addition sum exercise
          if (editorText.includes("15") && editorText.includes("30") && (editorText.includes("+") || editorText.includes("45"))) {
            setRunOutput(">>> Execution Output:\n45");
          } else {
            setRunOutput(">>> Execution Output:\n" + activeLesson.codeExample.output);
          }
        }
      } else if (editorText.includes("console.log")) {
        const match = editorText.match(/console\.log\s*\(\s*["'](.*?)["']\s*\)/);
        if (match) {
          setRunOutput(`>>> Console Output:\n${match[1]}`);
        } else {
          if (editorText.includes("PI") && editorText.includes("radius") && editorText.includes("62.8")) {
            setRunOutput(">>> Console Output:\n62.8");
          } else {
            setRunOutput(">>> Console Output:\n" + activeLesson.codeExample.output);
          }
        }
      } else {
        setRunOutput(">>> Output Logs:\n" + activeLesson.codeExample.output);
      }
    }, 800);
  };

  // Bookmark shortcuts
  const isBookmarked = (type, id) => {
    return (bookmarks[type] || []).includes(id);
  };

  // Simulated download notes PDF
  const triggerNotesDownload = () => {
    notify(`Cheat Sheet and Notes PDF for "${activeLesson.title}" downloaded. Check files folder.`, "info");
    // Standard mock print action
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`<html><head><title>${activeLesson.title} Notes</title></head><body style="font-family: sans-serif; padding: 40px; color:#333;">`);
    printWindow.document.write(`<h1>${activeLesson.title} Study Notes</h1>`);
    printWindow.document.write(`<p>Course: ${activeCourse.name}</p><hr/>`);
    printWindow.document.write(`<h2>Summary</h2><p>${activeLesson.aiNotes.summary}</p>`);
    printWindow.document.write(`<h2>Key Terms</h2><ul>`);
    activeLesson.aiNotes.points.forEach(pt => printWindow.document.write(`<li>${pt}</li>`));
    printWindow.document.write(`</ul></body></html>`);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="classroom-wrapper fade-in">
      {/* Subject details card */}
      <div className="classroom-header glass-card">
        <div>
          <h2>Classroom: {activeCourse.name} Programming</h2>
          <p className="lesson-route-path">Roadmap Level {activeLesson.level} &rsaquo; {activeLesson.title}</p>
        </div>
        <button 
          className={`btn btn-secondary ${isBookmarked('lessons', activeLesson.id) ? 'bookmarked-active' : ''}`}
          onClick={() => toggleBookmark('lessons', activeLesson.id)}
        >
          <Bookmark size={16} />
          {isBookmarked('lessons', activeLesson.id) ? 'Bookmarked' : 'Bookmark Lesson'}
        </button>
      </div>

      <div className="classroom-grid">
        {/* Left Lesson Navigation index card */}
        <div className="classroom-sidebar glass-card">
          <h4>Course Syllabus</h4>
          <div className="lessons-index-list">
            {activeCourse.lessons.map((lesson, index) => {
              const isDone = (completedLessons[currentCourseId] || []).includes(lesson.id);
              const isActive = lesson.id === selectedLessonId;
              return (
                <button 
                  key={lesson.id} 
                  className={`lesson-index-item ${isActive ? 'active' : ''} ${isDone ? 'completed' : ''}`}
                  onClick={() => handleLessonChange(lesson.id)}
                >
                  <div className="lesson-badge-col">
                    {isDone ? <CheckCircle size={16} className="check-bullet" /> : <span className="index-circle">{index + 1}</span>}
                  </div>
                  <div className="lesson-title-col">
                    <span className="lesson-index-title">{lesson.title}</span>
                    <span className="lesson-index-time">{lesson.duration}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main lesson contents block */}
        <div className="classroom-main-content">
          {/* Sub tabs list: video, notes, code */}
          <div className="classroom-tab-bar glass-card">
            <button className={`sub-tab-btn ${activeSubTab === 'video' ? 'active' : ''}`} onClick={() => setActiveSubTab('video')}>
              <Video size={16} /> Video Lesson
            </button>
            <button className={`sub-tab-btn ${activeSubTab === 'notes' ? 'active' : ''}`} onClick={() => setActiveSubTab('notes')}>
              <BookOpen size={16} /> AI Notes
            </button>
            <button className={`sub-tab-btn ${activeSubTab === 'code' ? 'active' : ''}`} onClick={() => setActiveSubTab('code')}>
              <Code2 size={16} /> Code Playground
            </button>
          </div>

          <div className="classroom-pane glass-card">
            {activeSubTab === 'video' && (
              /* Simulated Premium Video Player */
              <div className="video-player-container fade-in">
                <div className="video-viewport">
                  <span className="video-poster-emoji">🎬</span>
                  <div className="video-overlay-banner">
                    <h4>{activeLesson.title} Video Guide</h4>
                    <p>Playing in high-fidelity streaming mock player</p>
                  </div>
                  {/* Floating play state overlay */}
                  {!isPlaying && (
                    <button className="video-play-center-btn" onClick={() => setIsPlaying(true)}>
                      <Play size={40} />
                    </button>
                  )}
                </div>

                {/* Player Controls Bar */}
                <div className="player-controls-row">
                  <div className="player-controls-left">
                    <button className="player-control-btn" onClick={() => setIsPlaying(!isPlaying)}>
                      {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                    </button>
                    <span className="time-display">
                      {Math.floor((videoProgress / 100) * videoDuration)}s / {videoDuration}s
                    </span>
                  </div>

                  {/* Progressive Timeline slide */}
                  <div className="player-timeline-slider">
                    <div 
                      className="slider-track" 
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const percent = ((e.clientX - rect.left) / rect.width) * 100;
                        setVideoProgress(percent);
                      }}
                    >
                      <div className="slider-fill" style={{ width: `${videoProgress}%` }}></div>
                    </div>
                  </div>

                  <div className="player-controls-right">
                    {/* Playback rate speed selector */}
                    <div className="playback-speed-select">
                      <select 
                        value={playbackSpeed} 
                        onChange={(e) => setPlaybackSpeed(parseFloat(e.target.value))}
                        className="speed-dropdown"
                      >
                        <option value={0.5}>0.5x Speed</option>
                        <option value={1}>1.0x Speed</option>
                        <option value={1.5}>1.5x Speed</option>
                        <option value={2}>2.0x Speed</option>
                      </select>
                    </div>
                    <button className="player-control-btn"><Maximize size={18} /></button>
                  </div>
                </div>
              </div>
            )}

            {activeSubTab === 'notes' && (
              /* AI generated study notes views */
              <div className="ai-notes-tab-view fade-in">
                <div className="notes-action-row">
                  <span className="badge badge-accent"><Sparkles size={12} /> AI Synthesized Notes</span>
                  <div className="btn-group-sm">
                    <button className="btn btn-secondary btn-sm" onClick={triggerNotesDownload}>
                      <Download size={14} /> Download PDF
                    </button>
                  </div>
                </div>

                <div className="notes-html-document">
                  <div className="notes-section-box">
                    <h4>Overview & Topic Concept</h4>
                    {/* Inject raw course details */}
                    <div dangerouslySetInnerHTML={{ __html: activeLesson.content }} />
                  </div>

                  <div className="notes-section-box highlight-border">
                    <h4><Sparkles size={16} className="gold" /> AI Lesson Summary</h4>
                    <p>{activeLesson.aiNotes.summary}</p>
                  </div>

                  {activeLesson.aiNotes.points && (
                    <div className="notes-section-box">
                      <h4>Key Revision Points</h4>
                      <ul>
                        {activeLesson.aiNotes.points.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeLesson.aiNotes.definitions && Object.keys(activeLesson.aiNotes.definitions).length > 0 && (
                    <div className="notes-section-box">
                      <h4>Definitions Glossary</h4>
                      <dl className="definition-list">
                        {Object.keys(activeLesson.aiNotes.definitions).map(key => (
                          <div key={key} className="definition-pair">
                            <dt><strong>{key}:</strong></dt>
                            <dd>{activeLesson.aiNotes.definitions[key]}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}

                  {activeLesson.aiNotes.faqs && activeLesson.aiNotes.faqs.length > 0 && (
                    <div className="notes-section-box">
                      <h4>Frequently Asked Questions (FAQ)</h4>
                      <div className="faq-list">
                        {activeLesson.aiNotes.faqs.map((faq, i) => (
                          <div key={i} className="faq-pair">
                            <p className="faq-question"><strong>Q: {faq.q}</strong></p>
                            <p className="faq-answer">A: {faq.a}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeSubTab === 'code' && (
              /* Inline code examples console box */
              <div className="code-example-sandbox-view fade-in">
                <div className="sandbox-header-details">
                  <h4>Interactive Code Example</h4>
                  <p>{activeLesson.codeExample.description}</p>
                </div>

                <div className="code-sandbox-editor-split">
                  <div className="sandbox-editor-box">
                    <div className="editor-control-header">
                      <span className="editor-file-title">sandbox.{activeCourse.id === 'javascript' ? 'js' : 'py'}</span>
                      <button className="btn btn-secondary btn-sm" onClick={() => {
                        navigator.clipboard.writeText(editorText);
                        notify("Code example copied to clipboard!", "info");
                      }}>
                        <Clipboard size={14} /> Copy Example
                      </button>
                    </div>

                    {/* Text area representing playground editor */}
                    <textarea 
                      value={editorText} 
                      onChange={(e) => setEditorText(e.target.value)}
                      className="sandbox-editor-textarea"
                      spellCheck={false}
                    />

                    <div className="editor-footer-row">
                      <button className="btn btn-accent w-full" onClick={handleRunCode}>
                        <Code2 size={16} /> Run Example Code
                      </button>
                    </div>
                  </div>

                  <div className="sandbox-console-box">
                    <div className="console-header">Console Output</div>
                    <pre className="console-output-text">
                      {runOutput || "Click 'Run Example Code' to see console log execution prints."}
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Previous / Next pagination navigation keys */}
          <div className="classroom-pagination-nav">
            <button 
              className="btn btn-secondary"
              onClick={handlePrevLesson}
              disabled={activeCourse.lessons.findIndex(l => l.id === selectedLessonId) === 0}
            >
              <ArrowLeft size={16} /> {t.prevLesson}
            </button>
            <button 
              className="btn btn-primary"
              onClick={handleNextLesson}
              disabled={activeCourse.lessons.findIndex(l => l.id === selectedLessonId) === activeCourse.lessons.length - 1}
            >
              {t.nextLesson} <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .classroom-wrapper {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .classroom-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 24px;
        }

        .lesson-route-path {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 0;
        }

        .bookmarked-active {
          color: var(--color-accent);
          border-color: var(--color-accent);
          background: rgba(245, 158, 11, 0.05);
        }

        /* Syllabus Layout */
        .classroom-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 24px;
          align-items: start;
        }

        @media (max-width: 1024px) {
          .classroom-grid {
            grid-template-columns: 1fr;
          }
        }

        .classroom-sidebar {
          padding: 16px;
          height: 520px;
          display: flex;
          flex-direction: column;
        }

        .classroom-sidebar h4 {
          font-size: 1rem;
          margin-bottom: 16px;
          padding-bottom: 8px;
          border-bottom: 1px solid var(--border-glass);
        }

        .lessons-index-list {
          flex: 1;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .lesson-index-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          background: transparent;
          border: 1px solid transparent;
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
          cursor: pointer;
          font-family: var(--font-sans);
          text-align: left;
          transition: all var(--transition-speed) ease;
        }

        .lesson-index-item:hover {
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-primary);
        }

        .lesson-index-item.active {
          background: rgba(147, 51, 234, 0.08);
          border-color: var(--color-primary);
          color: var(--color-primary-light);
        }

        .lesson-index-item.completed {
          opacity: 0.8;
        }

        .lesson-badge-col {
          flex-shrink: 0;
        }

        .index-circle {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-muted);
        }

        .lesson-index-item.active .index-circle {
          background: var(--color-primary);
          color: white;
        }

        .check-bullet {
          color: var(--color-success);
        }

        .lesson-title-col {
          display: flex;
          flex-direction: column;
        }

        .lesson-index-title {
          font-size: 0.85rem;
          font-weight: 600;
          line-height: 1.3;
        }

        .lesson-index-time {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        /* Main learning classroom container */
        .classroom-main-content {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .classroom-tab-bar {
          display: flex;
          padding: 8px;
          gap: 8px;
        }

        .sub-tab-btn {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          font-family: var(--font-sans);
          font-size: 0.9rem;
          font-weight: 600;
          border-radius: var(--radius-sm);
          transition: all var(--transition-speed) ease;
        }

        .sub-tab-btn:hover {
          background: rgba(255, 255, 255, 0.02);
          color: var(--text-primary);
        }

        .sub-tab-btn.active {
          background: var(--bg-primary);
          color: var(--color-primary-light);
          border: 1px solid var(--border-glass);
        }

        .classroom-pane {
          min-height: 480px;
        }

        /* Custom Video Player design details */
        .video-player-container {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .video-viewport {
          position: relative;
          background: #000;
          height: 380px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          border: 1px solid var(--border-glass);
        }

        .video-poster-emoji {
          font-size: 5rem;
          opacity: 0.2;
        }

        .video-overlay-banner {
          position: absolute;
          top: 24px;
          left: 24px;
        }

        .video-overlay-banner h4 {
          font-size: 1.2rem;
          margin-bottom: 4px;
          color: white;
        }

        .video-overlay-banner p {
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.6);
        }

        .video-play-center-btn {
          position: absolute;
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: var(--color-primary);
          border: none;
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 30px rgba(147, 51, 234, 0.6);
          transition: transform 0.2s ease;
        }

        .video-play-center-btn:hover {
          transform: scale(1.1);
        }

        .player-controls-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid var(--border-glass);
          padding: 12px 16px;
          border-radius: var(--radius-sm);
          gap: 16px;
        }

        .player-controls-left, .player-controls-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .player-control-btn {
          background: transparent;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .time-display {
          font-size: 0.8rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
        }

        .player-timeline-slider {
          flex: 1;
          height: 6px;
          position: relative;
        }

        .slider-track {
          width: 100%;
          height: 100%;
          background: rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-full);
          position: relative;
          cursor: pointer;
        }

        .slider-fill {
          height: 100%;
          background: var(--color-secondary);
          border-radius: var(--radius-full);
          position: absolute;
          top: 0;
          left: 0;
        }

        .playback-speed-select select {
          background: var(--bg-primary);
          border: 1px solid var(--border-glass);
          color: var(--text-primary);
          padding: 4px 8px;
          border-radius: var(--radius-sm);
          font-family: var(--font-sans);
          font-size: 0.8rem;
          cursor: pointer;
        }

        /* AI Notes views layout */
        .ai-notes-tab-view {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .notes-action-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--border-glass);
          padding-bottom: 12px;
        }

        .notes-html-document {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .notes-section-box {
          display: flex;
          flex-direction: column;
        }

        .notes-section-box.highlight-border {
          background: rgba(147, 51, 234, 0.03);
          border-left: 4px solid var(--color-primary);
          padding: 16px 20px;
          border-radius: var(--radius-sm);
        }

        .notes-section-box.highlight-border h4 {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--color-primary-light);
        }

        .notes-section-box h4 {
          font-size: 1.1rem;
          margin-bottom: 12px;
          color: var(--text-primary);
        }

        .notes-section-box ul {
          padding-left: 20px;
        }

        .notes-section-box li {
          margin-bottom: 8px;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        .definition-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .definition-pair dt {
          color: var(--color-secondary-light);
        }

        .definition-pair dd {
          margin-left: 20px;
          color: var(--text-secondary);
          margin-top: 4px;
        }

        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .faq-pair {
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid var(--border-glass);
          padding: 12px 16px;
          border-radius: var(--radius-sm);
        }

        .faq-question {
          color: var(--text-primary);
          margin-bottom: 6px;
        }

        .faq-answer {
          color: var(--text-secondary);
          margin-bottom: 0;
        }

        /* Code example sandbox layout */
        .code-example-sandbox-view {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .code-sandbox-editor-split {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 16px;
        }

        @media (max-width: 768px) {
          .code-sandbox-editor-split {
            grid-template-columns: 1fr;
          }
        }

        .sandbox-editor-box {
          background: #1e1e1e;
          border-radius: var(--radius-sm);
          overflow: hidden;
          border: 1px solid var(--border-glass);
          display: flex;
          flex-direction: column;
        }

        .editor-control-header {
          background: #151515;
          padding: 8px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .editor-file-title {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .sandbox-editor-textarea {
          width: 100%;
          height: 280px;
          background: #1e1e1e;
          border: none;
          outline: none;
          color: #d4d4d4;
          font-family: var(--font-mono);
          font-size: 0.9rem;
          padding: 16px;
          resize: none;
          line-height: 1.5;
        }

        .editor-footer-row {
          padding: 12px 16px;
          background: #151515;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .sandbox-console-box {
          background: #0f0f0f;
          border-radius: var(--radius-sm);
          overflow: hidden;
          border: 1px solid var(--border-glass);
          display: flex;
          flex-direction: column;
        }

        .console-header {
          background: #151515;
          padding: 10px 16px;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-secondary);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .console-output-text {
          padding: 16px;
          font-family: var(--font-mono);
          font-size: 0.85rem;
          color: var(--color-success);
          line-height: 1.5;
          flex: 1;
          height: 300px;
          overflow-y: auto;
          white-space: pre-wrap;
        }

        /* Pagination line */
        .classroom-pagination-nav {
          display: flex;
          justify-content: space-between;
          border-top: 1px solid var(--border-glass);
          padding-top: 16px;
        }
      `}</style>
    </div>
  );
};

export default CourseLearn;
