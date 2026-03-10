import "./App.css";

import { Suspense, useEffect, useRef, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { useAuthStore } from "./stores/useAuthStore";
import { useAppStore } from "./stores/useAppStore";

import LoginPage from "./presentation/login/Page";
import DashboardPage from "./presentation/dashboard/Page";
import Loader from "./components/loader/Loader";

// Lazy load Pages to optimize initial load time, as it's not needed immediately on app start
const SettingsPage = lazy(() => import("./presentation/settings/Page"));

import ProtectedRoute from "./components/protected-route/ProtectedRoute";
import Toast from "./components/toast/Toast";

function App() {
  const hasHydrated = useRef(false);

  useEffect(() => {
    if (hasHydrated.current) return;
    hasHydrated.current = true;

    useAuthStore.getState().hydrate();
    useAppStore.getState().initTheme();
  }, []);

  return (
    <div className="app-content">
      <BrowserRouter>
        <Suspense
          fallback={
            <Loader overlayOpacity={1} message="Carregando página..." />
          }
        >
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <SettingsPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
      <Toast />
    </div>
  );
}

export default App;
