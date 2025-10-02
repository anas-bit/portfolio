import { motion } from 'framer-motion' // eslint-disable-line no-unused-vars
import { Link } from 'react-router-dom'
import { 
  User, 
  Code, 
  Briefcase, 
  GraduationCap, 
  Award,
  Calendar,
  MapPin
} from 'lucide-react'

const About = () => {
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

  const frontendSkills = ['React', 'HTML', 'CSS', 'JavaScript', 'jQuery', 'Bootstrap', 'Tailwind CSS']
  const backendSkills = ['PHP', 'Laravel', 'Node.js', 'Express.js', 'C#', '.NET']
  const databaseSkills = ['MySQL', 'PostgreSQL', 'Firebase', 'MongoDB']
  const mobileSkills = ['React Native', 'Progressive Web Apps', 'Responsive Design']
  const devopsSkills = ['Docker', 'Microservices', 'Git', 'API Development']

  return (
    <motion.div 
      className="max-w-6xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header Section */}
      <motion.div className="text-center mb-20" variants={itemVariants}>
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <img 
            src="https://media.cvrest.com/image/AWSS3__cvrest-images__5f34177877f404b61e72fc855ba6f16b81rukvmd922b86g6pfz8e4.jpg/w/200"
            alt="Anas Abid"
            className="w-32 h-32 rounded-full mx-auto mb-8 object-cover shadow-2xl ring-4 ring-blue-500 ring-opacity-20"
          />
        </motion.div>
        <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent mb-6 tracking-tight">About Anas Abid</h1>
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent w-20"></div>
          <p className="text-2xl text-blue-600 font-bold">
            Software Engineer
          </p>
          <div className="h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent w-20"></div>
        </div>
        <p className="text-xl text-gray-700 max-w-4xl mx-auto font-medium leading-relaxed">
          A passionate Software Engineer specializing in <span className="text-blue-600 font-semibold">backend development</span>, 
          <span className="text-indigo-600 font-semibold"> full-stack solutions</span>, and <span className="text-purple-600 font-semibold">problem-solving</span>
        </p>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
        {/* Personal Info */}
        <motion.div className="lg:col-span-1" variants={itemVariants}>
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="flex items-center space-x-3 mb-6">
              <User className="text-blue-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-900">Personal Info</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Calendar className="text-gray-400" size={18} />
                <div>
                  <span className="text-sm text-gray-500">Age</span>
                  <p className="font-medium">24 Years</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <MapPin className="text-gray-400" size={18} />
                <div>
                  <span className="text-sm text-gray-500">Nationality</span>
                  <p className="font-medium">Pakistani</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Briefcase className="text-gray-400" size={18} />
                <div>
                  <span className="text-sm text-gray-500">Experience</span>
                  <p className="font-medium">3+ Years</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Award className="text-gray-400" size={18} />
                <div>
                  <span className="text-sm text-gray-500">Current Role</span>
                  <p className="font-medium">Technical Manager</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Professional Summary */}
        <motion.div className="lg:col-span-2" variants={itemVariants}>
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="flex items-center space-x-3 mb-6">
              <Code className="text-blue-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-900">Professional Journey</h2>
            </div>
            
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p className="text-lg">
                I am a dedicated Software Engineer with over 3 years of professional experience, currently serving as a 
                <strong className="text-gray-900"> Technical Manager at VativeApps</strong>. My expertise lies in backend development, 
                API architecture, and full-stack solutions that drive business growth and solve complex problems.
              </p>
              
              <p>
                Throughout my career, I have successfully delivered enterprise-level projects including 
                <strong className="text-gray-900"> M&P Courier Services</strong> (a comprehensive logistics management system), 
                <strong className="text-gray-900"> Camera SDK</strong> (with license verification and customer portals), and 
                <strong className="text-gray-900"> MyShare</strong> (a donation platform with robust backend infrastructure).
              </p>
              
              <p>
                My technical leadership extends to managing development teams, overseeing project architecture, and implementing 
                DevOps practices. I have extensive experience with <strong className="text-gray-900">microservices architecture</strong>, 
                <strong className="text-gray-900"> Docker containerization</strong>, and building scalable APIs that serve thousands of users.
              </p>
              
              <p>
                What sets me apart is my ability to bridge the gap between complex technical requirements and business objectives. 
                I have worked across diverse industries including logistics, enterprise CRM systems, service booking platforms, 
                and mobile applications, always focusing on delivering robust, maintainable solutions.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Education & Career */}
      <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16" variants={itemVariants}>
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <div className="flex items-center space-x-3 mb-6">
            <GraduationCap className="text-blue-600" size={24} />
            <h2 className="text-2xl font-bold text-gray-900">Education</h2>
          </div>
          
          <div className="space-y-4">
            <div className="border-l-2 border-blue-200 pl-4">
              <h3 className="font-semibold text-gray-900">Software Engineering</h3>
              <p className="text-blue-600">Aptech SFC Learning Centre</p>
              <p className="text-sm text-gray-500">Specialized in software development and programming</p>
            </div>
            
            <div className="border-l-2 border-blue-200 pl-4">
              <h3 className="font-semibold text-gray-900">Pre-Engineering</h3>
              <p className="text-blue-600">PECHS Govt. College for Boys</p>
              <p className="text-sm text-gray-500">Foundation in mathematics and sciences</p>
            </div>
            
            <div className="border-l-2 border-blue-200 pl-4">
              <h3 className="font-semibold text-gray-900">Computer Science</h3>
              <p className="text-blue-600">Paragon Public School</p>
              <p className="text-sm text-gray-500">Early foundation in computing</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg">
          <div className="flex items-center space-x-3 mb-6">
            <Briefcase className="text-blue-600" size={24} />
            <h2 className="text-2xl font-bold text-gray-900">Career Highlights</h2>
          </div>
          
          <div className="space-y-4">
            <div className="border-l-2 border-green-200 pl-4">
              <h3 className="font-semibold text-gray-900">Technical Leadership</h3>
              <p className="text-sm text-gray-700">Leading development teams and overseeing project architecture at VativeApps</p>
            </div>
            
            <div className="border-l-2 border-green-200 pl-4">
              <h3 className="font-semibold text-gray-900">Enterprise Solutions</h3>
              <p className="text-sm text-gray-700">Delivered complex CRM systems and logistics platforms for major clients</p>
            </div>
            
            <div className="border-l-2 border-green-200 pl-4">
              <h3 className="font-semibold text-gray-900">React Development</h3>
              <p className="text-sm text-gray-700">Built modern web applications using React and full-stack JavaScript frameworks</p>
            </div>
            
            <div className="border-l-2 border-green-200 pl-4">
              <h3 className="font-semibold text-gray-900">API Architecture</h3>
              <p className="text-sm text-gray-700">Designed and implemented robust APIs serving multiple client applications</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Technical Skills */}
      <motion.div variants={itemVariants}>
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Technical Expertise</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                Frontend Development
              </h3>
              <div className="flex flex-wrap gap-2">
                {frontendSkills.map((skill) => (
                  <span key={skill} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-lg text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                Backend Development
              </h3>
              <div className="flex flex-wrap gap-2">
                {backendSkills.map((skill) => (
                  <span key={skill} className="bg-green-100 text-green-800 px-3 py-1 rounded-lg text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                Database & Storage
              </h3>
              <div className="flex flex-wrap gap-2">
                {databaseSkills.map((skill) => (
                  <span key={skill} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-lg text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
                Modern Web Development
              </h3>
              <div className="flex flex-wrap gap-2">
                {mobileSkills.map((skill) => (
                  <span key={skill} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-lg text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                DevOps & Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {devopsSkills.map((skill) => (
                  <span key={skill} className="bg-red-100 text-red-800 px-3 py-1 rounded-lg text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <div className="w-3 h-3 bg-indigo-500 rounded-full mr-2"></div>
                Core Concepts
              </h3>
              <div className="flex flex-wrap gap-2">
                {['OOP', 'Data Structures', 'Microservices', 'REST APIs'].map((skill) => (
                  <span key={skill} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-lg text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div 
        className="text-center py-16 bg-gradient-to-br from-blue-600 to-indigo-600 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 rounded-2xl mt-16"
        variants={itemVariants}
      >
        <h2 className="text-3xl font-bold text-white mb-6">Let's Build Something Great Together</h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Ready to bring your ideas to life with robust backend solutions and innovative development approaches? 
          Let's discuss your next project.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/contact"
            className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-50 transition-all duration-300 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-center"
          >
            Get In Touch
          </Link>
          <Link 
            to="/projects"
            className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300 font-medium text-center"
          >
            View Projects
          </Link>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default About