import jacket from "@/assets/images/jacket.jpg";
import QuantityButton from "@/components/ui/QuantityButton";

export default function CartItem() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 py-6 border-t border-border">
      <div className="flex items-center gap-4">
        <div className="w-25 p-2 bg-surface-gray rounded-sm">
          <img
            src={jacket}
            alt=""
            className="w-full h-full object-cover shadow-lg"
          />
        </div>

        <p className="font-bold">
          Fashion Leather Jacket <br></br>
          <span className="text-caption font-normal text-ink-muted-48">
            Đơn giá: 5.100.000đ
          </span>
        </p>
      </div>

      <div className="flex flex-col justify-center items-center gap-2 md:flex-row">
        <QuantityButton />
        <button className="text-caption text-ink-muted-48 cursor-pointer hover:text-red-500">
          Xóa
        </button>
      </div>
    </div>
  );
}
