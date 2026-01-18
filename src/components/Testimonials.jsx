import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      quote: "Amy's strategic approach to leadership development transformed our team's performance. Her ability to coach individuals while maintaining sight of organizational goals is exceptional.",
      author: "Senior Operations Director",
      company: "T-Mobile",
      role: "Leadership Team"
    },
    {
      quote: "As a nationally ranked trainer, Amy consistently delivered top-tier training programs that set the standard across the organization. Her expertise in curriculum design is unmatched.",
      author: "Training & Development VP",
      company: "T-Mobile",
      role: "Learning & Development"
    },
    {
      quote: "Amy's coaching style is both empowering and results-driven. She helped our team achieve top 10% performance rankings through her innovative approach to performance management.",
      author: "Customer Care Manager",
      company: "T-Mobile",
      role: "Operations Management"
    },
    {
      quote: "Her facilitation skills are remarkable. Amy has the unique ability to engage large audiences while ensuring every participant feels heard and valued. A true expert in her field.",
      author: "Learning Strategist",
      company: "T-Mobile",
      role: "Instructional Design"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-24 bg-gradient-to-b from-neutral-800 to-neutral-900 overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-96 h-96 bg-primary-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Professional{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
              Endorsements
            </span>
          </h2>
          <p className="text-xl text-neutral-400">
            What colleagues and leaders say about working with Amy
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative">
          {/* Quote Icon */}
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-10">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center shadow-xl rotate-12">
              <Quote className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Testimonial Card */}
          <div className="bg-neutral-800/50 backdrop-blur-sm border border-neutral-700/50 rounded-3xl p-12 md:p-16 shadow-2xl min-h-[400px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                {/* Quote Text */}
                <p className="text-2xl md:text-3xl text-neutral-200 font-light leading-relaxed mb-10 italic">
                  "{testimonials[currentIndex].quote}"
                </p>

                {/* Author Info */}
                <div className="space-y-2">
                  <div className="text-xl font-bold text-white">
                    {testimonials[currentIndex].author}
                  </div>
                  <div className="text-primary-400 font-medium">
                    {testimonials[currentIndex].role}
                  </div>
                  <div className="text-neutral-400">
                    {testimonials[currentIndex].company}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center gap-6 mt-10">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-neutral-800 border border-neutral-700 hover:border-primary-500 flex items-center justify-center transition-all duration-300 group"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6 text-neutral-400 group-hover:text-primary-400" />
            </motion.button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className="group"
                  aria-label={`Go to testimonial ${index + 1}`}
                >
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'w-8 bg-gradient-to-r from-primary-500 to-accent-500'
                        : 'w-2 bg-neutral-600 group-hover:bg-neutral-500'
                    }`}
                  />
                </button>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-neutral-800 border border-neutral-700 hover:border-primary-500 flex items-center justify-center transition-all duration-300 group"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6 text-neutral-400 group-hover:text-primary-400" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
