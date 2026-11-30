import MainLayout from "@/layouts/MainLayout";
import HomePage from "@/pages/HomePage";
import ProductPage from "@/pages/ProductPage";
import ProductDetailPage from "@/pages/ProductDetailPage";
import CartPage from "@/pages/CartPage";
import { createBrowserRouter } from "react-router-dom";
import LoginPage from "@/pages/LoginPage";
import AuthLayout from "@/layouts/AuthLayout";
import PaymentLayout from "@/layouts/PaymentLayout";
import PaymentPage from "@/pages/PaymentPage";
import ProtectedRoute from "@/components/common/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "products",
        element: <ProductPage />,
      },
      {
        path: "products/:id",
        element: <ProductDetailPage />,
      },
      {
        path: "cart",
        element: <CartPage />,
      },
    ],
  },

  {
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: <LoginPage />,
      },
    ],
  },

  {
    // element: <ProtectedRoute />,
    // children: [
    //   {
    element: <PaymentLayout />,
    children: [
      {
        path: "payment",
        element: <PaymentPage />,
      },
    ],
    //   },
    // ],
  },
]);
