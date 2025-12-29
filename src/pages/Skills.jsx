import React from "react";
import { 
  FaPython, FaDatabase, FaFileExcel, FaChartBar, 
  FaCode, FaReact, FaGitAlt, FaLinux, FaServer, FaCloud 
} from "react-icons/fa";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming & Development",
      skills: [
        { icon: <FaPython />, name: "Python", level: 90, color: "from-yellow-500 to-blue-500" },
        { icon: <FaCode />, name: "Django", level: 85, color: "from-green-500 to-teal-500" },
        { icon: <FaReact />, name: "React", level: 75, color: "from-cyan-500 to-blue-500" },
        { icon: <FaPython />, name: "Pandas", level: 88, color: "from-purple-500 to-pink-500" },
        { icon: <FaPython />, name: "NumPy", level: 85, color: "from-blue-500 to-indigo-500" },
        { icon: <FaGitAlt />, name: "Git", level: 80, color: "from-orange-500 to-red-500" },
      ]
    },
    {
      title: "Data & Analytics",
      skills: [
        { icon: <FaDatabase />, name: "SQL", level: 90, color: "from-blue-500 to-cyan-500" },
        { icon: <FaDatabase />, name: "MySQL", level: 85, color: "from-blue-600 to-blue-800" },
        { icon: <FaDatabase />, name: "PostgreSQL", level: 80, color: "from-blue-400 to-blue-600" },
        { icon: <FaFileExcel />, name: "Excel", level: 88, color: "from-green-500 to-emerald-500" },
        { icon: <FaChartBar />, name: "Power BI", level: 85, color: "from-yellow-500 to-orange-500" },
        { icon: <FaChartBar />, name: "Data Visualization", level: 82, color: "from-yellow-400 to-orange-400" },
      ]
    },
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Technical Skills
            </span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full mx-auto"></div>
        </div>

        <div className="space-y-12">
          {skillCategories.map((category, catIndex) => (
            <div key={catIndex} className="group">
              <h3 className="text-2xl font-bold mb-8 flex items-center">
                <span className="bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent">
                  {category.title}
                </span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex}
                    className="relative group/skill overflow-hidden"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover/skill:opacity-10 transition-opacity duration-500 rounded-2xl`}></div>
                    
                    <div className="relative bg-gray-800/40 backdrop-blur-lg rounded-2xl p-6 border border-gray-700/50 hover:border-gray-600/50 transition-all duration-500 group-hover/skill:-translate-y-1">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`text-3xl bg-gradient-to-br ${skill.color} bg-clip-text text-transparent`}>
                          {skill.icon}
                        </div>
                        <span className="text-2xl font-bold text-white">{skill.level}%</span>
                      </div>
                      
                      <h4 className="text-xl font-semibold text-gray-200 mb-3">
                        {skill.name}
                      </h4>
                      
                      <div className="mb-4">
                        <div className="flex justify-between text-sm text-gray-400 mb-1">
                          <span>Beginner</span>
                          <span>Expert</span>
                        </div>
                        <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden">
                          <div 
                            className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000`}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold mb-8 text-center">
            <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Soft Skills & Attributes
            </span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { 
                title: "Problem Solving", 
                description: "Analytical approach to complex challenges",
                icon: "💡",
                color: "from-cyan-500 to-blue-500"
              },
              { 
                title: "Communication", 
                description: "Clear and effective communication skills",
                icon: "🗣️",
                color: "from-purple-500 to-pink-500"
              },
              { 
                title: "Team Collaboration", 
                description: "Works effectively in team environments",
                icon: "👥",
                color: "from-green-500 to-emerald-500"
              },
            ].map((item, index) => (
              <div 
                key={index}
                className={`bg-gradient-to-br ${item.color} rounded-2xl p-6 transform hover:-translate-y-1 transition-all duration-300`}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                <p className="text-gray-100">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;