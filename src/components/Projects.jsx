import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';

const Projects = ({ projects }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const techVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="my-12">
      <motion.div 
        className="grid grid-cols-1 gap-10 md:gap-12 max-w-4xl mx-auto px-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {projects.map((project, index) => (
          <motion.a 
            key={index} 
            href={project.link} 
            className="relative bg-transparent dark:bg-transparent p-6 md:p-8 rounded-lg shadow-lg groupblock group"
            aria-label={`View ${project.title}`}
            target="_blank"
            rel="noreferrer"
            variants={cardVariants}
            whileHover={{ 
              scale: 1.02,
              y: -5,
              transition: { duration: 0.3 }
            }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex flex-col">
              {/* Project Image */}
              <motion.div className="relative mb-6">
                <img
                  src={project.image}
                  loading="lazy"
                  alt={`Screenshot of ${project.title}`}
                  className="w-full h-64 md:h-80 object-cover rounded-lg"
                />
                <motion.div
                  className="absolute top-4 right-4 text-tech-text-color bg-gray-900/70 p-2 rounded-full backdrop-blur-sm"
                  whileHover={{ scale: 1.1 }}
                >
                  <FaExternalLinkAlt />
                </motion.div>
              </motion.div>

              {/* Project Title */}
              <motion.h3 
                className="text-xl md:text-2xl text-slate-300 font-normal mb-4 transition-colors group-hover:text-tech-text-color"
                variants={titleVariants}
              >
                {project.title}
              </motion.h3>

              {/* Project Description */}
              <motion.p 
                className="text-gray-400 dark:text-gray-300 mb-6 leading-relaxed text-base md:text-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                {project.description}
              </motion.p>

              {/* Technologies */}
              <motion.div 
                className="flex flex-wrap gap-2"
                variants={containerVariants}
              >
                {project.technologies.map((tech, techIndex) => (
                  <motion.span
                    key={techIndex}
                    className="text-xs md:text-sm bg-tech-bg-color text-tech-text-color px-3 py-1.5 rounded-lg font-medium"
                    variants={techVariants}
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </motion.a>
        ))}
      </motion.div>
    </div>
  );
};

export default Projects;
