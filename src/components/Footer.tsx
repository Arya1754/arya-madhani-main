import { motion } from "framer-motion";
import { Activity, Code, GraduationCap, Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border/50 py-6 sm:py-8 px-4 sm:px-6 md:px-12 lg:px-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        {/* System Status Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="flex items-center gap-2">
            <Activity className="w-3 h-3 sm:w-4 sm:h-4 text-green-400 animate-pulse" />
            <span className="font-outfit text-xs sm:text-sm text-muted-foreground">System Status:</span>
            <span className="font-outfit text-xs sm:text-sm text-green-400">All Systems Operational</span>
          </div>

          <div className="flex items-center gap-4 sm:gap-8">
            {/* CGPA */}
            <div className="flex items-center gap-2">
              <GraduationCap className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
              <span className="font-outfit text-xs sm:text-sm text-muted-foreground">CGPA:</span>
              <span className="font-bebas text-base sm:text-lg text-foreground">8.89</span>
            </div>

            {/* LeetCode */}
            <div className="flex items-center gap-2">
              <Code className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
              <span className="font-outfit text-xs sm:text-sm text-muted-foreground">LeetCode:</span>
              <span className="font-bebas text-base sm:text-lg text-foreground">100+</span>
              <span className="font-outfit text-xs text-muted-foreground hidden sm:inline">solved</span>
            </div>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 sm:pt-6 border-t border-border/30">
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="https://github.com/Arya1754"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/arya-madhani-83a902257"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=madhaniarya1754@gmail.com&su=Portfolio%20Contact&body=Hi%20Arya,"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>

          </div>

          <p className="font-outfit text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()} Arya Madhani. Engineered with precision.
          </p>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
