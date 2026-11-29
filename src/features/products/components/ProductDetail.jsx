import cloth1 from "@/assets/images/cloth1.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import Button from "@/components/ui/Button";

const ProductDetail = () => {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 pb-12 border-b border-border">
      <div className="w-full">
        <div className="w-full p-12 bg-[#eeeeee9a] border border-border rounded-lg">
          <img src={cloth1} className="w-full h-full object-cover shadow-xl" />
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <div>
          <span className="text-caption text-primary font-bold">Áo Sơ mi</span>
          <h1 className="text-display-md font-bold">LUMI T-Shirt Jean</h1>
        </div>
        <div>
          <span>
            <FontAwesomeIcon icon={faStar} />
          </span>
          <span className="mr-4"> 4.9 (128 đánh giá)</span>
          <span className="px-3 py-1 bg-success-container rounded-xl text-green-800 text-fine-print">
            còn hàng
          </span>
        </div>
        <p className="text-display-md font-bold">6.900.000đ</p>
        <p className="text-ink-muted-80">
          Tai nghe không dây chống ồn chủ động với khung nhôm nguyên khối, đệm
          tai bọt hoạt tính êm ái và thời lượng pin lên đến 36 giờ nghe nhạc
          liên tục.
        </p>
        <div className="w-fit px-4 py-2 border border-border rounded-full flex gap-8 text-button-lg font-medium mt-4">
          <span className="hover:text-primary cursor-pointer">-</span>1
          <span className="hover:text-primary cursor-pointer">+</span>
        </div>
        <div className="mt-4 flex gap-4">
          <Button>Thêm vào giỏ hàng</Button>
          <Button className="bg-transparent text-primary border border-primary hover:bg-surface-gray">
            Mua ngay
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
