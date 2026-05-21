import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import { CheckCircle2 } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Left Text */}
          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card p-8 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/10 rounded-full blur-3xl"></div>
              
              <h3 className="text-2xl font-semibold mb-4 text-white">
                Hello, I'm <span className="text-brand-blue">{portfolioData.personal.name}</span>
              </h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                {portfolioData.personal.about}
              </p>
              
              <div className="space-y-3">
                {["Problem Solver", "Creative Thinker", "Continuous Learner"].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 size={20} className="text-brand-purple" />
                    <span className="text-gray-300 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Stats */}
          <motion.div 
            className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {portfolioData.personal.stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="glass p-8 rounded-2xl text-center border border-white/5 hover:border-brand-blue/30 transition-colors group relative overflow-hidden"
                whileHover={{ y: -5 }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-brand-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <h4 className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:text-gradient transition-all">
                  {stat.value}
                </h4>
                <p className="text-gray-400 uppercase tracking-widest text-sm font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
            
            <motion.div 
              className="glass p-8 rounded-2xl flex items-center justify-center border border-white/5 sm:col-span-2 hover:border-brand-purple/30 transition-colors group overflow-hidden relative"
              whileHover={{ y: -5 }}
            >
               <div className="absolute inset-0 bg-gradient-to-b from-brand-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="text-center">
                 <p className="text-gray-300 mb-2">Let's build something amazing together.</p>
                 <a href="#contact" className="text-brand-blue hover:text-brand-purple font-semibold transition-colors underline underline-offset-4">
                   Start a project
                 </a>
               </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
