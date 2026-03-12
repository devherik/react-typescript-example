import { Outlet } from "react-router-dom";

import UserPanel from "../user-panel/UserPanel";
import styles from "./style.module.css";

import logoImg from "../../assets/logos/logo.png";

export default function AppLayout() {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <img src={logoImg} alt="Logo" className={styles.logo} />
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <UserPanel />
      </footer>
    </div>
  );
}
