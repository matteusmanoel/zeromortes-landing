import AnimatedSection from "@/ui/AnimatedSectionProps ";
import { ShieldCheck, AlertTriangle, Users } from "lucide-react";

const cards = [
  {
    icon: <ShieldCheck className="w-20 h-20 text-primary" />,
    title: "Quem Somos?",
    text: "Conheça nosso movimento",
    link: "#manifest",
  },
  {
    icon: <AlertTriangle className="w-20 h-20 text-primary" />,
    title: "Conscientização",
    text: "Campanhas educativas para motoristas, ciclistas e pedestres.",
    link: "#reports",
  },
  {
    icon: <Users className="w-20 h-20 text-primary" />,
    title: "Mobilização Social",
    text: "Engajamento da comunidade e poder público em prol de um trânsito seguro.",
    link: "#contribute",
  },
];

export default function InfoCards() {
  return (
    <AnimatedSection className="min-h-[auto] md:min-h-screen bg-gray-200 py-20 md:py-0 flex items-center px-6">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid gap-14 md:grid-cols-3">
          {cards.map((card, index) => (
            <a
              key={index}
              href={card.link}
              className="block bg-[rgb(74,76,77)] border border-black rounded-3xl p-8 shadow hover:bg-black transition cursor-pointer"
            >
              <div className="flex justify-start h-24 mb-4">{card.icon}</div>
              <h3 className="text-2xl font-semibold text-dark text-left mb-2">
                {card.title}
              </h3>
              <p className="text-white text-left">{card.text}</p>
            </a>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
