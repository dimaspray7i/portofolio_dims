import { motion } from "framer-motion";
import { Terminal } from "lucide-react";
import { useEffect, useState } from "react";

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress === 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 500); // Give a little delay after reaching 100%
          return 100;
        }
        return Math.min(oldProgress + Math.random() * 15, 100);
      });
    }, 200);

    return () => {
      clearInterval(timer);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-black"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="flex flex-col items-center justify-center relative">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 2,
            ease: "easeInOut",
            repeat: Infinity,
          }}
          className="mb-8 relative"
        >
          <div className="absolute inset-0 bg-brand-blue blur-xl opacity-50 rounded-full"></div>
          <Terminal size={48} className="text-brand-blue relative z-10" />
        </motion.div>
        
        <div className="w-64 h-2 bg-white/10 rounded-full overflow-hidden relative">
          <motion.div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-brand-blue to-brand-purple"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear", duration: 0.2 }}
          />
        </div>
        
        <div className="mt-4 text-brand-blue font-mono tracking-widest text-sm font-semibold flex items-center gap-2">
          <span>SYSTEM LOADING</span>
          <span className="w-12 text-right">{Math.round(progress)}%</span>
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
