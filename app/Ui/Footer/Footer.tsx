'use client'
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaGithub, FaLinkedin, FaHeart, FaArrowRight, FaWhatsapp, FaTelegram, FaExternalLinkAlt } from 'react-icons/fa';
import { FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi';
import { SiNextdotjs, SiTailwindcss, SiVercel } from 'react-icons/si';
import logo from "../../assets/lightLogo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' },
  ];

  const socialLinks = [
    { 
      icon: <FaGithub />, 
      href: 'https://github.com/CHAIBNihal', 
      label: 'GitHub',
      color: 'hover:text-gray-300 hover:border-gray-300 hover:bg-gray-900/50'
    },
    { 
      icon: <FaLinkedin />, 
      href: 'https://www.linkedin.com/in/nihal-chaib-1a3215208', 
      label: 'LinkedIn',
      color: 'hover:text-[#0077B5] hover:border-[#0077B5] hover:bg-[#0077B5]/10'
    },
    { 
      icon: <FaWhatsapp />, 
      href: 'https://wa.me/212766986771', 
      label: 'WhatsApp',
      color: 'hover:text-[#25D366] hover:border-[#25D366] hover:bg-[#25D366]/10'
    },
    { 
      icon: <FaTelegram />, 
      href: 'https://t.me/Nihalchaib', 
      label: 'Telegram',
      color: 'hover:text-[#0088cc] hover:border-[#0088cc] hover:bg-[#0088cc]/10'
    },
  ];

  const contactInfo = [
    { icon: <FiMapPin className="w-4 h-4" />, text: 'Morocco' },
    { icon: <FiPhone className="w-4 h-4" />, text: '+212 7 66 98 67 71' },
    { icon: <FiMail className="w-4 h-4" />, text: 'chaibnihal1@gmail.com' },
  ];

  // Positions fixes pour les particules (pas de Math.random())
  const fixedParticles = React.useMemo(() => [
    { left: "5%", top: "15%", size: "8px" },
    { left: "25%", top: "65%", size: "6px" },
    { left: "45%", top: "35%", size: "7px" },
    { left: "65%", top: "85%", size: "9px" },
    { left: "85%", top: "25%", size: "5px" },
    { left: "15%", top: "75%", size: "8px" },
    { left: "75%", top: "45%", size: "6px" },
    { left: "35%", top: "95%", size: "7px" },
    { left: "95%", top: "55%", size: "9px" },
    { left: "55%", top: "5%", size: "5px" },
  ], []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription');
  };

  return (
    <footer className="relative bg-black border-t border-gray-900 text-white overflow-hidden">
      {/* Effets de particules - FIXES */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-900/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-900/5 rounded-full blur-3xl"></div>

        {/* Points lumineux FIXES - sans Math.random() */}
        {fixedParticles.map((particle, i) => (
          <div
            key={i}
            className="absolute bg-white/10 rounded-full animate-pulse"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              boxShadow: '0 0 10px 2px rgba(255, 255, 255, 0.1)'
            }}
          />
        ))}
      </div>

      {/* Bouton retour en haut */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-xl text-gray-400 hover:text-white hover:border-emerald-500 hover:bg-gray-900 transition-all duration-300 flex items-center justify-center group shadow-lg shadow-black/50"
        aria-label="Back to top"
      >
        <svg
          className="w-5 h-5 group-hover:-translate-y-1 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </button>

      <div className="relative z-10 container mx-auto px-4 py-12 md:py-16">
        {/* Section principale */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Logo et description */}
          <div className="space-y-6">
            <Link href="/" className="inline-block group">
              <div className="flex items-center space-x-3">
                <div className="relative w-14 h-14">
                  <Image
                    src={logo}
                    alt="Nihal Chaib Logo"
                    width={56}
                    height={56}
                    className="object-contain transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                  />
                </div>
                <div>
                  <span className="text-2xl font-bold bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                    Nihal Chaib
                  </span>
                  <p className="text-xs text-gray-500 mt-1">Full Stack Developer</p>
                </div>
              </div>
            </Link>

            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
              Passionate about creating innovative digital solutions. Let&apos;s
              transform your ideas into reality with cutting-edge technology.
            </p>

          </div>

          {/* Liens rapides - CORRIGÉ bg-linear-to-r */}
          <div>
            <h3 className="text-lg font-bold mb-6 pb-3 border-b border-gray-800 inline-flex items-center">
              <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Quick Links
              </span>
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-all duration-300 flex items-center group py-2"
                  >
                  
                    <span className="relative">
                      {link.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-px bg-linear-to-r from-emerald-400 to-cyan-400 group-hover:w-full transition-all duration-300"></span>
                    </span>
                    <FaExternalLinkAlt className="w-3 h-3 ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter - CORRIGÉ bg-linear-to-r */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-bold mb-6 pb-3 border-b border-gray-800 inline-flex items-center">
              <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Stay Updated
              </span>
            </h3>
            <div className="space-y-4">
              <p className="text-gray-400 text-sm">
                Subscribe to my newsletter for updates on new projects, tech
                insights, and development tips.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="flex-1 px-4 py-3 bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-white placeholder-gray-500 transition-all duration-300"
                    required
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-linear-to-r from-emerald-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 group"
                  >
                    <span>Subscribe</span>
                    <FiSend className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
                <p className="text-xs text-gray-500">
                  No spam ever. Unsubscribe at any time.
                </p>
              </form>
            </div>

            {/* Contact Info */}
            <div className="mt-8 pt-6 border-t border-gray-800/50">
              <h4 className="text-sm font-semibold text-gray-400 mb-4">
                Direct Contact
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-3 bg-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-lg hover:border-gray-700 transition-colors duration-300 group"
                  >
                    <div className="p-2 bg-gray-800 rounded-lg group-hover:bg-gray-700 transition-colors">
                      <div className="text-emerald-400">{info.icon}</div>
                    </div>
                    <span className="text-gray-300 text-sm">{info.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Séparateur - CORRIGÉ bg-linear-to-r */}
        <div className="relative my-8">
          <div className="h-px bg-linear-to-r from-transparent via-gray-800 to-transparent"></div>
        </div>

        {/* Bas de footer */}
        <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
          {/* Copyright et social */}
          <div className="text-gray-500 text-sm text-center md:text-left">
            <p>© {currentYear} Nihal Chaib. All rights reserved.</p>
            <p className="mt-1 flex items-center justify-center md:justify-start">
              Made with
              <FaHeart className="w-3 h-3 text-red-500 mx-1 animate-pulse" />
              and passion for innovation
            </p>
          </div>

          {/* Réseaux sociaux */}
          <div className="flex space-x-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-10 h-10 flex items-center justify-center bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg text-gray-400 transition-all duration-300 transform hover:-translate-y-1 ${social.color}`}
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Badge de disponibilité - CORRIGÉ bg-linear-to-r */}
        <div className="mt-8 pt-8 border-t border-gray-800/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="inline-flex items-center space-x-3 px-4 py-2 bg-linear-to-r from-gray-900 to-black border border-gray-800 rounded-xl">
              <div className="relative">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping absolute"></div>
                <div className="w-2 h-2 bg-emerald-500 rounded-full relative"></div>
              </div>
              <span className="text-sm text-gray-300">
                Available for new opportunities
              </span>
            </div>

            <a
              href="mailto:chaibnihal1@gmail.com?subject=Contact%20from%20Portfolio&body=Hello%20Nihal,%0A%0AI%20would%20like%20to%20discuss%20a%20project%20with%20you."
              className="text-sm text-gray-400 hover:text-white transition-colors flex items-center group"
            >
              Let&apos;s work together
              <FaArrowRight className="w-3 h-3 ml-2 transform group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* Bordure animée en bas - CORRIGÉ bg-linear-to-r */}
      <div className="relative h-px">
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-emerald-500/50 to-transparent animate-shimmer"></div>
      </div>

      <style >{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 3s infinite linear;
        }
      `}</style>
    </footer>
  );
};

export default Footer;