import QuantityButton from "@/components/ui/QuantityButton";
import { useCart } from "@/contexts/CartContext";

export default function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCart();

  const handleClickQuantity = (amount) => {
    updateQuantity(item.id, item.quantity + amount);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 py-6 border-t border-border">
      <div className="flex items-center gap-4">
        <div className="w-25 p-2 bg-surface-gray rounded-sm">
          <img
            src={item.image}
            alt=""
            className="w-full h-full object-cover shadow-lg"
          />
        </div>

        <p className="font-bold">
          {item.title} <br></br>
          <span className="text-caption font-normal text-ink-muted-48">
            Đơn giá: {item.price}$
          </span>
        </p>
      </div>

      <div className="flex flex-col justify-center items-center gap-2 md:flex-row">
        <QuantityButton
          quantity={item.quantity}
          handleClickQuantity={handleClickQuantity}
        />
        <button
          onClick={() => {
            removeItem(item.id);
          }}
          className="text-caption text-ink-muted-48 cursor-pointer hover:text-red-500"
        >
          Xóa
        </button>
      </div>
    </div>
  );
}
