import { Outlet } from "react-router-dom";

import UserPanel from "../user-panel/UserPanel";
import styles from "./style.module.css";

import logoImg from "../../assets/logos/logo.png";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.headerTop}>
        <img src={logoImg} alt="Logo" className={styles.logo} />
      </div>
    </header>
  );
};

export default function AppLayout() {
  return (
    <div className={styles.layout}>
      <nav className={styles.nav}>
        <Header />
        <div className={styles.navActions}></div>
      </nav>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer>
        <UserPanel />
      </footer>
    </div>
  );
}
