import { useRef, useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import { useAuthStore } from "../../stores/useAuthStore";

import styles from "./style.module.css";

import userPic from "../../assets/mockup/user-pic.jpg";

import { Setting2, LogoutCurve, UserEdit } from "iconsax-react";

const IconButton = ({
  icon,
  label,
  onClick,
  logout,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  logout?: boolean;
}) => {
  return (
    <button
      onClick={onClick}
      className={`${styles.iconButton} ${logout ? styles.logoutButton : ""}`}
    >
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
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    const timer = setTimeout(() => {
      setOpen(false);
      setIsClosing(false);
    }, 100); // Match animation duration

    return () => clearTimeout(timer);
  }, []);

  const handleToggle = useCallback(() => {
    if (open) {
      handleClose();
    } else {
      setOpen(true);
    }
  }, [open, handleClose]);

  const handleLogout = () => {
    logout();
    handleClose();
    navigate("/login", { replace: true });
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        userPanelRef.current &&
        !userPanelRef.current.contains(event.target as Node)
      ) {
        handleClose();
      }
    };
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open, handleClose]);

  return (
    <>
      <div className={styles.userPanelContainer}>
        <button onClick={handleToggle} className={styles.btn}>
          <img src={userPic} alt="User" className={styles.userPic} />
        </button>
        <div className={styles.userInfo}>
          <span className={styles.userName}>{user?.name}</span>
          <span className={styles.userEmail}>{user?.email}</span>
        </div>
      </div>
      {open && (
        <div
          className={`${styles.modalContainer} ${isClosing ? styles.closed : styles.open}`}
          ref={userPanelRef}
        >
          <main className={styles.modalContainerMain}>
            <IconButton
              icon={<UserEdit size={24} color="var(--primary-color)" />}
              label="Perfil"
              onClick={() => {}}
            />
            <IconButton
              icon={<Setting2 size={24} color="var(--primary-color)" />}
              label="Settings"
              onClick={() => navigate("/settings")}
            />
            <IconButton
              icon={<LogoutCurve size={24} color="var(--red-color)" />}
              label="Logout"
              onClick={handleLogout}
              logout
            />
          </main>
        </div>
      )}
    </>
  );
}
