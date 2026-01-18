import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, TrendingUp, Users, Award, CheckCircle, Plane, BookOpen } from 'lucide-react';

const Timeline = () => {
  const [selectedJob, setSelectedJob] = useState(null);

  const timelineData = [
    {
      id: 1,
      company: 'T-Mobile',
      role: 'Learning & Development Performance Manager',
      period: 'March 2017 - August 2020',
      location: 'Global Care',
      color: 'primary',
      icon: Award,
      achievements: [
        {
          icon: TrendingUp,
          text: 'Partnered with Service Partner Site leadership to exceed customer expectations',
          metric: 'Through trainer observations, performance audits, and database tracking'
        },
        {
          icon: Users,
          text: 'Managed and developed training staff',
          metric: 'Ensuring compliance with enterprise training requirements'
        },
        {
          icon: Plane,
          text: 'Extensive travel to support partner sites',
          metric: '85% travel supporting multiple locations'
        },
        {
          icon: CheckCircle,
          text: 'Subject Matter Expert across multiple lines of business',
          metric: '@Work, T-Mobile for Business, Pay in Advance, General Care, SCNC, Activations, Telesales'
        },
        {
          icon: BookOpen,
          text: 'Facilitated large-scale product launches',
          metric: 'Curriculum updates and system rollouts nationwide'
        }
      ]
    },
    {
      id: 2,
      company: 'T-Mobile',
      role: 'Corporate Trainer',
      period: 'November 2013 - February 2017',
      location: 'Training Department',
      color: 'accent',
      icon: BookOpen,
      achievements: [
        {
          icon: Award,
          text: 'Number one nationally ranked trainer',
          metric: 'For performance and attrition metrics'
        },
        {
          icon: Users,
          text: 'Delivered comprehensive 9-week new hire training programs',
          metric: 'Ensuring strong foundation for new employees'
        },
        {
          icon: CheckCircle,
          text: 'Facilitated workshops and product launches',
          metric: 'Leadership development sessions across the organization'
        },
        {
          icon: TrendingUp,
          text: 'Strategic partnerships with operations and instructional design',
          metric: 'Continuous curriculum improvement'
        }
      ]
    },
    {
      id: 3,
      company: 'T-Mobile',
      role: 'Coach, Customer Care',
      period: 'November 2009 - October 2013',
      location: 'Customer Care',
      color: 'primary',
      icon: Users,
      achievements: [
        {
          icon: Award,
          text: 'Achieved top 10% team performance rankings',
          metric: 'At the site level consistently'
        },
        {
          icon: Users,
          text: 'Led a team of 17 representatives',
          metric: 'Focusing on culture, performance, and career development'
        },
        {
          icon: CheckCircle,
          text: 'Conducted coaching sessions and performance-based action plans',
          metric: 'Call calibrations and quality improvements'
        },
        {
          icon: TrendingUp,
          text: 'Designed CSR development plans',
          metric: 'For career progression and skill advancement'
        }
      ]
    },
    {
      id: 4,
      company: 'T-Mobile',
      role: 'Senior Representative',
      period: 'September 2005 - October 2009',
      location: 'Customer Service',
      color: 'accent',
      icon: TrendingUp,
      achievements: [
        {
          icon: CheckCircle,
          text: 'Supported team performance through trend analysis',
          metric: 'Provided feedback and specialty training'
        },
        {
          icon: Users,
          text: 'Facilitated team huddles and training sessions',
          metric: 'As needed for skill development'
        },
        {
          icon: Award,
          text: 'Managed team incentives and recognition programs',
          metric: 'Daily performance updates and motivation'
        }
      ]
    },
    {
      id: 5,
      company: 'T-Mobile',
      role: 'Customer Service Representative',
      period: 'July 2004 - September 2005',
      location: 'Customer Service',
      color: 'primary',
      icon: Briefcase,
      achievements: [
        {
          icon: CheckCircle,
          text: 'Provided top-tier customer service',
          metric: 'Billing, troubleshooting, and account changes'
        },
        {
          icon: TrendingUp,
          text: 'Handled up to 100 calls daily',
          metric: 'Maintaining performance metrics and exceeding satisfaction goals'
        }
      ]
    },
    {
      id: 6,
      company: 'Bogus Basin Ski Resort',
      role: 'Customer Service Management',
      period: 'June 2023 - February 2024',
      location: 'Membership Sales',
      color: 'accent',
      icon: Users,
      achievements: [
        {
          icon: CheckCircle,
          text: 'Oversaw membership sales',
          metric: 'Ensuring seamless customer service and operational excellence'
        },
        {
          icon: Users,
          text: 'Provided training and guidance to team members',
          metric: 'Enhanced overall service quality'
        }
      ]
    },
    {
      id: 7,
      company: 'Citibank',
      role: 'Customer Service Representative',
      period: 'August 2024 - Current',
      location: 'Customer Service',
      color: 'primary',
      icon: Briefcase,
      achievements: [
        {
          icon: CheckCircle,
          text: 'Delivered exceptional customer service',
          metric: 'Addressing inquiries and resolving account-related concerns'
        },
        {
          icon: TrendingUp,
          text: 'Maintained performance metrics',
          metric: 'While ensuring positive customer experience'
        }
      ]
    }
  ];

  const handleJobClick = (jobId) => {
    setSelectedJob(selectedJob === jobId ? null : jobId);
  };

  return (
    <section id="timeline" className="relative py-24 bg-gradient-to-b from-neutral-900 via-neutral-800 to-neutral-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Career Trajectory &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
              Proven Impact
            </span>
          </h2>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            Click on any position to explore detailed achievements and measurable results
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary-500/50 via-accent-500/50 to-primary-500/50"></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {timelineData.map((job, index) => {
              const Icon = job.icon;
              const isEven = index % 2 === 0;
              const isSelected = selectedJob === job.id;

              return (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className={`flex flex-col md:flex-row gap-8 items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                    {/* Timeline Node */}
                    <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 z-10">
                      <motion.button
                        onClick={() => handleJobClick(job.id)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isSelected
                            ? `bg-${job.color}-500 shadow-lg shadow-${job.color}-500/50`
                            : 'bg-neutral-800 border-2 border-neutral-700 hover:border-primary-500'
                        }`}
                      >
                        <Icon className={`w-8 h-8 ${isSelected ? 'text-white' : 'text-neutral-400'}`} />
                      </motion.button>
                    </div>

                    {/* Job Card */}
                    <div className={`w-full md:w-5/12 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                      <motion.div
                        onClick={() => handleJobClick(job.id)}
                        whileHover={{ scale: 1.02 }}
                        className={`cursor-pointer p-6 rounded-2xl border transition-all duration-300 ${
                          isSelected
                            ? `bg-${job.color}-500/10 border-${job.color}-500/50 shadow-xl`
                            : 'bg-neutral-800/50 border-neutral-700/50 hover:border-neutral-600'
                        }`}
                      >
                        {/* Mobile Icon */}
                        <div className="md:hidden mb-4 flex justify-center">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            isSelected ? `bg-${job.color}-500` : 'bg-neutral-700'
                          }`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                        </div>

                        <div className="text-sm text-primary-400 font-semibold mb-2">{job.period}</div>
                        <h3 className="text-2xl font-display font-bold text-white mb-1">{job.role}</h3>
                        <div className="text-neutral-400 mb-2">{job.company}</div>
                        <div className="text-sm text-neutral-500">{job.location}</div>
                      </motion.div>
                    </div>

                    {/* Impact Panel - Desktop */}
                    <div className="hidden md:block w-5/12">
                      <AnimatePresence>
                        {isSelected && (
                          <motion.div
                            initial={{ opacity: 0, x: isEven ? 50 : -50, height: 0 }}
                            animate={{ opacity: 1, x: 0, height: 'auto' }}
                            exit={{ opacity: 0, x: isEven ? 50 : -50, height: 0 }}
                            transition={{ duration: 0.4 }}
                            className="bg-neutral-900/90 backdrop-blur-sm border border-neutral-700 rounded-2xl p-6 shadow-2xl"
                          >
                            <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                              <Award className="w-5 h-5 text-accent-400" />
                              Key Achievements & Impact
                            </h4>
                            <div className="space-y-4">
                              {job.achievements.map((achievement, idx) => {
                                const AchIcon = achievement.icon;
                                return (
                                  <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex gap-3"
                                  >
                                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center">
                                      <AchIcon className="w-4 h-4 text-primary-400" />
                                    </div>
                                    <div>
                                      <p className="text-white font-medium text-sm mb-1">{achievement.text}</p>
                                      <p className="text-neutral-400 text-xs">{achievement.metric}</p>
                                    </div>
                                  </motion.div>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Impact Panel - Mobile */}
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4 }}
                        className="md:hidden mt-4 bg-neutral-900/90 backdrop-blur-sm border border-neutral-700 rounded-2xl p-6 shadow-2xl"
                      >
                        <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                          <Award className="w-5 h-5 text-accent-400" />
                          Key Achievements & Impact
                        </h4>
                        <div className="space-y-4">
                          {job.achievements.map((achievement, idx) => {
                            const AchIcon = achievement.icon;
                            return (
                              <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex gap-3"
                              >
                                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center">
                                  <AchIcon className="w-4 h-4 text-primary-400" />
                                </div>
                                <div>
                                  <p className="text-white font-medium text-sm mb-1">{achievement.text}</p>
                                  <p className="text-neutral-400 text-xs">{achievement.metric}</p>
                                </div>
                              </motion.div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
