import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const projects = [
    {
    title: "FarmEazy",
    badge: "Dual-Module",
    badgeType: "tag" as const,
    imageID: "photo-1500382017468-9049fed747ef",
    link: "https://arya1754.github.io/Mini-project/",
    details: {
      production: "Dual farmer/customer platform for organic produce commerce.",
      feat: "Structured MySQL with 4+ normalized tables for inventory tracking.",
      logic: "Firebase real-time synchronization with secure multi-role auth."
    }
  },
  {
    title: "Weekendly",
    badge: "UX Masterclass",
    badgeType: "tag" as const,
    imageID: "photo-1506784983877-45594efa4cbe",
    link: "https://weekendly-final-main.vercel.app/",
    details: {
      production: "State-driven React architecture using useReducer + Context.",
      feat: "Automated schedule calculation for 50+ activities with persistent storage.",
      logic: "High-performance CSS Custom Property theme-switching system."
    }
  },
    {
    title: "DraakshRakshak",
    badge: "92% Accuracy",
    badgeType: "accuracy" as const,
    imageID: "photo-1560493676-04071c5f467b",
    details: {
      production: "ResNet-18 CNN + LLM-powered recommendations via WhatsApp chatbot.",
      feat: "Classification of powdery mildew and black rot with 92% accuracy.",
      logic: "Integrated Twilio Business API with Flask for real-time inference."
    }
  },
  {
    title: "Gujarati Sentiment",
    badge: "24.6% F1 Boost",
    badgeType: "match" as const,
    imageID: "photo-1455390582262-044cdead277a",
    details: {
      production: "Fine-tuned IndicBERT for regional linguistic depth.",
      feat: "Achieved 24.6% relative Macro F1-score increase via data augmentation.",
      logic: "SHAP-based interpretability for token-level behavior analysis."
    }
  },
  {
    title: "Flix-It",
    badge: "90%+ Accuracy",
    badgeType: "accuracy" as const,
    imageID: "photo-1489599849927-2ee91cede3ba",
    link: "https://flix-it.vercel.app",
    details: {
      production: "Recommendation engine built with Scikit-learn and collaborative filtering.",
      feat: "Processed 50,000+ ratings using cosine similarity for matching.",
      logic: "Responsive React-Vite interface with custom discovery views."
    }
  },
  {
    title: "GradeInsight",
    badge: "80% Automation",
    badgeType: "match" as const,
    imageID: "photo-1551288049-bebda4e38f71",
    githubLink: "https://github.com/Arya1754/GradeInsight",
    details: {
      production: "Academic performance dashboard tracking student growth trends.",
      feat: "SMTP automation reducing manual follow-ups by 80%.",
      logic: "High-fidelity UI designed via Figma with Flask backend."
    }
  }
];

export default function ProjectsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = hoveredIndex !== null ? "hidden" : "auto";
  }, [hoveredIndex]);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      scrollRef.current.scrollTo({
        left: dir === "left" ? scrollLeft - clientWidth * 0.8 : scrollLeft + clientWidth * 0.8,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="projects" className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-24 bg-[#050505] overflow-visible relative">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title flex items-center gap-3 mb-1">
          <span className="text-primary">▶</span> Top Picks for Arya
        </h2>
        <p className="font-outfit text-sm text-muted-foreground mb-4 tracking-wide">
          Hand-picked productions based on impact & engineering depth
        </p>

        <div className="relative group/row">
          {/* Navigation with synced colors */}
          <button onClick={() => scroll("left")} className="absolute left-[-20px] sm:left-[-50px] top-[40%] -translate-y-1/2 z-50 p-3 bg-black/60 rounded-full text-white opacity-0 group-hover/row:opacity-100 transition-opacity hover:bg-white hover:text-black shadow-2xl">
            <ChevronLeft size={32} />
          </button>
          
          <button onClick={() => scroll("right")} className="absolute right-[-20px] sm:right-[-50px] top-[40%] -translate-y-1/2 z-50 p-3 bg-black/60 rounded-full text-white opacity-0 group-hover/row:opacity-100 transition-opacity hover:bg-white hover:text-black shadow-2xl">
            <ChevronRight size={32} />
          </button>

          {/* Row Gap Sync */}
          <div ref={scrollRef} className="flex gap-8 overflow-x-auto py-12 snap-x snap-mandatory scroll-smooth no-scrollbar" style={{ scrollbarWidth: 'none' }}>
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="snap-start min-w-[320px] md:min-w-[450px]"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <ProjectCard
                  {...project}
                  index={index}
                  totalProjects={projects.length}
                  isHovered={hoveredIndex === index}
                  dimmed={hoveredIndex !== null && hoveredIndex !== index}
                />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}