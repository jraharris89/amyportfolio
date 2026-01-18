import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Target,
  BookOpen,
  TrendingUp,
  Lightbulb,
  MessageSquare,
  GraduationCap,
  CheckCircle,
  Video,
  FileText,
  BarChart,
  Heart
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Leadership Strategy',
      color: 'primary',
      skills: [
        { name: 'Leadership Development', icon: Users },
        { name: 'Strategic Planning', icon: Target },
        { name: 'Performance Management', icon: TrendingUp },
        { name: 'Coaching & Mentoring', icon: MessageSquare },
        { name: 'Organizational Development', icon: BarChart },
        { name: 'Relationship Building', icon: Heart }
      ]
    },
    {
      title: 'Training Facilitation',
      color: 'accent',
      skills: [
        { name: 'Large-Scale Facilitation', icon: Users },
        { name: 'Workshop Facilitation', icon: BookOpen },
        { name: 'Remote Facilitation', icon: Video },
        { name: 'Classroom Management', icon: GraduationCap },
        { name: 'Train-the-Trainer Programs', icon: CheckCircle }
      ]
    },
    {
      title: 'Instructional Design',
      color: 'primary',
      skills: [
        { name: 'Curriculum Development', icon: BookOpen },
        { name: 'Curriculum Design', icon: FileText },
        { name: 'Instructional Design', icon: Lightbulb },
        { name: 'E-Learning Development', icon: Video },
        { name: 'Needs Assessment', icon: Target },
        { name: 'Training Program Design', icon: CheckCircle }
      ]
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="relative py-24 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Skills &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
              Expertise
            </span>
          </h2>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            Comprehensive capabilities spanning leadership, facilitation, and instructional design
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
              className="bg-neutral-800/50 backdrop-blur-sm border border-neutral-700/50 rounded-2xl p-8 hover:border-neutral-600 transition-all duration-300"
            >
              {/* Category Header */}
              <div className="mb-6">
                <h3 className={`text-2xl font-display font-bold text-${category.color}-400 mb-2`}>
                  {category.title}
                </h3>
                <div className={`w-16 h-1 bg-gradient-to-r from-${category.color}-500 to-${category.color}-600 rounded-full`}></div>
              </div>

              {/* Skills Grid */}
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="space-y-3"
              >
                {category.skills.map((skill, skillIndex) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skillIndex}
                      variants={item}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-3 p-3 rounded-lg bg-neutral-900/50 hover:bg-neutral-900 transition-all duration-200 group"
                    >
                      <div className={`flex-shrink-0 w-10 h-10 rounded-lg bg-${category.color}-500/10 flex items-center justify-center group-hover:bg-${category.color}-500/20 transition-colors`}>
                        <Icon className={`w-5 h-5 text-${category.color}-400`} />
                      </div>
                      <span className="text-neutral-300 font-medium group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Additional Competencies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex flex-wrap gap-3 justify-center">
            {[
              'Cross-Functional Collaboration',
              'Change Management',
              'Performance Metrics',
              'Quality Assurance',
              'Team Development',
              'Process Improvement'
            ].map((competency, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="px-5 py-2.5 bg-gradient-to-r from-neutral-800 to-neutral-700 border border-neutral-600/50 text-neutral-300 rounded-full text-sm font-medium hover:border-primary-500/50 transition-all duration-200"
              >
                {competency}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
