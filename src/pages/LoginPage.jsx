import Button from "@/components/ui/Button";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faEye,
  faEyeSlash,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

const LoginPage = () => {
  const [isHidePassword, setIsHidePassword] = useState(true);

  return (
    <div className="w-120 mx-auto px-4">
      <div className="w-full bg-canvas border border-border rounded-lg flex flex-col gap-4 p-6">
        <div className="flex flex-col">
          <span className="text-[15px] text-primary font-bold">LUMI Store</span>
          <h1 className="text-display-md font-bold">Đăng nhập</h1>
          <p className="text-ink-muted-80">Chào mừng bạn quay trở lại</p>
        </div>
        <form className="flex flex-col gap-4 pb-8 border-b border-border">
          <div>
            <label className="inline-block text-caption font-bold mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="nhap@lumistore.vn"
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

          <Button className="w-full mt-4">Đăng nhập</Button>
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
