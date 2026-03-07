import { useRef, useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import { useAuthStore } from "../../stores/useAuthStore";

import styles from "./style.module.css";

import userPic from "../../assets/mockup/user-pic.jpg";

import { Setting2, I24Support, LogoutCurve, UserEdit } from "iconsax-react";

const IconButton = ({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) => {
  return (
    <button onClick={onClick} className={styles.iconButton}>
      {icon}
      <span>{label}</span>
    </button>
  );
};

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
    }, 100); // Match animation duration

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
      <div className={styles.userPanelContainer}>
        <button onClick={() => setOpen(true)} className={styles.btn}>
          <img src={userPic} alt="User" className={styles.userPic} />
        </button>
        <div className={styles.userInfo}>
          <span className={styles.userName}>{user?.name}</span>
          <span className={styles.userEmail}>{user?.email}</span>
        </div>
      </div>
      {isVisible && (
        <div
          className={`${styles.modalContainer} ${open && styles.open} ${
            isClosing ? styles.closed : ""
          }`}
          ref={userPanelRef}
        >
          <main className={styles.modalContainerMain}>
            <IconButton
              icon={<UserEdit size={24} color="var(--accent-color)" />}
              label="Editar Perfil"
              onClick={() => {}}
            />
            <IconButton
              icon={<Setting2 size={24} color="var(--accent-color)" />}
              label="Configurações"
              onClick={() => {}}
            />
            <IconButton
              icon={<I24Support size={24} color="var(--accent-color)" />}
              label="Suporte"
              onClick={() => {}}
            />
            <IconButton
              icon={<LogoutCurve size={24} color="var(--accent-color)" />}
              label="Sair"
              onClick={handlelogout}
            />
          </main>
        </div>
      )}
    </>
  );
}
