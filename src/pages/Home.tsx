import Catalogue from "../views/Home/Catalogue";
import FAQ from "../views/Home/FAQ";
import Main from "../views/Home/Main";
import Reviews from "../views/Home/Reviews";
import Story from "../views/Home/Story";
import Values from "../views/Home/Values";

const Home = () => {
  return (
    <main className="w-full flex-col justify-center items-center px-30">
      <Main />
      <Catalogue />
      <Story />
      <Values />
      <Reviews />
      <FAQ />
    </main>
  );
};

export default Home;
