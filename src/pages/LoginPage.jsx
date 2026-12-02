import Button from "@/components/ui/Button";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faEye,
  faEyeSlash,
  faExclamation,
} from "@fortawesome/free-solid-svg-icons";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

const loginSchema = z.object({
  username: z.string().trim().min(1, "Vui lòng nhập tên đăng nhập"),
  password: z.string().min(1, "Mật khẩu không được để trống"),
});

const LoginPage = () => {
  const { sessionExpired, isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [isHidePassword, setIsHidePassword] = useState(true);
  const [serverError, setServerError] = useState("");

  const from = location.state?.from?.pathname || "";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const onSubmit = async (data) => {
    setServerError("");
    try {
      await login(data);
      navigate(from, { replace: true });
    } catch (error) {
      if (error.response?.status === 401) {
        setServerError("Tên đăng nhập hoặc mật khẩu không chính xác");
      } else {
        setServerError("Không thể kết nối máy chủ");
      }
    }
  };
  return (
    <div className="w-120 mx-auto px-4">
      <div className="w-full bg-canvas border border-border rounded-lg flex flex-col gap-4 p-6">
        <div className="flex flex-col">
          <span className="text-[15px] text-primary font-bold">LUMI Store</span>
          <h1 className="text-display-md font-bold">Đăng nhập</h1>
          <p className="text-ink-muted-80">Chào mừng bạn quay trở lại</p>
        </div>
        {serverError && (
          <div className="w-full px-4 py-4 bg-error-container border border-[#ff606062] rounded-xl text-error text-caption flex gap-2">
            <span className="px-0.5 border border-error rounded-full text-fine-print">
              <FontAwesomeIcon icon={faExclamation} />
            </span>
            <p>{serverError}</p>
          </div>
        )}

        {sessionExpired && !serverError && (
          <div className="w-full px-4 py-4 bg-error-container border border-[#ff606062] rounded-xl text-error text-caption flex gap-2">
            <span className="px-0.5 border border-error rounded-full text-fine-print">
              <FontAwesomeIcon icon={faExclamation} />
            </span>
            <p>
              Phiên đăng nhập đã hết hạn. Vui lòng đăngn nhập lại để tiếp tục
            </p>
          </div>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4 pb-8 border-b border-border"
        >
          <div>
            <label className="inline-block text-caption font-bold mb-1">
              Username
            </label>
            <input
              type="text"
              {...register("username")}
              placeholder="JohnDanny"
              className="px-4 py-2 w-full border border-border rounded-md text-base focus:outline-primary"
              required
            />
          </div>

          <div>
            <label className="inline-block text-caption font-bold mb-1">
              Mật khẩu
            </label>
            <div className="relative">
              <input
                type={isHidePassword ? "password" : "text"}
                {...register("password")}
                placeholder="Nhập mật khẩu"
                className="px-4 py-2 w-full border border-border rounded-md text-base focus:outline-primary"
                required
              />
              <span
                className="text-ink-muted-48 absolute top-1/2 transform -translate-y-1/2 right-3 z-100"
                onClick={() => {
                  setIsHidePassword(!isHidePassword);
                }}
              >
                <FontAwesomeIcon
                  icon={isHidePassword ? faEye : faEyeSlash}
                  className={`cursor-pointer`}
                />
              </span>
            </div>
          </div>

          <Button className="w-full mt-4">
            {isSubmitting ? "Đang đăng nhập...." : "Đăng nhập"}
          </Button>
        </form>
        <div className="w-full text-caption">
          <p className="text-center mb-4">
            Chưa có tài khoản?{" "}
            <span className="text-primary font-bold hover:underline">
              <Link>Đăng ký</Link>
            </span>
          </p>
          <span className="inline-block w-full text-center">
            <Link to="/" className="text-ink-muted-48 hover:text-primary">
              <FontAwesomeIcon icon={faArrowLeft} className="mr-1" />
              Quay lại trang chủ
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
