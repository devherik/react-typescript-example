import { useRef, useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import { useAuthStore } from "../../stores/useAuthStore";

import styles from "./style.module.css";

import GhostButton from "../buttons/GhostButton";

import userPic from "../../assets/mockup/user-pic.jpg";

const TextInfo = ({ label }: { label: string }) => (
  <span
    style={{
      color: "var(--primary-color)",
      fontSize: "0.8rem",
      fontFamily: "var(--secondary-font)",
    }}
  >
    {label}
  </span>
);

const UserButton = ({ onClick }: { onClick: () => void }) => (
  <button
    onClick={onClick}
    className={styles.btn}
  >
    <img src={userPic} alt="User" className={styles.userPic} />
  </button>
);

export default function UserPanel() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const navigate = useNavigate();

  const userPanelRef = useRef<HTMLDivElement>(null);

  const [open, setOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const closeUserPanel = useCallback(() => {
    setIsClosing(true);
    const timer = setTimeout(() => {
      setIsVisible(false);
      setIsClosing(false);
      setOpen(false);
    }, 300); // Match animation duration

    return () => clearTimeout(timer);
  }, []);

  const toggleUserPanel = useCallback(() => {
    if (open) {
      setIsVisible(true);
      setIsClosing(false);
    } else {
      closeUserPanel();
    }
  }, [open, closeUserPanel]);

  const handlelogout = () => {
    logout();
    closeUserPanel();
    navigate("/login", { replace: true });
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    toggleUserPanel();
  }, [open, toggleUserPanel]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        userPanelRef.current &&
        !userPanelRef.current.contains(event.target as Node)
      ) {
        closeUserPanel();
      }
    };
    if (isVisible) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isVisible, userPanelRef, closeUserPanel]);

  return (
    <>
      <UserButton onClick={() => setOpen(true)} />
      {isVisible && (
        <div className={`${styles.offCanvasOverlay} ${open ? styles.open : ""}`}>
          <div
            className={`${styles.offCanvasPainel} ${open && styles.open} ${isClosing ? styles.closed : ""
              }`}
            ref={userPanelRef}
          >
            <header className={styles.offCanvasHeader}>
              <div className={styles.offCanvasHeaderTop}>
                <span>
                  {user?.name ? `Olá, ${user.name}` : "Olá, Usuário"}
                </span>
                <GhostButton label="Sair" onClick={handlelogout} />
              </div>
              <div className={styles.offCanvasHeaderBottom}>
                <TextInfo
                  label={user ? `Id: ${user.id}` : "Id: N/A"}
                />
                <TextInfo
                  label={
                    user ? `E-mail: ${user.email}` : "E-mail: N/A"
                  }
                />
              </div>
            </header>
            <main className={styles.offCanvasContent}></main>
          </div>
        </div>
      )}
    </>
  );
}
