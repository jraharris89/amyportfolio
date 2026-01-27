import React from "react";
import { motion } from "framer-motion";
import { Heart, Lightbulb, Target, Users } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "People-First Approach",
      description:
        "Committed to developing individuals and unlocking their full potential through personalized coaching and mentorship.",
    },
    {
      icon: Lightbulb,
      title: "Innovation in Learning",
      description:
        "Continuously evolving training methodologies to meet the dynamic needs of modern organizations and learners.",
    },
    {
      icon: Target,
      title: "Results-Driven",
      description:
        "Focused on measurable outcomes that drive performance improvements and organizational success.",
    },
    {
      icon: Users,
      title: "Collaborative Leadership",
      description:
        "Building strong partnerships across teams and departments to create sustainable learning cultures.",
    },
  ];

  return (
    <section className="relative py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* 60/40 Asymmetrical Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Left Column - Image (40% - 2 columns) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative lg:col-span-2"
          >
            <div className="relative w-full aspect-[3/4] max-w-sm mx-auto lg:mx-0">
              {/* Softer, More Ethereal Background Gradient */}

              {/* Image Container with Thinner Border */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-accent-700 shadow-xl bg-white">
                {/* Placeholder for secondary photo */}
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-neutral-100 to-neutral-50">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-700 to-accent-700 flex items-center justify-center">
                      <Users className="w-12 h-12 text-white" />
                    </div>
                    <p className="text-neutral-600 text-sm">About Photo</p>
                  </div>
                </div>
                {/* Replace with: <img src="/path-to-about-photo.jpg" alt="Amy Hansen - About" className="w-full h-full object-cover" /> */}
              </div>

              {/* Softer Accent Elements */}
              <motion.div
                className="absolute -top-4 -left-4 w-20 h-20 bg-primary-600/15 rounded-2xl blur-2xl"
                animate={{
                  rotate: [0, 90, 0],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
              <motion.div
                className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent-600/15 rounded-full blur-2xl"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>

          {/* Right Column - Content (60% - 3 columns) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            {/* Pill Label Above Heading */}
            <div className="mb-4">
              <span className="inline-block px-4 py-2 bg-accent-50 text-accent-800 rounded-full text-sm font-medium border border-accent-200">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary-900 mb-6 leading-tight">
              Passionate About{" "}
              <span className="text-primary-700">Developing Leaders</span>
            </h2>

            {/* Improved Typography with Better Line Height */}
            <div className="space-y-5 text-base text-neutral-700 leading-[1.75] mb-10">
              <p>
                With over 16 years of experience in leadership development and
                training, I've dedicated my career to empowering individuals and
                teams to reach their highest potential. My journey began at
                T-Mobile, where I progressed from frontline customer service to
                becoming a nationally ranked trainer and performance manager.
              </p>
              <p>
                Throughout my career, I've had the privilege of coaching
                hundreds of professionals, designing comprehensive training
                programs, and partnering with leadership teams to drive
                organizational excellence.
              </p>
              <p>
                My approach combines strategic thinking with genuine care for
                people's growth and development. What drives me is seeing the
                moment when someone discovers their capability to lead, to
                inspire others, and to achieve results they didn't think
                possible.
              </p>
              <p>
                I believe that exceptional leadership development isn't just
                about teaching skills—it's about transforming mindsets and
                building confidence.
              </p>
            </div>

            {/* 2x2 Feature Cards Grid with Better Integration */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {values.map((value, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{
                      y: -4,
                      shadow: "0 8px 20px rgba(0,0,0,0.08)",
                    }}
                    className={`p-5 backdrop-blur-sm rounded-xl transition-all duration-300 ${
                      isEven
                        ? "bg-primary-50/80 border border-primary-200 hover:border-primary-300 shadow-[0_2px_8px_rgba(67,56,202,0.06)]"
                        : "bg-accent-50/80 border border-accent-200 hover:border-accent-300 shadow-[0_2px_8px_rgba(6,95,70,0.06)]"
                    }`}
                  >
                    <h3 className="text-primary-900 font-bold text-sm mb-2 leading-tight">
                      {value.title}
                    </h3>
                    <p className="text-neutral-600 text-xs leading-[1.6]">
                      {value.description}
                    </p>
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
