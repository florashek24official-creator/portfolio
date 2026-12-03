"use client";

import { MotionConfig, motion } from "motion/react";

const current = {
  role: "Web Developer",
  company: "Bishop Heber College",
  period: "Dec 2025 — Dec 2026",
  highlights: [
    "Develop and maintain web applications for the college",
    "Built admission workflows and administrative dashboards",
    "Built payment-related systems used in day-to-day operations",
  ],
  stack: ["React", "Next.js", "Node.js", "MongoDB", "MySQL", "REST APIs"],
};

const intern = {
  role: "Full Stack Developer Intern",
  company: "VDART",
  period: "Jul 2025 — Oct 2025",
  highlights: [
    "Worked on an internal project tracking and KPI visualization app",
    "Developed responsive dashboards",
    "Built full-stack features",
  ],
  stack: ["React", "Vite", "Tailwind CSS", "PHP", "MySQL"],
};

const experiences = [current, intern];

export function Experience() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="experience"
        aria-labelledby="experience-title"
        className="relative z-10 w-full overflow-x-hidden bg-[#0a0a0a] py-20 text-[#f0ece3] selection:bg-[#b8ff35] selection:text-[#0a0a0a] md:py-40"
      >
        <div className="mx-auto max-w-6xl px-6 md:px-12">
          <p className="mb-6 font-mono text-xs tracking-[0.3em] text-[#f0ece3]/60 uppercase">
            <span className="mr-4 text-[#b8ff35]">[ 03 ]</span>The Journey
          </p>
          <h2 id="experience-title" className="mb-16 text-[clamp(2.5rem,5vw,4.5rem)] leading-none font-black tracking-tight uppercase md:mb-24">
            Experience<span className="text-[#b8ff35]">.</span>
          </h2>

          <ol>
            {experiences.map((entry) => (
              <motion.li
                key={entry.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="group grid gap-6 border-t border-[#f0ece3]/15 py-12 transition-colors duration-300 hover:border-[#b8ff35] md:grid-cols-[220px_1fr] md:gap-12 md:py-16"
              >
                <p className="font-mono text-xs tracking-[0.14em] text-[#f0ece3]/50 uppercase transition-colors group-hover:text-[#b8ff35] md:pt-3">
                  {entry.period}
                </p>
                <div className="min-w-0">
                  <h3 className="text-3xl leading-tight font-bold tracking-tight md:text-5xl">
                    {entry.role}
                  </h3>
                  <p className="mt-2 text-lg text-[#b8ff35]">{entry.company}</p>
                  <ul className="mt-8 max-w-2xl space-y-2 text-base leading-relaxed font-light text-[#f0ece3]/70 md:text-lg">
                    {entry.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs tracking-wider text-[#f0ece3]/50 uppercase">
                    {entry.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    </MotionConfig>
  );
}