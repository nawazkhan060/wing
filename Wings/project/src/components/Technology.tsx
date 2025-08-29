import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Zap, Globe, Shield, Cpu, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

const Technology = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: Zap,
      title: 'Mach 10 Speed',
      description: 'Revolutionary turbofan engine achieving unprecedented hypersonic speeds for commercial aviation.',
      image: 'https://images.pexels.com/photos/73873/rocket-launch-rocket-take-off-nasa-73873.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    },
    {
      icon: Cpu,
      title: 'AI-Driven Design',
      description: 'Cutting-edge artificial intelligence optimizes aerodynamics and engine performance in real-time.',
      image: 'https://images.pexels.com/photos/2159/flight-sky-earth-space.jpg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    },
    {
      icon: Globe,
      title: 'Advanced Materials',
      description: 'Next-generation composites and alloys withstand extreme temperatures and pressures.',
      image: 'https://images.pexels.com/photos/586063/pexels-photo-586063.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    },
    {
      icon: Shield,
      title: '3D Manufacturing',
      description: 'Revolutionary 3D printing techniques enable complex geometries and reduced production time.',
      image: 'https://images.pexels.com/photos/87009/earth-soil-creep-moon-87009.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    },
  ];

  return (
    <section className="py-32 bg-gray-100 text-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-8">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #000 2px, transparent 2px)`,
          backgroundSize: '60px 60px'
        }} />
      </div>
      
      {/* Subtle space background */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/1169754/pexels-photo-1169754.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
        }}
        animate={{
          x: [0, -20, 0],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            <Rocket className="w-16 h-16 mx-auto mb-6 text-black" />
          </motion.div>
          
          <h2 className="text-6xl md:text-7xl font-bold mb-8 tracking-tight">
            The Future of Flight
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="w-32 h-1 bg-black mx-auto mb-8"
          />
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
            Our breakthrough technology combines artificial intelligence, advanced materials, 
            and precision manufacturing to achieve what was once thought impossible.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group relative overflow-hidden bg-black text-white"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${feature.image})` }}
              />
              <div className="absolute inset-0 bg-black/70 group-hover:bg-black/50 transition-colors duration-500" />
              
              {/* Content */}
              <div className="relative z-10 p-12 h-80 flex flex-col justify-end">
                <motion.div
                  className="mb-6"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <feature.icon className="w-12 h-12 text-white" />
                </motion.div>
                
                <h3 className="text-2xl font-bold mb-4 group-hover:text-gray-200 transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <motion.p 
                  className="text-gray-300 leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ y: 20, opacity: 0 }}
                  animate={inView ? { y: 0, opacity: 0.9 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
                >
                  {feature.description}
                </motion.p>
                
                {/* Hover Effect Line */}
                <motion.div
                  className="absolute bottom-0 left-0 w-full h-1 bg-white"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-20"
        >
          <Link to="/technology" aria-label="Learn more about our technology">
            <motion.button
              className="group relative bg-black text-white px-12 py-4 font-semibold overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-gray-800"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10">Learn More About Our Technology</span>
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Technology;