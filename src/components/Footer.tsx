export default function Footer() {
  return (
    <>
      {/* Botão Flutuante do WhatsApp */}
      <a
        href="https://wa.me/554598319381"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-amber-400 hover:bg-green-600 transition p-3 rounded-full shadow-lg flex items-center justify-center sm:p-4"
        aria-label="Fale no WhatsApp"
      >
        <img
          src="/icons/whatsapp.svg"
          alt="WhatsApp"
          className="w-6 h-6 sm:w-7 sm:h-7"
        />
      </a>

      {/* Rodapé */}
      <footer
        className="text-white py-10 px-6"
        style={{
          background: "linear-gradient(135deg, #000000, #2c2c2c, #000000)",
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 md:gap-4 text-center md:text-left">
          {/* Contato */}
          <div className="flex flex-col gap-2">
            <p className="text-md font-semibold">Gilberto</p>
            <p className="text-md">Contato: (45) 9 9831-9381</p>
            <p className="text-md">E-mail: zeromortes@hotmail.com</p>
          </div>

          {/* Direitos autorais */}
          <p className="text-xs order-3 md:order-none">
            &copy; {new Date().getFullYear()} ZeroMortes. Todos os direitos
            reservados.
          </p>

          {/* Redes sociais */}
          <div className="flex flex-col gap-3">
            <a
              href="#"
              className="flex items-center gap-2 hover:text-amber-400 transition"
            >
              <img
                src="/icons/instagram.svg"
                alt="Instagram"
                className="h-5 w-5"
              />
              <span className="text-md">Instagram</span>
            </a>

            <a
              href="#"
              className="flex items-center gap-2 hover:text-amber-400 transition"
            >
              <img
                src="/icons/linkedin.svg"
                alt="LinkedIn"
                className="h-5 w-5"
              />
              <span className="text-md">LinkedIn</span>
            </a>

            <a
              href="https://wa.me/554598319381"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-amber-400 transition"
            >
              <img
                src="/icons/whatsapp.svg"
                alt="WhatsApp"
                className="h-5 w-5"
              />
              <span className="text-md">Contato</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
