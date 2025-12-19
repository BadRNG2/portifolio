
import { FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";

const whatsappNumber = "5531997594945"; // digits only
const whatsappMessage = encodeURIComponent("Olá! Quero falar sobre seu portfólio.");
const whatsappHref = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

export default function ContactLinks() {
  return (
    <div className="pointer-events-none absolute bottom-4 right-6 flex flex-col items-center gap-6">
        <div className="pointer-events-auto flex flex-col items-center gap-5 text-4xl text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)]">
          <a
            href="https://www.linkedin.com/in/marcos-vinicios-cordeiro-pires-junior"
            target="_blank"
            rel="noopener noreferrer"
            className="transition duration-200 hover:scale-110 hover:text-blue-400"
          >
            <FaLinkedin />
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="transition duration-200 hover:scale-110 hover:text-green-400"
          >
            <FaWhatsapp />
          </a>

          <a
            href="mailto:marcos@badrng.net?subject=Contato%20Portfólio"
            className="transition duration-200 hover:scale-110 hover:text-amber-300"
          >
            <FaEnvelope />
          </a>
        </div>

        <div className="hidden h-64 w-[2px] self-center bg-white/90 shadow-[0_0_10px_rgba(255,255,255,0.6)] sm:block" />
      </div>
  );
}