const Main = () => {
  return (
    <div>
      <div className="w-full flex-col justify-between ">
        <p className="w-1/2 fancy-text text-2xl font-extralight mb-2">
          Produse realizate zilnic, 100% din ingrediente naturale
        </p>
        <p className="urbanist gray-text text-lg font-extralight">
          SAVORA este o cofetărie premium care produce pentru Cernavodă și
          Medgidia produse de calitate superioară, create pentru cei care
          apreciază gustul autentic.
        </p>
      </div>

      {/* button section */}
      <div className="flex w-1/2 justify-between items-center urbanist">
        <button className="rounded-4xl bg-[#a28231] px-6 py-3 text-white hover:bg-black cursor-pointer duration-300">
          Comanda
        </button>
        <p className="flex text-xl items-center justify-center text-center hover:text-[#a28231] duration-300 cursor-pointer">
          <span>Descopera produse</span>
          <span className="ml-2 font-bold">{">"}</span>
        </p>
      </div>
    </div>
  );
};

export default Main;
