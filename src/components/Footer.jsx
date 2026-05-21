import { MessageCircle, Code2, Heart } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { Link } from "react-scroll";

const Footer = () => {
  return (
    <footer className="relative border-t border-white/10 pt-16 pb-8 bg-brand-black z-10 overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-32 bg-brand-blue/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start">
            <Link to="home" smooth={true} duration={500} className="cursor-pointer flex items-center gap-2 group mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-purple flex items-center justify-center neon-shadow-blue">
                <Code2 size={24} className="text-white" />
              </div>
              <span className="font-bold text-xl tracking-wider text-white">
                DIMAS<span className="text-brand-blue">.DEV</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm max-w-xs text-center md:text-left">
              Building digital products, brands, and experience with modern technologies.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            <a href={portfolioData.socials.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:border-brand-blue transition-colors group">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github group-hover:scale-110 transition-transform"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            </a>
            <a href={portfolioData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:border-brand-blue transition-colors group">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin group-hover:scale-110 transition-transform"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href={portfolioData.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:border-brand-blue transition-colors group">
              <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
            </a>
            {/* Discord icon using Lucide's generic MessageCircle or customized */}
            <a href={portfolioData.socials.discord} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:border-brand-blue transition-colors group">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-discord group-hover:scale-110 transition-transform"><path d="M16 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/><path d="M8 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/><path d="M21 16.5c-1-1.5-2.5-2-2.5-2a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2c0 0-1.5.5-2.5 2C3 18 3 21 3 21h18s0-3-1.5-4.5z"/><path d="M19.5 8c-2-3-4.5-4-4.5-4H9s-2.5 1-4.5 4C3.5 9 3 13.5 3 13.5c1.5 2 4.5 3 4.5 3L9 15h6l1.5 1.5s3-1 4.5-3c0 0-.5-4.5-1.5-5.5z"/></svg>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Dimas Prayogi. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart size={14} className="text-brand-purple fill-brand-purple" /> using React & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
