"use client"
import React from "react";
// import StarsBackground from "../Ui/banner/StarsBackground";
import Image from "next/image";
import aboutNihal from "../assets/nihalPic.png"
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Experiences from "../Ui/About/experiences";

const StarsBackground = dynamic(() => import("../Ui/banner/StarsBackground"), {
  ssr: false,
});
const AboutPage = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <StarsBackground />
      
      <section className="relative z-10 text-white px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Texte avec animations */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-8">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                  Hey, I'm <span className="text-white">Nihal</span>
                </h1>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-xl md:text-2xl text-gray-300">A passionate</span>
                  <span className="relative">
                    <span className="bg-linear-to-r from-white via-green-500 to-neutral-500 bg-clip-text text-transparent font-bold text-2xl md:text-3xl">
                      Full-Stack Developer
                    </span>
                    <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-linear-to-r from-white via-green-500 to-neutral-500" />
                  </span>
                </div>
              </div>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-lg md:text-xl text-gray-300 leading-relaxed mb-6"
              >
                I craft digital experiences that blend technical excellence with 
                elegant design. My passion lies in building scalable, performant 
                applications that solve real-world problems.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="space-y-6"
              >
                <p className="text-gray-400 leading-relaxed">
                  With expertise spanning <span className="text-cyan-400 font-medium">React</span>, 
                  <span className="text-blue-400 font-medium"> Next.js</span>, and 
                  <span className="text-green-400 font-medium"> Node.js</span>, I bridge the gap 
                  between beautiful interfaces and robust backends. Every line of code I write 
                  is purposeful—aimed at creating maintainable, efficient solutions.
                </p>
                
                <p className="text-gray-400 leading-relaxed">
                  Beyond the screen, I'm driven by curiosity and continuous learning. 
                  Whether exploring emerging tech or refining my craft, I believe in 
                  growing with each project. Life's about balance, and I bring that 
                  philosophy into everything I build.
                </p>
                
                <div className="pt-6 border-t border-gray-800/50">
                  <p className="text-lg font-medium text-white">
                    Each day is a new opportunity to create, learn, and make an impact.
                  </p>
                </div>
              </motion.div>

             
            </motion.div>

            {/* Photo avec effet élégant */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative mx-auto max-w-md">
                {/* Effet de bordure gradient */}
                <div className="absolute -inset-0.5 bg-linear-to-r from-white via-green-500 to-neutral-500 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000" />
                
                {/* Conteneur principal de l'image */}
                <div className="relative bg-linear-to-br from-gray-900 to-black rounded-2xl overflow-hidden border border-gray-800/50 p-2">
                  <div className="relative aspect-3/4 overflow-hidden rounded-xl">
                    <Image
                      src={aboutNihal}
                      alt="Nihal Chaib - Full Stack Developer"
                      fill
                      className="object-cover object-top transition-transform duration-700 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority
                    />
                    
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
                    
                    {/* Points lumineux décoratifs */}
                    <div className="absolute top-6 right-6 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <div className="absolute bottom-10 left-8 w-2 h-2 bg-neutral-500 rounded-full" />
                  </div>
                </div>

                {/* Texte superposé */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-gray-900/80 backdrop-blur-sm border border-gray-700/50 rounded-xl px-6 py-3 shadow-2xl"
                >
                  <p className="text-sm font-medium text-center">
                    <span className="text-cyan-400">Building</span> •{" "}
                    <span className="text-purple-400">Learning</span> •{" "}
                    <span className="text-green-400">Growing</span>
                  </p>
                </motion.div>
              </div>

              {/* Éléments décoratifs */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/10 rounded-full blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-500/10 rounded-full blur-xl" />
            </motion.div>
          </div>
        </div>
      </section>
      <Experiences/>
    </div>
  );
};

export default AboutPage;