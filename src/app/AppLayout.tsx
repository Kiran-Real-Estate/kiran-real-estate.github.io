import { Outlet } from "react-router-dom";
import { Footer } from "./layout/Footer";
import { Header } from "./layout/Header";
import { MobileActionBar } from "./layout/MobileActionBar";

export default function AppLayout() {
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
