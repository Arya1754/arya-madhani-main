import { motion, AnimatePresence } from "framer-motion";
import { Play, Zap, Layers, Server, Plus, ThumbsUp, ChevronDown } from "lucide-react";

interface ProjectCardProps {
  title: string;
  badge: string;
  badgeType: "match" | "accuracy" | "tag";
  imageID: string;
  link?: string;
  githubLink?: string;
  details: { production: string; feat: string; logic: string; };
  index: number;
  totalProjects: number;
  isHovered: boolean;
  dimmed: boolean;
}

const badgeStyles = {
  match: "bg-green-500/20 text-green-400 border border-green-500/30",
  accuracy: "bg-primary/20 text-primary border border-primary/30",
  tag: "bg-muted/40 text-muted-foreground border border-muted-foreground/30",
};

const ProjectCard = ({
  title,
  badge,
  badgeType,
  imageID,
  link,
  details,
  isHovered,
  dimmed,
  index,
  totalProjects
}: ProjectCardProps) => {
  const imageUrl = `https://images.unsplash.com/${imageID}?auto=format&fit=crop&w=800&q=80`;
  
  const getOrigin = () => {
    if (index === 0) return "left center";
    if (index === totalProjects - 1) return "right center";
    return "center center";
  };

  return (
    <motion.div
      animate={{
        scale: isHovered ? 1.15 : 1,
        opacity: dimmed ? 0.4 : 1,
        zIndex: isHovered ? 100 : 1,
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      style={{ transformOrigin: getOrigin() }}
      className="relative rounded-lg bg-card overflow-hidden cursor-pointer shadow-lg h-[280px] border border-border/50 group"
    >
      {/* --- BASE POSTER (Standard View) --- */}
      <div className={`absolute inset-0 transition-opacity duration-300 ${isHovered ? 'opacity-0' : 'opacity-100'}`}>
        <div className="absolute inset-0 bg-cover bg-center rounded-lg" style={{ backgroundImage: `url(${imageUrl})`, filter: "brightness(0.5)" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 text-left">
          <span className={`inline-flex items-center gap-1 mb-3 rounded px-2 py-0.5 text-[10px] font-outfit font-bold uppercase tracking-wider ${badgeStyles[badgeType]}`}>
            {badge}
          </span>
          <h3 className="font-bebas text-3xl tracking-wide text-white uppercase italic leading-none">{title}</h3>
        </div>
      </div>

      {/* --- CINEMATIC HOVER PANEL (The "Flight Fade-in") --- */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute inset-0 z-[110] flex flex-col bg-card rounded-lg border border-primary/20 shadow-[0_0_50px_rgba(0,0,0,1)] overflow-hidden"
          >
            {/* Header Image with Action Buttons */}
            <div className="h-32 w-full bg-cover bg-center relative" style={{ backgroundImage: `url(${imageUrl})` }}>
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
              <div className="absolute top-4 left-4">
                 <span className="bg-primary text-[8px] font-outfit font-bold px-2 py-1 uppercase tracking-widest text-white rounded">ARYA PRODUCTIONS</span>
              </div>
              
              <div className="absolute bottom-3 left-4 flex items-center gap-2">
                 <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center transition-transform hover:scale-110 active:scale-95 shadow-lg">
                    <Play className="w-4 h-4 fill-black text-black ml-0.5" />
                 </div>
                 <div className="w-8 h-8 rounded-full border border-muted-foreground/40 flex items-center justify-center text-white hover:border-white transition-colors">
                    <Plus className="w-4 h-4" />
                 </div>
                 <div className="w-8 h-8 rounded-full border border-muted-foreground/40 flex items-center justify-center text-white hover:border-white transition-colors">
                    <ThumbsUp className="w-4 h-4" />
                 </div>
                 <div className="ml-auto mr-4">
                    <ChevronDown className="w-5 h-5 text-muted-foreground hover:text-white transition-colors" />
                 </div>
              </div>
            </div>

            {/* Production Details with Standardized Fonts */}
            <div className="p-5 flex flex-col justify-between flex-grow text-left">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Zap size={16} className="text-primary mt-1 shrink-0" />
                  <div>
                    <span className="text-[10px] font-outfit font-bold text-muted-foreground uppercase italic block mb-0.5">The Production</span>
                    <p className="text-[11px] font-outfit text-foreground leading-relaxed line-clamp-2">{details.production}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Layers size={16} className="text-muted-foreground mt-1 shrink-0" />
                  <div>
                    <span className="text-[10px] font-outfit font-bold text-muted-foreground uppercase italic block mb-0.5">Technical Feat</span>
                    <p className="text-[11px] font-outfit text-foreground leading-relaxed line-clamp-2">{details.feat}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Server size={16} className="text-primary/70 mt-1 shrink-0" />
                  <div>
                    <span className="text-[10px] font-outfit font-bold text-muted-foreground uppercase italic block mb-0.5">Engineering Logic</span>
                    <p className="text-[11px] font-outfit text-foreground leading-relaxed line-clamp-2">{details.logic}</p>
                  </div>
                </div>
              </div>

              {/* Action Bar (Matches image_970cb0.png) */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/40">
                {link && (
                  <a href={link} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-white text-black px-6 py-2 rounded font-outfit font-bold text-[11px] uppercase hover:bg-white/90 transition-all shadow-md active:scale-95">
                    <Play size={14} fill="black" /> Watch Production
                  </a>
                )}
                <div className="text-right">
                  <p className="text-[11px] font-outfit font-bold text-green-400 uppercase tracking-tighter">98% Match</p>
                  <p className="text-[9px] font-outfit text-muted-foreground uppercase italic leading-none">{badge} PRODUCTION</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ProjectCard;