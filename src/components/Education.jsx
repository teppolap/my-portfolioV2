import React from 'react';
import { motion } from 'framer-motion';

const education = [
  {
    school: 'JAMK University of Applied Sciences',
    degree: 'Bachelor of Engineering, Information and Communication Technology',
    period: '2021 - 2025',
  },
  {
    school: 'Sipoon lukio',
    degree: 'Upper secondary school, matriculation examination',
    period: '2016 - 2019',
  },
];

const Education = () => (
  <div className="my-12 max-w-4xl mx-auto px-4">
    {education.map((item) => (
      <motion.div
        key={item.school}
        className="mb-8 px-6 py-5 bg-black/20 backdrop-blur-sm rounded-lg border border-gray-800 hover:border-cyan-400/50 transition-colors duration-300"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="text-lg font-semibold text-white">{item.school}</h3>
        <p className="text-cyan-400/90 text-sm font-medium mb-3">{item.period}</p>
        <p className="text-gray-300 text-sm leading-relaxed">{item.degree}</p>
      </motion.div>
    ))}
  </div>
);

export default Education;
