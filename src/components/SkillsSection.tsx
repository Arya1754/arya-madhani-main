import { motion } from "framer-motion";
import { Code2, Database, Brain } from "lucide-react";

const skillCategories = [
  {
    title: "THE LEAD CAST",
    subtitle: "Core Programming Languages",
    skills: [
      { name: "Python", rating: "98% Match", genre: "AI • Backend • Data" },
      { name: "JavaScript", rating: "95% Match", genre: "Frontend • React • Systems" },
      { name: "C++", rating: "92% Match", genre: "Systems • Logic • Performance" }
    ],
    icon: Code2
  },
  {
    title: "THE ENGINE ROOM",
    subtitle: "Data & Distributed Systems",
    skills: [
      { name: "Apache Kafka", rating: "96% Match", genre: "Streaming • Real-time" },
      { name: "Snowflake", rating: "94% Match", genre: "Data Warehousing • SQL" },
      { name: "MySQL", rating: "95% Match", genre: "Relational • Normalized" }
    ],
    icon: Database
  },
  {
    title: "TECHNICAL DIRECTION",
    subtitle: "AI & Research Expertise",
    skills: [
      { name: "Computer Vision", rating: "97% Match", genre: "CNN • ResNet • OpenCV" },
      { name: "NLP Research", rating: "95% Match", genre: "IndicBERT • Sentiment" },
      { name: "Model Explainability", rating: "90% Match", genre: "SHAP • Interpretability" }
    ],
    icon: Brain
  }
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-12 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-24 bg-[#050505]">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title flex items-center gap-3 mb-1">
          <span className="text-primary">▶</span>
          Cast & Crew
        </h2>
        <p className="font-outfit text-sm sm:text-base text-muted-foreground mb-12 tracking-wide uppercase italic">
          The specialized talent and infrastructure behind every production.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
          {skillCategories.map((category, catIndex) => (
            <div key={category.title} className="space-y-6 sm:space-y-8">
              {/* Category Header */}
              <div className="flex items-center gap-4 border-b border-border/30 pb-3">
                <category.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                <div>
                  <h3 className="font-bebas text-xl sm:text-2xl tracking-widest text-foreground uppercase">{category.title}</h3>
                  <p className="font-outfit text-[10px] text-muted-foreground uppercase tracking-tighter">{category.subtitle}</p>
                </div>
              </div>

              <div className="space-y-4 sm:space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: (catIndex * 3 + skillIndex) * 0.1, ease: "easeOut" }}
                    whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                    className="bg-card/40 border border-border/50 rounded-xl p-5 sm:p-6 group cursor-default transition-all shadow-xl"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-bebas text-xl sm:text-2xl tracking-wide text-foreground group-hover:text-primary transition-colors">
                        {skill.name}
                      </h4>
                      <span className="text-[10px] sm:text-xs font-outfit font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded">
                        {skill.rating}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-outfit font-bold text-muted-foreground uppercase italic tracking-widest border-l-2 border-primary/30 pl-3">
                      {skill.genre}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default SkillsSection;