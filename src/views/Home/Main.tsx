import SlideShow from "../../components/SlideShow";

const Main = () => {
  return (
    <div className="w-full flex justify-center h-screen">
      {/* text and buttons section */}
      <div className="w-1/2 flex flex-col justify-center items-start">
        {/* text section */}
        <div className="flex-col justify-between mb-10">
          <p className="w-full fancy-text text-2xl font-extralight mb-2">
            Produse realizate zilnic, 100% din ingrediente naturale
          </p>
          <p className="urbanist gray-text text-lg font-extralight">
            SAVORA este o cofetărie premium care produce pentru Cernavodă și
            Medgidia produse de calitate superioară, create pentru cei care
            apreciază gustul autentic.
          </p>
        </div>

        {/* button section */}
        <div className="flex w-2/3 justify-start items-center urbanist ">
          <button className="rounded-4xl bg-[#a28231] px-6 py-3 text-white hover:bg-black cursor-pointer duration-300 mr-10">
            Comanda
          </button>
          <p className="flex text-xl items-center justify-center text-center hover:text-[#a28231] duration-300 cursor-pointer">
            <span>Descopera produse</span>
            <span className="ml-2 font-bold">{">"}</span>
          </p>
        </div>
      </div>

      <SlideShow />
    </div>
  );
};

export default Main;
