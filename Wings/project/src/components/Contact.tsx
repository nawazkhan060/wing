import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Globe, MapPin, Send, Phone, Clock } from 'lucide-react';

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'wishingwingsaerospace@gmail.com',
      link: 'mailto:wishingwingsaerospace@gmail.com'
    },
    {
      icon: Globe,
      label: 'Website',
      value: 'www.wishingwingsaerospace.com',
      link: 'https://www.wishingwingsaerospace.com'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Pune, India',
      link: null
    },
    {
      icon: Clock,
      label: 'Founded',
      value: '2025',
      link: null
    }
  ];

  return (
    <section className="py-32 bg-black text-white relative overflow-hidden">
      {/* Space Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/1169754/pexels-photo-1169754.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
        }}
      />
      
      {/* Additional animated space layers */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center opacity-45"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/2159/flight-sky-earth-space.jpg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
        }}
        animate={{
          x: [0, -45, 0],
          y: [0, -25, 0],
        }}
        transition={{
          duration: 55,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      {/* Third space layer */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center opacity-35"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/586063/pexels-photo-586063.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
        }}
        animate={{
          x: [0, 30, 0],
          y: [0, 20, 0],
          rotate: [0, 1, 0],
        }}
        transition={{
          duration: 70,
          repeat: Infinity,
          ease: "linear",
          delay: 25
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/60 to-black/90" />
      
      {/* Animated Stars */}
      <div className="absolute inset-0">
        {[...Array(120)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full shadow-white/50 shadow-lg"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [0.5, 1.5, 0.5],
              rotate: [0, 360, 0],
            }}
            transition={{
              duration: Math.random() * 6 + 4,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
      
      {/* Nebula effect */}
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-3xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 300 + 200}px`,
              height: `${Math.random() * 300 + 200}px`,
              background: `radial-gradient(circle, rgba(${Math.random() * 100 + 100}, ${Math.random() * 100 + 150}, 255, 0.1) 0%, transparent 70%)`,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50, 0],
              y: [0, Math.random() * 100 - 50, 0],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: Math.random() * 20 + 15,
              repeat: Infinity,
              delay: Math.random() * 10,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl md:text-7xl font-bold mb-8 tracking-tight">
            Let's Connect
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="w-32 h-1 bg-white mx-auto mb-8"
          />
          <p className="text-xl text-gray-300 max-w-4xl mx-auto font-light">
            Ready to be part of the aerospace revolution? 
            Get in touch and join us in shaping the future of flight.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-7xl mx-auto">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-4xl font-bold mb-12">Get in Touch</h3>
            
            <div className="space-y-8">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                  className="group"
                >
                  <motion.div 
                    className="flex items-center space-x-6 p-6 bg-white/5 backdrop-blur-sm rounded-lg hover:bg-white/10 transition-all duration-300"
                    whileHover={{ x: 10, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <info.icon className="w-7 h-7" />
                    </motion.div>
                    <div>
                      <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">{info.label}</p>
                      {info.link ? (
                        <a 
                          href={info.link}
                          className="text-lg hover:text-gray-300 transition-colors duration-300"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-lg">{info.value}</p>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-12 p-8 bg-white/5 backdrop-blur-sm rounded-lg"
            >
              <h4 className="text-xl font-semibold mb-4">Pioneering Aerospace Innovation</h4>
              <p className="text-gray-300 leading-relaxed">
                Founded in 2025 in Pune, India, WishingWings Aerospace is at the forefront of 
                hypersonic technology development. Join us in revolutionizing the future of flight.
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            {/* Form Background */}
            <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-lg" />
            
            <form onSubmit={handleSubmit} className="relative z-10 p-8 space-y-8">
              <h3 className="text-3xl font-bold mb-8">Send us a Message</h3>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <label className="block text-sm text-gray-400 mb-2 uppercase tracking-wider">Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/20 focus:border-white py-4 px-6 text-white placeholder-gray-400 focus:outline-none transition-all duration-300 rounded-lg backdrop-blur-sm"
                  required
                />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <label className="block text-sm text-gray-400 mb-2 uppercase tracking-wider">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/20 focus:border-white py-4 px-6 text-white placeholder-gray-400 focus:outline-none transition-all duration-300 rounded-lg backdrop-blur-sm"
                  required
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <label className="block text-sm text-gray-400 mb-2 uppercase tracking-wider">Message</label>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/20 focus:border-white py-4 px-6 text-white placeholder-gray-400 focus:outline-none resize-none transition-all duration-300 rounded-lg backdrop-blur-sm"
                  required
                />
              </motion.div>

              <motion.button
                type="submit"
                className="group relative bg-white text-black px-10 py-4 font-semibold hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 flex items-center space-x-3 rounded-lg overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.9 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gray-200"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <Send className="w-5 h-5 relative z-10" />
                <span className="relative z-10">Send Message</span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;