import React from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const Projects = () => {
  const projects = [
    {
      title: "Sales Dashboard - Power BI",
      description: "Interactive dashboard for analyzing sales data, tracking KPIs, and generating insights for business decisions.",
      technologies: ["Power BI", "Excel", "SQL", "DAX"],
      github: "https://github.com",
      live: "https://example.com",
      imageColor: "from-blue-500 to-cyan-500"
    },
    {
      title: "E-commerce Platform - Django",
      description: "Full-featured e-commerce platform with user authentication, product management, and payment integration.",
      technologies: ["Python", "Django", "PostgreSQL", "JavaScript", "Bootstrap"],
      github: "https://github.com",
      live: "https://example.com",
      imageColor: "from-green-500 to-teal-500"
    },
    {
      title: "Data Analysis Pipeline",
      description: "End-to-end data pipeline for processing, cleaning, and analyzing large datasets with automated reporting.",
      technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "SQL"],
      github: "https://github.com",
      live: "https://example.com",
      imageColor: "from-purple-500 to-pink-500"
    },
    {
      title: "Portfolio Website - React",
      description: "Responsive portfolio website showcasing projects and skills with modern UI/UX design.",
      technologies: ["React", "Tailwind CSS", "JavaScript", "React Router"],
      github: "https://github.com",
      live: "https://example.com",
      imageColor: "from-yellow-500 to-orange-500"
    },
    {
      title: "Customer Support System",
      description: "Ticketing system for managing customer queries with automated responses and analytics.",
      technologies: ["Python", "Django", "REST API", "React", "PostgreSQL"],
      github: "https://github.com",
      live: "https://example.com",
      imageColor: "from-red-500 to-pink-500"
    },
    {
      title: "Inventory Management",
      description: "Web application for tracking inventory, generating reports, and managing stock levels.",
      technologies: ["Django", "SQLite", "Bootstrap", "Chart.js"],
      github: "https://github.com",
      live: "https://example.com",
      imageColor: "from-indigo-500 to-purple-500"
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              My Projects
            </span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full mx-auto"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-6">
            A collection of my recent work showcasing skills in web development and data analysis
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-gray-700/50 bg-gray-800/40 backdrop-blur-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              {/* Project Image/Color Block */}
              <div className={`h-48 bg-gradient-to-br ${project.imageColor} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 flex space-x-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-black/30 rounded-full hover:bg-black/50 transition-colors"
                      title="View Code"
                    >
                      <FaGithub className="text-white" />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-black/30 rounded-full hover:bg-black/50 transition-colors"
                      title="Live Demo"
                    >
                      <FaExternalLinkAlt className="text-white" />
                    </a>
                  )}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1 bg-gray-900/50 text-gray-300 rounded-full text-sm border border-gray-700/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex space-x-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
                    >
                      <FaGithub />
                      <span>Code</span>
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
                    >
                      <FaExternalLinkAlt />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;