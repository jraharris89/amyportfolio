import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Award, Users, Target } from 'lucide-react';

const MetricsBar = () => {
  const metrics = [
    {
      icon: TrendingUp,
      value: '16+',
      label: 'Years of Excellence',
      color: 'text-primary-700'
    },
    {
      icon: Award,
      value: 'Top 10%',
      label: 'Performance Driver',
      color: 'text-accent-700'
    },
    {
      icon: Users,
      value: 'National',
      label: 'Level Facilitator',
      color: 'text-primary-700'
    },
    {
      icon: Target,
      value: '#1',
      label: 'Ranked Trainer Nationally',
      color: 'text-accent-700'
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="relative py-20 bg-transparent">
      {/* Subtle glow effect that blends into the page */}
      <div className="absolute inset-0 bg-primary-500/5 blur-[120px] rounded-full transform -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
        >
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={index}
                variants={item}
                className="text-center group p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-neutral-200 hover:border-primary-300 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div className="mb-4 flex justify-center">
                  <div className={`p-3 rounded-xl bg-neutral-50 group-hover:bg-primary-50 transition-colors ${metric.color}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                </div>
                <div className={`text-4xl lg:text-5xl font-bold mb-2 font-display ${metric.color}`}>
                  {metric.value}
                </div>
                <div className="text-neutral-600 text-sm lg:text-base font-medium">
                  {metric.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Subtle divider that doesn't go full-width */}
      <div className="max-w-4xl mx-auto mt-16 h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent" />
    </section>
  );
};

export default MetricsBar;
