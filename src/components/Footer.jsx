import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-neutral-200 border-t border-neutral-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4"
            >
              <h3 className="text-2xl font-display font-bold text-primary-900 mb-2">
                Amy Hansen
              </h3>
              <p className="text-neutral-600 text-sm">
                Leadership Development Professional
              </p>
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h4 className="text-primary-900 font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#timeline"
                    className="text-neutral-600 hover:text-primary-700 transition-colors text-sm"
                  >
                    Career Timeline
                  </a>
                </li>
                <li>
                  <a
                    href="/amy-hansen-resume.pdf"
                    download
                    className="text-neutral-600 hover:text-primary-700 transition-colors text-sm"
                  >
                    Download Resume
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/amy-hansen-16b3a699/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-600 hover:text-primary-700 transition-colors text-sm"
                  >
                    LinkedIn Profile
                  </a>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Contact Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="text-primary-900 font-semibold mb-4">Connect</h4>
              <div className="space-y-3">
                <a
                  href="mailto:amytracyhansen@gmail.com"
                  className="flex items-center gap-2 text-neutral-400 hover:text-primary-400 transition-colors text-sm group"
                >
                  <Mail className="w-4 h-4" />
                  <span>amytracyhansen@gmail.com</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/amy-hansen-16b3a699/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-neutral-400 hover:text-primary-400 transition-colors text-sm group"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="pt-8 border-t border-neutral-800"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-neutral-600 text-sm">
              © {currentYear} Amy Hansen. All rights reserved.
            </p>
            <p className="text-neutral-600 text-sm flex items-center gap-2">
              Built with{' '}
              <Heart className="w-4 h-4 text-accent-700 fill-current inline" />{' '}
              for leadership excellence
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
