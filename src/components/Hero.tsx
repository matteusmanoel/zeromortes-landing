import AnimatedSection from "@/ui/AnimatedSectionProps ";

export default function Hero() {
  return (
    <AnimatedSection
      id="hero"
      className="hero-cheese-bg min-h-[90vh] md:min-h-screen text-black flex items-center px-6 md:px-20"
    >
      <div className="max-w-4xl">
        <h2 className="text-3xl sm:text-5xl lg:text-7xl font-light leading-tight mb-8">
          Consciência no Trânsito <br />
          <span className="font-extrabold text-white block mt-2">
            salva vidas
          </span>
        </h2>
        <a
          href="#contribute"
          className="inline-block bg-black text-white font-bold text-lg sm:text-xl px-8 py-4 rounded-full hover:scale-[1.02] hover:bg-gray-600 hover:text-amber-300 transition"
        >
          Ajude essa causa
        </a>
      </div>
    </AnimatedSection>
  );
}
