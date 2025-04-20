"use client";

import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  id?: string;
  direction?: "up" | "down"; // 👈 Nova prop
  alwaysVisible?: boolean; // 👈 Ignora scroll para animações controladas (como dropdown)
}

export default function AnimatedSection({
  id,
  children,
  className = "",
  delay = 0,
  direction = "up",
  alwaysVisible = false,
}: AnimatedSectionProps) {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    if (inView || alwaysVisible) {
      controls.start("visible");
    }
  }, [controls, inView, alwaysVisible]);

  // Define o eixo Y com base na direção
  const yInitial = direction === "up" ? 40 : -40;

  return (
    <motion.section
      ref={ref}
      className={className}
      id={id}
      initial="hidden"
      animate={controls}
      exit="hidden" // 👈 animação ao sair
      transition={{ duration: 0.6, delay }}
      variants={{
        hidden: { opacity: 0, y: yInitial },
        visible: { opacity: 1, y: 0 },
      }}
    >
      {children}
    </motion.section>
  );
}
