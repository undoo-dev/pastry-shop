import ProductPreview from "../../components/ProductPreview";
import SlideShow from "../../components/SlideShow";

const Catalogue = () => {
  return (
    <div>
      {/* text section */}
      <section className="w-full flex flex-col justify-center items-center text-center">
        <h3 className="text-[32px] black-text fancy-text">Catalog Produse</h3>
        <span className="gray-text urbanist">
          Fiecare produs al nostru este făcut după o rețetă dată din generație
          în generație la care se adaugă o lingură de dragoste și alte câteva
          dulci ingrediente secrete: creativitate, autenticitate și tradiție.
        </span>
      </section>

      {/* image section */}
      <section className="w-full h-screen flex justify-center items-center">
        <div className="w-2/3 h-full grid grid-cols-2 p-4">
          <ProductPreview
            productName="Tort 1"
            servingWeight="buc"
            price="90,00"
          />
          <ProductPreview
            productName="Tort 2"
            servingWeight="kg"
            price="80,00"
          />
          <ProductPreview
            productName="Tort 3"
            servingWeight="buc - 150g"
            price="7,50"
          />
          <ProductPreview
            productName="Tort 4"
            servingWeight="whole"
            price="50,00"
          />
        </div>
        <SlideShow />
      </section>
    </div>
  );
};

export default Catalogue;
