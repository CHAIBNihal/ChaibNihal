"use client"
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Briefcase, Calendar, MapPin, ChevronDown, ExternalLink, Code, Database, Cpu, BarChart, Phone } from 'lucide-react'

const experiences = [
  {
    id: 1,
    title: "Full-stack Developer",
    titleColor : "text-cyan-400",
    company: "ORACEA SERVICE",
    type: "Freelance",
    period: "Feb 2025 - Jun 2025 · 5 months",
    location: "Casablanca · Remote",
    icon: <Briefcase className="w-5 h-5" />,
    tech: ["Next.js", "Express.js", "PostgreSQL", "Prisma", "Docker", "Kubernetes", "Microservices"],
    points: [
      "Developed a custom ERP solution based on microservices architecture",
      "Analyzed specifications and identified client's specific requirements",
      "Designed role-based interfaces for admin, manager, client, vendor, and seller",
      "Built backend with Express.js, PostgreSQL, and Prisma ORM",
      "Developed frontend with Next.js and modern responsive interfaces",
      "Integrated analytical dashboards with interactive charts and graphs",
      "Implemented unit testing and automated integration testing",
      "Applied microservices architecture with Docker containerization",
      "Ensured orchestration and scalability with Kubernetes"
    ],
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-900/20",
    borderColor: "border-blue-500/30"
  },
  {
    id: 2,
    title: "Full-stack Developer",
    company: "LUXE LIVING ESTATES",
    titleColor : "text-green-400",
    type: "Internship",
    period: "Jul 2024 - Aug 2024 · 2 months",
    location: "Marrakech-Safi, Morocco · Remote",
    icon: <Code className="w-5 h-5" />,
    tech: ["NextJs", "Node.js", "MongoDB", "Tailwndcss"],
    points: [
      "Developed a web reservation application with admin management platform",
      "Built admin dashboard to manage properties, bookings, messages, and clients",
      "Created client-facing website for browsing available properties and activities",
      "Implemented calendar-based property availability system",
      "Enabled online reservation system with secure booking process",
      "Designed detailed property descriptions and gallery systems"
    ],
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-900/20",
    borderColor: "border-green-500/30"
  },
  {
    id: 3,
    title: "Frontend Developer",
    company: "Hello World",
    type: "Internship",
    titleColor : "text-cyan-400",
    period: "Sep 2025 · 1 month",
    location: "Marrakech-Safi, Morocco · On-site",
    icon: <Cpu className="w-5 h-5" />,
    tech: ["Vue.js", "Nuxt.js", "Tailwind CSS", "pinia"],
    points: [
      "Frontend development and modern UI implementation",
      "Responsive design and user experience optimization",
      "Component-based architecture development",
      "Performance optimization and code quality assurance"
    ],
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-900/20",
    borderColor: "border-blue-500/30"
  },
  {
    id: 4,
    title: "React Native | Full Stack Js Web Developer",
    company: "Speria Soft",
    type: "Freelance",
    titleColor : "text-green-400",
    period: "Oct 2025 - Decem 2025 · 2 month",
    location: "Marrakech-Safi, Morocco · Remote",
    icon: <Briefcase className="w-5 h-5" />,
    tech: ["React", "React Native","TypeScript", "Tailwind CSS"],
    points: [
      "Frontend development and modern UI Mobile  implementation with React Native and expo",
      "Responsive design and user experience optimization",
      "Component-based architecture development",
      "Built backend with Express.js, MongoDb",
    ],
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-900/20",
    borderColor: "border-green-500/30"
  }, 

]

const ExperienceCard = ({ experience, index }: { experience: typeof experiences[0]; index: number }) => {
  const [isExpanded, setIsExpanded] = useState(index === 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`mb-6 ${experience.bgColor} backdrop-blur-sm border ${experience.borderColor} rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300`}
    >
      {/* En-tête de la carte */}
      <div 
        className="p-6 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            {/* Icône avec linear */}
            <div className={`p-3 rounded-xl bg-linear-to-br ${experience.color} shadow-lg`}>
              {experience.icon}
            </div>
            
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-3">
                <h3 className="text-xl font-bold text-white">{experience.title}</h3>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium bg-linear-to-r ${experience.color} text-white`}>
                    {experience.type}
                  </span>
                  <span className="text-gray-400 text-sm hidden md:inline">•</span>
                  <span className={`font-medium ${experience.titleColor}`} >{experience.company}</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4 text-gray-300 text-sm mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{experience.period}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{experience.location}</span>
                </div>
              </div>
              
              {/* Tags technologies */}
              <div className="flex flex-wrap gap-2">
                {experience.tech.map((tech, i) => (
                  <span 
                    key={i}
                    className="px-3 py-1 bg-gray-800/50 border text-neutral-300 border-gray-700 rounded-full text-xs font-medium hover:scale-105 transition-transform"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          {/* Bouton expand */}
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <ChevronDown className="w-6 h-6 text-gray-400" />
          </motion.div>
        </div>
      </div>
      
      {/* Contenu détaillé avec animation */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-gray-800/50 pt-6">
              <h4 className="text-lg font-semibold mb-4 text-white flex items-center gap-2">
                <BarChart className="w-5 h-5" />
                Key Contributions
              </h4>
              <ul className="space-y-3">
                {experience.points.map((point, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-3 text-gray-300"
                  >
                    <div className={`w-2 h-2 rounded-full mt-2 bg-linear-to-r ${experience.color}`} />
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>
              
              {/* Indicateurs visuels */}
              <div className="mt-6 pt-6 border-t border-gray-800/50 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm text-gray-400">Completed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                    <span className="text-sm text-gray-400">{experience.type}</span>
                  </div>
                </div>
                
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 rounded-lg text-sm font-medium transition-colors">
                  <ExternalLink className="w-4 h-4" />
                  View Details
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

const Experiences = () => {
  const [filter, setFilter] = useState('all')

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* En-tête avec animation */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-full mb-6">
            <Briefcase className="w-5 h-5 text-gray-400" />
            <span className="text-sm font-medium text-neutral-300">Professional Journey</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white/65">
            Work <span className="bg-linear-to-r from-white via-green-500 to-neutral-500 bg-clip-text text-transparent">Experience</span>
          </h1>
          
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Building innovative solutions across diverse domains, 
            from enterprise ERP systems to modern web applications
          </p>
        </motion.div>
        
        {/* Filtres */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-1">
            {['all', 'freelance', 'internship'].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === type 
                    ? 'bg-linear-to-r from-green-500 to-neutral-500 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {type === 'all' ? 'All Experiences' : 
                 type === 'freelance' ? 'Freelance Projects' : 'Internships'}
              </button>
            ))}
          </div>
        </motion.div>
        
        {/* Timeline */}
        <div className="relative">
          {/* Ligne de timeline verticale */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-linear-to-b from-blue-500/20 via-purple-500/20 to-cyan-500/20" />
          
          {/* Cartes d'expérience */}
          <div className="space-y-8">
            {experiences
              .filter(exp => filter === 'all' || exp.type.toLowerCase().includes(filter))
              .map((experience, index) => (
                <div key={experience.id} className="relative">
                  {/* Point sur la timeline */}
                  <div className={`absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-linear-to-r ${experience.color} z-10`} />
                  
                  {/* Carte positionnée alternativement */}
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:ml-auto md:pl-12' : 'md:mr-auto md:pr-12'} pl-8 md:pl-0`}>
                    <ExperienceCard experience={experience} index={index} />
                  </div>
                </div>
              ))}
          </div>
        </div>
        
        {/* Stats en bas
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: "Total Projects", value: "3", icon: "📊" },
            { label: "Experience", value: "8+", icon: "⏱️", suffix: "months" },
            { label: "Technologies", value: "10+", icon: "⚡" },
            { label: "Client Satisfaction", value: "100%", icon: "⭐" }
          ].map((stat, i) => (
            <div key={i} className="bg-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-xl p-6 text-center">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-white mb-1">
                {stat.value} {stat.suffix && <span className="text-sm">{stat.suffix}</span>}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div> */}
      </div>
    </div>
  )
}

export default Experiences