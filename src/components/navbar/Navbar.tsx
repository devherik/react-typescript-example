import UserPanel from "../user-panel/UserPanel";
import styles from "./style.module.css";

import { Home, Setting2 } from "iconsax-reactjs";

const IconButton = ({ icon, path }: { icon: React.ReactNode, path: string }) => {
    return (
        <a href={path}>
            {icon}
        </a>
    )
}

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <header>
                <div className={styles.logo}>
                    <img src="/logo.png" alt="Logo" />
                </div>
                <div className={styles.menu}>
                    <IconButton icon={<Home size={24} color="var(--accent-color)" />} path="/" />
                </div>
            </header>
            <footer className={styles.footer}>
                <UserPanel />
                <IconButton icon={<Setting2 size={24} color="var(--accent-color)" />} path="/settings" />
            </footer>
        </nav>
    );
}