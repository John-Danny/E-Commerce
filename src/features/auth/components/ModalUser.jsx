import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import Button from "@/components/ui/Button";
import { Link } from "react-router-dom";

const ModalUser = ({ isOpenUser }) => {
  return (
    <div
      className={`absolute top-6 -right-10 w-60 md:w-80 p-4 bg-white border border-border rounded-lg ${isOpenUser ? "opacity-100" : "opacity-0"} transition-all duration-300 ease-out`}
    >
      <div className="flex text-black items-center gap-2 pb-4 border-b border-border mb-4">
        <span className="w-11 h-7 bg-surface-gray border border-border rounded-full flex items-center justify-center text-ink-muted-48">
          <FontAwesomeIcon icon={faUser} size="sm" className="w-full h-full" />
        </span>
        <p className="leading-4">
          <span className="font-bold">Bạn chưa đăng nhập</span>
          <br></br>
          <span className="text-fine-print text-ink-muted-48 leading-1.5">
            Đăng nhập để lưu giỏ hàng và thanh toán nhanh
          </span>
        </p>
      </div>
      <Button className="w-full">
        <Link to="/login">Đăng nhập</Link>
      </Button>
    </div>
  );
};

export default ModalUser;
