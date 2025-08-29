import React from 'react';
import { Target, Rocket, Globe, Users } from 'lucide-react';

const Mission = () => {
  return (
    <section className="relative py-20 bg-black overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Constellation Effect */}
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `twinkle ${3 + Math.random() * 4}s infinite ${Math.random() * 2}s`,
            }}
          />
        ))}
        
        {/* Moving Space Background */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/1169754/pexels-photo-1169754.jpeg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            animation: 'slowRotate 60s linear infinite',
          }}
        />
        
        {/* Radial Pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)',
            animation: 'pulse 8s ease-in-out infinite',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Mission
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Pioneering the future of aerospace technology through innovation, 
            sustainability, and human advancement.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            {
              icon: Target,
              title: "Precision",
              description: "Delivering unmatched accuracy in every mission"
            },
            {
              icon: Rocket,
              title: "Innovation",
              description: "Pushing the boundaries of what's possible"
            },
            {
              icon: Globe,
              title: "Global Impact",
              description: "Creating solutions that benefit humanity"
            },
            {
              icon: Users,
              title: "Collaboration",
              description: "Working together to reach new heights"
            }
          ].map((item, index) => (
            <div 
              key={index}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 text-center hover:bg-gray-800/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Mission Timeline */}
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-600"></div>
          
          {[
            {
              year: "2024",
              title: "Advanced Propulsion Systems",
              description: "Developing next-generation propulsion technology"
            },
            {
              year: "2025",
              title: "Sustainable Aviation",
              description: "Launching eco-friendly aircraft solutions"
            },
            {
              year: "2026",
              title: "Space Exploration",
              description: "Expanding human presence beyond Earth"
            }
          ].map((milestone, index) => (
            <div key={index} className={`flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
              <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                <div className="bg-gray-900/70 backdrop-blur-sm border border-gray-700 rounded-lg p-6 hover:bg-gray-800/70 transition-all duration-300">
                  <div className="text-blue-400 font-bold text-lg mb-2">{milestone.year}</div>
                  <h4 className="text-white font-semibold text-xl mb-2">{milestone.title}</h4>
                  <p className="text-gray-400">{milestone.description}</p>
                </div>
              </div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-black"></div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        
        @keyframes slowRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </section>
  );
};

export default Mission;