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
    <SlideInEffect duration={0.5}>
      <main className={style.main}>Dashboard</main>
    </SlideInEffect>
  );
}
