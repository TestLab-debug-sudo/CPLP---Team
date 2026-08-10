import React, { createContext, useState, useEffect } from 'react';
import { coursesData } from '../data/courses';

export const AppContext = createContext();

const defaultUser = {
  name: "Alex Dev",
  email: "alex@edu.com",
  phone: "+1 234 567 890",
  programmingExp: "Beginner",
  skillLevel: "L1",
  prefLanguage: "python",
  goals: "Build an AI application",
  career: "Software Engineer",
  style: "Visual & Hands-on",
  avatar: "🎓"
};

// Initial leaderboard mock list
const defaultStudents = [
  { id: "stu-1", name: "Bob Coder", email: "bob@coder.com", xp: 1420, level: 8, badgeCount: 4 },
  { id: "stu-2", name: "Alice Programmer", email: "alice@dev.com", xp: 1100, level: 6, badgeCount: 3 },
  { id: "stu-3", name: "Charlie Hacker", email: "charlie@hacker.io", xp: 850, level: 5, badgeCount: 2 },
  { id: "stu-4", name: "Daisy Algorithm", email: "daisy@math.net", xp: 620, level: 4, badgeCount: 2 },
  { id: "stu-5", name: "John Coder (Mock)", email: "john@edu.com", xp: 320, level: 2, badgeCount: 1 }
];

export const AppProvider = ({ children }) => {
  // Load initial states from localStorage or defaults
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('learn_user');
    return saved ? JSON.parse(saved) : defaultUser;
  });

  const [role, setRole] = useState(() => {
    return localStorage.getItem('learn_role') || 'student'; // 'student' | 'admin'
  });

  // Mutable courses database for Admin CRUD operations
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem('learn_courses');
    return saved ? JSON.parse(saved) : coursesData;
  });

  const [xp, setXp] = useState(() => {
    const saved = localStorage.getItem('learn_xp');
    return saved ? parseInt(saved, 10) : 150;
  });

  const [level, setLevel] = useState(() => {
    const saved = localStorage.getItem('learn_level');
    return saved ? parseInt(saved, 10) : 1;
  });

  const [badges, setBadges] = useState(() => {
    const saved = localStorage.getItem('learn_badges');
    return saved ? JSON.parse(saved) : ["first-steps"];
  });

  const [studentsList, setStudentsList] = useState(() => {
    const saved = localStorage.getItem('learn_students_list');
    return saved ? JSON.parse(saved) : defaultStudents;
  });

  const [feedbackList, setFeedbackList] = useState(() => {
    const saved = localStorage.getItem('learn_feedback_list');
    return saved ? JSON.parse(saved) : [
      { id: "fb-1", studentName: "Bob Coder", text: "The Python variables layout is very clear. Loving Aura!", date: "2026-08-07" },
      { id: "fb-2", studentName: "Alice Programmer", text: "The code sandbox compiles fast. Can we add advanced exception tasks?", date: "2026-08-08" }
    ];
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('learn_auth') === 'true';
  });

  const [isVerified, setIsVerified] = useState(() => {
    return localStorage.getItem('learn_verified') === 'true';
  });

  const [currentCourseId, setCurrentCourseId] = useState(() => {
    return localStorage.getItem('learn_current_course') || 'python';
  });

  const [completedLessons, setCompletedLessons] = useState(() => {
    const saved = localStorage.getItem('learn_completed_lessons');
    return saved ? JSON.parse(saved) : {};
  });

  const [completedCourses, setCompletedCourses] = useState(() => {
    const saved = localStorage.getItem('learn_completed_courses');
    return saved ? JSON.parse(saved) : [];
  });

  const [streak, setStreak] = useState(() => {
    const saved = localStorage.getItem('learn_streak');
    return saved ? parseInt(saved, 10) : 3;
  });

  const [dailyGoals, setDailyGoals] = useState(() => {
    const saved = localStorage.getItem('learn_daily_goals');
    return saved ? JSON.parse(saved) : {
      targetLessons: 1,
      targetMCQs: 2,
      targetCodes: 1,
      completedLessons: 0,
      completedMCQs: 0,
      completedCodes: 0
    };
  });

  const [savedCodes, setSavedCodes] = useState(() => {
    const saved = localStorage.getItem('learn_saved_codes');
    return saved ? JSON.parse(saved) : [
      {
        id: "code-1",
        title: "Hello World Loop",
        language: "python",
        code: "# A simple print loop\nfor i in range(5):\n    print(f\"Hello World {i+1}\")\n",
        timestamp: "2026-08-07T10:00:00Z"
      },
      {
        id: "code-2",
        title: "ES6 Circle Circumference",
        language: "javascript",
        code: "const PI = 3.14;\nconst calcCircumference = (radius) => 2 * PI * radius;\nconsole.log(calcCircumference(10)); // 62.8\n",
        timestamp: "2026-08-08T09:12:00Z"
      }
    ];
  });

  const [savedNotes, setSavedNotes] = useState(() => {
    const saved = localStorage.getItem('learn_saved_notes');
    return saved ? JSON.parse(saved) : [];
  });

  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('learn_bookmarks');
    return saved ? JSON.parse(saved) : { lessons: [], videos: [], notes: [], codeExamples: [] };
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('learn_notifications');
    return saved ? JSON.parse(saved) : [
      { id: "not-1", text: "Welcome to the AI Programming Platform! Complete registration to unlock personalized courses.", type: "ai", read: false },
      { id: "not-2", text: "New Course Alert: HTML/CSS Fundamentals is now live!", type: "info", read: false }
    ];
  });

  const [assessmentHistory, setAssessmentHistory] = useState(() => {
    const saved = localStorage.getItem('learn_assessments');
    return saved ? JSON.parse(saved) : [];
  });

  const [certificates, setCertificates] = useState(() => {
    const saved = localStorage.getItem('learn_certificates');
    return saved ? JSON.parse(saved) : [];
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('learn_theme') || 'dark';
  });

  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('learn_language') || 'en';
  });

  const [accessibility, setAccessibility] = useState(() => {
    const saved = localStorage.getItem('learn_accessibility');
    return saved ? JSON.parse(saved) : { fontSize: 'md', highContrast: false, reducedMotion: false };
  });

  const [recentActivities, setRecentActivities] = useState(() => {
    const saved = localStorage.getItem('learn_activities');
    return saved ? JSON.parse(saved) : [
      { id: "act-1", text: "Registered on Platform", type: "system", timestamp: "2026-08-08T06:00:00Z" }
    ];
  });

  // Sync state changes with localStorage
  useEffect(() => { localStorage.setItem('learn_user', JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem('learn_role', role); }, [role]);
  useEffect(() => { localStorage.setItem('learn_courses', JSON.stringify(courses)); }, [courses]);
  useEffect(() => { localStorage.setItem('learn_xp', xp); }, [xp]);
  useEffect(() => { localStorage.setItem('learn_level', level); }, [level]);
  useEffect(() => { localStorage.setItem('learn_badges', JSON.stringify(badges)); }, [badges]);
  useEffect(() => { localStorage.setItem('learn_students_list', JSON.stringify(studentsList)); }, [studentsList]);
  useEffect(() => { localStorage.setItem('learn_feedback_list', JSON.stringify(feedbackList)); }, [feedbackList]);
  
  useEffect(() => { localStorage.setItem('learn_auth', isAuthenticated); }, [isAuthenticated]);
  useEffect(() => { localStorage.setItem('learn_verified', isVerified); }, [isVerified]);
  useEffect(() => { localStorage.setItem('learn_current_course', currentCourseId); }, [currentCourseId]);
  useEffect(() => { localStorage.setItem('learn_completed_lessons', JSON.stringify(completedLessons)); }, [completedLessons]);
  useEffect(() => { localStorage.setItem('learn_completed_courses', JSON.stringify(completedCourses)); }, [completedCourses]);
  useEffect(() => { localStorage.setItem('learn_streak', streak); }, [streak]);
  useEffect(() => { localStorage.setItem('learn_daily_goals', JSON.stringify(dailyGoals)); }, [dailyGoals]);
  useEffect(() => { localStorage.setItem('learn_saved_codes', JSON.stringify(savedCodes)); }, [savedCodes]);
  useEffect(() => { localStorage.setItem('learn_saved_notes', JSON.stringify(savedNotes)); }, [savedNotes]);
  useEffect(() => { localStorage.setItem('learn_bookmarks', JSON.stringify(bookmarks)); }, [bookmarks]);
  useEffect(() => { localStorage.setItem('learn_notifications', JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem('learn_assessments', JSON.stringify(assessmentHistory)); }, [assessmentHistory]);
  useEffect(() => { localStorage.setItem('learn_certificates', JSON.stringify(certificates)); }, [certificates]);
  useEffect(() => { localStorage.setItem('learn_theme', theme); }, [theme]);
  useEffect(() => { localStorage.setItem('learn_language', language); }, [language]);
  useEffect(() => { localStorage.setItem('learn_accessibility', JSON.stringify(accessibility)); }, [accessibility]);
  useEffect(() => { localStorage.setItem('learn_activities', JSON.stringify(recentActivities)); }, [recentActivities]);

  // Apply theme settings on HTML document
  useEffect(() => {
    const body = document.body;
    body.className = '';
    
    if (theme === 'light') body.classList.add('light-mode');
    if (theme === 'dark') body.classList.add('dark-mode');
    
    if (accessibility.highContrast) body.classList.add('high-contrast');
    if (accessibility.reducedMotion) body.classList.add('reduced-motion');
    
    body.classList.remove('font-sm', 'font-md', 'font-lg', 'font-xl');
    body.classList.add(`font-${accessibility.fontSize}`);
  }, [theme, accessibility]);

  // Activity logger
  const logActivity = (text, type = 'info') => {
    const newAct = {
      id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      text,
      type,
      timestamp: new Date().toISOString()
    };
    setRecentActivities(prev => [newAct, ...prev.slice(0, 19)]);
  };

  // Notification generator
  const notify = (text, type = 'info') => {
    const newNot = {
      id: `not-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      text,
      type,
      read: false
    };
    setNotifications(prev => [newNot, ...prev]);
  };

  // Gamification XP Add
  const addXp = (amount) => {
    setXp(prev => {
      const nextXp = prev + amount;
      // Formula: Level up every 250 XP
      const nextLvl = Math.floor(nextXp / 250) + 1;
      
      if (nextLvl > level) {
        setLevel(nextLvl);
        notify(`Congratulations! You reached Level ${nextLvl}! 🎉`, "award");
        logActivity(`Reached Level ${nextLvl}`, "award");
        
        // Unlock badge based on levels
        if (nextLvl === 2) unlockBadge("code-warrior");
        if (nextLvl === 3) unlockBadge("logic-master");
      }
      return nextXp;
    });
  };

  const unlockBadge = (badgeId) => {
    setBadges(prev => {
      if (prev.includes(badgeId)) return prev;
      notify(`Achievement Badge Unlocked: ${badgeId.toUpperCase().replace("-", " ")}! 🏆`, "award");
      logActivity(`Earned badge: ${badgeId}`, "award");
      return [...prev, badgeId];
    });
  };

  // Auth Operations
  const handleRegister = (details) => {
    setUser({ ...defaultUser, ...details });
    setIsAuthenticated(true);
    setIsVerified(false);
    logActivity("Registered student account and started onboarding", "system");
    notify("A verification OTP code was sent to your email / mobile.", "security");
  };

  const handleOtpVerify = () => {
    setIsVerified(true);
    addXp(100); // register bonus
    logActivity("Verified security code", "security");
    notify("Account verified successfully! Initialized personalized roadmap.", "ai");
  };

  const handleLogin = (email, password) => {
    setIsAuthenticated(true);
    setIsVerified(true);
    
    // Check if email matches admin triggers
    if (email.includes("admin")) {
      setRole("admin");
      notify("Welcome Admin! Logged into course manager portal.", "security");
    } else {
      setRole("student");
      notify("Welcome back to your learning space!", "info");
    }
    
    logActivity("Signed into account", "system");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsVerified(false);
    setRole("student");
    logActivity("Signed out of student account", "system");
  };

  // Add completed lessons
  const handleCompleteLesson = (courseId, lessonId) => {
    setCompletedLessons(prev => {
      const courseLessons = prev[courseId] || [];
      if (courseLessons.includes(lessonId)) return prev;
      
      const updated = {
        ...prev,
        [courseId]: [...courseLessons, lessonId]
      };
      
      // Check if course is complete
      const totalLessons = courses[courseId]?.lessonsCount || 10;
      const completedCount = updated[courseId]?.length || 0;
      
      if (completedCount >= totalLessons && !completedCourses.includes(courseId)) {
        setCompletedCourses(curr => [...curr, courseId]);
        issueCertificate(courseId);
        unlockBadge("course-champion");
      }
      
      return updated;
    });

    // Update Daily Goals
    setDailyGoals(prev => ({
      ...prev,
      completedLessons: prev.completedLessons + 1
    }));

    addXp(50); // lesson XP bonus
    const lessonTitle = courses[courseId]?.lessons.find(l => l.id === lessonId)?.title || lessonId;
    logActivity(`Completed lesson: ${lessonTitle} (${courses[courseId]?.name})`, "learning");
    
    bumpStreak();
  };

  const bumpStreak = () => {
    const today = new Date().toDateString();
    if (lastActiveDate !== today) {
      setStreak(prev => {
        const nextStreak = prev + 1;
        if (nextStreak === 5) unlockBadge("five-day-streak");
        return nextStreak;
      });
      localStorage.setItem('learn_last_active_date', today);
      notify("Great work! Streak preserved and extended by 1 day.", "streak");
      addXp(30);
    }
  };

  // Issue Certificates
  const issueCertificate = (courseId) => {
    const courseName = courses[courseId]?.name || courseId;
    const certId = `CERT-${courseId.toUpperCase().slice(0, 3)}-${Math.floor(100000 + Math.random() * 900000)}`;
    const newCert = {
      id: certId,
      studentName: user.name,
      courseName,
      date: new Date().toLocaleDateString(),
      hash: Math.random().toString(36).substring(2, 10).toUpperCase(),
      score: "100%"
    };
    
    setCertificates(prev => [newCert, ...prev]);
    logActivity(`Earned completion certificate for: ${courseName}`, "award");
    notify(`Congratulations! You earned a certificate for ${courseName}. View it on your Certificates page.`, "award");
  };

  // Assessment results
  const handleAssessmentCompleted = (score, total, timeTaken, correct, incorrect, language) => {
    const percentage = Math.round((score / total) * 100);
    const newRecord = {
      id: `ass-${Date.now()}`,
      score: percentage,
      date: new Date().toLocaleDateString(),
      timeTaken,
      correct,
      incorrect,
      language
    };

    setAssessmentHistory(prev => [newRecord, ...prev]);
    
    // Update daily goal
    setDailyGoals(prev => ({
      ...prev,
      completedMCQs: prev.completedMCQs + correct,
      completedCodes: prev.completedCodes + 1
    }));

    addXp(correct * 20); // XP per correct answer

    logActivity(`Completed online assessment in ${language}. Score: ${percentage}%`, "assessment");

    if (percentage >= 80) {
      const certId = `CERT-ASS-${language.toUpperCase().slice(0, 3)}-${Math.floor(100000 + Math.random() * 900000)}`;
      const newCert = {
        id: certId,
        studentName: user.name,
        courseName: `${language.toUpperCase()} Advanced Assessment`,
        date: new Date().toLocaleDateString(),
        hash: Math.random().toString(36).substring(2, 10).toUpperCase(),
        score: `${percentage}%`
      };
      setCertificates(prev => [newCert, ...prev]);
      unlockBadge("assessment-guru");
      notify(`Incredible! Passed advanced assessment with ${percentage}%. Special Certificate issued!`, "award");
    } else {
      notify(`Assessment submitted. Score: ${percentage}%. You need 80% to pass and earn an Advanced Certificate.`, "info");
    }
  };

  // Admin Course CRUD operations
  const handleAddLesson = (courseId, newLesson) => {
    setCourses(prev => {
      const course = prev[courseId];
      if (!course) return prev;
      const updated = {
        ...prev,
        [courseId]: {
          ...course,
          lessonsCount: course.lessonsCount + 1,
          lessons: [...course.lessons, newLesson]
        }
      };
      return updated;
    });
    notify(`New lesson "${newLesson.title}" added to ${courses[courseId]?.name}!`, "info");
    logActivity(`Added lesson: ${newLesson.title} to ${courses[courseId]?.name} (Admin)`, "system");
  };

  const handleUpdateStudentXp = (studentId, amount) => {
    setStudentsList(prev => prev.map(s => {
      if (s.id === studentId) {
        const nextXp = s.xp + amount;
        return { ...s, xp: nextXp, level: Math.floor(nextXp / 250) + 1 };
      }
      return s;
    }));
  };

  const handleAddFeedback = (text) => {
    const newFeedback = {
      id: `fb-${Date.now()}`,
      studentName: user.name,
      text,
      date: new Date().toISOString().split('T')[0]
    };
    setFeedbackList(prev => [newFeedback, ...prev]);
    notify("Feedback submitted successfully!", "success");
    logActivity("Submitted system feedback report", "system");
  };

  // Code saving
  const handleSaveCode = (title, lang, codeText) => {
    const newCode = {
      id: `code-${Date.now()}`,
      title,
      language: lang,
      code: codeText,
      timestamp: new Date().toISOString()
    };
    setSavedCodes(prev => [newCode, ...prev]);
    logActivity(`Saved code script: ${title}`, "code");
    
    setDailyGoals(prev => ({
      ...prev,
      completedCodes: prev.completedCodes + 1
    }));
    addXp(30);
  };

  const handleUpdateCode = (id, newCodeText) => {
    setSavedCodes(prev => prev.map(item => item.id === id ? { ...item, code: newCodeText, timestamp: new Date().toISOString() } : item));
    logActivity(`Updated saved code script`, "code");
  };

  const handleDeleteCode = (id) => {
    setSavedCodes(prev => prev.filter(item => item.id !== id));
    logActivity("Deleted saved code script", "code");
  };

  // Bookmark toggler
  const toggleBookmark = (type, itemId) => {
    setBookmarks(prev => {
      const items = prev[type] || [];
      const updated = items.includes(itemId)
        ? items.filter(id => id !== itemId)
        : [...items, itemId];
      return {
        ...prev,
        [type]: updated
      };
    });
    logActivity(`Bookmarked item toggled in library`, "bookmark");
  };

  const resetProgress = () => {
    localStorage.clear();
    setUser(defaultUser);
    setIsAuthenticated(false);
    setIsVerified(false);
    setRole("student");
    setCompletedLessons({});
    setCompletedCourses([]);
    setStreak(3);
    setXp(150);
    setLevel(1);
    setBadges(["first-steps"]);
    setSavedCodes([]);
    setSavedNotes([]);
    setBookmarks({ lessons: [], videos: [], notes: [], codeExamples: [] });
    setAssessmentHistory([]);
    setCertificates([]);
    setRecentActivities([]);
    setCourses(coursesData);
    setStudentsList(defaultStudents);
    notify("All training history, certificates, and codes have been deleted.", "security");
  };

  const lastActiveDate = localStorage.getItem('learn_last_active_date') || new Date().toDateString();

  return (
    <AppContext.Provider value={{
      user,
      setUser,
      role,
      setRole,
      courses,
      setCourses,
      xp,
      addXp,
      level,
      badges,
      unlockBadge,
      studentsList,
      feedbackList,
      handleAddFeedback,
      handleUpdateStudentXp,
      handleAddLesson,
      isAuthenticated,
      isVerified,
      currentCourseId,
      setCurrentCourseId,
      completedLessons,
      completedCourses,
      streak,
      dailyGoals,
      savedCodes,
      savedNotes,
      bookmarks,
      notifications,
      assessmentHistory,
      certificates,
      theme,
      language,
      accessibility,
      recentActivities,
      setTheme,
      setLanguage,
      setAccessibility,
      handleRegister,
      handleOtpVerify,
      handleLogin,
      handleLogout,
      handleCompleteLesson,
      handleSaveCode,
      handleUpdateCode,
      handleDeleteCode,
      toggleBookmark,
      handleAssessmentCompleted,
      resetProgress,
      logActivity,
      notify
    }}>
      {children}
    </AppContext.Provider>
  );
};
