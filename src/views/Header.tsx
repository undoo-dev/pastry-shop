import { FiPhone } from "react-icons/fi";
import { VscMenu } from "react-icons/vsc";

const Header = () => {
  return (
    <div className="w-full justify-around items-center text-center flex bg-red-300 h-30">
      <span className="black-text text-2xl">
        <FiPhone />
      </span>
      <span className="fancy-text fancy-text-color text-5xl font-light">
        SAVORA
      </span>
      <span className="text-black text-2xl">
        <VscMenu />{" "}
      </span>
    </div>
  );
};

export default Header;
