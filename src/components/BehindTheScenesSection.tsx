import { motion } from "framer-motion";
import { Users, Presentation, Award } from "lucide-react";

const BehindTheScenesSection = () => {
  return (
    <section id="behind" className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-24">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title flex items-center gap-3">
          <span className="text-primary">▶</span>
          Behind the Scenes
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-card to-card/50 border border-border/50 rounded-lg p-5 sm:p-8 relative overflow-hidden"
        >
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-32 h-32 sm:w-64 sm:h-64 bg-primary/5 rounded-full blur-[80px] sm:blur-[100px]" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Award className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div className="min-w-0">
                <h3 className="font-bebas text-2xl sm:text-3xl tracking-wide text-foreground">
                  DataZen Tech
                </h3>
                <p className="font-outfit text-sm sm:text-base text-muted-foreground">Core Team Member</p>
              </div>
            </div>

            <p className="font-outfit text-sm sm:text-base text-muted-foreground leading-relaxed mb-6 sm:mb-8 max-w-2xl">
              Leading technical workshops hackathons and mentoring sessions, empowering students with 
              cutting-edge skills in data science, machine learning, and software development.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 bg-secondary/50 rounded-lg p-4"
              >
                <Users className="w-6 h-6 sm:w-8 sm:h-8 text-primary flex-shrink-0" />
                <div>
                  <p className="font-bebas text-2xl sm:text-3xl text-foreground">400+</p>
                  <p className="font-outfit text-xs text-muted-foreground uppercase tracking-wider">
                    Students Mentored
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 bg-secondary/50 rounded-lg p-4"
              >
                <Presentation className="w-6 h-6 sm:w-8 sm:h-8 text-primary flex-shrink-0" />
                <div>
                  <p className="font-bebas text-2xl sm:text-3xl text-foreground"></p>
                  <p className="font-outfit text-xs text-muted-foreground uppercase tracking-wider">
                    Workshops and Hackathon Led 
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 bg-secondary/50 rounded-lg p-4"
              >
                <Award className="w-6 h-6 sm:w-8 sm:h-8 text-primary flex-shrink-0" />
                <div>
                  <p className="font-bebas text-2xl sm:text-3xl text-foreground">Top 5%</p>
                  <p className="font-outfit text-xs text-muted-foreground uppercase tracking-wider">
                    Campus Leaders
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default BehindTheScenesSection;
