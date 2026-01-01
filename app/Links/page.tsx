"use client"
import dynamic from 'next/dynamic';
import Image from 'next/image';
import React, { useState } from 'react'
import { FaLinkedin, FaGithub, FaTelegram, FaEnvelope } from 'react-icons/fa';
import { FiGithub, FiLinkedin, FiMail, FiGlobe, FiMapPin, FiMessageSquare, FiDownload } from 'react-icons/fi';
import { SiWhatsapp } from 'react-icons/si';
import profile from "../assets/nihalPic.png"

const StarsBackground = dynamic(() => import("../Ui/banner/StarsBackground"), {
  ssr: false,
});

const ContactCard = () => {
  const [downloading, setDownloading] = useState(false);
  // Fonction pour télécharger le CV
  const handleDownloadCV = () => {
    setDownloading(true);

    // Créer un lien de téléchargement
    const link = document.createElement("a");
    link.href = "/CHAIB CV.pdf";
    link.download = "Nihal_Chaib_CV.pdf"; // Nom du fichier téléchargé
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Réinitialiser l'état après un délai
    setTimeout(() => {
      setDownloading(false);
    }, 2000);
  };
  const socialLinks = [
    {
      name: "LinkedIn",
      icon: <FiLinkedin className="w-6 h-6" />,
      url: "https://www.linkedin.com/in/nihal-chaib-1a3215208",
      color: "hover:text-[#0077B5]",
      bgColor: "group-hover:bg-[#0077B5]/20",
      borderColor: "group-hover:border-[#0077B5]/50",
    },
    {
      name: "GitHub",
      icon: <FiGithub className="w-6 h-6" />,
      url: "https://github.com/CHAIBNihal",
      color: "hover:text-gray-300",
      bgColor: "group-hover:bg-gray-800/20",
      borderColor: "group-hover:border-gray-800/50",
    },
    {
      name: "Telegram",
      icon: <FaTelegram className="w-6 h-6" />,
      url: "https://t.me/Nihalchaib",
      color: "hover:text-[#0088cc]",
      bgColor: "group-hover:bg-[#0088cc]/20",
      borderColor: "group-hover:border-[#0088cc]/50",
    },
    {
      name: "Email",
      icon: <FiMail className="w-6 h-6" />,
      // Lien direct Gmail avec template
      url: 'https://mail.google.com/mail/?view=cm&to=chaibnihal1@gmail.com&su=Contact%20depuis%20Portfolio&body=Bonjour%20Nihal,%0D%0A%0D%0AJe%20suis%20intéressé(e)%20par%20vos%20services...',
      color: "hover:text-[#EA4335]",
      bgColor: "group-hover:bg-[#EA4335]/20",
      borderColor: "group-hover:border-[#EA4335]/50",
    },
    {
      name: "WhatsApp",
      icon: <SiWhatsapp className="w-6 h-6" />,
      url: "https://wa.me/212766986771",
      color: "hover:text-[#25D366]",
      bgColor: "group-hover:bg-[#25D366]/20",
      borderColor: "group-hover:border-[#25D366]/50",
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <StarsBackground />

      {/* Effets visuels */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header Section */}
        <section className="text-center mb-12 md:mb-16">
          <div className="inline-block mb-4">
            <div className="w-24 h-1 bg-linear-to-r from-emerald-400 to-cyan-400 mx-auto rounded-full mb-2"></div>
          </div>
          <h1 className="text-white text-4xl md:text-6xl font-bold mb-4 tracking-tight">
            Let's Connect &{" "}
            <span className="bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Collaborate
            </span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Always open to discussing new opportunities and innovative projects
          </p>
        </section>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start justify-center">
          {/* Profile Card */}
          <div className="w-full lg:w-1/3">
            <div className="bg-linear-to-br from-gray-900/50 to-black/50 backdrop-blur-xl rounded-2xl border border-gray-800/50 p-6 md:p-8 shadow-2xl shadow-black/30 hover:shadow-cyan-500/10 transition-all duration-500">
              {/* Profile Image */}
              <div className="flex justify-center -mt-16 mb-6">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-linear-to-r from-emerald-400 to-cyan-400 rounded-full opacity-20 group-hover:opacity-30 blur transition duration-500"></div>
                  <Image
                    src={profile}
                    alt="Nihal Chaib"
                    width={120}
                    height={120}
                    className="relative rounded-full border-4  shadow-xl object-cover transform group-hover:scale-105 transition duration-300"
                  />
                </div>
              </div>

              {/* Profile Info */}
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  Nihal Chaib
                </h2>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 justify-center mb-6">
                  <span className="px-3 py-1 bg-linear-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 rounded-full text-emerald-300 text-sm font-medium">
                    Software Developer
                  </span>

                  <span className="px-3 py-1 bg-linear-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-full text-cyan-300 text-sm font-medium">
                    Freelancer
                  </span>
                </div>

                {/* Divider */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-800"></div>
                  </div>
                  <div className="relative flex justify-center">
                    <span className="px-3 bg-gray-900 text-gray-500 text-sm">
                      CONTACT INFO
                    </span>
                  </div>
                </div>

                {/* Contact Details */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                    <div className="p-2 bg-gray-800/50 rounded-lg">
                      <FiMapPin className="w-5 h-5 text-neutral-400" />
                    </div>
                    <span>Morocco</span>
                  </div>
                  <a
                    href="mailto:chaibnihal1@gmail.com"
                    className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group"
                  >
                    <div className="p-2 bg-gray-800/50 rounded-lg group-hover:bg-red-500/20 transition-colors">
                      <FiMail className="w-5 h-5 text-neutral-400" />
                    </div>
                    <span className="group-hover:text-red-300 transition-colors">
                      chaibnihal1@gmail.com
                    </span>
                  </a>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-8">
                  <a
                    href="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-linear-to-r from-emerald-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
                  >
                    <FiGlobe className="w-5 h-5" />
                    Portfolio
                  </a>
                  <a
                    href="https://wa.me/212766986771"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-linear-to-r from-green-500 to-emerald-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
                  >
                    <SiWhatsapp className="w-5 h-5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links Section */}
          <div className="w-full lg:w-2/3">
            <div className="bg-linear-to-br from-gray-900/50 to-black/50 backdrop-blur-xl rounded-2xl border border-gray-800/50 p-6 md:p-8 shadow-2xl shadow-black/30">
              {/* Section Header */}
              <div className="text-center mb-10">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                  Connect With Me
                </h3>
                <p className="text-gray-400">
                  Reach out through any platform you prefer
                </p>
              </div>

              {/* Social Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative overflow-hidden bg-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-xl p-6 transition-all duration-300 hover:scale-[1.02] ${social.borderColor}`}
                  >
                    {/* Background Effect */}
                    <div
                      className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${social.bgColor}`}
                    ></div>

                    {/* Icon Container */}
                    <div className="relative mb-4">
                      <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gray-800/50 group-hover:bg-gray-800/70 transition-colors">
                        <div
                          className={`text-white group-hover:scale-110 transition-transform ${social.color}`}
                        >
                          {social.icon}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="relative">
                      <h4
                        className={`text-lg font-semibold text-white mb-1 ${social.color}`}
                      >
                        {social.name}
                      </h4>
                      <p className="text-gray-400 text-sm">
                        {social.name === "Email"
                          ? "Send me an email"
                          : social.name === "WhatsApp"
                          ? "Chat with me"
                          : "Connect with me"}
                      </p>
                    </div>

                    {/* Arrow Indicator */}
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center ${social.bgColor} border ${social.borderColor}`}
                      >
                        <svg
                          className="w-3 h-3 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Additional Contact Info */}
              <div className="mt-12 pt-8 border-t border-gray-800/50">
                <h4 className="text-xl font-bold text-white mb-6 text-center">
                  Direct Contact
                </h4>
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1 text-center">
                    <div className="text-emerald-400 text-3xl font-bold mb-2">
                      24/7
                    </div>
                    <div className="text-gray-400">Response Time</div>
                  </div>
                  <div className="flex-1 text-center">
                    <div className="text-cyan-400 text-3xl font-bold mb-2">
                      100%
                    </div>
                    <div className="text-gray-400">Project Success</div>
                  </div>
                  <div className="flex-1 text-center">
                    <div className="text-purple-400 text-3xl font-bold mb-2">
                      Flexible
                    </div>
                    <div className="text-gray-400">Working Hours</div>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              {/* Section Quick Links - MODIFIÉE */}
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                {/* Bouton Download CV */}
                <button
                  onClick={handleDownloadCV}
                  disabled={downloading}
                  className={`px-4 py-2 text-sm border rounded-lg transition-all duration-300 flex items-center gap-2 ${
                    downloading
                      ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 cursor-wait"
                      : "text-gray-400 hover:text-white border-gray-800 hover:border-emerald-500 hover:bg-emerald-500/10"
                  }`}
                >
                  {downloading ? (
                    <>
                      <svg
                        className="animate-spin h-4 w-4 text-emerald-400"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Downloading...
                    </>
                  ) : (
                    <>
                      <FiDownload className="w-4 h-4" />
                      Download CV
                    </>
                  )}
                </button>

                {/* Bouton View Projects */}
                <button className="px-4 py-2 text-sm text-gray-400 hover:text-white border border-gray-800 hover:border-cyan-500 hover:bg-cyan-500/10 rounded-lg transition-colors flex items-center gap-2">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                  View Projects
                </button>

                {/* Bouton Schedule Call */}
                <a
                  href='https://mail.google.com/mail/?view=cm&to=chaibnihal1@gmail.com&su=Contact%20depuis%20Portfolio&body=Bonjour%20Nihal,%0D%0A%0D%0AJe%20voudrais%20r%C3%A9server%20une%20r%C3%A9union%20avec%20vous.'
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm text-gray-400 hover:text-white border border-gray-800 hover:border-purple-500 hover:bg-purple-500/10 rounded-lg transition-colors flex items-center gap-2"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  Schedule Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactCard;