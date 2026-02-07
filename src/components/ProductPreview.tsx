type ProductPreviewProps = {
  productName: string;
  price: string;
  servingWeight: string;
};

const ProductPreview = ({
  productName,
  servingWeight,
  price,
}: ProductPreviewProps) => {
  return (
    <div className="flex flex-col">
      <img
        alt="product-presenter"
        src="./assets/slideshow/sw6.png"
        className="rounded-tl-[50px] rounded-tr-[50px] rounded-bl-0 rounded-br-[50px] w-70 h-80"
      />
      <div className="flex flex-col text-start urbanist">
        <span className="text-[17.6px] black-text">{productName}</span>
        <p className="flex">
          <span className="mr-5 text-[16px] black-text">{price} lei </span>
          {servingWeight !== "whole" ? (
            <span className="text-[14px] gray-text"> /{servingWeight} </span>
          ) : null}
        </p>
      </div>
    </div>
  );
};

export default ProductPreview;

// de redefinit dimensiunile pentru preview si pentru slideshow
