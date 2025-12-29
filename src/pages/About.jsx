import React from "react";
import { FaUser, FaCode, FaDatabase, FaChartLine } from "react-icons/fa";

const About = () => {
  const stats = [
    { icon: <FaCode />, value: "15+", label: "Projects", color: "from-yellow-500 to-orange-500" },
    { icon: <FaDatabase />, value: "5+", label: "Databases", color: "from-blue-500 to-cyan-500" },
    { icon: <FaChartLine />, value: "100%", label: "Learning", color: "from-green-500 to-emerald-500" },
    { icon: <FaUser />, value: "2+", label: "Years Experience", color: "from-purple-500 to-pink-500" },
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div className="space-y-8">
            <div className="bg-gray-800/60 backdrop-blur-lg rounded-2xl p-8 border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-500">
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <FaUser className="mr-3 text-cyan-400" />
                My Journey
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                I am an MSc Computer Science graduate with expertise in 
                <span className="text-cyan-300 font-semibold"> Python</span>, 
                <span className="text-cyan-300 font-semibold"> SQL</span>, 
                <span className="text-cyan-300 font-semibold"> Excel</span>, and 
                <span className="text-cyan-300 font-semibold"> Power BI</span>. 
                My passion lies in transforming complex datasets into meaningful insights.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                With hands-on experience as a Python & Django Developer Intern, 
                I've developed robust applications and gained valuable insights 
                into full-stack development and data analysis workflows.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 border border-gray-700/30 hover:border-gray-600/50 transition-all duration-300 group"
                >
                  <div className={`text-3xl mb-3 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`}>
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Skills Preview */}
          <div className="space-y-6">
            <div className="bg-gray-800/60 backdrop-blur-lg rounded-2xl p-8 border border-gray-700/50">
              <h4 className="text-xl font-bold mb-6 text-gray-200">What I Do</h4>
              
              {[
                { 
                  title: "Data Analysis", 
                  description: "Extract insights from complex datasets using Python and SQL",
                  icon: "📊",
                  progress: 90,
                  color: "bg-gradient-to-r from-cyan-500 to-blue-500"
                },
                { 
                  title: "Web Development", 
                  description: "Build responsive applications with Django & React",
                  icon: "💻",
                  progress: 85,
                  color: "bg-gradient-to-r from-purple-500 to-pink-500"
                },
                { 
                  title: "Data Visualization", 
                  description: "Create interactive dashboards with Power BI",
                  icon: "📈",
                  progress: 80,
                  color: "bg-gradient-to-r from-green-500 to-emerald-500"
                },
              ].map((item, index) => (
                <div key={index} className="mb-6 last:mb-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">{item.icon}</span>
                      <span className="font-medium text-gray-200">{item.title}</span>
                    </div>
                    <span className="text-sm text-gray-400">{item.progress}%</span>
                  </div>
                  <div className="text-sm text-gray-400 mb-3">{item.description}</div>
                  <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-lg rounded-2xl p-6 border border-gray-700/50">
              <p className="text-gray-300 italic text-center">
                "Passionate about leveraging technology to solve real-world problems 
                through data-driven solutions and innovative software development."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;