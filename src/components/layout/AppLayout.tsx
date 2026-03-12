import { Outlet } from "react-router-dom";
import UserPanel from "../user-panel/UserPanel";
import styles from "./style.module.css";

export default function AppLayout() {
  return (
    <div className={styles.layout}>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <UserPanel />
      </footer>
    </div>
  );
}
