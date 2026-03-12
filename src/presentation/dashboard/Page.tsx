import { useAuthStore } from "../../stores/useAuthStore";

import style from "./style.module.css";

import SlideInEffect from "../../animations/slide-in/SlideInEffect";

import Loader from "../../components/loader/Loader";

export default function DashboardPage() {
  const isLoading = useAuthStore((state) => state.isLoading);

  if (isLoading) {
    return <Loader overlayOpacity={1} message="Carregando dashboard..." />;
  }

  return (
    <div className={style.content}>
      <SlideInEffect duration={0.5}>
        <header className={style.header}></header>
        <main className={style.main}></main>
      </SlideInEffect>
    </div>
  );
}
