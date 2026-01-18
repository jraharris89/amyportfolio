import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Lightbulb, Target, Users } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'People-First Approach',
      description: 'Committed to developing individuals and unlocking their full potential through personalized coaching and mentorship.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation in Learning',
      description: 'Continuously evolving training methodologies to meet the dynamic needs of modern organizations and learners.'
    },
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'Focused on measurable outcomes that drive performance improvements and organizational success.'
    },
    {
      icon: Users,
      title: 'Collaborative Leadership',
      description: 'Building strong partnerships across teams and departments to create sustainable learning cultures.'
    }
  ];

  return (
    <section className="relative py-24 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-full aspect-[4/5] max-w-md mx-auto">
              {/* Decorative Background */}
              <div className="absolute -inset-4 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-3xl blur-2xl"></div>

              {/* Image Container */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden border-4 border-neutral-700/50 shadow-2xl bg-neutral-800">
                {/* Placeholder for secondary photo */}
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-neutral-700 to-neutral-800">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                      <Users className="w-12 h-12 text-white" />
                    </div>
                    <p className="text-neutral-400 text-sm">About Photo</p>
                  </div>
                </div>
                {/* Replace with: <img src="/path-to-about-photo.jpg" alt="Amy Hansen - About" className="w-full h-full object-cover" /> */}
              </div>

              {/* Accent Elements */}
              <motion.div
                className="absolute -top-6 -left-6 w-24 h-24 bg-primary-500/30 rounded-2xl blur-xl"
                animate={{
                  rotate: [0, 90, 0],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              <motion.div
                className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent-500/30 rounded-full blur-xl"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6">
              <span className="px-4 py-2 bg-primary-500/10 text-primary-400 rounded-full text-sm font-medium border border-primary-500/20">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Passionate About{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
                Developing Leaders
              </span>
            </h2>

            <div className="space-y-4 text-lg text-neutral-300 leading-relaxed mb-8">
              <p>
                With over 16 years of experience in leadership development and training, I've dedicated my career to empowering individuals and teams to reach their highest potential. My journey began at T-Mobile, where I progressed from frontline customer service to becoming a nationally ranked trainer and performance manager.
              </p>
              <p>
                Throughout my career, I've had the privilege of coaching hundreds of professionals, designing comprehensive training programs, and partnering with leadership teams to drive organizational excellence. My approach combines strategic thinking with genuine care for people's growth and development.
              </p>
              <p>
                What drives me is seeing the moment when someone discovers their capability to lead, to inspire others, and to achieve results they didn't think possible. I believe that exceptional leadership development isn't just about teaching skills—it's about transforming mindsets and building confidence.
              </p>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="p-6 bg-neutral-800/50 backdrop-blur-sm border border-neutral-700/50 rounded-xl hover:border-primary-500/50 transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary-400" />
                    </div>
                    <h3 className="text-white font-bold mb-2">{value.title}</h3>
                    <p className="text-neutral-400 text-sm leading-relaxed">{value.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
