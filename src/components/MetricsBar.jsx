import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Award, Users, Target } from 'lucide-react';

const MetricsBar = () => {
  const metrics = [
    {
      icon: TrendingUp,
      value: '16+',
      label: 'Years of Excellence',
      color: 'text-primary-400'
    },
    {
      icon: Award,
      value: 'Top 10%',
      label: 'Performance Driver',
      color: 'text-accent-400'
    },
    {
      icon: Users,
      value: 'National',
      label: 'Level Facilitator',
      color: 'text-primary-400'
    },
    {
      icon: Target,
      value: '#1',
      label: 'Ranked Trainer Nationally',
      color: 'text-accent-400'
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
    <section className="relative py-16 bg-neutral-800/50 backdrop-blur-sm border-y border-neutral-700/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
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
                className="text-center group"
              >
                <div className="mb-4 flex justify-center">
                  <div className={`p-3 rounded-xl bg-neutral-900/50 border border-neutral-700/50 group-hover:border-neutral-600 transition-colors ${metric.color}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                </div>
                <div className={`text-4xl lg:text-5xl font-bold mb-2 font-display ${metric.color}`}>
                  {metric.value}
                </div>
                <div className="text-neutral-400 text-sm lg:text-base font-medium">
                  {metric.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default MetricsBar;
