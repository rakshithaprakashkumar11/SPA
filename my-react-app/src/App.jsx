import { useState, createContext, useContext } from "react";
import { Routes, Route, Link, Navigate, useNavigate, Outlet } from "react-router-dom";

// ---------------- AUTH CONTEXT ----------------
const AuthContext = createContext();
const useAuth = () => useContext(AuthContext);

// ---------------- PROTECTED ROUTE ----------------
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
};

// ---------------- MAIN APP ----------------
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = () => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      <div style={styles.app}>
        <Routes>

          {/* HOME PAGE */}
          <Route
            path="/"
            element={<HomePage />}
          />

          {/* LOGIN PAGE */}
          <Route
            path="/login"
            element={<LoginPage />}
          />

          {/* DASHBOARD (PROTECTED) */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard logout={logout} />
              </ProtectedRoute>
            }
          >
            <Route path="profile" element={<ProfilePage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
          </Route>

        </Routes>
      </div>
    </AuthContext.Provider>
  );
}

//
// ---------------- ALL PAGES BELOW ----------------
//

// HOME PAGE
function HomePage() {
  return (
    <div style={styles.center}>
      <h1 style={styles.title}>Welcome to Our React SPA 🚀</h1>
      <p style={styles.subtitle}>A modern single page app with protected dashboard.</p>

      <Link to="/login" style={styles.primaryBtn}>Go to Login</Link>
    </div>
  );
}

// LOGIN PAGE
function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={styles.center}>
      <h1 style={styles.title}>Login</h1>
      <div style={styles.card}>
        <p>Enter to access your dashboard.</p>

        <button
          onClick={() => { login(); navigate("/dashboard"); }}
          style={styles.primaryBtn}
        >
          Login
        </button>
      </div>
    </div>
  );
}

// DASHBOARD LAYOUT
function Dashboard({ logout }) {
  return (
    <div style={styles.dashboard}>
      <aside style={styles.sidebar}>
        <h2 style={styles.sidebarTitle}>Dashboard</h2>

        <nav style={styles.nav}>
          <Link to="profile" style={styles.navLink}>Profile</Link>
          <Link to="settings" style={styles.navLink}>Settings</Link>
          <Link to="notifications" style={styles.navLink}>Notifications</Link>
        </nav>

        <button onClick={logout} style={styles.logoutBtn}>Logout</button>
      </aside>

      <main style={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}

// PAGES INSIDE DASHBOARD
function ProfilePage() {
  return (
    <div style={styles.pageBox}>
      <h1>👤 Profile</h1>
      <p>Your personal information and preferences.</p>
    </div>
  );
}

function SettingsPage() {
  return (
    <div style={styles.pageBox}>
      <h1>⚙️ Settings</h1>
      <p>Adjust your account settings and preferences.</p>
    </div>
  );
}

function NotificationsPage() {
  return (
    <div style={styles.pageBox}>
      <h1>🔔 Notifications</h1>
      <p>View your recent alerts and updates.</p>
    </div>
  );
}

//
// ---------------- STYLES ----------------
//
const styles = {
  app: {
    fontFamily: "Arial, sans-serif",
    background: "#f5f6fa",
    minHeight: "100vh",
  },

  center: {
    textAlign: "center",
    paddingTop: "80px",
  },

  title: {
    fontSize: "38px",
    fontWeight: "bold",
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "18px",
    color: "#555",
    marginBottom: "30px",
  },

  primaryBtn: {
    background: "#4c6fff",
    color: "#fff",
    padding: "12px 25px",
    borderRadius: "8px",
    fontSize: "16px",
    textDecoration: "none",
    border: "none",
    cursor: "pointer",
    display: "inline-block",
  },

  card: {
    margin: "auto",
    marginTop: "20px",
    width: "300px",
    padding: "25px",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    fontSize: "16px",
  },

  dashboard: {
    display: "flex",
    minHeight: "100vh",
  },

  sidebar: {
    width: "220px",
    background: "#2d2f36",
    color: "white",
    padding: "25px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },

  sidebarTitle: {
    fontSize: "22px",
    marginBottom: "20px",
  },

  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  navLink: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
    background: "rgba(255,255,255,0.1)",
    padding: "10px",
    borderRadius: "6px",
  },

  logoutBtn: {
    background: "#ff5f5f",
    padding: "10px",
    borderRadius: "6px",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },

  main: {
    flex: 1,
    padding: "40px",
  },

  pageBox: {
    background: "#fff",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.1)",
  }
};
