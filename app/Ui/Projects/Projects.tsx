import React from "react";
import { demos } from "../../constants/constante";
import Image from "next/image";
import { ExternalLink, Globe } from "lucide-react";

const Projects = () => {
  return (
    <div id="projects" className="bg-black px-2 py-16 mt-20">
      <h1 className="text-neutral-200 text-center text-3xl md:text-4xl lg:text-5xl font-bold mb-12">
        <span className="bg-linear-to-r from-green-600 via-emerald-500 to-teal-400 bg-clip-text text-transparent">
          From Concept To Code
        </span>
      </h1>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="">
          {demos.map((item) => (
            <div
              key={item.id}
              className="group grid grid-cols-2 gap-4 mb-6 relative bg-linear-to-br from-gray-900 to-black rounded-2xl overflow-hidden border border-gray-800 hover:border-green-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-green-900/20"
            >
              {/* Image Container */}
              <div className="relative flex items-center justify-center min-h-64 md:min-h-50 overflow-hidden bg-gray-950 p-4">
                <div className="relative w-full h-64 md:h-80 flex items-center justify-center">
                  <Image
                    src={item.image}
                    alt={item.name}
                    className="object-contain group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    fill
                   
                  />
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />
                
               
              </div>

              {/* Content Container */}
              <div className="p-6 md:p-8">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    {item.name}
                  </h3>
                </div>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
                  {item.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    
                    {item.link ? (
                      <a
                        href={`https://${item.link}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 px-4 py-2 bg-linear-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-500 hover:to-emerald-500 transition-all duration-300 hover:scale-105 active:scale-95"
                      >
                        <Globe className="w-4 h-4" />
                        <span className="font-medium">Visit Website</span>
                        <ExternalLink className="w-4 h-4 ml-1" />
                      </a>
                    ) : (
                      <span className="flex items-center space-x-2 px-4 py-2 bg-gray-800 text-gray-400 rounded-lg cursor-not-allowed">
                        <Globe className="w-4 h-4" />
                        <span className="font-medium">Coming Soon</span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center space-x-4">
                   
                    {item.id === 1 && (
                      <span className="px-2 py-1 bg-green-900/30 text-green-400 text-xs font-medium rounded-full border border-green-800">
                        Live
                      </span>
                    )}
                  </div>
                </div>

                {/* Tech Stack Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.techs.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-800/50 text-gray-300 text-xs font-medium rounded-full border border-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-green-500/10 rounded-2xl pointer-events-none transition-all duration-500" />
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-linear-to-br from-gray-900/50 to-black/50 rounded-xl border border-gray-800">
            <div className="text-3xl md:text-4xl font-bold bg-linear-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              {demos.length}+
            </div>
            <div className="text-gray-400 mt-2">Projects Delivered</div>
          </div>
          <div className="text-center p-6 bg-linear-to-br from-gray-900/50 to-black/50 rounded-xl border border-gray-800">
            <div className="text-3xl md:text-4xl font-bold bg-linear-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              100%
            </div>
            <div className="text-gray-400 mt-2">Client Satisfaction</div>
          </div>
          <div className="text-center p-6 bg-linear-to-br from-gray-900/50 to-black/50 rounded-xl border border-gray-800">
            <div className="text-3xl md:text-4xl font-bold bg-linear-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              24/7
            </div>
            <div className="text-gray-400 mt-2">Support</div>
          </div>
          <div className="text-center p-6 bg-linear-to-br from-gray-900/50 to-black/50 rounded-xl border border-gray-800">
            <div className="text-3xl md:text-4xl font-bold bg-linear-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              ∞
            </div>
            <div className="text-gray-400 mt-2">Innovation</div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-8 text-lg max-w-2xl mx-auto">
            Ready to transform your ideas into reality? Let's build something amazing together.
          </p>
          <button className="group relative px-8 py-4 bg-linear-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-500 hover:to-emerald-500 transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden">
            <span className="relative z-10">Start Your Project</span>
            <div className="absolute inset-0 bg-linear-to-r from-green-500 to-emerald-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Projects;