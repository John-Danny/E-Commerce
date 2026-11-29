import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import { Outlet } from "react-router-dom";

const PaymentLayout = () => {
  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Navbar />

      <Outlet />

      <Footer />
    </div>
  );
};

export default PaymentLayout;
