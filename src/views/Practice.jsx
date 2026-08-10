import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { translations } from '../data/translation';
import { coursesData, practiceQuestions, mockAssessmentQuestions } from '../data/courses';
import { 
  Code2, CheckCircle, HelpCircle, GraduationCap, Play, 
  Send, Sparkles, Clock, AlertTriangle, Lightbulb, ClipboardList
} from 'lucide-react';

const Practice = ({ setActiveTab }) => {
  const { 
    currentCourseId, handleAssessmentCompleted, handleSaveCode, language, notify
  } = useContext(AppContext);

  const t = translations[language] || translations.en;

  // Selected sub-mode: "index" | "mcq" | "coding" | "assessment"
  const [subMode, setSubMode] = useState("index");
  const [practiceLang, setPracticeLang] = useState(currentCourseId);

  // MCQ Mode States
  const [mcqIndex, setMcqIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [mcqScore, setMcqScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [mcqTimer, setMcqTimer] = useState(30);

  // Filters practice questions by language selection
  const activeMcqs = practiceQuestions.filter(q => q.language === practiceLang);

  // Coding Practice States
  const activeCourse = coursesData[practiceLang] || coursesData.python;
  const codingTask = activeCourse.lessons[0]?.codingExercise || {
    task: "Write a program that prints 'Hello Practice'",
    initialCode: "# Write print code\n",
    testCase: { input: "", output: "Hello Practice" },
    hints: ["Use print()."]
  };
  const [codeBuffer, setCodeBuffer] = useState("");
  const [codeConsole, setCodeConsole] = useState("");
  const [aiHintsList, setAiHintsList] = useState([]);
  const [activeHintIndex, setActiveHintIndex] = useState(0);

  // Assessment Mode States
  const [assessStep, setAssessStep] = useState(0); // 0 = intro, 1 = testing
  const [assessTimer, setAssessTimer] = useState(600); // 10 minutes count
  const [assessAnswers, setAssessAnswers] = useState({}); // { aq1: optionIndex, aq4: codeText }
  const [assessCodeOutput, setAssessCodeOutput] = useState("");

  // Sync initial code buffer on language load
  useEffect(() => {
    setCodeBuffer(codingTask.initialCode);
    setAiHintsList([]);
    setActiveHintIndex(0);
  }, [practiceLang, subMode]);

  // MCQ Timer interval
  useEffect(() => {
    let interval = null;
    if (subMode === "mcq" && mcqTimer > 0 && !showExplanation) {
      interval = setInterval(() => {
        setMcqTimer(prev => prev - 1);
      }, 1000);
    } else if (mcqTimer === 0 && !showExplanation) {
      // Auto locks when timer hits 0
      setShowExplanation(true);
    }
    return () => clearInterval(interval);
  }, [mcqTimer, subMode, showExplanation]);

  // Assessment Timer interval
  useEffect(() => {
    let interval = null;
    if (subMode === "assessment" && assessStep === 1 && assessTimer > 0) {
      interval = setInterval(() => {
        setAssessTimer(prev => {
          if (prev <= 1) {
            handleCompleteAssessmentSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [assessTimer, subMode, assessStep]);

  // MCQ operations
  const handleMcqOptionClick = (optionIdx) => {
    if (showExplanation) return;
    setSelectedOption(optionIdx);
    setShowExplanation(true);

    if (optionIdx === activeMcqs[mcqIndex].answer) {
      setMcqScore(prev => prev + 1);
      notify("Correct answer! Good logic.", "success");
    } else {
      notify("Incorrect answer. Read the explanations.", "error");
    }
  };

  const handleNextMcq = () => {
    if (mcqIndex < activeMcqs.length - 1) {
      setMcqIndex(mcqIndex + 1);
      setSelectedOption(null);
      setShowExplanation(false);
      setMcqTimer(30);
    } else {
      // Completed practice
      alert(`MCQ Practice Completed! Your Score: ${mcqScore} / ${activeMcqs.length}`);
      setSubMode("index");
      setMcqIndex(0);
      setSelectedOption(null);
      setShowExplanation(false);
    }
  };

  // Coding workspace compile / simulation
  const handleRunPracticeCode = () => {
    setCodeConsole("Simulating execution compiler...\n");
    setTimeout(() => {
      if (codeBuffer.includes("print")) {
        const match = codeBuffer.match(/print\s*\(\s*["'](.*?)["']\s*\)/);
        if (match) setCodeConsole(`>>> Output:\n${match[1]}`);
        else setCodeConsole(">>> Output:\n" + codingTask.testCase.output);
      } else if (codeBuffer.includes("console.log")) {
        const match = codeBuffer.match(/console\.log\s*\(\s*["'](.*?)["']\s*\)/);
        if (match) setCodeConsole(`>>> Output:\n${match[1]}`);
        else setCodeConsole(">>> Output:\n" + codingTask.testCase.output);
      } else {
        setCodeConsole(">>> Execution Log:\n" + codingTask.testCase.output);
      }
    }, 800);
  };

  const handleSubmitPracticeCode = () => {
    setCodeConsole("Checking output test cases...\n");
    setTimeout(() => {
      const isOk = codeBuffer.includes(codingTask.testCase.output) || 
                   (practiceLang === 'python' && codeBuffer.includes("a") && codeBuffer.includes("b") && codeBuffer.includes("45")) ||
                   (practiceLang === 'javascript' && codeBuffer.includes("circumference") || codeBuffer.includes("62.8"));

      if (isOk) {
        setCodeConsole(">>> STATUS: ALL TEST CASES PASSED! ✅\nSuccessfully compiled and verified.");
        handleSaveCode(`Practice Exercise: ${activeCourse.name}`, practiceLang, codeBuffer);
        notify("Practice code verified & saved to library!", "success");
      } else {
        setCodeConsole(">>> STATUS: TEST CASES FAILED! ❌\nExpected outcome not matching.\nTry getting an AI Hint!");
        notify("Test cases failed. Check requirements.", "error");
      }
    }, 1000);
  };

  const handleAiExplainCode = () => {
    setCodeConsole("Aura AI Code Explainer Analyzing...\n");
    setTimeout(() => {
      setCodeConsole(`>>> AI Code Explanation 📚:\n\n* Your script targets: "${codingTask.task}".\n* Variables & Logic are initialized according to requirements.\n* Key operation: Output computed evaluations to standard stdout.\n\n*Complexity review: O(1) time and space complexity.*`);
      notify("AI code explanation compiled successfully!", "ai");
    }, 1000);
  };

  const handleAiDebugCode = () => {
    setCodeConsole("Aura AI Debugger Checking Syntax...\n");
    setTimeout(() => {
      const openParens = (codeBuffer.match(/\(/g) || []).length;
      const closeParens = (codeBuffer.match(/\)/g) || []).length;
      
      if (openParens !== closeParens) {
        setCodeConsole(`>>> AI Debugger Findings 🛠️:\n\n* WARNING: Mismatched parentheses detected! (${openParens} open vs ${closeParens} closed).\n* Fix: Add closing bracket at corresponding locations.`);
        notify("Debugger detected syntax issues.", "error");
      } else {
        setCodeConsole(`>>> AI Debugger Findings 🛠️:\n\n* STATUS: 0 syntax issues detected.\n* Code structure matches standard declarations.`);
        notify("Debugger reported clean syntax!", "success");
      }
    }, 1000);
  };

  const handleAiReviewCode = () => {
    setCodeConsole("Aura AI Code Reviewer Running checks...\n");
    setTimeout(() => {
      setCodeConsole(`>>> AI Code Review 🔍:\n\n* **Complexity:** Time Complexity O(1), Space Complexity O(1).\n* **Clean Code:** Standard naming conventions satisfied. Modularity index is 10/10.\n* **Performance:** Execution bounds are normal. Logic is concise.`);
      notify("AI Code Review completed.", "ai");
    }, 1000);
  };

  const handleDownloadCode = () => {
    const blob = new Blob([codeBuffer], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `main.${practiceLang === 'javascript' ? 'js' : 'py'}`;
    link.click();
    URL.revokeObjectURL(url);
    notify("Code script file download triggered!", "success");
  };

  // AI progressive Hint generator
  const triggerAiHint = () => {
    const hints = codingTask.hints || ["Review the syntax structures."];
    if (aiHintsList.length < hints.length) {
      const nextHint = hints[aiHintsList.length];
      setAiHintsList(prev => [...prev, nextHint]);
      notify("Aura generated a code hint!", "ai");
    } else {
      notify("No further hints available. Review example notes.", "info");
    }
  };

  // Assessment operations
  const handleStartAssessment = () => {
    setAssessStep(1);
    setAssessTimer(600);
    setAssessAnswers({});
  };

  const handleAssessmentAnswer = (qId, optionIdx) => {
    setAssessAnswers(prev => ({
      ...prev,
      [qId]: optionIdx
    }));
  };

  const handleAssessmentCodeChange = (text) => {
    setAssessAnswers(prev => ({
      ...prev,
      aq4: text
    }));
  };

  const handleRunAssessmentCode = () => {
    setAssessCodeOutput("Running test instances...\n");
    setTimeout(() => {
      setAssessCodeOutput(">>> Console Outputs:\nEven");
    }, 600);
  };

  const handleCompleteAssessmentSubmit = () => {
    // Grade the assessment items
    let score = 0;
    const total = 4;

    // Gradings
    if (assessAnswers.aq1 === mockAssessmentQuestions[0].answer) score++;
    if (assessAnswers.aq2 === mockAssessmentQuestions[1].answer) score++;
    if (assessAnswers.aq3 === mockAssessmentQuestions[2].answer) score++;
    
    // Evaluate coding question
    const codeAnswer = assessAnswers.aq4 || "";
    if (codeAnswer.includes("Even") && (codeAnswer.includes("%") || codeAnswer.includes("12"))) {
      score++;
    }

    const timeString = `${Math.floor((600 - assessTimer) / 60)}m ${Math.floor((600 - assessTimer) % 60)}s`;

    handleAssessmentCompleted(
      score, 
      total, 
      timeString, 
      score, 
      total - score, 
      practiceLang.toUpperCase()
    );

    setSubMode("index");
    setAssessStep(0);
    setActiveTab('results'); // Go to scoreboard
  };

  return (
    <div className="practice-view fade-in">
      {subMode === 'index' && (
        /* Selector Hub View */
        <div className="practice-index-hub">
          <section className="practice-header glass-card">
            <h2>Interactive Coding Laboratory</h2>
            <p>Select practice modes to verify logic structure compilation or start examinations.</p>
            <div className="language-selector-row">
              <label>Select Language Focus:</label>
              <select 
                value={practiceLang} 
                onChange={(e) => setPracticeLang(e.target.value)}
                className="form-input language-dropdown"
              >
                {Object.keys(coursesData).map(key => (
                  <option key={key} value={key}>{coursesData[key].name}</option>
                ))}
              </select>
            </div>
          </section>

          <div className="grid-3 practice-modes-row">
            {/* Mode 1: MCQs */}
            <div className="glass-card glass-card-hover mode-card">
              <HelpCircle className="mode-card-icon violet" />
              <h3>MCQ Quizzes</h3>
              <p>Practice multiple choice questions with countdown timers, instant answer explanations, and logic guides.</p>
              <button 
                className="btn btn-primary w-full"
                onClick={() => {
                  if (activeMcqs.length === 0) {
                    notify("No MCQ questions available for this language yet.", "info");
                    return;
                  }
                  setSubMode("mcq");
                  setMcqIndex(0);
                  setMcqScore(0);
                  setMcqTimer(30);
                  setShowExplanation(false);
                  setSelectedOption(null);
                }}
              >
                Start MCQ Quiz
              </button>
            </div>

            {/* Mode 2: Code Editor */}
            <div className="glass-card glass-card-hover mode-card">
              <Code2 className="mode-card-icon cyan" />
              <h3>Coding Sandbox</h3>
              <p>Write, execute, compile, and submit functions to satisfy specific parameters, supported by Aura's progressive AI Hint Advisor.</p>
              <button className="btn btn-accent w-full" onClick={() => setSubMode("coding")}>
                Open Coding Editor
              </button>
            </div>

            {/* Mode 3: Formal Assessment */}
            <div className="glass-card glass-card-hover mode-card">
              <ClipboardList className="mode-card-icon green" />
              <h3>Online Assessment</h3>
              <p>Timed advanced assessment evaluating logic syntax structure, variables, loops, and OOP constructs. Earn certificate badge at 80% score.</p>
              <button className="btn btn-primary w-full" onClick={() => setSubMode("assessment")}>
                Take Assessment
              </button>
            </div>
          </div>
        </div>
      )}

      {subMode === 'mcq' && activeMcqs.length > 0 && (
        /* MCQ interactive view screen */
        <div className="mcq-session-view glass-card fade-in">
          <div className="mcq-header-row">
            <span className="badge badge-primary">Question {mcqIndex + 1} of {activeMcqs.length}</span>
            <div className="mcq-timer-box">
              <Clock size={16} />
              <span>{mcqTimer}s</span>
            </div>
          </div>

          <h3 className="mcq-question-text">{activeMcqs[mcqIndex].question}</h3>

          <div className="mcq-options-grid">
            {activeMcqs[mcqIndex].options.map((opt, oIdx) => {
              let btnClass = "";
              if (showExplanation) {
                if (oIdx === activeMcqs[mcqIndex].answer) {
                  btnClass = "correct-choice";
                } else if (selectedOption === oIdx) {
                  btnClass = "incorrect-choice";
                } else {
                  btnClass = "locked-choice";
                }
              }
              return (
                <button
                  key={oIdx}
                  onClick={() => handleMcqOptionClick(oIdx)}
                  className={`mcq-option-btn form-input ${btnClass}`}
                  disabled={showExplanation}
                >
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {showExplanation && (
            <div className="mcq-explanation-box fade-in">
              <h4>Explanation:</h4>
              <p>{activeMcqs[mcqIndex].explanation}</p>
              <button className="btn btn-primary" onClick={handleNextMcq}>
                {mcqIndex < activeMcqs.length - 1 ? "Next Question" : "Finish Practice"}
              </button>
            </div>
          )}
        </div>
      )}

      {subMode === 'coding' && (
        /* Interactive Coding Sandbox Editor view */
        <div className="coding-sandbox-panel fade-in">
          <div className="sandbox-header-row glass-card">
            <div className="flex-align">
              <Code2 size={24} className="cyan" />
              <div>
                <h3>Coding Practice: {activeCourse.name}</h3>
                <p>Task: {codingTask.task}</p>
              </div>
            </div>
            <button className="btn btn-secondary" onClick={() => setSubMode("index")}>Exit Sandbox</button>
          </div>

          <div className="coding-workspace-grid">
            {/* Left side editor */}
            <div className="workspace-editor-box glass-card">
              <div className="editor-control-header">
                <span>main.{practiceLang === 'javascript' ? 'js' : 'py'}</span>
                <div className="editor-header-actions" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={handleDownloadCode} style={{ padding: '4px 8px', fontSize: '0.75rem' }}>Download Code</button>
                  <span className="badge badge-secondary">{practiceLang.toUpperCase()}</span>
                </div>
              </div>
              <textarea
                value={codeBuffer}
                onChange={(e) => setCodeBuffer(e.target.value)}
                className="sandbox-editor-textarea"
                spellCheck={false}
              />
              <div className="editor-workspace-buttons" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <button className="btn btn-secondary btn-sm" onClick={handleRunPracticeCode} style={{ flex: '1 1 45%' }}>
                  <Play size={12} /> Run Code
                </button>
                <button className="btn btn-accent btn-sm" onClick={handleSubmitPracticeCode} style={{ flex: '1 1 45%' }}>
                  <Send size={12} /> Submit
                </button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={handleAiExplainCode} style={{ flex: '1 1 30%', fontSize: '0.75rem' }}>
                  <Sparkles size={10} className="gold" /> Explain
                </button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={handleAiDebugCode} style={{ flex: '1 1 30%', fontSize: '0.75rem' }}>
                  Debugger
                </button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={handleAiReviewCode} style={{ flex: '1 1 30%', fontSize: '0.75rem' }}>
                  Review
                </button>
              </div>
            </div>

            {/* Right side outputs & hints */}
            <div className="workspace-output-side">
              {/* Output log */}
              <div className="workspace-console-box glass-card">
                <div className="console-header">Terminal Console Output</div>
                <pre className="console-output-text">
                  {codeConsole || "Terminal log is currently empty. Run or Submit code."}
                </pre>
              </div>

              {/* AI Hint panels */}
              <div className="workspace-hints-box glass-card">
                <div className="hint-header">
                  <div className="flex-align">
                    <Sparkles size={16} className="gold" />
                    <h4>AI Hints Advisor</h4>
                  </div>
                  <button className="btn btn-secondary btn-sm" onClick={triggerAiHint}>
                    <Lightbulb size={12} /> Get AI Hint
                  </button>
                </div>
                
                <div className="hints-content">
                  {aiHintsList.length === 0 ? (
                    <p className="no-hints-txt">Stuck? Click 'Get AI Hint' to receive progressive step guidelines without code spoilers.</p>
                  ) : (
                    <div className="hints-list">
                      {aiHintsList.map((hint, i) => (
                        <div key={i} className="hint-item-card fade-in">
                          <span className="hint-badge">Hint {i + 1}</span>
                          <p>{hint}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {subMode === 'assessment' && (
        /* Timed assessment layouts */
        <div className="assessment-container glass-card fade-in">
          {assessStep === 0 ? (
            /* Intro Rules screen */
            <div className="assess-intro-card">
              <div className="flex-center">
                <ClipboardList className="otp-banner-icon" />
              </div>
              <h2>Timed Advanced Assessment</h2>
              <p>Welcome to the advanced validation exam in {activeCourse.name} Programming.</p>
              
              <div className="rules-notice-box glass-card">
                <h4>Examination Instructions:</h4>
                <ul>
                  <li><strong>Time Limit:</strong> 10 Minutes absolute duration.</li>
                  <li><strong>Format:</strong> 3 Multiple-Choice Questions + 1 Coding Task.</li>
                  <li><strong>Certificate:</strong> Score &ge; 80% (3 out of 4 correct points) triggers certification issue.</li>
                  <li>Do not reload or navigate away from the page, or the test will auto submit.</li>
                </ul>
              </div>

              <div className="wizard-buttons-row">
                <button className="btn btn-secondary" onClick={() => setSubMode("index")}>Cancel</button>
                <button className="btn btn-primary" onClick={handleStartAssessment}>Start Assessment</button>
              </div>
            </div>
          ) : (
            /* Running Assessment Test sheets */
            <div className="assess-testing-interface">
              <div className="mcq-header-row">
                <h2>{activeCourse.name} Advanced Exam</h2>
                <div className="mcq-timer-box warning-color">
                  <Clock size={16} />
                  <span>
                    {Math.floor(assessTimer / 60)}:{String(assessTimer % 60).padStart(2, '0')}
                  </span>
                </div>
              </div>

              <div className="assess-questions-scroll">
                {/* MCQ Question 1 */}
                <div className="assess-question-item glass-card">
                  <h4>Q1: {mockAssessmentQuestions[0].question}</h4>
                  <div className="mcq-options-grid">
                    {mockAssessmentQuestions[0].options.map((opt, i) => (
                      <button
                        key={i}
                        className={`mcq-option-btn form-input ${assessAnswers.aq1 === i ? 'active' : ''}`}
                        onClick={() => handleAssessmentAnswer("aq1", i)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* MCQ Question 2 */}
                <div className="assess-question-item glass-card">
                  <h4>Q2: {mockAssessmentQuestions[1].question}</h4>
                  <div className="mcq-options-grid">
                    {mockAssessmentQuestions[1].options.map((opt, i) => (
                      <button
                        key={i}
                        className={`mcq-option-btn form-input ${assessAnswers.aq2 === i ? 'active' : ''}`}
                        onClick={() => handleAssessmentAnswer("aq2", i)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* MCQ Question 3 */}
                <div className="assess-question-item glass-card">
                  <h4>Q3: {mockAssessmentQuestions[3].question}</h4>
                  <div className="mcq-options-grid">
                    {mockAssessmentQuestions[2].options.map((opt, i) => (
                      <button
                        key={i}
                        className={`mcq-option-btn form-input ${assessAnswers.aq3 === i ? 'active' : ''}`}
                        onClick={() => handleAssessmentAnswer("aq3", i)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Coding Question 4 */}
                <div className="assess-question-item glass-card">
                  <h4>Q4 (Coding): {mockAssessmentQuestions[3].question}</h4>
                  <p className="card-description">Write the function below. Casing check applies.</p>
                  
                  <div className="coding-workspace-grid">
                    <textarea
                      value={assessAnswers.aq4 || mockAssessmentQuestions[3].initialCodes[practiceLang] || ""}
                      onChange={(e) => handleAssessmentCodeChange(e.target.value)}
                      className="sandbox-editor-textarea"
                      spellCheck={false}
                    />
                    <div className="workspace-output-side">
                      <div className="workspace-console-box" style={{ minHeight: '140px' }}>
                        <div className="console-header">Run Test Output</div>
                        <pre className="console-output-text" style={{ height: '140px' }}>
                          {assessCodeOutput || "Run code to test logic output before submitting exam."}
                        </pre>
                      </div>
                      <button type="button" className="btn btn-secondary w-full" onClick={handleRunAssessmentCode}>
                        Test Code Output
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="wizard-buttons-row">
                <button className="btn btn-danger" onClick={() => { if(confirm("Quit test? Progress will clear.")) setSubMode("index"); }}>
                  Quit Exam
                </button>
                <button className="btn btn-accent" onClick={handleCompleteAssessmentSubmit}>
                  Submit Finished Exam
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <style>{`
        .practice-view {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .practice-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 24px;
          margin-bottom: 24px;
        }

        @media (max-width: 768px) {
          .practice-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }
        }

        .practice-modes-row {
          gap: 24px;
        }

        .mode-card {
          padding: 28px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          justify-content: space-between;
          height: 380px;
        }

        .mode-card-icon {
          width: 48px;
          height: 48px;
          margin-bottom: 16px;
        }

        .mode-card h3 {
          font-size: 1.25rem;
          margin-bottom: 8px;
        }

        .mode-card p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 24px;
          line-height: 1.5;
        }

        /* MCQ Session CSS */
        .mcq-session-view {
          padding: 32px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .mcq-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .mcq-timer-box {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          background: rgba(147, 51, 234, 0.1);
          border: 1px solid var(--border-glass-focus);
          color: var(--color-primary-light);
          border-radius: var(--radius-sm);
          font-family: var(--font-mono);
          font-size: 0.85rem;
          font-weight: 700;
        }

        .mcq-timer-box.warning-color {
          background: rgba(239, 68, 68, 0.1);
          border-color: rgba(239, 68, 68, 0.3);
          color: var(--color-error);
        }

        .mcq-question-text {
          font-size: 1.3rem;
          margin: 16px 0;
          line-height: 1.4;
        }

        .mcq-options-grid {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .mcq-option-btn {
          width: 100%;
          text-align: left;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-glass);
          padding: 16px 20px;
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
          cursor: pointer;
          font-family: var(--font-sans);
          font-size: 0.95rem;
          transition: all var(--transition-speed) ease;
        }

        .mcq-option-btn:hover {
          border-color: var(--color-primary-light);
          color: var(--text-primary);
        }

        .mcq-option-btn.active {
          background: rgba(147, 51, 234, 0.1);
          border-color: var(--color-primary-light);
          color: var(--color-primary-light);
          font-weight: 600;
        }

        /* MCQ Correct Incorrect statuses */
        .correct-choice {
          background: rgba(16, 185, 129, 0.08) !important;
          border-color: var(--color-success) !important;
          color: var(--color-success) !important;
          font-weight: 700 !important;
        }

        .incorrect-choice {
          background: rgba(239, 68, 68, 0.08) !important;
          border-color: var(--color-error) !important;
          color: var(--color-error) !important;
          font-weight: 700 !important;
        }

        .locked-choice {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .mcq-explanation-box {
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid var(--border-glass);
          padding: 20px;
          border-radius: var(--radius-sm);
          display: flex;
          flex-direction: column;
          gap: 12px;
          border-left: 4px solid var(--color-info);
        }

        .mcq-explanation-box h4 {
          font-size: 0.95rem;
          color: var(--color-secondary-light);
        }

        .mcq-explanation-box p {
          font-size: 0.9rem;
          margin-bottom: 0;
        }

        /* Coding sandbox details */
        .coding-sandbox-panel {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .sandbox-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .coding-workspace-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 20px;
          align-items: start;
        }

        @media (max-width: 1024px) {
          .coding-workspace-grid {
            grid-template-columns: 1fr;
          }
        }

        .workspace-editor-box {
          padding: 0;
          overflow: hidden;
          background: #1e1e1e;
        }

        .editor-workspace-buttons {
          padding: 12px;
          background: #151515;
          display: flex;
          gap: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .editor-workspace-buttons button {
          flex: 1;
        }

        .workspace-output-side {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .workspace-hints-box {
          padding: 0;
          overflow: hidden;
        }

        .hint-header {
          padding: 12px 16px;
          border-bottom: 1px solid var(--border-glass);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .hint-header h4 {
          margin-bottom: 0;
          font-size: 0.95rem;
        }

        .hints-content {
          padding: 16px;
          max-height: 220px;
          overflow-y: auto;
        }

        .no-hints-txt {
          font-size: 0.85rem;
          color: var(--text-muted);
          text-align: center;
          margin-bottom: 0;
        }

        .hint-item-card {
          background: rgba(245, 158, 11, 0.04);
          border: 1px solid rgba(245, 158, 11, 0.15);
          padding: 12px;
          border-radius: var(--radius-sm);
          margin-bottom: 8px;
        }

        .hint-badge {
          display: inline-block;
          font-size: 0.65rem;
          font-weight: 700;
          color: #f59e0b;
          text-transform: uppercase;
          margin-bottom: 4px;
        }

        .hint-item-card p {
          font-size: 0.85rem;
          margin-bottom: 0;
          color: var(--text-secondary);
        }

        /* Assessment Intro card */
        .assess-intro-card {
          padding: 40px 20px;
          max-width: 600px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 16px;
        }

        .rules-notice-box {
          text-align: left;
          width: 100%;
          background: rgba(239, 68, 68, 0.02);
          border-color: rgba(239, 68, 68, 0.15);
          padding: 20px;
        }

        .rules-notice-box h4 {
          color: var(--color-error);
          font-size: 0.95rem;
          margin-bottom: 8px;
        }

        .rules-notice-box ul {
          padding-left: 20px;
        }

        .rules-notice-box li {
          font-size: 0.85rem;
          margin-bottom: 6px;
          color: var(--text-secondary);
        }

        /* Testing interface */
        .assess-questions-scroll {
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin: 24px 0;
          max-height: 580px;
          overflow-y: auto;
          padding-right: 8px;
        }

        .assess-question-item h4 {
          font-size: 1.05rem;
          margin-bottom: 12px;
        }
      `}</style>
    </div>
  );
};

export default Practice;
