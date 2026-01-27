import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, TrendingUp, Users, Award, CheckCircle, Plane, BookOpen, ArrowRight, ArrowLeft } from 'lucide-react';

const Timeline = () => {
  const [selectedJob, setSelectedJob] = useState(null);

  const timelineData = [
    {
      id: 7,
      company: 'Citibank',
      role: 'Credit Management Specialist',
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
      id: 1,
      company: 'T-Mobile',
      role: 'Learning & Development\nPerformance Manager',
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
      role: 'Operations Coach',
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
    }
  ];

  const handleJobClick = (jobId) => {
    setSelectedJob(selectedJob === jobId ? null : jobId);
  };

  return (
    <section id="timeline" className="relative py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary-900 mb-4">
            Career Trajectory &{' '}
            <span className="text-primary-700">
              Proven Impact
            </span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary-300 via-accent-300 to-primary-300"></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {timelineData.map((job, index) => {
              const Icon = job.icon;
              const isEven = index % 2 === 0;
              const isSelected = selectedJob === job.id;

              return (
                <motion.div
                  key={job.id}
                  layout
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
                            ? job.color === 'primary' ? 'bg-primary-700 shadow-lg shadow-primary-700/50' : 'bg-accent-700 shadow-lg shadow-accent-700/50'
                            : 'bg-white border-2 border-neutral-300 hover:border-primary-700'
                        }`}
                      >
                        <Icon className={`w-8 h-8 ${isSelected ? 'text-white' : 'text-neutral-500'}`} />
                      </motion.button>
                    </div>

                    {/* Job Card */}
                    <div className={`w-full md:w-5/12 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                      <motion.div
                        onClick={() => handleJobClick(job.id)}
                        whileHover={{ scale: 1.02 }}
                        className={`relative cursor-pointer p-6 rounded-2xl border transition-all duration-300 ${
                          isSelected
                            ? job.color === 'primary' ? 'bg-primary-50 border-primary-300 shadow-xl' : 'bg-accent-50 border-accent-300 shadow-xl'
                            : 'bg-white/80 backdrop-blur-sm border-neutral-200 hover:border-neutral-300'
                        }`}
                      >
                        {/* Arrow Indicator - Desktop - Inside box */}
                        <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 ${isEven ? 'left-6' : 'right-6'}`}>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            isSelected
                              ? job.color === 'primary' ? 'bg-primary-700' : 'bg-accent-700'
                              : 'bg-neutral-300'
                          } transition-colors duration-300`}>
                            {isEven ? (
                              <ArrowLeft className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-neutral-600'}`} />
                            ) : (
                              <ArrowRight className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-neutral-600'}`} />
                            )}
                          </div>
                        </div>

                        {/* Mobile Icon */}
                        <div className="md:hidden mb-4 flex justify-center">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            isSelected ? (job.color === 'primary' ? 'bg-primary-700' : 'bg-accent-700') : 'bg-neutral-200'
                          }`}>
                            <Icon className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-neutral-600'}`} />
                          </div>
                        </div>

                        <div className="text-sm text-primary-700 font-semibold mb-2">{job.period}</div>
                        <h3 className="text-2xl font-display font-bold text-primary-900 mb-1 whitespace-pre-line">{job.role}</h3>
                        <div className="text-neutral-700 mb-2">{job.company}</div>
                        <div className="text-sm text-neutral-600">{job.location}</div>
                      </motion.div>
                    </div>

                    {/* Impact Panel */}
                    <div className="w-full md:w-5/12 min-h-[100px]">
                      <AnimatePresence mode="popLayout">
                        {isSelected && (
                          <motion.div
                            layout
                            initial={{ opacity: 0, x: isEven ? 50 : -50, scale: 0.95 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: isEven ? 50 : -50, scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="relative z-20 bg-white/95 backdrop-blur-sm border border-neutral-200 rounded-2xl p-6 shadow-2xl"
                          >
                            <h4 className="text-lg font-bold text-primary-900 mb-4 flex items-center gap-2">
                              <Award className="w-5 h-5 text-accent-700" />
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
                                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center">
                                      <AchIcon className="w-4 h-4 text-primary-700" />
                                    </div>
                                    <div>
                                      <p className="text-primary-900 font-medium text-sm mb-1">{achievement.text}</p>
                                      <p className="text-neutral-600 text-xs">{achievement.metric}</p>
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
