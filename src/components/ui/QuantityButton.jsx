const QuantityButton = () => {
  return (
    <div className="w-fit px-4 py-2 border border-border rounded-full flex gap-8 text-button-lg font-medium ">
      <span className="hover:text-primary cursor-pointer">-</span>1
      <span className="hover:text-primary cursor-pointer">+</span>
    </div>
  );
};

export default QuantityButton;
