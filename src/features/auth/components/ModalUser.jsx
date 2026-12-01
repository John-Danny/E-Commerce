import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faArrowRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";
import Button from "@/components/ui/Button";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const ModalUser = ({ isOpenUser }) => {
  const { user, isAuthenticated, logout } = useAuth();
  console.log("a".toUpperCase());
  return (
    <div
      className={`absolute top-6 -right-10 w-60 md:w-80 p-4 bg-white border border-border rounded-lg ${isOpenUser ? "opacity-100" : "hidden"} transition-all duration-300 ease-out`}
    >
      <div className="flex text-black items-center gap-2 pb-4 border-b border-border mb-4">
        <span
          className={`w-11 h-11 bg-surface-gray border border-border rounded-full flex items-center justify-center text-ink-muted-48 ${isAuthenticated ? "bg-primary-focus! text-canvas!" : ""}`}
        >
          {isAuthenticated ? (
            <span>{user?.username.charAt(0).toUpperCase()}</span>
          ) : (
            <FontAwesomeIcon
              icon={faUser}
              size="sm"
              className="w-full h-full"
            />
          )}
        </span>
        {isAuthenticated ? (
          <p className="leading-4">
            <span className="font-bold">{user.username}</span>
          </p>
        ) : (
          <p className="leading-4">
            <span className="font-bold">Bạn chưa đăng nhập</span>
            <br></br>
            <span className="text-fine-print text-ink-muted-48 leading-1.5">
              Đăng nhập để lưu giỏ hàng và thanh toán nhanh
            </span>
          </p>
        )}
      </div>
      {isAuthenticated ? (
        <Button
          onClick={logout}
          className="w-full bg-surface-gray border border-border text-red-500 hover:bg-white!"
        >
          <span className="mr-1">
            <FontAwesomeIcon icon={faArrowRightFromBracket} />
          </span>
          Đăng xuất
        </Button>
      ) : (
        <Button className="w-full">
          <Link to="/login" className="inline-block w-full h-full">
            Đăng nhập
          </Link>
        </Button>
      )}
    </div>
  );
};

export default ModalUser;
