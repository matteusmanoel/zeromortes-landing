"use client";

import AnimatedSection from "@/ui/AnimatedSectionProps ";
import { useState } from "react";

export default function ContributeSection() {
  const [pixCopied, setPixCopied] = useState(false);
  const [bankCopied, setBankCopied] = useState(false);

  const pixKey = "45 99831-9381";
  const bankInfo = `Banco do Brasil
  Agência: 0001
  Conta: 12345-6
  Titular: Gilberto Silva`;

  const handleCopy = (text: string, type: "pix" | "bank") => {
    navigator.clipboard.writeText(text);
    if (type === "pix") {
      setPixCopied(true);
      setTimeout(() => setPixCopied(false), 2000);
    } else {
      setBankCopied(true);
      setTimeout(() => setBankCopied(false), 2000);
    }
  };

  return (
    <AnimatedSection
      id="contribute"
      className="min-h-[auto] md:min-h-screen bg-primary px-6 py-16 my-5 md:py-0 flex items-center"
    >
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-4xl text-center font-bold text-black mb-10">
          Contribua com o movimento
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card Financeiro */}
          <div className="bg-white p-8 rounded-3xl shadow-lg flex flex-col items-center text-center">
            <h3 className="text-2xl font-bold text-dark mb-4">
              Apoie financeiramente
            </h3>

            <p className="text-gray-600 mb-6">
              Ajude o movimento com qualquer valor via PIX ou transferência
              bancária
            </p>

            <img
              src="/icons/qrcode-scan-svgrepo-com.svg"
              alt="QR Code PIX"
              className="w-40 h-40 mb-6"
            />

            {/* PIX */}
            <div
              onClick={() => handleCopy(pixKey, "pix")}
              className="mb-6 cursor-pointer"
            >
              <p className="font-semibold text-dark">Chave PIX</p>
              <div className="flex items-center justify-center mt-1 relative group">
                <span className="text-lg text-black font-bold ">
                  🔑 {pixKey}
                </span>
                <div className="relative mt-2 group">
                  <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs bg-black text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap">
                    {pixCopied ? "Copiado!" : "Copiar"}
                  </span>
                  <button
                    onClick={() => handleCopy(pixKey, "pix")}
                    className={`px-3 py-1 cursor-pointer transition ${
                      pixCopied ? "scale-110 text-[var(--primary)]" : ""
                    }`}
                  >
                    <img
                      src={
                        pixCopied
                          ? "/icons/copy-success-svgrepo-com.svg"
                          : "/icons/copy-svgrepo-com.svg"
                      }
                      alt="Copiar"
                      className={`w-5 h-5 ${pixCopied ? "scale-[1.02]" : ""}`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Banco */}
            <div
              onClick={() => handleCopy(bankInfo, "bank")}
              className="text-center group relative cursor-pointer"
            >
              <p className="font-semibold text-dark">Transferência Bancária</p>
              <p className="text-sm text-black mt-1 whitespace-pre-line">
                {bankInfo}
              </p>

              <div className="relative mt-2 group">
                <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs bg-black text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap">
                  {bankCopied ? "Copiado!" : "Copiar tudo"}
                </span>
                <button
                  onClick={() => handleCopy(bankInfo, "bank")}
                  className={`px-3 py-1 cursor-pointer transition ${
                    bankCopied ? "scale-110 text-[--primary]" : ""
                  }`}
                >
                  <img
                    src={
                      bankCopied
                        ? "/icons/copy-success-svgrepo-com.svg"
                        : "/icons/copy-svgrepo-com.svg"
                    }
                    alt="Copiar"
                    className={`w-5 h-5 ${bankCopied ? "scale-[1.02]" : ""}`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Card Voluntariado */}
          <a
            href="https://wa.me/554598319381"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-gray-500 p-8 rounded-3xl shadow-lg flex flex-col justify-center transition hover:scale-[1.02] hover:bg-black hover:text-white"
          >
            <h3 className="text-2xl font-bold text-amber-400 mb-4">
              Seja um voluntário!
            </h3>

            <p className="mb-6">
              Junte-se ao movimento e ajude em ações educativas e mobilizações.
              Fale com a gente:
            </p>

            <p className="font-semibold text-amber-400">Gilberto</p>
            <p className="text-lg font-bold mb-2">+55 45 9831-9381</p>

            <div className="flex flex-col items-center py-14">
              <img
                src="/icons/volunteer-kindness-care-heart-love-svgrepo-com.svg"
                alt="VolunteerIMG"
                className="w-40 h-40 mb-6"
              />
            </div>

            <span className="inline-block mt-auto bg-dark text-dark px-6 py-2 rounded-full bg-amber-400 font-medium w-fit mx-auto text-white">
              Falar no WhatsApp
            </span>
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}
