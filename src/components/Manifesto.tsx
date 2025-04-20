import AnimatedSection from "@/ui/AnimatedSectionProps ";

export default function Manifesto() {
  return (
    <AnimatedSection
      id="manifest"
      className="section-gradient min-h-[auto] md:min-h-screen flex items-center justify-center px-6 py-20 md:py-0 text-white"
    >
      <div className="max-w-4xl text-center">
        <p className="text-2xl md:text-3xl lg:text-4xl leading-snug">
          <strong>O &quot;Movimento Zero Mortes no Trânsito&quot;</strong> é uma
          iniciativa que busca ampliar a conscientização e a atuação da
          comunidade e do poder público para garantir a segurança no trânsito.
        </p>
      </div>
    </AnimatedSection>
  );
}
