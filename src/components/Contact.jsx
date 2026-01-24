import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would integrate with your backend/email service
    console.log('Form submitted:', formData);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="relative py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary-900 mb-4">
            Let's{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-700 to-accent-700">
              Connect
            </span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            Interested in discussing leadership development, training programs, or collaboration opportunities?
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-display font-bold text-primary-900 mb-6">Get in Touch</h3>
              <p className="text-neutral-700 leading-relaxed mb-8">
                I'm always open to discussing new opportunities, partnerships, or how I can help elevate your organization's leadership development initiatives.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6">
              <motion.a
                href="mailto:amytracyhansen@gmail.com"
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 p-4 bg-white/80 border border-neutral-200 rounded-xl hover:border-primary-300 transition-all duration-300 group shadow-sm"
              >
                <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                  <Mail className="w-6 h-6 text-primary-700" />
                </div>
                <div>
                  <div className="text-sm text-neutral-600 mb-1">Email</div>
                  <div className="text-primary-900 font-medium">amytracyhansen@gmail.com</div>
                </div>
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/amy-hansen-16b3a699/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 p-4 bg-white/80 border border-neutral-200 rounded-xl hover:border-primary-300 transition-all duration-300 group shadow-sm"
              >
                <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                  <Linkedin className="w-6 h-6 text-primary-700" />
                </div>
                <div>
                  <div className="text-sm text-neutral-600 mb-1">LinkedIn</div>
                  <div className="text-primary-900 font-medium">Connect on LinkedIn</div>
                </div>
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="bg-white/90 backdrop-blur-sm border border-neutral-200 rounded-2xl p-8 space-y-6 shadow-sm">
              {!isSubmitted ? (
                <>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg text-primary-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-700 focus:border-transparent transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg text-primary-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-700 focus:border-transparent transition-all"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg text-primary-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-700 focus:border-transparent transition-all resize-none"
                      placeholder="Tell me about your project or how I can help..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-6 py-4 bg-primary-900 hover:bg-primary-800 text-white rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-primary-900/50"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </motion.button>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12"
                >
                  <div className="w-20 h-20 bg-accent-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-10 h-10 text-accent-700" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary-900 mb-2">Message Sent!</h3>
                  <p className="text-neutral-600 text-center">Thank you for reaching out. I'll get back to you soon.</p>
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
