import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-surface-gray flex items-center">
      <Outlet />
    </div>
  );
}
