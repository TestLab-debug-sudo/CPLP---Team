import React, { useState, useContext } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AIAssistant from './components/AIAssistant';
import Auth from './views/Auth';
import Dashboard from './views/Dashboard';
import CourseLearn from './views/CourseLearn';
import RoadmapView from './views/RoadmapView';
import Practice from './views/Practice';
import Results from './views/Results';
import Certificates from './views/Certificates';
import Profile from './views/Profile';
import Settings from './views/Settings';
import Admin from './views/Admin';
import InterviewCenter from './views/InterviewCenter';
import Leaderboard from './views/Leaderboard';
import { Bookmark, GraduationCap, ArrowRight, BookOpen } from 'lucide-react';
import { coursesData } from './data/courses';

const AppContent = () => {
  const { isAuthenticated, isVerified, currentCourseId, setCurrentCourseId, bookmarks, toggleBookmark, role } = useContext(AppContext);
  
  const [activeTab, setActiveTab] = useState(() => {
    return role === 'admin' ? 'admin-portal' : 'dashboard';
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);

  React.useEffect(() => {
    setActiveTab(role === 'admin' ? 'admin-portal' : 'dashboard');
  }, [role]);

  // If user is not authenticated or not verified by OTP, render Auth Wizard
  if (!isAuthenticated || !isVerified) {
    return <Auth />;
  }

  // Find bookmarked lessons
  const bookmarkedLessonsList = [];
  Object.keys(coursesData).forEach(courseId => {
    coursesData[courseId].lessons.forEach(lesson => {
      if ((bookmarks.lessons || []).includes(lesson.id)) {
        bookmarkedLessonsList.push({
          ...lesson,
          courseId,
          courseName: coursesData[courseId].name
        });
      }
    });
  });

  return (
    <div className="app-container">
      {/* Background Gradients Mesh */}
      <div className="bg-gradient-mesh"></div>

      {/* Navigation Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
      />

      {/* Main Container */}
      <div className="main-content">
        {/* Top Header Controls Bar */}
        <Header 
          sidebarOpen={sidebarOpen} 
          setSidebarOpen={setSidebarOpen} 
          aiOpen={aiOpen} 
          setAiOpen={setAiOpen} 
          setActiveTab={setActiveTab} 
        />

        {/* Tab Routing Viewports */}
        <main className="tab-viewport">
          {activeTab === 'dashboard' && <Dashboard setActiveTab={setActiveTab} />}
          {activeTab === 'learn' && <CourseLearn />}
          {activeTab === 'roadmap' && <RoadmapView setActiveTab={setActiveTab} />}
          {activeTab === 'practice' && <Practice setActiveTab={setActiveTab} />}
          {activeTab === 'assessments' && <Practice setActiveTab={setActiveTab} />}
          {activeTab === 'results' && <Results setActiveTab={setActiveTab} />}
          {activeTab === 'certificates' && <Certificates />}
          
          {activeTab === 'bookmarks' && (
            <div className="bookmarks-tab-view fade-in">
              <section className="glass-card bookmarks-header">
                <h2>Bookmarked Material</h2>
                <p>Saved lessons, explanations and reference topics for quick revision access.</p>
              </section>

              {bookmarkedLessonsList.length === 0 ? (
                <div className="glass-card empty-bookmarks-card">
                  <Bookmark className="empty-bookmark-icon" />
                  <h3>No Bookmarks Saved Yet</h3>
                  <p>Browse lessons in the Classroom and click 'Bookmark Lesson' to save items here for quick review.</p>
                </div>
              ) : (
                <div className="grid-2 bookmarks-grid">
                  {bookmarkedLessonsList.map(lesson => (
                    <div key={lesson.id} className="glass-card bookmark-item-card">
                      <div className="bookmark-card-header">
                        <span className="badge badge-primary">{lesson.courseName}</span>
                        <button className="btn-secondary btn-icon btn-sm" onClick={() => toggleBookmark('lessons', lesson.id)}>
                          <Bookmark size={14} style={{ fill: 'var(--color-primary-light)' }} />
                        </button>
                      </div>
                      <h3>{lesson.title}</h3>
                      <p className="lesson-desc">Roadmap level {lesson.level} concept tutorial.</p>
                      <button 
                        className="btn btn-secondary btn-sm" 
                        onClick={() => {
                          setCurrentCourseId(lesson.courseId);
                          localStorage.setItem('learn_selected_lesson_id', lesson.id);
                          setActiveTab('learn');
                        }}
                      >
                        <BookOpen size={12} /> Resume Study <ArrowRight size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <style>{`
                .bookmarks-tab-view {
                  display: flex;
                  flex-direction: column;
                  gap: 24px;
                }
                .bookmarks-header {
                  padding: 20px 24px;
                }
                .empty-bookmarks-card {
                  padding: 60px 20px;
                  text-align: center;
                  display: flex;
                  flex-direction: column;
                  align-items: center;
                  gap: 16px;
                }
                .empty-bookmark-icon {
                  width: 54px;
                  height: 54px;
                  color: var(--text-muted);
                }
                .bookmarks-grid {
                  gap: 20px;
                }
                .bookmark-item-card {
                  padding: 20px;
                  display: flex;
                  flex-direction: column;
                  justify-content: space-between;
                  height: 180px;
                }
                .bookmark-card-header {
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                }
                .bookmark-item-card h3 {
                  font-size: 1.15rem;
                  margin: 10px 0;
                  color: var(--text-primary);
                }
                .lesson-desc {
                  font-size: 0.85rem;
                  color: var(--text-muted);
                  margin-bottom: 12px;
                }
              `}</style>
            </div>
          )}

          {activeTab === 'saved-codes' && <Profile />}
          {activeTab === 'learning-history' && <Profile />}
          {activeTab === 'profile' && <Profile />}
          {activeTab === 'settings' && <Settings />}
          {activeTab === 'admin-portal' && <Admin />}
          {activeTab === 'interview' && <InterviewCenter />}
          {activeTab === 'leaderboard' && <Leaderboard />}
        </main>
      </div>

      {/* Floating AI Chat Assistant */}
      <AIAssistant isOpen={aiOpen} setIsOpen={setAiOpen} />
    </div>
  );
};

const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
