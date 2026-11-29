import { Outlet, useLocation } from "react-router-dom";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { useEffect } from "react";

export default function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      {/* Navbar */}
      <Navbar />
      <main className="">
        <Outlet />
      </main>
      <Footer />
      {/* Footer */}
    </div>
  );
}
