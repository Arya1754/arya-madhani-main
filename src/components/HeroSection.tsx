import { motion } from "framer-motion";
import { Play, Info, Download } from "lucide-react"; // Added Download icon
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    document.getElementById("career")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-start px-4 sm:px-6 md:px-12 lg:px-24 overflow-hidden">
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-0" />

      {/* Animated crimson ambient glow */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-[800px] h-[600px] bg-primary/15 rounded-full blur-[180px]"
      />

      {/* Film grain overlay */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[url('/noise.png')] opacity-[0.04]" />

      <div className="relative z-10 max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Netflix-style category tag */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="text-primary font-outfit font-semibold tracking-wide text-sm">
              N
            </span>
            <span className="text-muted-foreground font-outfit text-sm tracking-widest uppercase">
              Portfolio
            </span>
          </motion.div>

          {/* Background watermark */}
          <div className="absolute -left-10 top-1/2 -translate-y-1/2 text-[20vw] font-bebas text-foreground/5 select-none pointer-events-none">
            ARYA
          </div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative font-bebas text-5xl sm:text-6xl md:text-8xl lg:text-9xl tracking-tight leading-none mb-4"
          >
            ENGINEER
            <br />
            <span className="text-gradient-red">AT SCALE.</span>
          </motion.h1>

          {/* Netflix metadata row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="flex items-center gap-3 mb-4 text-xs sm:text-sm font-outfit"
          >
            <span className="text-green-400 font-semibold">Available</span>
            <span className="text-muted-foreground">2026</span>
            <span className="border border-muted-foreground/40 px-2 py-[2px] rounded text-muted-foreground">
              Full-Stack
            </span>
            <span className="text-muted-foreground">
              AI · Systems · Web
            </span>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="font-outfit text-base sm:text-lg md:text-xl text-muted-foreground mb-2 max-w-xl"
          >
            <span className="text-foreground font-medium">Arya Madhani</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75, duration: 0.6 }}
            className="font-outfit text-sm sm:text-base text-muted-foreground mb-6 max-w-xl"
          >
            Building high-performance systems with AI, distributed computing,
            and modern web technologies.
          </motion.p>

          {/* Tech stack chips */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.4 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {[
              "React",
              "Kafka",
              "Snowflake",
              "AI / ML",
              "Distributed Systems",
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-xs font-outfit rounded-full bg-muted/40 text-muted-foreground backdrop-blur"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* CTA Buttons - Added Resume Download here */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <Button
              onClick={scrollToProjects}
              size="lg"
              className="bg-foreground text-background hover:bg-foreground/90 font-outfit font-semibold gap-2 px-6 sm:px-8 w-full sm:w-auto"
            >
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
              Watch Projects
            </Button>

            <Button
              onClick={scrollToAbout}
              variant="secondary"
              size="lg"
              className="font-outfit font-semibold gap-2 px-6 sm:px-8 w-full sm:w-auto"
            >
              <Info className="w-4 h-4 sm:w-5 sm:h-5" />
              About
            </Button>

            {/* DOWNLOAD RESUME BUTTON */}
            <Button
              variant="outline"
              size="lg"
              className="font-outfit font-semibold gap-2 px-6 sm:px-8 w-full sm:w-auto border-muted-foreground/30 hover:bg-muted/20"
              asChild
            >
              <a href="/Arya_Madhani_Resume.pdf" download>
                <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                Resume
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2"
        >
          <div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;