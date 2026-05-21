import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import { ArrowRight, Download, ChevronDown } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Gradient & Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-brand-purple rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-brand-blue rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-purple-900 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob animation-delay-4000"></div>
        
        {/* Futuristic Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <motion.div 
            className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div 
              className="inline-block py-1 px-3 rounded-full glass border-brand-blue/30 text-brand-blue text-sm font-semibold mb-6 uppercase tracking-widest"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Welcome to my universe
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white leading-tight">
              Hi, I'm <br className="hidden md:block" />
              <span className="text-gradient">{portfolioData.personal.name}</span>
            </h1>
            
            <div className="text-xl md:text-2xl text-gray-300 font-light mb-8 h-8 md:h-10">
              <TypeAnimation
                sequence={[
                  ...portfolioData.personal.roles.flatMap(role => [role, 2000])
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="font-medium"
              />
            </div>
            
            <p className="text-gray-400 text-base md:text-lg mb-10 max-w-xl leading-relaxed">
              Transforming ideas into modern, high-performance web applications with cutting-edge technologies.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Link to="contact" smooth={true} duration={500}>
                <motion.button 
                  className="px-8 py-3 rounded-lg bg-gradient-to-r from-brand-blue to-brand-purple text-white font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity neon-shadow-blue"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Contact Me <ArrowRight size={20} />
                </motion.button>
              </Link>
              
              <a href="#" target="_blank" rel="noopener noreferrer">
                <motion.button 
                  className="px-8 py-3 rounded-lg glass border border-white/20 text-white font-semibold flex items-center gap-2 hover:bg-white/10 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Download CV <Download size={20} />
                </motion.button>
              </a>
            </div>
          </motion.div>

          {/* Image/Avatar */}
          <motion.div 
            className="w-full lg:w-1/2 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Decorative Rings */}
              <div className="absolute inset-0 rounded-full border border-brand-blue/30 animate-[spin_10s_linear_infinite]"></div>
              <div className="absolute inset-4 rounded-full border border-brand-purple/40 animate-[spin_15s_linear_infinite_reverse]"></div>
              <div className="absolute inset-8 rounded-full border border-white/10 animate-[spin_20s_linear_infinite]"></div>
              
              {/* Profile Image container */}
              <div className="absolute inset-4 rounded-full overflow-hidden bg-brand-dark flex items-center justify-center shadow-[0_0_50px_rgba(0,240,255,0.2)]">
                {/* Fallback pattern if no image */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/20 to-brand-purple/20"></div>
                <img 
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600" 
                  alt={portfolioData.personal.name}
                  className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-500 cursor-pointer"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <Link to="about" smooth={true} duration={500} className="flex flex-col items-center">
          <span className="text-xs text-gray-400 uppercase tracking-widest mb-2">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronDown size={24} className="text-brand-blue" />
          </motion.div>
        </Link>
      </motion.div>

    </section>
  );
};

export default Hero;
