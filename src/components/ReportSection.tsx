"use client";

import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { useState, useEffect, useRef } from "react";
import AnimatedSection from "@/ui/AnimatedSectionProps ";

const reports = [
  {
    title: "Movimento Zero Mortes no Trânsito em destaque",
    paragraph:
      "A imprensa regional reconhece e divulga a importância do Movimento Zero Mortes. A matéria publicada pelo H2Foz evidencia o compromisso com a conscientização e a segurança viária em Foz do Iguaçu.",
    image: "/images/h2foz-capa.webp",
    link: "https://www.h2foz.com.br/cidade/foz-do-iguacu-movimento-zero-morte-transito/",
  },
  {
    title: "Comunidade se une por um trânsito mais seguro",
    paragraph:
      "A matéria do GDia mostra o envolvimento da população em prol de uma mobilização pela vida no trânsito, reforçando a importância de ações educativas e participação cidadã.",
    image: "/images/gdia-capa.webp",
    link: "https://gdia.com.br/cidade/comunidade-se-une-em-movimento-para-frear-os-acidentes-e-mortes-no-transito-em-foz/",
  },
];

export default function ReportAnimatedSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderContainerRef = useRef<HTMLDivElement>(null);
  const timeout = useRef<NodeJS.Timeout | null>(null);
  const mouseOver = useRef(false);

  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    loop: true,
    slides: { perView: 1 },
    initial: 0,
    mode: "snap",
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
  });

  useEffect(() => {
    const slider = instanceRef.current;

    const clearNextTimeout = () => {
      if (timeout.current) clearTimeout(timeout.current);
    };

    const nextTimeout = () => {
      clearNextTimeout();
      if (mouseOver.current) return;
      timeout.current = setTimeout(() => {
        slider?.next();
      }, 6000);
    };

    if (slider && sliderContainerRef.current) {
      const container = sliderContainerRef.current;

      container.addEventListener("mouseover", () => {
        mouseOver.current = true;
        clearNextTimeout();
      });

      container.addEventListener("mouseout", () => {
        mouseOver.current = false;
        nextTimeout();
      });

      slider.on("created", nextTimeout);
      slider.on("dragStarted", clearNextTimeout);
      slider.on("animationEnded", nextTimeout);
      slider.on("updated", nextTimeout);
    }
  }, [instanceRef]);

  return (
    <AnimatedSection
      id="reports"
      className="min-h-[auto] md:min-h-screen bg-gray-200 flex items-center px-6 py-16 md:py-0"
    >
      <div className="max-w-5xl mx-auto w-full">
        <div ref={sliderContainerRef}>
          <div ref={sliderRef} className="keen-slider">
            {reports.map((report, index) => (
              <div
                key={index}
                className="keen-slider__slide flex flex-col md:flex-row items-center gap-8 px-4"
              >
                <img
                  src={report.image}
                  alt={`Imagem da matéria ${index + 1}`}
                  className="rounded-lg w-full md:w-1/2 shadow-lg"
                />
                <div className="md:w-1/2">
                  <h3 className="text-3xl md:text-4xl font-bold text-dark mb-4">
                    {report.title}
                  </h3>
                  <p className="text-gray-700 mb-6 text-justify text-lg">
                    {report.paragraph}
                  </p>
                  <a
                    href={report.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-primary text-black font-bold px-6 py-3 rounded-full bg-amber-300 hover:opacity-90 transition"
                  >
                    Ler matéria completa
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navegação */}
        <div className="flex justify-between items-center mt-4 px-4">
          <button onClick={() => instanceRef.current?.prev()}>
            <img
              src="/icons/double-arrow-left-icon.svg"
              alt="Voltar"
              className="h-5 w-5"
            />
          </button>

          <div className="flex justify-center mt-6 gap-2">
            {reports.map((_, index) => (
              <button
                key={index}
                onClick={() => instanceRef.current?.moveToIdx(index)}
                className={`h-3 w-3 rounded-full ${
                  currentSlide === index ? "bg-gray-300" : "bg-amber-400"
                }`}
              />
            ))}
          </div>

          <button onClick={() => instanceRef.current?.next()}>
            <img
              src="/icons/double-arrow-right-icon.svg"
              alt="Avançar"
              className="h-5 w-5"
            />
          </button>
        </div>
      </div>
    </AnimatedSection>
  );
}
