import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import headshot from '../assets/headshot.jpg';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Aurora background is rendered in App.jsx wrapper */}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block mb-6"
            >
              <span className="px-4 py-2 bg-accent-50 text-accent-800 rounded-full text-sm font-medium border border-accent-200">
                Leadership Development Expert
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-900 mb-4 leading-tight"
            >
              Transforming Operations Through{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-700 to-accent-700">
                Strategic Leadership
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg md:text-xl text-neutral-600 mb-6 leading-relaxed max-w-2xl"
            >
              16+ years of proven expertise in leadership development, high-impact training, and curriculum design.
              Consistently driving teams to top 10% performance rankings through strategic coaching and operational excellence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="/amy-hansen-resume.pdf"
                download
                className="group px-8 py-3 bg-primary-900 hover:bg-primary-800 text-white rounded-lg font-semibold text-base transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-primary-900/50"
              >
                <Download className="w-5 h-5" />
                <span>Download Resume</span>
              </a>

              <button
                onClick={() => {
                  const contactSection = document.getElementById('contact');
                  contactSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group px-8 py-3 bg-white hover:bg-neutral-50 text-primary-900 rounded-lg font-semibold text-base transition-all duration-300 flex items-center justify-center gap-2 border-2 border-neutral-300 hover:border-accent-700"
              >
                <span>Let's Connect</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column - Professional Headshot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Decorative Elements */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-700 to-accent-700 rounded-3xl blur-2xl opacity-20"></div>

              {/* Image Container */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-primary-700 shadow-2xl bg-white">
                <img src={headshot} alt="Amy Hansen" className="w-full h-full object-cover" />
              </div>

              {/* Floating accent shape */}
              <motion.div
                className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent-700/20 rounded-full blur-xl"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
