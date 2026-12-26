import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaLinkedin, FaGithub, FaMapPin, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import About from '../components/About';
import Experience from '../components/Experience';
import Education from '../components/Education';
import Projects from '../components/Projects';
import Interests from '../components/Interests';
import { featuredProjects } from '../data/projects';
import profilePic from '../assets/profile-pic.webp';

const HomePage = () => {
  const [activeSection, setActiveSection] = useState('about');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  // Track the active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = [...document.querySelectorAll('section[id]')];
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      // The last section may be too short to ever reach the top of the screen
      const current = atBottom
        ? sections[sections.length - 1]
        : sections.filter((section) => section.getBoundingClientRect().top <= 120).pop();

      setActiveSection(current ? current.id : 'about');
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Navbar scroll detection
  useEffect(() => {
    const handleNavScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleNavScroll);
    return () => window.removeEventListener("scroll", handleNavScroll);
  }, []);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'About', path: '#about' },
    { name: 'Experience', path: '#experience' },
    { name: 'Projects', path: '#projects' },
    { name: 'Education', path: '#education' },
  ];

  const isNavActive = (name) => activeSection === name.toLowerCase();

  // Animation variants
  const headerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="dark">
      {/* Fixed Top Navbar */}
      <nav className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 z-50 ${
        isScrolled 
          ? "bg-gray-900/80 shadow-lg backdrop-blur-lg py-3 md:py-4" 
          : "bg-transparent py-4 md:py-6"
      }`}>
        {/* Logo / Name */}
        <a href="#about" className="text-lg font-bold text-slate-200 tracking-tight hover:text-white transition-colors">
          TL
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          {navLinks.map((link, i) => (
                        <a 
              key={i} 
              href={link.path}
              className={`group flex flex-col gap-0.5 text-xs font-bold uppercase tracking-widest transition-colors ${
                isNavActive(link.name) ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {link.name}
              <div className={`bg-cyan-400 h-0.5 transition-all duration-300 ${
                isNavActive(link.name) ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </a>
          ))}
          <a 
            href="/teppo-lappalainen-cv-en.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-0.5 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors"
          >
            My Resume
            <div className="bg-cyan-400 h-0.5 w-0 group-hover:w-full transition-all duration-300" />
          </a>

          {/* Social Icons */}
          <div className="flex items-center gap-3 border-l border-slate-700 pl-3 ml-1">
            <a 
              href="https://www.linkedin.com/in/teppo-lappalainen" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>
            <a 
              href="https://github.com/teppolap" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <FaGithub size={18} />
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-slate-200"
          onClick={() => setIsMenuOpen(true)}
          ref={menuButtonRef}
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </button>

        {/* Mobile Menu Overlay */}
        <div id="mobile-menu" className={`fixed top-0 left-0 w-full h-screen bg-gray-900 flex flex-col md:hidden items-center justify-center gap-8 transition-all duration-500 ${
          isMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0 invisible"
        }`}>
          <button 
            className="absolute top-4 right-4 text-slate-200" 
            aria-label="Close menu"
            onClick={() => setIsMenuOpen(false)}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {navLinks.map((link, i) => (
                        <a 
              key={i} 
              href={link.path} 
              onClick={() => setIsMenuOpen(false)}
              className="text-lg font-medium text-slate-200 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}

          <a 
            href="/teppo-lappalainen-cv-en.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
            className="text-lg font-medium text-slate-200 hover:text-white transition-colors"
          >
            My Resume
          </a>

          <div className="flex items-center gap-6 mt-4">
            <a 
              href="https://www.linkedin.com/in/teppo-lappalainen" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-200 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={24} />
            </a>
            <a 
              href="https://github.com/teppolap" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-200 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <FaGithub size={24} />
            </a>
          </div>
        </div>
      </nav>

      <div className="min-h-screen flex flex-col min-[1263px]:flex-row bg-gray-900 text-gray-100">
        {/* Centered Container */}
        <div className="flex flex-col min-[1263px]:flex-row min-[1263px]:justify-center min-[1263px]:items-start w-full min-[1263px]:w-4/5 mx-auto">
          {/* Left Side Header */}
          <motion.header 
            className="w-full min-[1263px]:w-1/2 min-[1263px]:sticky min-[1263px]:top-0 min-[1263px]:flex min-[1263px]:flex-col min-[1263px]:justify-between pt-16 min-[1263px]:py-12 min-[1263px]:pt-16 bg-gray-900 flex-shrink-0"
            variants={headerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="text-center min-[1263px]:text-left px-4 py-6 min-[1263px]:px-8 min-[1263px]:py-8 flex flex-col items-center min-[1263px]:items-start">
              {/* Image container */}
              <motion.div 
                className="relative"
                variants={imageVariants}
              >
                {/* Profile image */}
                <motion.img
                  src={profilePic}
                  alt="Teppo Lappalainen"
                  className="w-50 h-60 sm:w-60 sm:h-72 md:w-70 md:h-72 lg:w-60 lg:h-65 object-cover rounded-full mb-4"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 35px 60px -15px rgba(0, 0, 0, 0.9)",
                    transition: { duration: 0.3 }
                  }}
                />
              </motion.div>

              <motion.h1 
                className="text-3xl font-bold tracking-tight text-slate-200 sm:text-4xl"
                variants={itemVariants}
              >
                Teppo Lappalainen
              </motion.h1>
              <motion.h2 
                className="mt-3 text-base font-medium tracking-tight text-slate-200 sm:text-lg"
                variants={itemVariants}
              >
                Fullstack Software Engineer
              </motion.h2>
              <motion.p 
                className="mt-4 max-w-xs leading-normal text-slate-300 font-normal lg:max-w-none"
                variants={itemVariants}
              >
                <FaMapPin className=" text-slate-300 inline-block mr-2" />
                Jyväskylä, Finland
              </motion.p>

              {/* Contact & availability block */}
              <motion.div
                className="mt-6 w-full max-w-xs lg:max-w-none text-center min-[1263px]:text-left"
                variants={itemVariants}
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Get in touch
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-center min-[1263px]:justify-start gap-4">
                  <a
                    href="mailto:teppo.lappalainen28@gmail.com"
                    className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                    aria-label="Email"
                  >
                    <FaEnvelope size={20} />
                    <span className="text-sm">Email</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/teppo-lappalainen"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin size={20} />
                    <span className="text-sm">LinkedIn</span>
                  </a>
                </div>
              </motion.div>

              {/* On small screens this is shown at the end of the page instead */}
              <motion.div className="hidden min-[1263px]:block mt-8" variants={itemVariants}>
                <Interests />
              </motion.div>
            </div>

          </motion.header>

          {/* Right Side Content */}
          <motion.main 
            className="w-full min-[1263px]:w-1/2 pt-24 min-[1263px]:pt-24 min-[1263px]:pl-8 bg-gray-900"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <section id="about" className="pt-16 md:pt-0">
              <About />
            </section>
            <section id="experience" className="mb-24 scroll-mt-12">
              <motion.div 
                className="flex justify-center p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-200">
                  Working Experience
                </h2>
              </motion.div>
              <Experience />
            </section>
            <section id="projects" className="mb-24 scroll-mt-12">
              <motion.div 
                className="flex justify-center p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-200">
                  Projects
                </h2>
              </motion.div>
              <Projects projects={featuredProjects} />
              <div className="text-center">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-white transition-colors group"
                >
                  View all projects
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </section>
            <section id="education" className="mb-24 scroll-mt-12">
              <motion.div 
                className="flex justify-center p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-200">
                  Education
                </h2>
              </motion.div>
              <Education />
            </section>
            <div className="min-[1263px]:hidden px-4 mb-16">
              <Interests />
            </div>
            <motion.footer 
              className="text-center my-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p>© 2026 Teppo Lappalainen</p>
            </motion.footer>
          </motion.main>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
