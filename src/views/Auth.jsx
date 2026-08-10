import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { translations } from '../data/translation';
import { coursesData } from '../data/courses';
import authBg from '../assets/auth-bg.jpg';
import { 
  Lock, Mail, User, Phone, Check, ArrowRight, Eye, EyeOff, 
  Terminal, Sparkles, BookOpen, UserCheck, ShieldCheck
} from 'lucide-react';

const Auth = () => {
  const { handleRegister, handleLogin, handleOtpVerify, language, isVerified, isAuthenticated } = useContext(AppContext);
  
  const [isLogin, setIsLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [forgotPassword, setForgotPassword] = useState(false);
  const [requireOtp, setRequireOtp] = useState(false);
  
  // Login fields
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");

  // Stepper Wizard states
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  
  const [programmingExp, setProgrammingExp] = useState("Beginner");
  const [prefLanguage, setPrefLanguage] = useState("python");
  const [goals, setGoals] = useState("");
  const [career, setCareer] = useState("Software Engineer");
  const [style, setStyle] = useState("Visual & Hands-on");

  // OTP inputs
  const [otp, setOtp] = useState(["", "", "", ""]);
  
  // AI Recommendation preview loading state
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiRec, setAiRec] = useState(null);

  const t = translations[language] || translations.en;

  const calculatePasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: "None", color: "transparent" };
    let score = 0;
    if (pass.length >= 6) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    switch (score) {
      case 1: return { score: 25, label: "Weak", color: "var(--color-error)" };
      case 2: return { score: 50, label: "Fair", color: "var(--color-accent)" };
      case 3: return { score: 75, label: "Good", color: "var(--color-info)" };
      case 4: return { score: 100, label: "Strong", color: "var(--color-success)" };
      default: return { score: 10, label: "Too Short", color: "var(--color-error)" };
    }
  };

  const passStrength = calculatePasswordStrength(password);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginEmail || !loginPass) return;
    handleLogin(loginEmail, loginPass);
  };

  const handleNextStep = () => {
    if (step === 1 && (!name || !email || !password)) return;
    
    if (step === 3) {
      // Step 3 to Step 4 transition: Trigger Mock AI Generation
      setAiGenerating(true);
      setStep(4);
      setTimeout(() => {
        // Generate personalized recommendation based on values
        const rec = {
          course: coursesData[prefLanguage]?.name || "Python",
          reason: `We selected ${coursesData[prefLanguage]?.name || "Python"} for you because your level is ${programmingExp} and you want to "${goals}". This matches your learning style: ${style}.`,
          difficulty: coursesData[prefLanguage]?.difficulty || "Beginner",
          roadmapPath: ["Fundamentals", "Control Flow", "Functions", "OOP Objects"]
        };
        setAiRec(rec);
        setAiGenerating(false);
      }, 2500);
    } else {
      setStep(step + 1);
    }
  };

  const handleRegisterSubmit = () => {
    const details = {
      name,
      email,
      phone,
      programmingExp,
      prefLanguage,
      goals: goals || `Master ${coursesData[prefLanguage]?.name}`,
      career,
      style
    };
    handleRegister(details);
    setRequireOtp(true);
  };

  const handleOtpChange = (val, idx) => {
    if (isNaN(Number(val))) return;
    const newOtp = [...otp];
    newOtp[idx] = val;
    setOtp(newOtp);

    // Focus next element
    if (val && idx < 3) {
      document.getElementById(`otp-${idx + 1}`).focus();
    }
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length === 4) {
      handleOtpVerify();
    }
  };

  return (
    <div className="auth-wrapper" style={{ backgroundImage: `linear-gradient(rgba(11, 12, 22, 0.75), rgba(11, 12, 22, 0.75)), url(${authBg})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      <div className="bg-gradient-mesh" style={{ opacity: 0.15 }}></div>
      
      <div className="auth-brand">
        <Terminal className="auth-logo" />
        <h1>Aura<span className="accent">Code</span></h1>
        <p className="subtitle">AI-Powered Programming Learning Hub</p>
      </div>

      <div className="auth-container glass-card">
        {forgotPassword ? (
          /* Forgot Password View */
          <div className="auth-card fade-in">
            <h2>Reset Password</h2>
            <p>Enter your email address and we'll send you an OTP to reset your credentials.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert("Mock password reset OTP sent!"); setForgotPassword(false); setIsLogin(true); }}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-with-icon">
                  <Mail className="input-icon" />
                  <input type="email" required className="form-input" placeholder="student@edu.com" />
                </div>
              </div>
              <button type="submit" className="btn btn-primary w-full">Send Reset Link</button>
            </form>
            <button className="btn-link" onClick={() => setForgotPassword(false)}>Back to Sign In</button>
          </div>
        ) : requireOtp ? (
          /* OTP Entry View */
          <div className="auth-card fade-in">
            <div className="flex-center">
              <ShieldCheck className="otp-banner-icon" />
            </div>
            <h2>Verification Code</h2>
            <p>Enter the 4-digit code sent to your registered email: <strong>{email || "student@edu.com"}</strong></p>
            
            <form onSubmit={handleOtpSubmit}>
              <div className="otp-row">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(e.target.value, idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Backspace' && !digit && idx > 0) {
                        document.getElementById(`otp-${idx - 1}`).focus();
                      }
                    }}
                    className="otp-box form-input"
                    required
                  />
                ))}
              </div>
              <button type="submit" className="btn btn-primary w-full" disabled={otp.join("").length < 4}>
                Verify OTP
              </button>
            </form>
            <p className="resend-text">Didn't receive code? <span className="highlight" onClick={() => alert("OTP Resent! (Use Code: 1234)")}>Resend OTP</span></p>
          </div>
        ) : isLogin ? (
          /* Login Card */
          <div className="auth-card fade-in">
            <h2>Welcome Back</h2>
            <p>Sign in to resume your programming roadmaps.</p>

            <form onSubmit={handleLoginSubmit}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-with-icon">
                  <Mail className="input-icon" />
                  <input 
                    type="email" 
                    required 
                    className="form-input" 
                    placeholder="student@edu.com" 
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <div className="label-row">
                  <label className="form-label">Password</label>
                  <span className="forgot-pass-btn" onClick={() => setForgotPassword(true)}>Forgot?</span>
                </div>
                <div className="input-with-icon">
                  <Lock className="input-icon" />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    required 
                    className="form-input" 
                    placeholder="••••••••" 
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                  />
                  <button type="button" className="pass-toggle" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-full">Sign In</button>
            </form>

            <div className="auth-footer">
              Don't have an account? <span className="highlight" onClick={() => setIsLogin(false)}>Sign Up (AI Guided)</span>
            </div>
          </div>
        ) : (
          /* AI Smart Registration Wizard (Stepper) */
          <div className="auth-card fade-in">
            <div className="stepper-header">
              <span className={`step-dot ${step >= 1 ? 'active' : ''}`}>1</span>
              <span className="step-line"></span>
              <span className={`step-dot ${step >= 2 ? 'active' : ''}`}>2</span>
              <span className="step-line"></span>
              <span className={`step-dot ${step >= 3 ? 'active' : ''}`}>3</span>
              <span className="step-line"></span>
              <span className={`step-dot ${step >= 4 ? 'active' : ''}`}>4</span>
            </div>

            {step === 1 && (
              <div className="wizard-step fade-in">
                <h2>AI Smart Registration</h2>
                <p>Let's create your basic profile keys first.</p>

                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <div className="input-with-icon">
                    <User className="input-icon" />
                    <input type="text" required className="form-input" placeholder="Alex Dev" value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <div className="input-with-icon">
                    <Mail className="input-icon" />
                    <input type="email" required className="form-input" placeholder="student@edu.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Phone Number (For OTP Verification)</label>
                  <div className="input-with-icon">
                    <Phone className="input-icon" />
                    <input type="tel" required className="form-input" placeholder="+1 234 567 890" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Create Password</label>
                  <div className="input-with-icon">
                    <Lock className="input-icon" />
                    <input 
                      type={showPassword ? "text" : "password"} 
                      required 
                      className="form-input" 
                      placeholder="Min 6 characters" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button type="button" className="pass-toggle" onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {password && (
                    <div className="password-strength-meter">
                      <div className="meter-bar">
                        <div className="meter-fill" style={{ width: `${passStrength.score}%`, backgroundColor: passStrength.color }}></div>
                      </div>
                      <span className="strength-label">Strength: {passStrength.label}</span>
                    </div>
                  )}
                </div>

                <button className="btn btn-primary w-full" onClick={handleNextStep} disabled={!name || !email || !password || password.length < 6}>
                  Continue to Skill Options <ArrowRight size={16} />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="wizard-step fade-in">
                <h2>Experience & Core Language</h2>
                <p>Select your background and primary language target.</p>

                <div className="form-group">
                  <label className="form-label">Programming Experience</label>
                  <div className="select-buttons-grid">
                    {["Beginner", "Intermediate", "Advanced"].map(exp => (
                      <button 
                        key={exp}
                        className={`select-card ${programmingExp === exp ? 'active' : ''}`}
                        onClick={() => setProgrammingExp(exp)}
                      >
                        {exp === "Beginner" && "🌱"}
                        {exp === "Intermediate" && "🌿"}
                        {exp === "Advanced" && "🚀"}
                        <span>{exp}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Preferred Programming Language</label>
                  <div className="select-buttons-grid languages">
                    {["python", "javascript", "java", "cpp", "sql"].map(lang => (
                      <button 
                        key={lang}
                        className={`select-card lang-card ${prefLanguage === lang ? 'active' : ''}`}
                        onClick={() => setPrefLanguage(lang)}
                      >
                        <span className="lang-icon-bullet">💻</span>
                        <span>{coursesData[lang]?.name || lang}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="wizard-buttons-row">
                  <button className="btn btn-secondary" onClick={() => setStep(1)}>Back</button>
                  <button className="btn btn-primary" onClick={handleNextStep}>Next Step <ArrowRight size={16} /></button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="wizard-step fade-in">
                <h2>Goals & Style</h2>
                <p>We tailor templates to your study styles and targets.</p>

                <div className="form-group">
                  <label className="form-label">What is your learning goal? (e.g. Build mobile apps)</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="e.g. Learn data science or pass college exams" 
                    value={goals}
                    onChange={(e) => setGoals(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Target Career Interest</label>
                  <div className="select-list">
                    {["Software Engineer", "Data Scientist", "Web Developer", "Database Administrator"].map(job => (
                      <button 
                        key={job}
                        className={`select-list-item ${career === job ? 'active' : ''}`}
                        onClick={() => setCareer(job)}
                      >
                        <span>{job}</span>
                        {career === job && <Check size={16} className="checked-icon" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Preferred Learning Style</label>
                  <div className="select-buttons-grid">
                    {["Visual & Hands-on", "Interactive MCQs", "Structured Code Tasks"].map(item => (
                      <button 
                        key={item}
                        className={`select-card style-card ${style === item ? 'active' : ''}`}
                        onClick={() => setStyle(item)}
                      >
                        <span>{item}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="wizard-buttons-row">
                  <button className="btn btn-secondary" onClick={() => setStep(2)}>Back</button>
                  <button className="btn btn-primary" onClick={handleNextStep}>Analyze & Recommend <Sparkles size={16} /></button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="wizard-step fade-in">
                {aiGenerating ? (
                  <div className="ai-loading-container">
                    <Sparkles className="ai-spinner-icon pulse-glow" />
                    <h3>Aura AI is Thinking...</h3>
                    <p>Generating personalized learning roadmap path based on goals and experience level.</p>
                  </div>
                ) : (
                  <div className="ai-success-container fade-in">
                    <div className="ai-rec-banner">
                      <Sparkles size={24} className="banner-icon" />
                      <div>
                        <h3>Roadmap Generated!</h3>
                        <p>Aura custom recommender completed analysis.</p>
                      </div>
                    </div>

                    <div className="rec-card glass-card">
                      <span className="badge badge-primary">{aiRec?.difficulty} Recommended</span>
                      <h4>Course: {aiRec?.course}</h4>
                      <p>{aiRec?.reason}</p>
                      
                      <div className="path-preview">
                        <h5>Your Custom Path:</h5>
                        <div className="path-badges">
                          {aiRec?.roadmapPath.map((pathName, index) => (
                            <span key={index} className="path-badge">
                              {index + 1}. {pathName}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <p className="final-prompt-text">We are ready to initialize your account. Complete security check to activate.</p>

                    <div className="wizard-buttons-row">
                      <button className="btn btn-secondary" onClick={() => setStep(3)}>Back</button>
                      <button className="btn btn-primary" onClick={handleRegisterSubmit}>
                        Verify & Complete Onboarding <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="auth-footer">
              Already have an account? <span className="highlight" onClick={() => setIsLogin(true)}>Sign In</span>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .auth-wrapper {
          min-height: 100vh;
          width: 100vw;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          z-index: 1;
        }

        .auth-brand {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 24px;
          text-align: center;
        }

        .auth-logo {
          width: 48px;
          height: 48px;
          color: var(--color-primary-light);
          margin-bottom: 12px;
        }

        .auth-brand h1 {
          font-size: 2.2rem;
          font-weight: 800;
          letter-spacing: -0.04em;
        }

        .auth-brand h1 .accent {
          background: linear-gradient(135deg, var(--color-primary-light), var(--color-secondary-light));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .subtitle {
          color: var(--text-secondary);
          font-size: 0.95rem;
          margin-top: 4px;
        }

        .auth-container {
          width: 460px;
          max-width: 100%;
          border-radius: var(--radius-lg);
          padding: 32px;
          border-color: var(--border-glass-focus);
          box-shadow: var(--shadow-lg), var(--shadow-glow);
        }

        .auth-card h2 {
          font-size: 1.5rem;
          margin-bottom: 8px;
        }

        .auth-card p {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 24px;
        }

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          color: var(--text-muted);
          width: 18px;
          height: 18px;
        }

        .input-with-icon .form-input {
          padding-left: 44px;
        }

        .pass-toggle {
          position: absolute;
          right: 14px;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
        }

        .label-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .form-label {
          margin-bottom: 0;
        }

        .forgot-pass-btn, .btn-link {
          font-size: 0.85rem;
          color: var(--color-primary-light);
          cursor: pointer;
          background: transparent;
          border: none;
          font-family: var(--font-sans);
        }

        .forgot-pass-btn:hover, .btn-link:hover, .highlight:hover {
          text-decoration: underline;
        }

        .btn-link {
          display: block;
          margin: 16px auto 0 auto;
        }

        .w-full {
          width: 100%;
        }

        .auth-footer {
          margin-top: 24px;
          text-align: center;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .highlight {
          color: var(--color-primary-light);
          font-weight: 600;
          cursor: pointer;
        }

        /* Stepper CSS */
        .stepper-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 28px;
        }

        .step-dot {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-glass);
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          font-weight: 700;
        }

        .step-dot.active {
          background: var(--color-primary);
          color: white;
          border-color: var(--color-primary-light);
        }

        .step-line {
          flex: 1;
          height: 2px;
          background: var(--border-glass);
          margin: 0 8px;
        }

        .select-buttons-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        .select-buttons-grid.languages {
          grid-template-columns: repeat(2, 1fr);
        }

        .select-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-glass);
          border-radius: var(--radius-sm);
          padding: 16px 12px;
          color: var(--text-secondary);
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          font-family: var(--font-sans);
          font-weight: 600;
          font-size: 0.9rem;
          transition: all var(--transition-speed) ease;
        }

        .select-card:hover {
          border-color: var(--color-primary-light);
          background: rgba(255, 255, 255, 0.04);
        }

        .select-card.active {
          background: rgba(147, 51, 234, 0.1);
          border-color: var(--color-primary-light);
          color: var(--color-primary-light);
        }

        .lang-card {
          flex-direction: row;
          justify-content: center;
        }

        .wizard-buttons-row {
          display: flex;
          justify-content: space-between;
          margin-top: 32px;
          gap: 16px;
        }

        .wizard-buttons-row button {
          flex: 1;
        }

        /* Select list item */
        .select-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .select-list-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 16px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-glass);
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
          cursor: pointer;
          font-family: var(--font-sans);
          font-size: 0.95rem;
          text-align: left;
          transition: all var(--transition-speed) ease;
        }

        .select-list-item:hover {
          border-color: var(--color-primary);
        }

        .select-list-item.active {
          background: rgba(147, 51, 234, 0.08);
          border-color: var(--color-primary);
          color: var(--color-primary-light);
          font-weight: 600;
        }

        .checked-icon {
          color: var(--color-success);
        }

        .style-card {
          font-size: 0.8rem;
          text-align: center;
        }

        /* AI Recommendation visual style */
        .ai-loading-container {
          padding: 40px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 16px;
        }

        .ai-spinner-icon {
          width: 48px;
          height: 48px;
          color: #f59e0b;
        }

        .ai-success-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .ai-rec-banner {
          display: flex;
          gap: 14px;
          align-items: center;
        }

        .banner-icon {
          color: #f59e0b;
        }

        .rec-card {
          border-color: var(--color-secondary);
          background: rgba(6, 182, 212, 0.05);
        }

        .rec-card h4 {
          font-size: 1.15rem;
          margin-top: 8px;
          margin-bottom: 6px;
          color: var(--text-primary);
        }

        .path-preview {
          margin-top: 16px;
          border-top: 1px solid var(--border-glass);
          padding-top: 12px;
        }

        .path-preview h5 {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 8px;
        }

        .path-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .path-badge {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-glass);
          padding: 4px 10px;
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--color-secondary-light);
        }

        .final-prompt-text {
          font-size: 0.85rem;
          text-align: center;
          color: var(--text-muted);
        }

        /* Password Strength Meter */
        .password-strength-meter {
          margin-top: 8px;
        }

        .meter-bar {
          height: 4px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 2px;
          overflow: hidden;
          margin-bottom: 4px;
        }

        .meter-fill {
          height: 100%;
          transition: width 0.3s ease;
        }

        .strength-label {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        /* OTP Visuals */
        .flex-center {
          display: flex;
          justify-content: center;
          margin-bottom: 16px;
        }

        .otp-banner-icon {
          width: 48px;
          height: 48px;
          color: var(--color-success);
        }

        .otp-row {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 24px;
        }

        .otp-box {
          height: 56px;
          font-size: 1.5rem;
          text-align: center;
          font-weight: 700;
          border-radius: var(--radius-sm);
        }

        .resend-text {
          text-align: center;
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-top: 16px;
        }
      `}</style>
    </div>
  );
};

export default Auth;
