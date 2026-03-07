import { useAuthStore } from "../../stores/useAuthStore";

import style from "./style.module.css";

import SlideInEffect from "../../animations/slide-in/SlideInEffect";

import Loader from "../../components/loader/Loader";
import UserPanel from "../../components/user-panel/UserPanel";

export default function DashboardPage() {
  // Use a single shallow-compared selector to avoid two separate subscriptions
  // that would each trigger independent re-renders on every store change.
  const isLoading = useAuthStore((state) => state.isLoading);

  if (isLoading) {
    return (
      <Loader overlayOpacity={1} message="Carregando dashboard..." />
    )
  };

  return (
    <div className={style.content}>
      <SlideInEffect duration={0.5}>
        <header className={style.header}></header>
        <main className={style.main}></main>
        <footer>
          <UserPanel />
        </footer>
      </SlideInEffect>
    </div>
  );
}
