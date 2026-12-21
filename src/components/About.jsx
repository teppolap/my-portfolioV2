import React from 'react';
import { motion } from 'framer-motion';

const skillGroups = [
  {
    name: 'Languages',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
  },
  {
    name: 'Libraries & frameworks',
    skills: ['Angular', 'React', 'Tailwind CSS', 'Material UI', 'Express', 'Koa.js'],
  },
  {
    name: 'Cloud (AWS)',
    skills: ['Lambda', 'API Gateway', 'Bedrock', 'SES', 'CDK', 'S3', 'DynamoDB', 'Cognito', 'CloudWatch', 'CodeCommit'],
  },
  {
    name: 'AI',
    skills: ['Amazon Bedrock', 'RAG / Knowledge base search', 'LLM integrations'],
  },
  {
    name: 'Backend',
    skills: ['Node.js', 'REST APIs', 'Auth', 'Stripe API', 'SQL/NoSQL', 'PostgreSQL', 'MongoDB', 'Aurora', 'DynamoDB'],
  },
  {
    name: 'Testing',
    skills: ['Jest', 'Vitest', 'Playwright', 'MSW'],
  },
  {
    name: 'Tools & platforms',
    skills: ['Git', 'Docker Compose', 'CI/CD pipelines', 'VS Code', 'Kiro', 'Claude'],
  },
  {
    name: 'Other',
    skills: ['Webhooks', 'Responsive design'],
  },
];

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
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

  const paragraphVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <div className="my-12 px-4 sm:px-6 lg:px-8">
      <motion.h2 
        className="text-3xl font-bold tracking-tight text-slate-200 sm:text-4xl text-center p-6"
        variants={titleVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        About
      </motion.h2>
      
      {/* About Text Section */}
      <motion.div 
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <motion.div 
          className="text-center mb-8"
          variants={paragraphVariants}
        >
          <p className="text-left text-gray-700 dark:text-gray-300 transition-opacity duration-700 text-sm sm:text-base md:text-lg lg:text-xl">
            I'm a fullstack developer. I mostly use Angular, TypeScript, Node.js and AWS.
          </p>
        </motion.div>

        <motion.div 
          className="text-center mb-8"
          variants={paragraphVariants}
        >
          <p className="text-left text-gray-700 dark:text-gray-300 transition-opacity duration-700 text-sm sm:text-base md:text-lg lg:text-xl">
            Most recently I built an AI assistant and its security for a real estate SaaS
            product. I've delivered features to production and written tests for them.
          </p>
        </motion.div>

        <motion.div 
          className="text-center mb-8"
          variants={paragraphVariants}
        >
          <p className="text-left text-gray-700 dark:text-gray-300 transition-opacity duration-700 text-sm sm:text-base md:text-lg lg:text-xl">
            I keep learning through side projects and use AI as support in software
            development.
          </p>
        </motion.div>

        <motion.div 
          className="py-6 mt-8 space-y-6"
          variants={paragraphVariants}
        >
          {skillGroups.map((group) => (
            <div key={group.name} className="sm:flex sm:gap-6">
              <h3 className="mb-3 sm:mb-0 sm:w-36 shrink-0 text-sm sm:text-base font-semibold text-slate-400">
                {group.name}
              </h3>
              <ul className="flex flex-wrap content-start items-start gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="px-2.5 py-0.5 text-xs bg-cyan-400/10 text-cyan-300 rounded-full border border-cyan-400/20"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default About;
