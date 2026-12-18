import { Route, Routes } from "react-router-dom";
import { LandingPage, NotFoundPage } from "@/features/landing";
import AppLayout from "./AppLayout";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
