'use client'
import React from "react";
import { demos } from "../constants/constante";
import Image from "next/image";
import { ExternalLink, Globe, Github, Eye, Star, Zap, Code2, Palette, Server } from "lucide-react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
const StarsBackground = dynamic(() => import("../Ui/banner/StarsBackground"), {
  ssr: false,
});
const Projects = () => {
  return (
    <div id="projects" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      {/* Hero Header */}
        <StarsBackground />
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-full mb-6">
          <Code2 className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-medium text-white">Featured Projects</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl text-white/90 font-bold mb-6">
          From <span className="bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">Concept</span> 
          {" "}to <span className="bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">Code</span>
        </h1>
        
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Each project is a unique journey of problem-solving, innovation, and technical excellence
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto">
        {/* Projects Grid */}
        <div className="space-y-8">
          {demos.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              {/* Card Container */}
              <div className="grid lg:grid-cols-2 gap-8 relative bg-linear-to-br from-gray-900/50 to-black/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-gray-800 hover:border-emerald-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-900/10">
                {/* Left Side - Image & Visuals */}
                <div className="relative overflow-hidden min-h-100 lg:min-h-125 p-8">
                  <div className="absolute inset-0 bg-linear-to-br from-emerald-900/10 via-transparent to-cyan-900/10" />
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-4 right-4 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl" />
                  <div className="absolute bottom-4 left-4 w-32 h-32 bg-cyan-500/10 rounded-full blur-xl" />
                  
                  {/* Project Image */}
                  <div className="relative h-full w-full rounded-2xl overflow-hidden border border-gray-800/50 bg-gray-950 p-2">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    
                    {/* Overlay linear */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                    
                    
                    
                    {/* Tech Preview */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex flex-wrap gap-2">
                        {item.techs.slice(0, 3).map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1.5 bg-black/60 backdrop-blur-sm border border-gray-800 rounded-lg text-xs font-medium text-gray-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {item.techs.length > 3 && (
                          <span className="px-3 py-1.5 bg-black/60 backdrop-blur-sm border border-gray-800 rounded-lg text-xs font-medium text-gray-400">
                            +{item.techs.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Content */}
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  {/* Project Category */}
                  <div className="inline-flex items-center gap-2 mb-6">
                    <div className="p-2 bg-emerald-900/30 border border-emerald-800/30 rounded-lg">
                      {item.id === 1 ? <Server className="w-4 h-4 text-emerald-400" /> : 
                       item.id === 2 ? <Palette className="w-4 h-4 text-cyan-400" /> : 
                       <Code2 className="w-4 h-4 text-purple-400" />}
                    </div>
                    <span className="text-sm font-medium text-gray-400">
                      {item.id === 1 ? "Full Stack" : item.id === 2 ? "UI/UX Design" : "Web App"}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    {item.name}
                    <div className="w-16 h-1 bg-linear-to-r from-emerald-500 to-cyan-500 rounded-full mt-2" />
                  </h3>

                  {/* Project Description */}
                  <p className="text-gray-300 text-lg leading-relaxed mb-8">
                    {item.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {item.techs.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-2 bg-gray-900/50 border border-gray-800 rounded-lg text-sm font-medium text-gray-300 hover:border-emerald-500/30 hover:text-emerald-300 transition-all duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-4 mt-auto pt-6 border-t border-gray-800/50">
                    {item.link ? (
                      <>
                        <a
                          href={`https://${item.link}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-6 py-3 bg-linear-to-r from-emerald-600 to-cyan-600 text-white font-semibold rounded-xl hover:from-emerald-500 hover:to-cyan-500 transition-all duration-300 hover:scale-105 active:scale-95 group/btn"
                        >
                          <Globe className="w-5 h-5" />
                          <span>Live Demo</span>
                          <ExternalLink className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                        </a>
                        
                      </>
                    ) : (
                      null
                    )}
                    
                   
                  </div>
                </div>

               
                <div className="absolute inset-0 bg-linear-to-r from-emerald-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>

              {/* Project Number */}
              <div className="absolute left-0 top-11 -translate-y-1/2 z-10 hidden lg:block">
                <div className="w-12 h-12 bg-linear-to-br from-emerald-500 to-cyan-500 rounded-tr-xl rounded-br-xl flex items-center justify-center shadow-2xl">
                  <span className="text-lg font-bold text-white">0{item.id}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            {
              icon: <Zap className="w-8 h-8 text-emerald-400" />,
              value: `${demos.length}+`,
              label: "Projects Delivered",
              color: "from-emerald-500/20 to-emerald-600/10"
            },
            {
              icon: <Star className="w-8 h-8 text-cyan-400" />,
              value: "100%",
              label: "Client Satisfaction",
              color: "from-cyan-500/20 to-cyan-600/10"
            },
            {
              icon: <Code2 className="w-8 h-8 text-purple-400" />,
              value: "15+",
              label: "Technologies",
              color: "from-purple-500/20 to-purple-600/10"
            },
            {
              icon: <Server className="w-8 h-8 text-blue-400" />,
              value: "∞",
              label: "Innovation",
              color: "from-blue-500/20 to-blue-600/10"
            }
          ].map((stat, index) => (
            <div 
              key={index}
              className={`p-6 bg-linear-to-br ${stat.color} backdrop-blur-sm border border-gray-800 rounded-2xl text-center hover:border-emerald-500/30 transition-all duration-300 hover:scale-105`}
            >
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-gray-900/50 rounded-xl">
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="relative max-w-2xl mx-auto p-8 rounded-3xl bg-linear-to-br from-gray-900/50 to-black/50 backdrop-blur-sm border border-gray-800 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Ready to Build Something Amazing?
              </h3>
              <p className="text-gray-400 mb-8 text-lg">
                Let's transform your vision into a powerful digital solution
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="group relative px-8 py-4 bg-linear-to-r from-emerald-600 to-cyan-600 text-white font-semibold rounded-xl hover:from-emerald-500 hover:to-cyan-500 transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden">
                  <span className="relative z-10">Start Your Project</span>
                  <div className="absolute inset-0 bg-linear-to-r from-emerald-500 to-cyan-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>
                
               
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;