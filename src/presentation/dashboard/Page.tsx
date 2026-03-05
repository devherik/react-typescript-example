import { useShallow } from "zustand/react/shallow";

import { useAuthStore } from "../../stores/useAuthStore";

import style from "./style.module.css";

import logo from "../../assets/logos/logo.png";

import SlideInEffect from "../../animations/slide-in/SlideInEffect";

import PageTitle from "../../components/page-title/PageTitle";
import Loader from "../../components/loader/Loader";
import UserPanel from "../../components/user-panel/UserPanel";

export default function DashboardPage() {
  // Use a single shallow-compared selector to avoid two separate subscriptions
  // that would each trigger independent re-renders on every store change.
  const { user } = useAuthStore(
    useShallow((state) => ({ user: state.user })),
  );
  const isLoading = useAuthStore((state) => state.isLoading);

  if (isLoading) {
    return (
      <Loader overlayOpacity={1} message="Carregando dashboard..." />
    )
  };

  return (
    <div className={style.content}>
      <SlideInEffect duration={0.5}>
        <header className={style.header}>
          <div className={style.headerTop}>
            <img className={style.logo} src={logo} alt="Logo" />
            <PageTitle title="" subtitle={`Olá, ${user?.name}.`} />
          </div>
          <UserPanel />
        </header>
        <main className={style.main}></main>
      </SlideInEffect>
    </div>
  );
}
