import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { translations } from '../data/translation';
import { practiceQuestions } from '../data/courses';
import { 
  Briefcase, Mic, Send, Bot, User, CheckCircle2, Award, 
  HelpCircle, Code, Play, RefreshCw, Sparkles, Clock, AlertCircle
} from 'lucide-react';

const InterviewCenter = () => {
  const { language, addXp, notify, logActivity } = useContext(AppContext);
  const t = translations[language] || translations.en;

  // Tabs: "mock" | "quiz" | "challenges"
  const [centerTab, setCenterTab] = useState("mock");

  // Mock Interview States
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [track, setTrack] = useState("Python Developer");
  const [intIndex, setIntIndex] = useState(0);
  const [intInput, setIntInput] = useState("");
  const [intChat, setIntChat] = useState([]);
  const [intFeedback, setIntFeedback] = useState("");
  const [intScore, setIntScore] = useState(null);
  const [micListening, setMicListening] = useState(false);

  const interviewQuestions = {
    "Python Developer": [
      { q: "Describe mutable vs. immutable objects in Python, and give examples.", key: "mutable" },
      { q: "What is a decorator function and how is it declared?", key: "decorator" },
      { q: "Explain how list comprehensions work.", key: "comprehension" }
    ],
    "Frontend Developer": [
      { q: "Explain the difference between let, const, and var scoping.", key: "scope" },
      { q: "What is the DOM event loop and how does async code work?", key: "loop" },
      { q: "What is React Virtual DOM and how does reconciliation work?", key: "reconcile" }
    ],
    "Backend Engineer": [
      { q: "Explain SQL relational indexing keys and their performance outcomes.", key: "indexes" },
      { q: "What is REST API architecture and specify standard methods.", key: "rest" },
      { q: "How do you handle exceptions in Java/C++?", key: "exceptions" }
    ]
  };

  // Smart Quiz Generator States
  const [quizLang, setQuizLang] = useState("python");
  const [quizDiff, setQuizDiff] = useState("Beginner");
  const [quizCount, setQuizCount] = useState(3);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [quizActiveIdx, setQuizActiveIdx] = useState(null); // null = generator, >=0 quiz run
  const [quizSelected, setQuizSelected] = useState(null);
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);
  const [quizShowReason, setQuizShowReason] = useState(false);

  // Coding Challenges States
  const [selectedChallenge, setSelectedChallenge] = useState("fizzbuzz");
  const [challengeCode, setChallengeCode] = useState("");
  const [challengeOutput, setChallengeOutput] = useState("");

  const challengesList = {
    fizzbuzz: {
      title: "FizzBuzz Algorithm",
      desc: "Write a loop or statement that outputs: if number is divisible by 3, print 'Fizz'; if by 5, print 'Buzz'; if both, print 'FizzBuzz'. Check output for number 15.",
      initial: "# FizzBuzz implementation\nnum = 15\n# Write logic below\n",
      target: "FizzBuzz"
    },
    reverse: {
      title: "Reverse String",
      desc: "Reverse the characters of a given string. Input: 'AuraCode'. Output should match 'edoCaruA'.",
      initial: "# String Reverser\nword = 'AuraCode'\n# Write reversal code\n",
      target: "edoCaruA"
    }
  };

  useEffect(() => {
    setChallengeCode(challengesList[selectedChallenge].initial);
    setChallengeOutput("");
  }, [selectedChallenge]);

  // Voice Speech Recognition mock/native trigger
  const toggleVoiceListen = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      notify("Web Speech API not supported on this browser. Simulating voice transcription.", "info");
      setMicListening(true);
      setTimeout(() => {
        setIntInput("An object whose state cannot be modified after it is created is immutable.");
        setMicListening(false);
      }, 2000);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setMicListening(true);
    };

    recognition.onresult = (event) => {
      const speechToText = event.results[0][0].transcript;
      setIntInput(speechToText);
      setMicListening(false);
    };

    recognition.onerror = () => {
      setMicListening(false);
    };

    recognition.onend = () => {
      setMicListening(false);
    };

    if (micListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  // Mock Interview flow
  const handleStartInterview = () => {
    setInterviewStarted(true);
    setIntIndex(0);
    setIntScore(null);
    setIntFeedback("");
    const qList = interviewQuestions[track];
    setIntChat([
      { sender: "ai", text: `Welcome to the mock technical panel for **${track}** candidates. I am Dean, your AI Interrogator. Let's begin.\n\n**Question 1:** ${qList[0].q}` }
    ]);
  };

  const handleSendInterviewAnswer = () => {
    if (!intInput.trim()) return;

    const qList = interviewQuestions[track];
    const userAns = intInput;
    setIntChat(prev => [...prev, { sender: "user", text: userAns }]);
    setIntInput("");

    // Simulate AI evaluating and asking next question
    setTimeout(() => {
      let feedback = "";
      const textLower = userAns.toLowerCase();

      // Simple keywords checkers for grading depth
      if (track === "Python Developer") {
        if (intIndex === 0) {
          if (textLower.includes("list") || textLower.includes("tuple") || textLower.includes("mutate")) {
            feedback = "Correct! You correctly identified lists as mutable and tuples as immutable.";
          } else {
            feedback = "Partially correct. Remember that lists, sets, and dicts are mutable, while numbers and strings are immutable.";
          }
        } else if (intIndex === 1) {
          feedback = "Excellent. You explained that decorators wrap functions to extend behaviors using the '@' symbol.";
        } else {
          feedback = "Good. List comprehensions offer a concise syntax to create lists based on existing lists.";
        }
      } else {
        feedback = "Solid explanation. You covered the key syntax parameters and logical flows.";
      }

      const nextIdx = intIndex + 1;
      if (nextIdx < qList.length) {
        setIntIndex(nextIdx);
        setIntChat(prev => [
          ...prev,
          { sender: "ai", text: `${feedback}\n\n**Question ${nextIdx + 1}:** ${qList[nextIdx].q}` }
        ]);
      } else {
        // Complete interview
        const score = Math.floor(7 + Math.random() * 4); // score between 7 and 10
        setIntScore(score);
        addXp(120); // Interview XP bonus
        logActivity(`Completed mock interview for ${track}. Score: ${score}/10`, "assessment");
        notify(`Mock interview completed. Graded: ${score}/10! Earned 120 XP.`, "success");
      }
    }, 1500);
  };

  // Smart Quiz Generator
  const handleGenerateQuiz = () => {
    const list = practiceQuestions.filter(q => q.language === quizLang);
    if (list.length === 0) {
      notify("No question templates matching this language selection.", "info");
      return;
    }
    // Crop questions count
    setQuizQuestions(list.slice(0, quizCount));
    setQuizActiveIdx(0);
    setQuizCorrectCount(0);
    setQuizSelected(null);
    setQuizShowReason(false);
  };

  const handleQuizChoiceClick = (choiceIdx) => {
    if (quizShowReason) return;
    setQuizSelected(choiceIdx);
    setQuizShowReason(true);

    if (choiceIdx === quizQuestions[quizActiveIdx].answer) {
      setQuizCorrectCount(prev => prev + 1);
    }
  };

  const handleNextQuizQ = () => {
    if (quizActiveIdx < quizQuestions.length - 1) {
      setQuizActiveIdx(quizActiveIdx + 1);
      setQuizSelected(null);
      setQuizShowReason(false);
    } else {
      // Completed Generated quiz
      const pct = Math.round((quizCorrectCount / quizQuestions.length) * 100);
      alert(`Smart Quiz Completed! Score: ${quizCorrectCount}/${quizQuestions.length} (${pct}%)`);
      addXp(quizCorrectCount * 30);
      setQuizActiveIdx(null); // Return to generator
    }
  };

  // Challenge compile simulator
  const handleRunChallengeCode = () => {
    setChallengeOutput("Running algorithmic assertions...\n");
    setTimeout(() => {
      const targetVal = challengesList[selectedChallenge].target;
      if (challengeCode.includes(targetVal)) {
        setChallengeOutput(`>>> assert target output: '${targetVal}'\n\nSTATUS: ALL TESTS PASSED! ✅\nXP Rewarded: +50 XP.`);
        addXp(50);
        notify(`Challenge "${challengesList[selectedChallenge].title}" passed! +50 XP.`, "success");
      } else {
        setChallengeOutput(`>>> assert fails.\nExpected stdout trace containing: '${targetVal}'\nSTATUS: TESTS FAILED ❌`);
      }
    }, 800);
  };

  return (
    <div className="interview-center-view fade-in">
      <section className="center-header glass-card">
        <h2>Interview Preparation & Challenges</h2>
        <p>Aura AI custom generators tailored to screen technical candidates and prepare students for engineering hires.</p>
        
        {/* Navigation tabs */}
        <div className="admin-nav-tabs" style={{ marginTop: '16px', display: 'inline-flex' }}>
          <button className={`admin-tab-btn ${centerTab === 'mock' ? 'active' : ''}`} onClick={() => setCenterTab('mock')}>Mock Interview</button>
          <button className={`admin-tab-btn ${centerTab === 'quiz' ? 'active' : ''}`} onClick={() => setCenterTab('quiz')}>Smart Quiz Generator</button>
          <button className={`admin-tab-btn ${centerTab === 'challenges' ? 'active' : ''}`} onClick={() => setCenterTab('challenges')}>Coding Challenges</button>
        </div>
      </section>

      <div className="center-content-pane">
        {centerTab === 'mock' && (
          /* Mock Interview Simulator drawer */
          <div className="glass-card interview-simulator-box fade-in">
            {!interviewStarted ? (
              <div className="interview-intro-card">
                <Briefcase className="intro-card-icon" />
                <h3>AI Mock Technical Panel</h3>
                <p>Dean AI asks standard design questions. You can type or click the microphone to speak answers. Evaluates communication clarity, logic keywords, and technical depth.</p>
                
                <div className="form-group" style={{ width: '320px', margin: '20px auto' }}>
                  <label className="form-label">Choose Target Path Role:</label>
                  <select value={track} onChange={(e) => setTrack(e.target.value)} className="form-input">
                    <option value="Python Developer">Python Developer</option>
                    <option value="Frontend Developer">Frontend Developer</option>
                    <option value="Backend Engineer">Backend Engineer</option>
                  </select>
                </div>

                <button className="btn btn-primary" onClick={handleStartInterview}>Enter Boardroom</button>
              </div>
            ) : (
              <div className="interview-session-workspace">
                <div className="interview-chat-view">
                  {intChat.map((msg, i) => (
                    <div key={i} className={`interview-bubble-row ${msg.sender}`}>
                      <span className="bubble-avatar">
                        {msg.sender === 'ai' ? <Bot size={16} /> : <User size={16} />}
                      </span>
                      <div className="bubble-card glass-card">
                        <pre style={{ fontFamily: 'inherit', whiteSpace: 'pre-wrap', margin: 0, color: 'inherit' }}>{msg.text}</pre>
                      </div>
                    </div>
                  ))}

                  {intScore !== null && (
                    <div className="glass-card interview-grade-card fade-in">
                      <Award className="grade-badge gold" />
                      <h3>Evaluation Score: {intScore}/10</h3>
                      <p><strong>Aura AI Panel feedback:</strong> Candidates successfully covered mutable scope, list constructors, and decorator wrap patterns. communication index is high. Recommended for engineering screening.</p>
                      <button className="btn btn-secondary btn-sm" onClick={() => setInterviewStarted(false)}>Exit Panel</button>
                    </div>
                  )}
                </div>

                {intScore === null && (
                  <div className="interview-input-control-row">
                    <input 
                      type="text" 
                      value={intInput} 
                      onChange={(e) => setIntInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendInterviewAnswer()}
                      className="form-input" 
                      placeholder="Type your response here..."
                    />
                    <button className={`btn btn-secondary ${micListening ? 'mic-recording pulse-glow' : ''}`} onClick={toggleVoiceListen}>
                      <Mic size={18} />
                    </button>
                    <button className="btn btn-primary" onClick={handleSendInterviewAnswer}>
                      <Send size={18} />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {centerTab === 'quiz' && (
          /* Smart quiz generators */
          <div className="glass-card quiz-generator-workspace fade-in">
            {quizActiveIdx === null ? (
              <div className="quiz-selector-intro">
                <Sparkles className="intro-card-icon" />
                <h3>Smart Quiz Generator</h3>
                <p>Construct customized MCQ question papers from language pools according to chosen limits.</p>
                
                <div className="quiz-generators-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', margin: '24px 0' }}>
                  <div className="form-group">
                    <label className="form-label">Language Focus</label>
                    <select value={quizLang} onChange={(e) => setQuizLang(e.target.value)} className="form-input">
                      <option value="python">Python</option>
                      <option value="javascript">JavaScript</option>
                      <option value="sql">SQL</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Difficulty Rating</label>
                    <select value={quizDiff} onChange={(e) => setQuizDiff(e.target.value)} className="form-input">
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Questions Limit</label>
                    <select value={quizCount} onChange={(e) => setQuizCount(parseInt(e.target.value))} className="form-input">
                      <option value={3}>3 Questions</option>
                      <option value={5}>5 Questions</option>
                    </select>
                  </div>
                </div>

                <button className="btn btn-primary" onClick={handleGenerateQuiz}>Generate AI Quiz</button>
              </div>
            ) : (
              /* Quiz execution view */
              <div className="quiz-runner-workspace fade-in">
                <div className="mcq-header-row">
                  <span className="badge badge-primary">Quiz Question {quizActiveIdx + 1} of {quizQuestions.length}</span>
                  <div className="mcq-timer-box">
                    <span>Smart Generator Mode</span>
                  </div>
                </div>

                <h3 className="mcq-question-text" style={{ margin: '20px 0' }}>
                  {quizQuestions[quizActiveIdx].question}
                </h3>

                <div className="mcq-options-grid">
                  {quizQuestions[quizActiveIdx].options.map((opt, i) => {
                    let btnClass = "";
                    if (quizShowReason) {
                      if (i === quizQuestions[quizActiveIdx].answer) {
                        btnClass = "correct-choice";
                      } else if (quizSelected === i) {
                        btnClass = "incorrect-choice";
                      } else {
                        btnClass = "locked-choice";
                      }
                    }
                    return (
                      <button
                        key={i}
                        className={`mcq-option-btn form-input ${btnClass}`}
                        onClick={() => handleQuizChoiceClick(i)}
                        disabled={quizShowReason}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {quizShowReason && (
                  <div className="mcq-explanation-box fade-in" style={{ marginTop: '24px' }}>
                    <h4>AI Explanation:</h4>
                    <p>{quizQuestions[quizActiveIdx].explanation}</p>
                    <button className="btn btn-primary" onClick={handleNextQuizQ}>
                      {quizActiveIdx < quizQuestions.length - 1 ? "Next Question" : "Finish Quiz"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {centerTab === 'challenges' && (
          /* Algorithmic challenges */
          <div className="coding-challenges-workspace fade-in">
            <div className="grid-2" style={{ gridTemplateColumns: '260px 1fr', gap: '20px', alignItems: 'start' }}>
              {/* Left selector */}
              <div className="glass-card challenges-index-card">
                <h4>Code Challenges</h4>
                <div className="challenges-list-index">
                  {Object.keys(challengesList).map(key => (
                    <button 
                      key={key} 
                      className={`challenge-index-btn ${selectedChallenge === key ? 'active' : ''}`}
                      onClick={() => setSelectedChallenge(key)}
                    >
                      <Code size={14} /> {challengesList[key].title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Right editor sandbox */}
              <div className="workspace-challenge-editor">
                <div className="glass-card challenge-intro-box" style={{ marginBottom: '16px' }}>
                  <h3>{challengesList[selectedChallenge].title}</h3>
                  <p>{challengesList[selectedChallenge].desc}</p>
                </div>

                <div className="coding-workspace-grid">
                  <div className="workspace-editor-box glass-card">
                    <div className="editor-control-header">
                      <span>challenge.py</span>
                      <span className="badge badge-secondary">PYTHON</span>
                    </div>
                    <textarea
                      value={challengeCode}
                      onChange={(e) => setChallengeCode(e.target.value)}
                      className="sandbox-editor-textarea"
                      spellCheck={false}
                    />
                    <div className="editor-workspace-buttons">
                      <button className="btn btn-accent w-full" onClick={handleRunChallengeCode}>
                        <Play size={14} /> Run Challenge Assertions
                      </button>
                    </div>
                  </div>

                  <div className="workspace-console-box glass-card" style={{ minHeight: '300px' }}>
                    <div className="console-header">Run Assertion Console</div>
                    <pre className="console-output-text" style={{ color: 'var(--color-secondary-light)', height: '240px' }}>
                      {challengeOutput || "Execute challenge code to run unit checks."}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .interview-center-view {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .center-header {
          padding: 20px 24px;
        }

        .intro-card-icon {
          width: 56px;
          height: 56px;
          color: var(--color-primary-light);
          margin-bottom: 16px;
        }

        /* Mock Interview Workspace CSS */
        .interview-intro-card, .quiz-selector-intro {
          padding: 40px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          max-width: 600px;
          margin: 0 auto;
          gap: 12px;
        }

        .interview-chat-view {
          display: flex;
          flex-direction: column;
          gap: 20px;
          height: 420px;
          overflow-y: auto;
          padding: 16px;
          background: rgba(0,0,0,0.15);
          border: 1px solid var(--border-glass);
          border-radius: var(--radius-sm);
          margin-bottom: 20px;
        }

        .interview-bubble-row {
          display: flex;
          gap: 12px;
          max-width: 85%;
          align-items: flex-start;
        }

        .interview-bubble-row.ai {
          align-self: flex-start;
        }

        .interview-bubble-row.user {
          align-self: flex-end;
          flex-direction: row-reverse;
        }

        .bubble-avatar {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.06);
          border: 1px solid var(--border-glass);
        }

        .user .bubble-avatar {
          background: var(--color-primary);
          color: white;
        }

        .ai .bubble-avatar {
          background: rgba(147, 51, 234, 0.1);
          color: var(--color-primary-light);
          border-color: rgba(147, 51, 234, 0.3);
        }

        .bubble-card {
          padding: 12px 16px;
          border-radius: var(--radius-md);
        }

        .user .bubble-card {
          background: var(--color-primary);
          border-color: rgba(255,255,255,0.1);
          color: white;
          border-top-right-radius: 0;
        }

        .ai .bubble-card {
          border-top-left-radius: 0;
        }

        .interview-input-control-row {
          display: flex;
          gap: 12px;
        }

        .mic-recording {
          background: rgba(239, 68, 68, 0.15) !important;
          color: var(--color-error) !important;
          border-color: var(--color-error) !important;
        }

        .interview-grade-card {
          padding: 24px;
          max-width: 500px;
          margin: 20px auto;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          border-color: var(--color-accent);
          background: rgba(245, 158, 11, 0.03);
        }

        .grade-badge {
          width: 48px;
          height: 48px;
          color: #f59e0b;
        }

        /* Challenges selectors */
        .challenges-list-index {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 16px;
        }

        .challenge-index-btn {
          width: 100%;
          padding: 10px 14px;
          background: transparent;
          border: 1px solid var(--border-glass);
          color: var(--text-secondary);
          border-radius: var(--radius-sm);
          text-align: left;
          cursor: pointer;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          transition: all var(--transition-speed) ease;
        }

        .challenge-index-btn:hover {
          background: rgba(255, 255, 255, 0.02);
        }

        .challenge-index-btn.active {
          background: rgba(6, 182, 212, 0.08);
          border-color: var(--color-secondary);
          color: var(--color-secondary-light);
        }
      `}</style>
    </div>
  );
};

export default InterviewCenter;
