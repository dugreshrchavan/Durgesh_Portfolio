import React from "react";
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaChevronRight } from "react-icons/fa";

const Experience = () => {
  const experiences = [
    {
      title: "Python & Django Developer Intern",
      company: "ZPlus Cyber Secure Technologies Pvt. Ltd",
      period: "Oct 2025 - present",
      location: "Pune, India",
      description: [
        "Developed and maintained web applications using Django framework",
        "Implemented RESTful APIs for data exchange between systems",
        "Worked with PostgreSQL databases and optimized SQL queries",
        "Collaborated with team members using Git version control",
        "Participated in code reviews and agile development processes"
      ],
      tags: ["Python", "Django", "PostgreSQL", "REST APIs", "Git", "Agile"]
    },
    {
      title: "Data Analysis Projects",
      company: "Academic & Personal Projects",
      period: "Jul-2024 - Mar-2025",
      location: "Pune, India",
      description: [
        "Analyzed large datasets using Python (Pandas, NumPy, Scikit-learn)",
        "Created interactive dashboards with Power BI for business insights",
        "Developed predictive models for various business use cases",
        "Presented findings through comprehensive reports and visualizations",
        "Implemented ETL pipelines for data processing"
      ],
      tags: ["Python", "Pandas", "Power BI", "Data Analysis", "Machine Learning", "ETL"]
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Experience & Projects
            </span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 h-full w-1 bg-gradient-to-b from-cyan-500 to-purple-500 transform -translate-x-1/2"></div>
            
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className={`relative mb-12 ${index % 2 === 0 ? 'md:pr-1/2 md:pl-12' : 'md:pl-1/2 md:pr-12'}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-6 h-6 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transform -translate-x-1/2 z-10"></div>
                
                {/* Content Card */}
                <div className="ml-8 md:ml-0">
                  <div className={`bg-gray-800/60 backdrop-blur-lg rounded-2xl p-8 border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-500 ${
                    index % 2 === 0 ? 'md:mr-6' : 'md:ml-6'
                  }`}>
                    <div className="flex flex-col md:flex-row md:items-start justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                        <p className="text-lg text-cyan-300 font-medium">{exp.company}</p>
                      </div>
                      <div className="mt-2 md:mt-0">
                        <span className="px-4 py-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 rounded-full font-medium">
                          {exp.period}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center text-gray-400 mb-6">
                      <FaMapMarkerAlt className="mr-2 text-sm" />
                      <span className="mr-6">{exp.location}</span>
                      <FaCalendarAlt className="mr-2 text-sm" />
                      <span>{exp.period}</span>
                    </div>
                    
                    <ul className="space-y-3 mb-6">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start text-gray-300">
                          <FaChevronRight className="text-cyan-400 mt-1 mr-3 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag, i) => (
                        <span 
                          key={i}
                          className="px-3 py-1 bg-gray-900/50 text-gray-300 rounded-full text-sm border border-gray-700/50 hover:border-cyan-400/50 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-gradient-to-r from-gray-800/60 to-gray-900/60 backdrop-blur-lg rounded-2xl p-8 border border-gray-700/50">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-cyan-300 mb-2">15+</div>
              <div className="text-gray-400">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-300 mb-2">100%</div>
              <div className="text-gray-400">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-300 mb-2">24/7</div>
              <div className="text-gray-400">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;