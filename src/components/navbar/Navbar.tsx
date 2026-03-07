import { useLocation } from "react-router-dom";

import UserPanel from "../user-panel/UserPanel";
import styles from "./style.module.css";

import { Home, Setting2 } from "iconsax-reactjs";

const IconButton = ({
	icon,
	path,
	isActive
}: {
	icon: React.ReactNode,
	path: string,
	isActive?: boolean
}) => {
	return (
		<a href={path} className={isActive ? styles.active : ""}>
			{icon}
		</a>
	)
}

export default function Navbar() {
	const location = useLocation();
	return (
		<nav className={styles.navbar}>
			<header className={styles.header}>
				<div className={styles.logo}>
					<img src="/logo.png" alt="Logo" />
				</div>
				<div className={styles.divider} />
				<div className={styles.menu}>
					<IconButton icon={<Home size={24} color="var(--accent-color)" />} path="/dashboard" isActive={location.pathname === "/dashboard"} />
				</div>
			</header>
			<footer className={styles.footer}>
				<UserPanel />
				<IconButton icon={<Setting2 size={24} color="var(--accent-color)" />} path="/settings" isActive={location.pathname === "/settings"} />
			</footer>
		</nav>
	);
}