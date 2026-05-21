import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative z-10 bg-black/20">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Main Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-blue via-brand-purple to-transparent -translate-x-1/2 rounded-full opacity-50"></div>

          <div className="space-y-12">
            {portfolioData.experiences.map((exp, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} group`}>
                
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 top-0 w-8 h-8 rounded-full bg-brand-dark border-4 border-brand-blue -translate-x-1/2 flex items-center justify-center z-10 neon-shadow-blue group-hover:scale-125 transition-transform duration-300">
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                </div>

                {/* Content Card */}
                <motion.div 
                  className={`w-full md:w-[calc(50%-40px)] pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 text-left'}`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <div className="glass-card p-6 md:p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 border-t-2 border-transparent group-hover:border-brand-blue relative overflow-hidden">
                    {/* Hover Glow */}
                    <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-brand-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    
                    <div className={`flex flex-col mb-4 ${index % 2 === 0 ? 'md:items-end' : 'md:items-start'}`}>
                      <span className="text-brand-blue font-mono text-sm font-semibold mb-2 bg-brand-blue/10 px-3 py-1 rounded-full">
                        {exp.year}
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-1 flex items-center gap-2">
                        {index % 2 !== 0 && <Briefcase size={20} className="text-brand-purple" />}
                        {exp.role}
                        {index % 2 === 0 && <Briefcase size={20} className="text-brand-purple" />}
                      </h3>
                      <h4 className="text-gray-400 font-medium">{exp.company}</h4>
                    </div>
                    
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
                
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
