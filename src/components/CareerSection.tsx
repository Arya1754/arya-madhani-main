import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Smartphone, Play, Plus, ThumbsUp, Zap, Star, ChevronDown } from "lucide-react";

const experiences = [
  {
    season: "SEASON 02",
    company: "Morgan Stanley",
    role: "Summer Analyst",
    period: "SUMMER 2024",
    imageID: "photo-1486406146926-c627a92ad1ab", // Financial District
    match: "98% Match",
    status: "Trending #1",
    description: "Engineering high-performance data pipelines processing 1M+ records daily using Kafka,Python and Snowflake for real-time analytics.",
    highlights: ["Apache Kafka", "Snowflake", "Data Pipelines"],
    icon: Building2,
  },
  {
    season: "SEASON 01",
    company: "Reliance Jio",
    role: "SDE Intern",
    period: "2023",
    imageID: "photo-1497366216548-37526070297c",
    match: "94% Match",
    status: "Critically Acclaimed",
    description: "Developed cross-platform mobile applications with React Native and built responsive web interfaces using React.",
    highlights: ["React Native", "React", "Cross-Platform"],
    icon: Smartphone,
  },
];

const CareerSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="career" className="py-12 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-24 bg-[#050505] overflow-visible">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title flex items-center gap-3 mb-2">
          <span className="text-primary">▶</span>
          Career Episodes
        </h2>
        <p className="font-outfit text-sm text-muted-foreground mb-12 tracking-wide uppercase italic">
          Chronological productions: A journey through engineering scale.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative h-[300px] cursor-pointer group"
            >
              {/* --- POSTER VIEW --- */}
              <motion.div
                animate={{
                  scale: hoveredIndex === index ? 1.05 : 1,
                  zIndex: hoveredIndex === index ? 50 : 1,
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="relative h-full w-full rounded-xl bg-card border border-border/50 overflow-hidden shadow-2xl"
              >
                {/* Background Image with Overlay */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(https://images.unsplash.com/${exp.imageID}?auto=format&fit=crop&w=800&q=80)` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                {/* Poster Content */}
                <div className="absolute bottom-0 left-0 p-6 w-full text-left">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-primary/90 text-white text-[9px] font-black px-2 py-0.5 rounded italic shadow-lg">
                      {exp.status}
                    </span>
                    <span className="text-[10px] font-outfit font-bold text-white/70 uppercase tracking-widest">
                      {exp.season}
                    </span>
                  </div>
                  <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wider leading-none mb-1">
                    {exp.company.toUpperCase()}
                  </h3>
                  <p className="font-outfit text-primary font-bold text-sm tracking-wide">
                    {exp.role}
                  </p>
                </div>

                {/* --- EXPANDED HOVER PANEL --- */}
                <AnimatePresence>
                  {hoveredIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute inset-0 bg-[#0a0a0a] p-6 flex flex-col justify-between"
                    >
                      <div>
                        {/* Netflix Action Row */}
                        <div className="flex items-center gap-2 mb-4">
                          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg">
                            <Play className="w-5 h-5 fill-black text-black ml-0.5" />
                          </div>
                          <div className="w-10 h-10 rounded-full border border-muted-foreground/50 flex items-center justify-center text-white">
                            <Plus className="w-5 h-5" />
                          </div>
                          <div className="w-10 h-10 rounded-full border border-muted-foreground/50 flex items-center justify-center text-white">
                            <ThumbsUp className="w-5 h-5" />
                          </div>
                        </div>

                        {/* Metadata Row */}
                        <div className="flex items-center gap-3 mb-4 text-[11px] font-outfit font-bold">
                          <span className="text-green-400">{exp.match}</span>
                          <span className="text-muted-foreground">{exp.period}</span>
                          <span className="border border-muted-foreground/40 px-1.5 py-0.5 rounded text-[9px] text-muted-foreground">HD</span>
                        </div>

                        {/* Description with Zap Icon */}
                        <div className="flex items-start gap-3">
                          <Zap size={16} className="text-primary mt-1 shrink-0" />
                          <p className="font-outfit text-xs sm:text-sm text-zinc-300 leading-relaxed italic">
                            "{exp.description}"
                          </p>
                        </div>
                      </div>

                      {/* Tech Highlights Footer */}
                      <div className="pt-4 border-t border-border/30">
                        <div className="flex flex-wrap gap-2">
                          {exp.highlights.map((tag) => (
                            <span key={tag} className="text-[9px] font-outfit font-bold text-muted-foreground uppercase tracking-tighter">
                              {tag} •
                            </span>
                          ))}
                          <span className="text-[9px] font-outfit font-bold text-primary uppercase">Production Feat</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default CareerSection;