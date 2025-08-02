import { motion } from 'framer-motion' // eslint-disable-line no-unused-vars
import { Mail, MapPin, Github, Linkedin } from 'lucide-react'

const Contact = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <motion.div 
      className="max-w-6xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="text-center mb-16" variants={itemVariants}>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Get In Touch</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Ready to start your next project? Let's discuss how I can help bring your ideas to life with cutting-edge technology.
        </p>
      </motion.div>
      
      <div className="max-w-4xl mx-auto">
        <motion.div variants={itemVariants}>
          <div className="bg-white p-12 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Let's Connect</h2>
            <p className="text-lg text-gray-600 mb-12 leading-relaxed text-center max-w-3xl mx-auto">
              I'm always interested in discussing new opportunities, collaborations, and exciting projects. 
              Whether you need backend development, API architecture, or full-stack solutions, I'm here to help.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Mail className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-lg">Email</p>
                  <a 
                    href="mailto:anas.abid800@gmail.com" 
                    className="text-blue-600 hover:text-blue-700 transition-colors text-lg"
                  >
                    anas.abid800@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                  <MapPin className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-lg">Location</p>
                  <p className="text-gray-600 text-lg">Pakistan</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Github className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-lg">GitHub</p>
                  <a 
                    href="https://github.com/anas-bit" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 transition-colors text-lg"
                  >
                    github.com/anas-bit
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Linkedin className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-lg">LinkedIn</p>
                  <a 
                    href="https://www.linkedin.com/in/anasabid-tm" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 transition-colors text-lg"
                  >
                    linkedin.com/in/anasabid-tm
                  </a>
                </div>
              </div>
            </div>

            <div className="text-center">
              <h3 className="font-bold text-gray-900 mb-6 text-xl">Quick Links</h3>
              <div className="flex flex-wrap justify-center gap-4">
                <a 
                  href="https://cvrest.com/cv/anasabid800"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  View Resume
                </a>
                <a 
                  href="https://github.com/anas-bit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  GitHub Profile
                </a>
                <a 
                  href="https://www.linkedin.com/in/anasabid-tm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  LinkedIn Profile
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Contact