import CartItem from "./CartItem";

export default function CartList() {
  return (
    <div className="flex flex-col border-b border-border">
      <CartItem />
      <CartItem />
    </div>
  );
}
