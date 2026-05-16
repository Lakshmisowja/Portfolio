import { useEffect, useState } from "react";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import {
  FaGithub,
  FaLinkedin,
  FaCode,
  FaEnvelope,
} from "react-icons/fa";

export default function GamePortfolio() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const particlesInit = async (main) => {
    await loadFull(main);
  };

  const projects = [
    {
      title: "FINAL BOSS — Personalized Learning AI",
      desc: "AI-powered personalized learning platform developed during hackathon.",
      xp: "+500 XP",
      tech: ["AI", "ML", "Hackathon"],
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200",
      link: "https://github.com/YagniThasmaisri/personalizedlearningai",
    },
    {
      title: "Signal Growth Predict",
      desc: "Machine learning based signal prediction and analytics system.",
      xp: "+300 XP",
      tech: ["Python", "Analytics", "ML"],
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200",
      link: "https://github.com/Lakshmisowja/signal-growth-predict",
    },
    {
      title: "Kirana Inventory",
      desc: "Inventory management and product organization application.",
      xp: "+250 XP",
      tech: ["Python", "Management", "System"],
      image:
        "https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1200",
      link: "https://github.com/Lakshmisowja/Kirana-Inventory",
    },
    {
      title: "Recilia — Minor Project",
      desc: "Collaborative development project focused on software fundamentals and teamwork.",
      xp: "+200 XP",
      tech: ["Development", "Teamwork", "Project"],
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200",
      link: "https://github.com/devarakondasandhya/Recilia",
    },
  ];

  const achievements = [
    "🏆 Kho-Kho Competition Winner",
    "🎖 NCC B & C Certificates",
    "🚀 IIT Hyderabad Hackathon",
    "📊 Deloitte Data Analytics Simulation",
  ];

  if (loading) {
    return (
      <div className="h-screen bg-black text-green-400 flex flex-col items-center justify-center font-mono">

        <h1 className="text-4xl mb-8 animate-pulse">
          Loading Player Profile...
        </h1>

        <div className="w-80 h-4 bg-zinc-800 rounded-full overflow-hidden">

          <div className="h-full bg-green-400 animate-[loading_3s_linear_forwards]" />

        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">

      {/* PARTICLES */}

      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: {
            color: {
              value: "#000000",
            },
          },
          fpsLimit: 60,
          particles: {
            color: {
              value: "#a855f7",
            },
            links: {
              color: "#a855f7",
              distance: 150,
              enable: true,
              opacity: 0.2,
              width: 1,
            },
            move: {
              enable: true,
              speed: 1,
            },
            number: {
              value: 60,
            },
            opacity: {
              value: 0.4,
            },
            size: {
              value: { min: 1, max: 4 },
            },
          },
        }}
        className="absolute inset-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">

        {/* NAVBAR */}

        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex justify-between items-center py-6"
        >

          <h1 className="text-3xl font-black text-purple-400">
            LS
          </h1>

          <div className="flex gap-6 text-zinc-300">

            <a href="#projects" className="hover:text-purple-400">
              Projects
            </a>

            <a href="#timeline" className="hover:text-purple-400">
              Timeline
            </a>

            <a href="#contact" className="hover:text-purple-400">
              Contact
            </a>

          </div>

        </motion.nav>

        {/* HERO */}

        <section className="min-h-screen flex items-center">

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >

            <p className="text-purple-400 tracking-[0.3em] mb-4">
              PLAYER PROFILE LOADED
            </p>

            <h1 className="text-6xl md:text-8xl font-black leading-tight">

              LAKSHMI

              <span className="block text-purple-400">
                SOWJANYA
              </span>

            </h1>

            <TypeAnimation
              sequence={[
                "AI Engineer",
                2000,
                "Data Analyst",
                2000,
                "Hackathon Explorer",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
              className="text-3xl text-purple-300 mt-6 font-bold"
            />

            {/* XP CARD */}

            <motion.div
              whileHover={{ scale: 1.03 }}
              className="bg-zinc-900/80 border border-purple-500/30 rounded-3xl p-6 mt-10 max-w-xl shadow-2xl shadow-purple-500/20 backdrop-blur-md"
            >

              <div className="flex justify-between mb-3">
                <span>LEVEL 23</span>
                <span>7800 / 10000 XP</span>
              </div>

              <div className="w-full h-4 bg-zinc-800 rounded-full overflow-hidden">

                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "78%" }}
                  transition={{ duration: 2 }}
                  className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
                />

              </div>

            </motion.div>

            <p className="text-zinc-300 text-lg max-w-2xl mt-8 leading-relaxed">
              Aspiring AI Engineer and Data Analytics enthusiast building futuristic
              solutions through machine learning, problem solving, hackathons,
              and real-world projects.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-zinc-700 hover:border-purple-500 hover:bg-purple-500/10 rounded-2xl font-bold transition-all"
              >
                View Resume
              </a>

            </div>

          </motion.div>

        </section>

        {/* SKILL TREE */}

        <section className="py-20">

          <h2 className="text-5xl font-black mb-12">
            Skill Tree
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {[
              "Python → Data Analytics → AI",
              "SQL → Databases → Optimization",
              "HTML/CSS → UI → Frontend",
              "Problem Solving → DSA → Competitive Coding",
            ].map((skill, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-zinc-900/70 border border-zinc-800 rounded-3xl p-8 shadow-xl"
              >

                <h3 className="text-xl font-bold text-purple-300">
                  {skill}
                </h3>

              </motion.div>
            ))}

          </div>

        </section>

        {/* PROJECTS */}

        <section id="projects" className="py-20">

          <h2 className="text-5xl font-black mb-12">
            Mission Log
          </h2>

          <div className="grid lg:grid-cols-2 gap-8">

            {projects.map((project, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="bg-zinc-900/70 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl"
              >

                <img
                  src={project.image}
                  alt={project.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-6">

                  <div className="flex justify-between mb-4">

                    <span className="text-purple-400 text-sm">
                      QUEST {index + 1}
                    </span>

                    <span className="text-green-400">
                      {project.xp}
                    </span>

                  </div>

                  <h3 className="text-2xl font-bold mb-4">
                    {project.title}
                  </h3>

                  <p className="text-zinc-400 leading-relaxed">
                    {project.desc}
                  </p>

                  <div className="flex gap-2 flex-wrap mt-5">

                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}

                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-6 text-purple-400 font-bold hover:text-purple-300"
                  >
                    View Project →
                  </a>

                </div>

              </motion.div>
            ))}

          </div>

        </section>

        {/* TIMELINE */}

        <section id="timeline" className="py-20">

          <h2 className="text-5xl font-black mb-12">
            Quest Timeline
          </h2>

          <div className="space-y-8">

            {[
              "2021 → Started Coding Journey",
              "2024 → Entered CSE World",
              "2025 → AI & Analytics Path",
              "2026 → Building Real-World Projects",
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className="bg-zinc-900/70 border border-zinc-800 rounded-3xl p-8"
              >

                <h3 className="text-2xl font-bold text-purple-300">
                  {item}
                </h3>

              </motion.div>
            ))}

          </div>

        </section>

        {/* ACHIEVEMENTS */}

        <section className="py-20">

          <h2 className="text-5xl font-black mb-12">
            Achievements Unlocked
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {achievements.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-r from-zinc-900 to-zinc-800 border border-zinc-700 rounded-3xl p-8"
              >

                <h3 className="text-xl font-bold">
                  {item}
                </h3>

              </motion.div>
            ))}

          </div>

        </section>

        {/* CONTACT */}

        <section id="contact" className="py-20 text-center">

          <motion.div
            whileHover={{ scale: 1.01 }}
            className="bg-gradient-to-r from-purple-900/40 to-blue-900/40 border border-purple-500/20 rounded-[2rem] p-12 backdrop-blur-md"
          >

            <h2 className="text-6xl font-black mb-8">
              READY FOR NEW QUESTS
            </h2>

            <p className="text-zinc-300 max-w-2xl mx-auto text-lg leading-relaxed mb-10">
              Open to internships, hackathons, collaborations,
              and exciting opportunities in AI and analytics.
            </p>

            <div className="flex flex-wrap justify-center gap-5">

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=parepallilakshmisowjanya@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-red-500 hover:bg-red-400 rounded-2xl font-bold flex items-center gap-3 transition-all"
              >
                <FaEnvelope />
                Gmail
              </a>

              <a
                href="https://github.com/Lakshmisowja"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-purple-600 hover:bg-purple-500 rounded-2xl font-bold flex items-center gap-3"
              >
                <FaGithub />
                GitHub
              </a>

              <a
                href="https://leetcode.com/u/Sowjanya_mahi/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-zinc-700 hover:border-yellow-400 rounded-2xl font-bold flex items-center gap-3"
              >
                <FaCode />
                LeetCode
              </a>

              <a
                href="https://www.linkedin.com/in/lakshmi-sowjanya-parepalli-a48911268/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-zinc-700 hover:border-purple-500 rounded-2xl font-bold flex items-center gap-3"
              >
                <FaLinkedin />
                LinkedIn
              </a>

            </div>

          </motion.div>

        </section>

        {/* FOOTER */}

        <footer className="py-10 text-center text-zinc-500 border-t border-zinc-800">
          Built by Lakshmi Sowjanya ⚡
        </footer>

      </div>

    </div>
  );
}