import { z } from "zod";
import { useState } from "react";
import { Navigate } from "react-router-dom";

import CredentialForm from "../../components/credential-form/CredentialForm";
import SlideInEffect from "../../animations/slide-in/SlideInEffect";

import style from "./style.module.css";

import type { LoginCredentials } from "../../schemas/authSchemas";
import { LoginCredentialsSchema } from "../../schemas/authSchemas";

import { useAuthStore } from "../../stores/useAuthStore";

import Loader from "../../components/loader/Loader";

export default function LoginPage() {
  const { login, isAuthenticated, showToast, error } = useAuthStore();
  const isHydrated = useAuthStore((state) => state.isHydrated);

  const [validating, setValidating] = useState(false);
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: "",
    password: "",
  });

  const handleLogin = async () => {
    setValidating(true);
    try {
      LoginCredentialsSchema.parse(credentials);
      await login({
        email: credentials.email,
        password: credentials.password,
      })
        .then(() => {
          showToast(`Bem vindo de volta!`, "success");
        })
        .catch((error) => {
          showToast(
            error instanceof Error ? error.message : "Falha no login.",
            "error",
          );
        })
        .finally(() => {
          setValidating(false);
        });
    } catch (error) {
      if (error instanceof z.ZodError) {
        showToast(
          error.issues.map((issue) => issue.message).join(", "),
          "error",
        );
        setValidating(false);
        return;
      }
      showToast("Tivemos um problema inesperado.", "error");
      setValidating(false);
    }
  };

  if (!isHydrated) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader size={100} message="Verificando autenticação..." />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <SlideInEffect duration={0.5}>
      <>
        <div className={style.container}>
          {error && <div className={style.error}>{error}</div>}
          <form
            className={style.main}
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin();
            }}
          >
            <span className={style.subtitle}>Informe suas credenciais</span>
            <CredentialForm
              id="email"
              type="text"
              label="Email"
              value={credentials.email}
              autoFocus
              onChange={(value) =>
                setCredentials({ ...credentials, email: value })
              }
            />
            <CredentialForm
              id="password"
              type="password"
              label="Senha"
              value={credentials.password}
              onChange={(value) =>
                setCredentials({ ...credentials, password: value })
              }
            />
            <button type="submit" className={style.btn} disabled={validating}>
              Entrar
            </button>
            <span className={style.support}>
              Em caso de dúvidas, contate o suporte.
            </span>
          </form>
        </div>
      </>
    </SlideInEffect>
  );
}
