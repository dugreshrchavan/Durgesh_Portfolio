import React from "react";
import { FaGraduationCap, FaCalendar, FaUniversity, FaAward } from "react-icons/fa";

const Education = () => {
  const education = [
    {
      degree: "Master of Science in Computer Science",
      institution: "Dr. DY Patil Sciences & Computer Sciences College",
      period: "2023 - 2025",
      grade: "First Class",
      highlights: [
        "Specialization in Data Analytics",
        "Completed multiple data science projects",
        "Published research paper on machine learning applications",
        "Coursework: Advanced Database Systems, Machine Learning, Big Data Analytics"
      ]
    },
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "University of Pune",
      period: "2020 - 2023",
      grade: "First Class",
      highlights: [
        "Focus on programming fundamentals and software engineering",
        "Database management systems and algorithms",
        "Software engineering principles and practices",
        "Coursework: Data Structures, Operating Systems, Web Technologies"
      ]
    }
  ];

  const certifications = [
    { name: "Python for Data Science", issuer: "Coursera", year: "2023", duration: "3 months" },
    { name: "SQL Masterclass", issuer: "Udemy", year: "2023", duration: "2 months" },
    { name: "Power BI Fundamentals", issuer: "Microsoft", year: "2024", duration: "1 month" },
    { name: "Django Web Development", issuer: "Udemy", year: "2023", duration: "4 months" },
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Education & Certifications
            </span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education Timeline */}
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center">
              <FaGraduationCap className="mr-3 text-cyan-400" />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Academic Background
              </span>
            </h3>
            
            <div className="space-y-8">
              {education.map((edu, index) => (
                <div 
                  key={index}
                  className="relative pl-10 group"
                >
                  <div className="absolute left-0 top-6 w-6 h-6 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transform -translate-x-1/2 group-hover:scale-125 transition-transform duration-300"></div>
                  
                  {index < education.length - 1 && (
                    <div className="absolute left-0 top-12 bottom-0 w-1 bg-gradient-to-b from-cyan-500 to-purple-500 transform -translate-x-1/2"></div>
                  )}
                  
                  <div className="bg-gray-800/60 backdrop-blur-lg rounded-2xl p-6 border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-500">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <FaUniversity className="text-cyan-400 mr-3" />
                        <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                      </div>
                      <span className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 rounded-full text-sm">
                        {edu.grade}
                      </span>
                    </div>
                    
                    <p className="text-gray-300 mb-4">{edu.institution}</p>
                    
                    <div className="flex items-center text-gray-400 mb-4">
                      <FaCalendar className="mr-2" />
                      <span>{edu.period}</span>
                    </div>
                    
                    <ul className="space-y-2">
                      {edu.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start text-gray-300">
                          <span className="text-cyan-400 mr-2">▸</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center">
              <FaAward className="mr-3 text-purple-400" />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Certifications
              </span>
            </h3>
            
            <div className="grid grid-cols-1 gap-4 mb-12">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 border border-gray-700/30 hover:border-purple-400/50 hover:bg-gray-800/60 transition-all duration-300 group transform hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="text-lg font-semibold text-white">{cert.name}</h4>
                      <p className="text-gray-400">{cert.issuer}</p>
                    </div>
                    <div className="text-right">
                      <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                        {cert.year}
                      </span>
                      <p className="text-gray-500 text-sm mt-1">{cert.duration}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Skills Gained */}
            <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-lg rounded-2xl p-8 border border-gray-700/50">
              <h4 className="text-xl font-bold mb-6 text-white">Skills Gained</h4>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300">Data Analysis</span>
                    <span className="text-cyan-300">90%</span>
                  </div>
                  <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full w-5/6"></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300">Python Programming</span>
                    <span className="text-green-300">95%</span>
                  </div>
                  <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full w-19/20"></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300">Database Management</span>
                    <span className="text-purple-300">88%</span>
                  </div>
                  <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full w-22/25"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;