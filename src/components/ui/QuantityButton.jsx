const QuantityButton = ({ quantity, handleClickQuantity }) => {
  return (
    <div className="w-fit px-4 py-2 border border-border rounded-full flex gap-8 text-button-lg font-medium ">
      <span
        className="hover:text-primary cursor-pointer"
        onClick={() => {
          handleClickQuantity(-1);
        }}
      >
        -
      </span>
      {quantity}
      <span
        className="hover:text-primary cursor-pointer"
        onClick={() => {
          handleClickQuantity(1);
        }}
      >
        +
      </span>
    </div>
  );
};

export default QuantityButton;
