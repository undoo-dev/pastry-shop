import { FaInstagram } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa6";
import { FaTiktok } from "react-icons/fa6";

const infoLinks = [
  { href: "http://localhost:5173/cookie", text: "Cookie" },
  {
    href: "http://localhost:5173/confidentialitate",
    text: "Confidentialitate",
  },
  {
    href: "http://localhost:5173/siguranta-datelor",
    text: "Siguranta Datelor",
  },
  { href: "http://localhost:5173/SRL", text: "SRL" },
  { href: "http://localhost:5173/locatii", text: "Locatii" },
];
const legalLinks = [
  {
    href: "http://localhost:5173/termeni-si-conditii",
    text: "Termeni si condtii",
  },
  {
    href: "http://localhost:5173/politica-de-livrare",
    text: "Politica de livrre",
  },
  {
    href: "http://localhost:5173/politica-de-retur",
    text: "Politica de retur",
  },
  {
    href: "http://localhost:5173/formular-de-retur",
    text: "Formular de retur",
  },
];

const externalLinks = [
  {
    src: "./assets/anpc.png",
    href: "https://reclamatiisal.anpc.ro/",
    alt: "anpc",
  },
  {
    src: "./assets/litigii.png",
    href: "https://consumer-redress.ec.europa.eu/index_en",
    alt: "litigii",
  },

  {
    src: "./assets/visa.png",
    alt: "visa",
  },
];

const Footer = () => {
  return (
    <div className="border-t border-black">
      <div className="urbanist text-[16px] p-16 flex gap-10 justify-center">
        {/* contact */}
        <section className="flex flex-col gap-2">
          <h5 className="font-semibold mb-4">Contact</h5>
          <span className="text-[#54595f]">
            Strada 9 Mai 905200 Cernavodă, România
          </span>
          <span className="text-[#54595f]">contact@savora.ro</span>
          <span className="text-[#54595f]">0749 529 417</span>
        </section>

        {/* info */}
        <section className="flex flex-col gap-2">
          <h5 className="font-semibold mb-4">Informatii</h5>
          {infoLinks.map((link) => (
            <a
              className="text-[#8a8385] hover:text-black transition-all duration-300"
              href={link.href}
              key={link.href}
            >
              {link.text}
            </a>
          ))}
        </section>

        {/* legal */}
        <section className="flex flex-col gap-2">
          <h5 className="font-semibold mb-4">Legal</h5>
          {legalLinks.map((link) => (
            <a
              className="text-[#8a8385] hover:text-black transition-all duration-300"
              href={link.href}
              key={link.href}
            >
              {link.text}
            </a>
          ))}
        </section>

        {/* external links */}
        <section className="flex flex-col gap-2">
          {externalLinks.map((link) =>
            link.href ? (
              <a
                href={link.href}
                target="_blank"
                key={link.alt}
                rel="noopener noreferrer"
                className="inline-block"
              >
                <img src={link.src} alt={link.alt} className="w-50" />
              </a>
            ) : (
              <img src={link.src} alt={link.alt} className="w-50" />
            ),
          )}
        </section>

        {/* follow */}
        <section>
          <h5 className="font-semibold mb-4">Urmareste-ne</h5>
          <div className="flex gap-4 text-[16px] ">
            <a
              href="https://www.instagram.com/cofetaria.savora"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <FaInstagram
                size={30}
                className="text-[#8a8385] hover:text-black transition-all duration-300"
              />
            </a>
            <a
              href="https://www.facebook.com/people/Cofetaria-Savora/100084825188186/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <FaFacebook
                size={30}
                className="text-[#8a8385] hover:text-black transition-all duration-300"
              />
            </a>
            <a
              href="https://www.tiktok.com/@cofetaria.savora"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <FaTiktok
                size={30}
                className="text-[#8a8385] hover:text-black transition-all duration-300"
              />
            </a>
          </div>
        </section>
      </div>

      {/* additional info */}
      <section className="bg-[#393435] text-center p-2.5">
        <p className="text-[16px] urbanist text-[#e5e4e2]">
          Savora - C.U.I. 47071342 - All Rights Reserved 2026 - Designed by
          <span className="fancy-text-color"> formr agency </span> and
          Manufactured by{" "}
          <a
            href="https://www.luchian.dev/"
            className="fancy-text-color"
            target="_blank"
            rel="noopener noreferrer"
          >
            luchian.dev
          </a>
        </p>
      </section>
    </div>
  );
};

export default Footer;
