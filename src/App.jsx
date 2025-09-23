// src/App.jsx
import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Layout from "./components/layout/Layout";
import DashboardPage from "./pages/DashboardPage";
import ClientsPage from "./pages/ClientsPage";
import QuestionsPage from "./pages/QuestionsPage";
import OnlineTestsPage from "./pages/OnlineTestsPage";
import ClientTest from './pages/ClientTest';
import UserDetailsPage from "./pages/UserDetailsPage";
import ProgramsPage from "./pages/ProgramsPage";
import CategoriesPage from "./pages/CategoriesPage";
import FormsPage from "./pages/FormsPage";
import ThankYou from "./pages/ThankYou";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PublicForm from "./pages/PublicForm";
import SettingsPage from "./pages/SettingsPage";
import { authAPI } from "./services/api/auth";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Only check authentication if we're not on a public route
    const currentPath = window.location.pathname;
    const publicRoutes = ['/test/', '/forms/public/', '/thank-you', '/login', '/register'];
    
    const isPublicRoute = publicRoutes.some(route => currentPath.startsWith(route));
    
    if (isPublicRoute) {
      setIsLoading(false);
      return;
    }

    checkAuth();
  }, []);

  const checkAuth = async () => {
    if (authAPI.isAuthenticated()) {
      try {
        await authAPI.getMe();
        setIsAuthenticated(true);
      } catch (error) {
        authAPI.logout();
        setIsAuthenticated(false);
        console.error("Authentication check failed:", error);
      }
    }
    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#b98f76]"></div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* Public Routes - No authentication required */}
        <Route path="/forms/public/:formId" element={<PublicForm />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/test/:testId" element={<ClientTest />} />
        <Route path="/login" element={
          !isAuthenticated ? (
            <Login onLogin={() => setIsAuthenticated(true)} />
          ) : (
            <Navigate to="/dashboard" replace />
          )
        } />
        <Route path="/register" element={
          !isAuthenticated ? (
            <Register />
          ) : (
            <Navigate to="/dashboard" replace />
          )
        } />

        {/* Protected Routes - Require authentication */}
        <Route path="/settings" element={
          isAuthenticated ? (
            <Layout>
              <SettingsPage />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        } />

        <Route path="/programs" element={
          isAuthenticated ? (
            <Layout>
              <ProgramsPage />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        } />

        <Route path="/categories" element={
          isAuthenticated ? (
            <Layout>
              <CategoriesPage />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        } />

        <Route path="/forms" element={
          isAuthenticated ? (
            <Layout>
              <FormsPage />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        } />

        {/* Main layout route with nested routes */}
        <Route path="/*" element={
          isAuthenticated ? (
            <Layout>
              {({
                currentPage,
                setCurrentPage,
                selectedUserId,
                setSelectedUserId,
              }) => {
                switch (currentPage) {
                  case "dashboard":
                    return <DashboardPage />;
                  case "clients":
                    return (
                      <ClientsPage
                        setCurrentPage={setCurrentPage}
                        setSelectedUserId={setSelectedUserId}
                      />
                    );
                  case "questions":
                    return <QuestionsPage />;
                  case "online-tests":
                    return <OnlineTestsPage />;
                  case "programs":
                    return <ProgramsPage />;
                  case "categories":
                    return <CategoriesPage />;
                  case "userDetails":
                    return (
                      <UserDetailsPage
                        userId={selectedUserId}
                        setCurrentPage={setCurrentPage}
                      />
                    );
                  case "forms":
                    return <FormsPage />;
                  case "settings":
                    return <SettingsPage />;
                  default:
                    return <DashboardPage />;
                }
              }}
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        } />

        {/* Fallback route */}
        <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />} />
      </Routes>
    </Router>
  );
}

export default App;