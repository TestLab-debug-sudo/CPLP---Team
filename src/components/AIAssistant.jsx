import React, { useState, useEffect, useRef, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { translations } from '../data/translation';
import { coursesData } from '../data/courses';
import { Send, Sparkles, X, User, Bot, HelpCircle, GraduationCap, Mic, Volume2 } from 'lucide-react';

const AIAssistant = ({ isOpen, setIsOpen }) => {
  const { user, currentCourseId, language } = useContext(AppContext);
  const [messages, setMessages] = useState([
    {
      id: "ai-initial",
      sender: "ai",
      text: `Hello ${user.name}! I am **Aura**, your personalized AI Coding Tutor. I see you want to learn **${coursesData[currentCourseId]?.name || 'Programming'}** to fulfill your goal: "${user.goals}".\n\nHow can I support your coding journey today?`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const chatEndRef = useRef(null);
  const [isListening, setIsListening] = useState(false);

  const toggleSpeechListen = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      notify("Speech recognition not supported on this browser. Simulating voice transcription.", "info");
      setIsListening(true);
      setTimeout(() => {
        setInput("How do conditional loops work in Python?");
        setIsListening(false);
      }, 1500);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const speechText = event.results[0][0].transcript;
      setInput(speechText);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  const handleSpeakAloud = (text) => {
    const cleanText = text.replace(/[*#`]/g, '');
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(cleanText);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
      notify("Speaking response aloud...", "info");
    } else {
      notify("Speech synthesis is not supported on this browser.", "info");
    }
  };

  const t = translations[language] || translations.en;

  // Auto scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  // Pre-configured questions
  const quickPrompts = [
    { text: "Suggest a study plan", value: "study_plan" },
    { text: "Explain OOP concepts simply", value: "oop_explain" },
    { text: "How do I print variable types?", value: "var_types" },
    { text: "Give me python syntax cheat sheet", value: "py_cheat" }
  ];

  const handleSend = (textToSend) => {
    if (!textToSend.trim()) return;

    const studentMsg = {
      id: `msg-${Date.now()}`,
      sender: "student",
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, studentMsg]);
    setInput("");
    setIsThinking(true);

    // Simulate AI thinking and response
    setTimeout(() => {
      let aiText = "";
      const textLower = textToSend.toLowerCase();

      if (textLower.includes("study_plan") || textLower.includes("study plan") || textLower.includes("plan")) {
        aiText = `### Your Custom Study Plan 📅\nBased on your goal to **"${user.goals}"** using **${coursesData[currentCourseId]?.name}**, here is your 4-week recommendation:\n\n* **Week 1:** Master syntax, variables, and logic inputs. Complete Lessons 1-3.\n* **Week 2:** Practice conditional branching (if-else) and repeat patterns (loops).\n* **Week 3:** Learn Functions, Scope, and modular programming.\n* **Week 4:** Build a mini console application and take the final assessment.\n\n*AI Tip: Set aside 30 minutes daily to maintain your streak!*`;
      } else if (textLower.includes("oop") || textLower.includes("object") || textLower.includes("class")) {
        aiText = `### Object-Oriented Programming (OOP) Explained 🧩\nThink of OOP as building with Lego blueprints:\n\n1. **Class (Blueprint):** The design schematic (e.g., 'Car' schematic with speed, color properties).\n2. **Object (Instance):** The actual Lego car you build (e.g., 'MyRedSportsCar').\n3. **Inheritance:** Creating a subclass (e.g., 'ElectricCar' inherits properties from 'Car' but adds 'battery_level').\n4. **Polymorphism:** Same action, different behaviors (e.g., both Car and Train can 'move()', but they do it differently).`;
      } else if (textLower.includes("var") || textLower.includes("type") || textLower.includes("data type")) {
        aiText = `### Finding Variable Types 🔍\nDepending on your current language:\n\n* **Python:** Use \`type(my_variable)\`\n  \`\`\`python\n  x = 5\n  print(type(x)) # <class 'int'>\n  \`\`\`\n* **JavaScript:** Use \`typeof myVariable\`\n  \`\`\`javascript\n  let x = 'Hello';\n  console.log(typeof x); // 'string'\n  \`\`\``;
      } else if (textLower.includes("python") && (textLower.includes("cheat") || textLower.includes("syntax"))) {
        aiText = `### Python Cheat Sheet 🐍\n* **Variables:** \`x = 10\`, \`name = "Aura"\`\n* **Conditionals:**\n  \`\`\`python\n  if x > 5:\n      print("Big")\n  else:\n      print("Small")\n  \`\`\`\n* **Loops:**\n  \`\`\`python\n  for i in range(3):\n      print(i) # Prints 0, 1, 2\n  \`\`\`\n* **Functions:**\n  \`\`\`python\n  def greet(n):\n      return f"Hello {n}"\n  \`\`\``;
      } else {
        aiText = `I analyzed your query: *"${textToSend}"*.\n\nHere is a recommendation: When programming in **${coursesData[currentCourseId]?.name}**, pay close attention to code indentation and syntax declarations. Feel free to use the **Practice** tab to write compiler codes, and click **Get AI Hint** if you hit a syntax block!`;
      }

      const aiMsg = {
        id: `msg-${Date.now()}`,
        sender: "ai",
        text: aiText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsThinking(false);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="ai-drawer glass-card">
      <div className="ai-drawer-header">
        <div className="flex-align">
          <Sparkles className="ai-logo-icon" />
          <div>
            <h3>Aura Tutor</h3>
            <span className="ai-status">Online AI Mentor</span>
          </div>
        </div>
        <button className="btn-secondary btn-icon" onClick={() => setIsOpen(false)}>
          <X size={18} />
        </button>
      </div>

      <div className="ai-drawer-messages">
        {messages.map(msg => (
          <div key={msg.id} className={`chat-bubble-container ${msg.sender}`}>
            <div className="chat-avatar">
              {msg.sender === 'ai' ? <Bot size={16} /> : <User size={16} />}
            </div>
            <div className="chat-bubble" style={{ paddingRight: msg.sender === 'ai' ? '28px' : '16px' }}>
              {msg.sender === 'ai' && (
                <button 
                  className="speech-speak-btn"
                  onClick={() => handleSpeakAloud(msg.text)}
                  title="Speak response aloud"
                >
                  <Volume2 size={12} />
                </button>
              )}
              {msg.text.split('\n\n').map((paragraph, index) => {
                // Render simple markdown syntax headers and code sections
                if (paragraph.startsWith('### ')) {
                  return <h4 key={index}>{paragraph.replace('### ', '')}</h4>;
                }
                if (paragraph.startsWith('* ')) {
                  return (
                    <ul key={index}>
                      {paragraph.split('\n').map((item, itemIdx) => (
                        <li key={itemIdx}>{item.replace('* ', '')}</li>
                      ))}
                    </ul>
                  );
                }
                if (paragraph.startsWith('```')) {
                  return (
                    <pre key={index} className="chat-code">
                      <code>{paragraph.replace(/```[a-z]*\n?/g, '')}</code>
                    </pre>
                  );
                }
                return <p key={index}>{paragraph}</p>;
              })}
              <span className="chat-time">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}

        {isThinking && (
          <div className="chat-bubble-container ai thinking">
            <div className="chat-avatar"><Bot size={16} /></div>
            <div className="chat-bubble">
              <span className="dot-pulse"></span>
              <span className="dot-pulse"></span>
              <span className="dot-pulse"></span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="ai-drawer-footer">
        <div className="quick-prompts-row">
          {quickPrompts.map((prompt, i) => (
            <button 
              key={i} 
              className="quick-prompt-pill"
              onClick={() => handleSend(prompt.value)}
            >
              {prompt.text}
            </button>
          ))}
        </div>

        <div className="ai-input-row">
          <input
            type="text"
            placeholder="Ask Aura anything about coding..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
            className="form-input"
          />
          <button 
            type="button" 
            className={`btn btn-secondary btn-icon ${isListening ? 'mic-recording pulse-glow' : ''}`} 
            onClick={toggleSpeechListen}
          >
            <Mic size={18} />
          </button>
          <button className="btn btn-primary btn-icon" onClick={() => handleSend(input)}>
            <Send size={18} />
          </button>
        </div>
      </div>

      <style>{`
        .speech-speak-btn {
          position: absolute;
          top: 6px;
          right: 6px;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          transition: color var(--transition-speed) ease;
        }

        .speech-speak-btn:hover {
          color: var(--color-primary-light);
        }

        .mic-recording {
          background: rgba(239, 68, 68, 0.15) !important;
          color: var(--color-error) !important;
          border-color: var(--color-error) !important;
        }

        .ai-drawer {
          position: fixed;
          top: 80px;
          right: 24px;
          bottom: 24px;
          width: 380px;
          max-width: calc(100vw - 48px);
          z-index: 950;
          display: flex;
          flex-direction: column;
          border-color: var(--color-primary-light);
          padding: 0;
          box-shadow: var(--shadow-lg), var(--shadow-glow);
          animation: slide-in 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @media (max-width: 768px) {
          .ai-drawer {
            top: 70px;
            right: 0;
            bottom: 0;
            width: 100%;
            max-width: 100%;
            border-radius: 0;
            border-left: none;
            border-bottom: none;
            border-right: none;
          }
        }

        .ai-drawer-header {
          padding: 16px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-glass);
        }

        .flex-align {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ai-logo-icon {
          width: 24px;
          height: 24px;
          color: var(--color-accent);
        }

        .ai-status {
          font-size: 0.75rem;
          color: var(--color-success);
          font-weight: 600;
        }

        .ai-drawer-messages {
          flex: 1;
          padding: 20px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .chat-bubble-container {
          display: flex;
          gap: 10px;
          max-width: 85%;
        }

        .chat-bubble-container.student {
          align-self: flex-end;
          flex-direction: row-reverse;
        }

        .chat-avatar {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          flex-shrink: 0;
          border: 1px solid var(--border-glass);
        }

        .student .chat-avatar {
          background: var(--color-primary);
          color: white;
        }

        .ai .chat-avatar {
          background: rgba(245, 158, 11, 0.1);
          color: var(--color-accent);
          border-color: rgba(245, 158, 11, 0.3);
        }

        .chat-bubble {
          background: var(--bg-glass-hover);
          padding: 12px 16px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-glass);
          color: var(--text-primary);
          font-size: 0.9rem;
          position: relative;
        }

        .student .chat-bubble {
          background: linear-gradient(135deg, var(--color-primary), rgba(147, 51, 234, 0.6));
          border-color: rgba(147, 51, 234, 0.3);
          color: white;
          border-top-right-radius: 0;
        }

        .ai .chat-bubble {
          border-top-left-radius: 0;
        }

        .chat-bubble h4 {
          font-size: 0.95rem;
          margin-top: 8px;
          margin-bottom: 6px;
          color: var(--color-primary-light);
        }

        .student .chat-bubble h4 {
          color: white;
        }

        .chat-bubble p {
          color: inherit;
          margin-bottom: 8px;
          line-height: 1.5;
        }

        .chat-bubble p:last-child {
          margin-bottom: 0;
        }

        .chat-bubble ul {
          padding-left: 20px;
          margin-bottom: 8px;
        }

        .chat-bubble li {
          margin-bottom: 4px;
          color: inherit;
        }

        .chat-code {
          background: rgba(0, 0, 0, 0.3);
          padding: 8px 12px;
          border-radius: var(--radius-sm);
          font-family: var(--font-mono);
          font-size: 0.8rem;
          overflow-x: auto;
          margin: 8px 0;
        }

        .chat-time {
          display: block;
          font-size: 0.65rem;
          color: var(--text-muted);
          text-align: right;
          margin-top: 4px;
        }

        .student .chat-time {
          color: rgba(255, 255, 255, 0.7);
        }

        .ai-drawer-footer {
          padding: 16px;
          border-top: 1px solid var(--border-glass);
          background: rgba(0, 0, 0, 0.15);
        }

        .quick-prompts-row {
          display: flex;
          gap: 6px;
          overflow-x: auto;
          padding-bottom: 12px;
          margin-bottom: 12px;
        }

        .quick-prompt-pill {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-glass);
          color: var(--text-secondary);
          padding: 6px 12px;
          border-radius: var(--radius-full);
          font-size: 0.75rem;
          cursor: pointer;
          white-space: nowrap;
          font-family: var(--font-sans);
          transition: all var(--transition-speed) ease;
        }

        .quick-prompt-pill:hover {
          background: rgba(147, 51, 234, 0.1);
          color: var(--color-primary-light);
          border-color: var(--color-primary-light);
        }

        .ai-input-row {
          display: flex;
          gap: 10px;
        }

        /* Thinking animation */
        .thinking .chat-bubble {
          display: flex;
          gap: 4px;
          align-items: center;
          padding: 12px 20px;
        }

        .dot-pulse {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--text-muted);
          animation: dot-pulse-anim 1.2s infinite ease-in-out;
        }

        .dot-pulse:nth-child(2) { animation-delay: 0.2s; }
        .dot-pulse:nth-child(3) { animation-delay: 0.4s; }

        @keyframes dot-pulse-anim {
          0%, 100% { transform: scale(0.8); opacity: 0.5; }
          50% { transform: scale(1.3); opacity: 1; }
        }

        @keyframes slide-in {
          from { transform: translateX(100px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default AIAssistant;
