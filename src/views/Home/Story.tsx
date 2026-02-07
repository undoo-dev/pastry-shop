import { MdArrowOutward } from "react-icons/md";

const Story = () => {
  return (
    <div className="my-40">
      {/* section 1 */}
      <section className="h-screen w-full flex mb-40">
        {/* story */}
        <div className="flex flex-col text-start justify-start items-start w-1/3 pr-20">
          <h3 className="fancy-text text-[32px] mb-8">Povestea noastra</h3>
          <span className="urbanist gray-text text-[17.6px] mb-4">
            SAVORA a luat naștere într-un mic atelier de cofetărie prin
            combinarea datinilor cu modernul autohton pentru a crea rețete
            autentice. Întemeiat de doamna Lili Călin și fiul dânsei, Gino,
            SAVORA este un pod între generații ce creionează într-un mod
            sustenabil, cofetăria tradițională românească.
          </span>
          <span className="urbanist gray-text text-[17.6px] mb-4">
            Așa se scrie povestea SAVORA, o aventură dulce care începe cu un duo
            mamă-fiu și se transformă într-un vis împlinit, în care fiecare
            prăjitură este o invitație de a savura viața cu toate simțurile.
          </span>
        </div>
        {/* graphics */}
        <img src="./assets/story.png" alt="story" />

        {/* links */}
        <div className="flex flex-col space-y-2 pl-10 justify-end">
          {/* link */}
          <p className="flex justify-start items-center text-[36px]">
            <MdArrowOutward className="text-[#8a8385] font-bold" />
            <a
              href="http://localhost:5173/cakes"
              className="urbanist text-[#8a8385] hover:text-black  transition-all duration-300 cursor-text"
            >
              Prajituri
            </a>
          </p>
          <p className="flex justify-start items-center text-[36px]">
            <MdArrowOutward className="gray-text font-seminbold" />
            <a
              href="http://localhost:5173/birthday-cakes"
              className="urbanist text-[#8a8385] hover:text-black  transition-all duration-300 cursor-text"
            >
              Torturi
            </a>
          </p>
          <p className="flex justify-start items-center text-[36px]">
            <MdArrowOutward className="gray-text font-seminbold" />
            <a
              href="http://localhost:5173/events"
              className="urbanist text-[#8a8385] hover:text-black  transition-all duration-300 cursor-text"
            >
              Evenimente
            </a>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Story;
