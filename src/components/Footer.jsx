import React from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaArrowUp, FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import profilePhoto from "../assets/durgesh-photo.jpg"; // Add this import

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-gray-800/50 bg-gradient-to-b from-gray-900/50 to-gray-900 mt-20">
      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 hover:-translate-y-1"
        aria-label="Back to top"
      >
        <FaArrowUp className="text-xl" />
      </button>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Info with Photo */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              {/* Profile Photo */}
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full blur opacity-50"></div>
                <div className="relative h-14 w-14 rounded-full overflow-hidden border-2 border-gray-800">
                  <img
                    src={profilePhoto}
                    alt="Durgesh Chavan"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = `
                        <div class="w-full h-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                          <span class="text-lg font-bold text-white">DC</span>
                        </div>
                      `;
                    }}
                  />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold">Durgesh Chavan</h3>
                <p className="text-gray-400 text-sm">Python Developer & Data Analyst</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Passionate about transforming data into actionable insights and building innovative solutions.
            </p>
            <div className="flex items-center text-sm text-gray-500">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              Available for opportunities
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { path: "/", label: "Home" },
                { path: "/about", label: "About" },
                { path: "/skills", label: "Skills" },
                { path: "/experience", label: "Experience" },
                { path: "/education", label: "Education" },
                { path: "/projects", label: "Projects" },
                { path: "/contact", label: "Contact" },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-0 h-px bg-cyan-400 group-hover:w-3 mr-2 transition-all duration-300"></span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Services</h4>
            <ul className="space-y-3">
              {[
                { service: "Data Analysis", icon: "📊" },
                { service: "Web Development", icon: "💻" },
                { service: "Data Visualization", icon: "📈" },
                { service: "Database Management", icon: "🗄️" },
                { service: "Technical Support", icon: "🔧" },
              ].map((item) => (
                <li key={item.service} className="flex items-center">
                  <span className="mr-2">{item.icon}</span>
                  <span className="text-gray-400">{item.service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Get In Touch</h4>
            <div className="flex space-x-4 mb-6">
              <a
                href="https://linkedin.com/in/durgesh3507"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800/50 rounded-lg hover:bg-blue-600/20 transition-all duration-300 transform hover:-translate-y-1 group"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="text-gray-400 group-hover:text-blue-400 text-xl" />
              </a>
              <a
                href="https://github.com/dugreshrchavan"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800/50 rounded-lg hover:bg-gray-700/20 transition-all duration-300 transform hover:-translate-y-1 group"
                aria-label="GitHub"
              >
                <FaGithub className="text-gray-400 group-hover:text-white text-xl" />
              </a>
              <a
                href="mailto:durgesh.rc08@gmail.com"
                className="p-3 bg-gray-800/50 rounded-lg hover:bg-red-600/20 transition-all duration-300 transform hover:-translate-y-1 group"
                aria-label="Email"
              >
                <FaEnvelope className="text-gray-400 group-hover:text-red-400 text-xl" />
              </a>
            </div>
            <div className="space-y-3">
              <a
                href="mailto:durgesh.rc08@gmail.com"
                className="flex items-center text-gray-400 hover:text-white transition-colors"
              >
                <FaEnvelope className="mr-3 text-sm" />
                durgesh.rc08@gmail.com
              </a>
              <a
                href="tel:+917249582390"
                className="flex items-center text-gray-400 hover:text-white transition-colors"
              >
                <span className="mr-3">📞</span>
                +91-7249582390
              </a>
              <div className="flex items-center text-gray-400">
                <span className="mr-3">📍</span>
                Pune, India
              </div>
            </div>
            
            {/* Download CV Link */}
            <div className="mt-6">
              <Link
                to="/cv"
                className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-colors text-sm"
              >
                <span>📄 Download CV</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright & Attribution */}
        <div className="text-center pt-8 border-t border-gray-800/50">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-gray-400">
                © {currentYear} Durgesh Chavan
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Python Developer | Data Analyst Fresher
              </p>
            </div>
         
          </div>
          
          {/* Visitor Counter (Optional) */}
          <div className="mt-4 text-gray-600 text-sm">
            <span>🚀 Ready to collaborate on exciting projects!</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;