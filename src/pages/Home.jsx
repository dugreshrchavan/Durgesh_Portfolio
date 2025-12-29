import React from "react";
import { Link } from "react-router-dom";
import { FaChevronDown, FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import profilePhoto from "../assets/durgesh-photo.jpg";

const Home = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-background to-surface">
      <div className="container mx-auto px-4 py-20 text-center">
        {/* Profile Image */}
        <div className="relative inline-block mb-8 group">
          <div className="absolute -inset-1 bg-gradient-primary rounded-full blur opacity-70 group-hover:opacity-100 transition-all duration-300 group-hover:duration-200"></div>
          <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-background shadow-2xl">
            <img
              src={profilePhoto}
              alt="Durgesh Chavan"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = `
                  <div class="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <span class="text-6xl font-bold text-gradient">
                      DC
                    </span>
                  </div>
                `;
              }}
            />
          </div>
          
          {/* Status Indicator */}
          <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center animate-bounce border-4 border-background shadow-lg">
            <span className="text-xs font-bold">👨‍💻</span>
          </div>
          
          {/* Animated Ring */}
          <div className="absolute -inset-4 rounded-full border-2 border-primary/30 animate-pulse"></div>
          <div className="absolute -inset-6 rounded-full border border-secondary/20 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="block text-gray-300 mb-4">Hello, I'm</span>
          <span className="text-gradient animate-gradient block">
            Durgesh Chavan
          </span>
        </h1>

        {/* Tagline */}
        <div className="mb-8 max-w-3xl mx-auto">
          <p className="text-xl md:text-2xl text-gray-300 mb-4">
            Python Developer & Data Analyst
          </p>
          <p className="text-lg text-gray-400 leading-relaxed">
            Passionate about creating elegant solutions to complex problems
            <span className="block text-accent/80 mt-2 text-sm md:text-base">
              Building the future with clean code and data-driven insights
            </span>
          </p>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-6 mb-12">
          {[
            { 
              icon: <FaLinkedin />, 
              label: "LinkedIn", 
              href: "https://linkedin.com/in/durgesh3507", 
              color: "bg-gradient-to-br from-blue-600 to-blue-700"
            },
            { 
              icon: <FaGithub />, 
              label: "GitHub", 
              href: "https://github.com/dugreshrchavan", 
              color: "bg-gradient-to-br from-gray-800 to-gray-900"
            },
            { 
              icon: <FaEnvelope />, 
              label: "Email", 
              href: "mailto:durgesh.rc08@gmail.com", 
              color: "bg-gradient-to-br from-primary/90 to-secondary/90"
            },
          ].map((social, index) => (
            <a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative"
              aria-label={social.label}
            >
              <div className={`relative p-4 rounded-2xl ${social.color} hover:shadow-glow transition-all duration-300 transform hover:-translate-y-2`}>
                <div className="absolute inset-0 bg-white/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative text-2xl transform group-hover:scale-110 transition-transform duration-300">
                  {social.icon}
                </div>
              </div>
              <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap bg-surface/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-gray-700/50">
                {social.label}
              </span>
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          <Link 
            to="/contact"
            className="group relative px-8 py-4 rounded-xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-primary opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute inset-0 bg-gradient-primary blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
            <span className="relative text-white font-semibold text-lg flex items-center justify-center gap-2">
              Get In Touch
              <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
            </span>
          </Link>
          
          <Link 
            to="/projects"
            className="group relative px-8 py-4 rounded-xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-surface border border-gray-700/50 group-hover:border-primary/30 transition-all duration-300"></div>
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative text-gray-300 group-hover:text-white font-semibold text-lg">
              View Projects
            </span>
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-20">
          {[
            { value: "2+", label: "Years Experience", icon: "⏳", color: "from-cyan-500 to-blue-500" },
            { value: "15+", label: "Projects Done", icon: "🚀", color: "from-purple-500 to-pink-500" },
            { value: "10+", label: "Happy Clients", icon: "😊", color: "from-green-500 to-emerald-500" },
            { value: "5+", label: "Certifications", icon: "📜", color: "from-orange-500 to-amber-500" },
          ].map((stat, index) => (
            <div 
              key={index} 
              className="glass-dark rounded-2xl p-6 transition-all duration-300 group hover:-translate-y-2 hover:shadow-glow"
            >
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center text-xl mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-white mb-1 group-hover:scale-105 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm text-center group-hover:text-gray-300 transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Preview */}
        <div className="max-w-3xl mx-auto mb-16">
          <h3 className="text-lg text-gray-400 mb-6">Working with modern technologies</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {['Python', 'React', 'Node.js', 'MongoDB', 'SQL', 'Git'].map((tech, idx) => (
              <div 
                key={idx} 
                className="px-4 py-2 bg-surface/50 backdrop-blur-sm rounded-full border border-gray-700/30 text-gray-300 text-sm hover:border-primary/50 hover:text-primary transition-all duration-300"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <Link to="/about" className="flex flex-col items-center group">
            <span className="text-sm text-gray-400 mb-2 group-hover:text-accent transition-colors duration-300">
              Discover More
            </span>
            <div className="relative w-10 h-10 rounded-full bg-surface/50 border border-gray-700/50 flex items-center justify-center group-hover:border-accent/50 transition-all duration-300">
              <FaChevronDown className="text-accent/80 group-hover:text-accent transition-colors duration-300" />
            </div>
          </Link>
        </div>

        {/* Background Elements */}
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
    </section>
  );
};

export default Home;