import React, { useState, useEffect } from 'react';
import { 
  Languages, Moon, Sun, Phone, MessageCircle, 
  CreditCard, Landmark, Map, Camera, FileText, 
  Train, Plane, UserCheck, Bell, LogIn, LogOut,
  Lock, Mail, Shield, X, AlertCircle
} from 'lucide-react';
import { translations } from './data/translations';

// Admin credentials from environment variables
const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || '';
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || '';

const App = () => {
  // --- State Management ---
  const [lang, setLang] = useState('en');
  const [darkMode, setDarkMode] = useState(true);
  const [news, setNews] = useState([
    "New PAN Card application started!",
    "Apply for Ayushman Card today."
  ]);
  const [isAdmin, setIsAdmin] = useState(window.location.pathname === '/admin');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [newUpdate, setNewUpdate] = useState("");

  const t = translations[lang];

  // --- Auto-show login modal when visiting /admin ---
  useEffect(() => {
    if (isAdmin && !isLoggedIn) {
      setShowLoginModal(true);
    }
  }, [isAdmin, isLoggedIn]);

  // --- Business Logic: Dynamic Timing ---
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const month = now.getMonth(); // 0-11
      const hour = now.getHours();
      const mins = now.getMinutes();
      const currentTime = hour + mins / 60;

      const isSummer = month >= 2 && month <= 9; // March to October
      const openTime = 8.0; 
      const closeTime = isSummer ? 21.0 : 20.5; // 9:00 PM vs 8:30 PM

      setIsOpen(currentTime >= openTime && currentTime <= closeTime);
    };
    checkStatus();
    const interval = setInterval(checkStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  // --- Theme Effect ---
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  // --- Admin Login Handler ---
  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');
    
    if (loginEmail.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() && loginPassword === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      setShowLoginModal(false);
      setLoginEmail('');
      setLoginPassword('');
      setLoginError('');
    } else {
      setLoginError(t.login_error);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginEmail('');
    setLoginPassword('');
  };

  const closeLoginModal = () => {
    setShowLoginModal(false);
    setLoginEmail('');
    setLoginPassword('');
    setLoginError('');
    // If they came via /admin path, redirect back
    if (window.location.pathname === '/admin') {
      window.history.pushState({}, '', '/');
      setIsAdmin(false);
    }
  };

  // --- Services Data ---
  const serviceCategories = [
    {
      title: t.g2c,
      icon: <UserCheck className="text-secondary" />,
      items: ["Ayushman Card", "PAN Service", "Aadhar Correction", "Income/Caste/Domicile"]
    },
    {
      title: t.banking,
      icon: <Landmark className="text-secondary" />,
      items: ["AePS Cash Withdrawal", "Money Transfer", "Electricity/Bill Recharge"]
    },
    {
      title: t.land,
      icon: <Map className="text-secondary" />,
      items: ["Bhumi Lagan (Land Tax)", "LPC/Khatiyan"]
    },
    {
      title: t.media,
      icon: <Camera className="text-secondary" />,
      items: ["Railway/Flight Ticket", "Passport Photo", "Resume Writing", "Photo Editing"]
    }
  ];

  return (
    <div className="min-h-screen transition-colors duration-300 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100" style={{ fontFamily: "'Inter', sans-serif" }}>
      
      {/* 1. Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-primary/20 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-primary dark:text-secondary uppercase tracking-tighter">Sahaj Suvidha Kendra</h1>
            <span className="text-xs font-medium opacity-75">{t.owner}</span>
          </div>
          
          <div className="flex items-center gap-3">
            <select 
              id="language-select"
              onChange={(e) => setLang(e.target.value)}
              className="bg-transparent border border-primary/30 rounded px-2 py-1 text-sm outline-none cursor-pointer"
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
              <option value="bho">Bhojpuri</option>
            </select>
            <button 
              id="theme-toggle"
              onClick={() => setDarkMode(!darkMode)} 
              className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 hover:scale-110 transition-transform cursor-pointer"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            {/* Admin Login Button */}
            {!isLoggedIn ? (
              <button
                id="admin-login-btn"
                onClick={() => setShowLoginModal(true)}
                className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 hover:scale-110 transition-transform cursor-pointer"
                aria-label="Admin Login"
                title="Admin Login"
              >
                <LogIn size={20} />
              </button>
            ) : (
              <button
                id="admin-logout-btn"
                onClick={handleLogout}
                className="p-2 rounded-full bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 hover:scale-110 transition-transform cursor-pointer"
                aria-label="Logout"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* 2. News Ticker */}
      <div className="bg-primary text-white py-2 overflow-hidden whitespace-nowrap relative">
        <div className="flex animate-marquee">
          <Bell size={18} className="mx-4 inline" />
          {news.map((item, i) => (
            <span key={i} className="mx-8 font-medium">● {item}</span>
          ))}
        </div>
      </div>

      {/* 3. Hero Section */}
      <header className="max-w-7xl mx-auto px-4 py-12 text-center">
        <div className={`inline-flex items-center gap-2 px-4 py-1 rounded-full text-sm font-bold mb-6 ${isOpen ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'}`}>
          <span className={`w-2 h-2 rounded-full animate-pulse ${isOpen ? 'bg-green-600' : 'bg-red-600'}`}></span>
          {isOpen ? t.open : t.closed}
        </div>
        <h2 className="text-4xl md:text-6xl font-extrabold mb-4">{t.welcome}</h2>
        <p className="text-lg opacity-80 max-w-2xl mx-auto">{t.location}</p>
      </header>

      {/* 4. Services Grid */}
      <main className="max-w-7xl mx-auto px-4 pb-20">
        <h3 className="text-2xl font-bold mb-8 border-l-4 border-secondary pl-4">{t.services}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceCategories.map((cat, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 hover:border-secondary hover:-translate-y-1 transition-all duration-300">
              <div className="mb-4 p-3 bg-primary/10 w-fit rounded-lg">
                {cat.icon}
              </div>
              <h4 className="text-xl font-bold mb-4">{cat.title}</h4>
              <ul className="space-y-2">
                {cat.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm opacity-80">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </main>

      {/* 5. Admin Panel (Only shown when logged in) */}
      {isLoggedIn && (
        <section id="admin-panel" className="max-w-3xl mx-auto my-10 p-8 bg-white dark:bg-slate-900 rounded-3xl border-2 border-dashed border-primary shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Shield className="text-primary" size={28} />
              <h2 className="text-2xl font-bold">{t.admin_title}</h2>
            </div>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700 transition-colors cursor-pointer"
            >
              <LogOut size={16} /> {t.logout_btn}
            </button>
          </div>
          <div className="flex gap-4">
            <input 
              id="notification-input"
              type="text" 
              className="flex-1 p-3 rounded-xl border dark:bg-slate-800 outline-none focus:ring-2 ring-primary transition-shadow"
              placeholder="Enter new notification..."
              value={newUpdate}
              onChange={(e) => setNewUpdate(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && newUpdate.trim()) {
                  setNews([newUpdate.trim(), ...news]);
                  setNewUpdate("");
                }
              }}
            />
            <button 
              id="publish-btn"
              onClick={() => {
                if (newUpdate.trim()) {
                  setNews([newUpdate.trim(), ...news]);
                  setNewUpdate("");
                }
              }}
              className="bg-primary hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold transition-colors cursor-pointer"
            >
              {t.update_btn}
            </button>
          </div>
          {/* Current notifications list */}
          <div className="mt-6">
            <h4 className="text-sm font-semibold opacity-60 mb-3 uppercase tracking-wider">Current Notifications</h4>
            <div className="space-y-2">
              {news.map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <span className="text-sm">● {item}</span>
                  <button
                    onClick={() => setNews(news.filter((_, idx) => idx !== i))}
                    className="text-red-400 hover:text-red-600 transition-colors cursor-pointer"
                    aria-label="Delete notification"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-md p-8 relative border border-slate-200 dark:border-slate-700">
            {/* Close button */}
            <button
              id="close-login-modal"
              onClick={closeLoginModal}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X size={20} />
            </button>
            
            {/* Header */}
            <div className="text-center mb-8">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                <Lock className="text-primary" size={32} />
              </div>
              <h3 className="text-2xl font-bold">{t.login_title}</h3>
              <p className="text-sm opacity-60 mt-1">Sahaj Suvidha Kendra</p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Error Message */}
              {loginError && (
                <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-xl text-sm">
                  <AlertCircle size={16} />
                  {loginError}
                </div>
              )}

              {/* Email Field */}
              <div>
                <label htmlFor="login-email" className="block text-sm font-medium mb-2 opacity-80">{t.login_email}</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" />
                  <input
                    id="login-email"
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-800 outline-none focus:ring-2 ring-primary transition-shadow"
                    placeholder="admin@example.com"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="login-password" className="block text-sm font-medium mb-2 opacity-80">{t.login_password}</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" />
                  <input
                    id="login-password"
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-800 outline-none focus:ring-2 ring-primary transition-shadow"
                    placeholder="••••••••"
                    required
                    autoComplete="current-password"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                id="login-submit-btn"
                type="submit"
                className="w-full bg-primary hover:bg-blue-700 text-white py-3 rounded-xl font-bold text-lg transition-colors flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                <LogIn size={20} />
                {t.login_btn}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 7. Contact & CTA */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
        <a href="tel:8083718071" className="bg-primary text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform" aria-label="Call us">
          <Phone size={24} />
        </a>
        <a href="https://wa.me/918083718071" className="bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform" aria-label="WhatsApp">
          <MessageCircle size={24} />
        </a>
      </div>

      <footer className="text-center p-10 opacity-50 text-sm">
        © {new Date().getFullYear()} Sahaj Suvidha Kendra - Waliganj | Designed by DevTeam
      </footer>

      {/* Custom Marquee Animation */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default App;