import { Outlet, useLocation } from "react-router-dom";
import { useScrollReveal } from "@/shared/hooks/useScrollReveal";
import { Footer } from "./layout/Footer";
import { Header } from "./layout/Header";
import { MobileActionBar } from "./layout/MobileActionBar";

export default function AppLayout() {
  const { pathname } = useLocation();
  useScrollReveal([pathname]);

  return (
    <>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
