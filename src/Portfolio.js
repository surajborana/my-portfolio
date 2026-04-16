import React from 'react';
import { motion } from 'framer-motion';

export default function Portfolio() {
  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      {/* Hero Section */}
      <section className="text-center py-20">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-4xl font-bold"
        >
          Suraj Borana
        </motion.h1>
        <p className="mt-4 text-lg">Frontend Developer | Shopify Developer</p>
        <p className="mt-2 text-gray-400">
          Building responsive and modern web experiences
        </p>
      </section>

      {/* About */}
      <section className="px-6 py-10 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">About Me</h2>
        <p className="text-gray-300">
          I am an entry-level web developer from Jodhpur with skills in HTML,
          CSS, JavaScript, and Shopify. I enjoy creating responsive UI and
          continuously improving my skills.
        </p>
      </section>

      {/* Skills */}
      <section className="px-6 py-10 bg-gray-800">
        <h2 className="text-2xl font-semibold mb-6 text-center">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
          {[
            'HTML',
            'CSS',
            'Bootstrap',
            'JavaScript',
            'jQuery',
            'Shopify Liquid',
          ].map((skill, i) => (
            <div key={i} className="bg-gray-700 p-4 rounded-xl">
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="px-6 py-10 max-w-5xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6 text-center">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { name: 'Law Prep', link: 'https://law-prep-bice.vercel.app/' },
            {
              name: 'Nifty Trader',
              link: 'https://nifty-trader-lyart.vercel.app/',
            },
            { name: 'Foresight', link: 'https://foresight-ebon.vercel.app/' },
            { name: 'Furni', link: 'https://furni-omega.vercel.app/' },
            { name: 'HealthX', link: 'https://healthx-two.vercel.app/' },
            { name: 'Nifty IPO', link: 'https://nifty-ipo.vercel.app/' },
          ].map((project, i) => (
            <div key={i} className="bg-gray-800 p-5 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold">{project.name}</h3>
              <a
                href={project.link}
                target="_blank"
                className="text-blue-400"
                rel="noreferrer"
              >
                Live Demo
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="px-6 py-10 bg-gray-800 text-center">
        <h2 className="text-2xl font-semibold mb-4">Contact</h2>
        <p>Email: surajborana43@gmail.com</p>
        <p>Phone: +91 8769723578</p>
        <p>Location: Jodhpur, Rajasthan</p>
      </section>
    </div>
  );
}
