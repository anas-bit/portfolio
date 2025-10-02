import { motion } from 'framer-motion' // eslint-disable-line no-unused-vars
import { Link } from 'react-router-dom'
import { 
  Code2, 
  Database, 
  Server, 
  Smartphone, 
  Brain, 
  Target,
  Award,
  Calendar,
  MapPin,
  Mail,
  Github,
  Linkedin
} from 'lucide-react'

const Home = () => {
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

  const skills = [
    { name: "PHP & Laravel", level: 90, icon: Code2 },
    { name: "Node.js & Express", level: 85, icon: Server },
    { name: "React & Frontend", level: 80, icon: Code2 },
    { name: "Database (PostgreSQL, MySQL)", level: 85, icon: Database },
    { name: "React Development", level: 75, icon: Smartphone },
    { name: "Docker & Microservices", level: 80, icon: Brain },
    { name: "C# & .NET", level: 70, icon: Target },
    { name: "API Development", level: 90, icon: Server }
  ]

  const experiences = [
    {
      title: "Technical Manager",
      company: "VativeApps",
      duration: "Nov 2022 - Present",
      description: "Leading technical teams and overseeing project architecture. Managing full-stack development projects including backend APIs, microservices, and mobile applications. Implementing DevOps practices and ensuring code quality standards."
    },
    {
      title: "Software Developer",
      company: "VativeApps",
      duration: "2022 - Nov 2022",
      description: "Developing robust backend services and APIs using PHP, Laravel, and Node.js. Building modern web applications with React and creating scalable full-stack solutions."
    },
    {
      title: "Software Developer",
      company: "Digilaxy",
      duration: "2021 - 2022",
      description: "Built responsive web applications using modern frontend technologies. Implemented backend solutions with PHP and Laravel framework."
    },
    {
      title: "Developer",
      company: "Haseen Habib Trading Pvt. Ltd.",
      duration: "2020 - 2021",
      description: "Developed business applications and automated trading processes. Worked with database management and business logic implementation."
    }
  ]

  const projects = [
    {
      title: "M&P Courier Services",
      description: "Complete courier management system with website and CRM functionality for tracking shipments, managing customers, and handling logistics operations.",
      tech: ["Laravel", "React", "MySQL", "Bootstrap"],
      status: "Live"
    },
    {
      title: "Camera SDK",
      description: "Comprehensive camera SDK solution including backend API, license verification system, admin panel for management, and customer portal for users.",
      tech: ["Node.js", "React", "PostgreSQL", "Docker"],
      status: "Live"
    },
    {
      title: "Qadri Group",
      description: "Enterprise backend system with CRM functionality for managing business operations, customer relationships, and data analytics.",
      tech: ["Laravel", "MySQL", "Microservices", "Docker"],
      status: "Live"
    },
    {
      title: "MyShare - Donation App",
      description: "A donation sharing platform with robust backend API and comprehensive admin panel for managing donations, users, and charitable activities.",
      tech: ["Node.js", "React", "PostgreSQL", "Microservices"],
      status: "Live"
    },
    {
      title: "BePro - Service Booking",
      description: "Professional service booking application with backend API and admin panel for managing service providers, bookings, and customer interactions.",
      tech: ["Laravel", "React", "MySQL", "Docker"],
      status: "Live"
    },
    {
      title: "React Web Applications",
      description: "Modern full-stack web applications with responsive UI/UX design, state management, and real-time functionality.",
      tech: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
      status: "Live"
    }
  ]

  return (
    <motion.div 
      className="space-y-20"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Hero Section */}
      <motion.section 
        className="text-center py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 rounded-3xl relative overflow-hidden"
        variants={itemVariants}
        role="banner"
        aria-label="Anas Abid - Senior Software Developer Introduction"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000"></div>
          <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-4000"></div>
        </div>
        
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <div className="relative">
              <img 
                src="https://media.cvrest.com/image/AWSS3__cvrest-images__5f34177877f404b61e72fc855ba6f16b81rukvmd922b86g6pfz8e4.jpg/w/200"
                alt="Anas Abid"
                className="w-40 h-40 rounded-full mx-auto mb-8 object-cover shadow-2xl ring-4 ring-white ring-opacity-50"
              />
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                <div className="bg-green-500 w-6 h-6 rounded-full border-4 border-white"></div>
              </div>
            </div>
          </motion.div>
          
          <motion.h1 
            className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent mb-6 tracking-tight"
            variants={itemVariants}
          >
            Anas Abid
          </motion.h1>
          
          <motion.div 
            className="flex items-center justify-center gap-3 mb-6"
            variants={itemVariants}
          >
            <div className="h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent w-16"></div>
            <p className="text-2xl md:text-3xl text-blue-600 font-bold">
              Software Developer
            </p>
            <div className="h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent w-16"></div>
          </motion.div>
          
          <motion.p
            className="text-xl md:text-2xl text-gray-700 mb-10 leading-relaxed max-w-4xl mx-auto font-medium"
            variants={itemVariants}
          >
            Senior Software Developer and Technical Manager specializing in <span className="text-blue-600 font-semibold">PHP Laravel</span>,
            <span className="text-indigo-600 font-semibold"> Node.js</span>, and <span className="text-purple-600 font-semibold">React development</span>.
            <br className="hidden md:block" />
            Expert in backend API development, microservices architecture, and modern full-stack web solutions with 3+ years of professional experience.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center mb-12"
            variants={itemVariants}
          >
            <Link 
              to="/projects"
              className="group relative bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-5 rounded-2xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-500 font-bold shadow-2xl hover:shadow-blue-500/25 transform hover:-translate-y-2 text-center text-lg"
            >
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
            </Link>
            <a 
              href="https://cvrest.com/cv/anasabid800"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative border-2 border-gray-300 text-gray-700 px-10 py-5 rounded-2xl hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-500 font-bold text-center text-lg transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              View Resume
            </a>
          </motion.div>

          <motion.div 
            className="flex justify-center space-x-8"
            variants={itemVariants}
          >
            <a 
              href="https://github.com/anas-bit" 
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 bg-white rounded-full shadow-lg hover:shadow-xl text-gray-600 hover:text-blue-600 transition-all duration-300 transform hover:-translate-y-1 hover:scale-110"
              aria-label="GitHub Profile"
            >
              <Github size={28} />
            </a>
            <a 
              href="https://www.linkedin.com/in/anasabid-tm" 
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 bg-white rounded-full shadow-lg hover:shadow-xl text-gray-600 hover:text-blue-600 transition-all duration-300 transform hover:-translate-y-1 hover:scale-110"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={28} />
            </a>
            <a 
              href="mailto:anas.abid800@gmail.com" 
              className="group p-4 bg-white rounded-full shadow-lg hover:shadow-xl text-gray-600 hover:text-blue-600 transition-all duration-300 transform hover:-translate-y-1 hover:scale-110"
              aria-label="Send Email"
            >
              <Mail size={28} />
            </a>
          </motion.div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section 
        variants={itemVariants}
        role="region"
        aria-labelledby="about-heading"
      >
        <h2 id="about-heading" className="text-3xl font-bold text-gray-900 mb-8 text-center">About Me</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-white to-blue-50 p-10 rounded-2xl shadow-xl border border-blue-100 hover:shadow-2xl transition-all duration-500">
              <p className="text-xl text-gray-700 leading-relaxed mb-8 font-medium">
                I'm a passionate <span className="text-blue-600 font-semibold">Technical Manager and Senior Software Developer</span> with 3+ years of professional experience in
                <span className="text-indigo-600 font-semibold"> backend API development</span>, <span className="text-purple-600 font-semibold">React web development</span>, and
                <span className="text-blue-600 font-semibold"> enterprise web applications</span>. Expert in <span className="text-green-600 font-semibold">PHP Laravel framework</span>,
                <span className="text-red-600 font-semibold"> Node.js</span>, and <span className="text-orange-600 font-semibold">React full-stack development</span>.
              </p>
              <p className="text-xl text-gray-700 leading-relaxed font-medium">
                Proficient in <span className="text-green-600 font-semibold">microservices architecture</span>, <span className="text-red-600 font-semibold">database design (PostgreSQL, MySQL)</span>,
                <span className="text-orange-600 font-semibold"> Docker containerization</span>, and <span className="text-blue-600 font-semibold">RESTful API development</span>.
                Software Engineering graduate from Aptech SFC Learning Centre with expertise in modern development practices and team leadership.
              </p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl shadow-xl border border-blue-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-xl shadow-lg">
                  <MapPin className="text-white" size={24} />
                </div>
                <span className="font-bold text-lg text-gray-900">Nationality</span>
              </div>
              <p className="text-gray-700 text-lg font-medium">Pakistani</p>
            </div>
            <div className="bg-gradient-to-br from-white to-indigo-50 p-8 rounded-2xl shadow-xl border border-indigo-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 bg-indigo-500 rounded-xl shadow-lg">
                  <Calendar className="text-white" size={24} />
                </div>
                <span className="font-bold text-lg text-gray-900">Experience</span>
              </div>
              <p className="text-gray-700 text-lg font-medium">3+ Years</p>
            </div>
            <div className="bg-gradient-to-br from-white to-purple-50 p-8 rounded-2xl shadow-xl border border-purple-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 bg-purple-500 rounded-xl shadow-lg">
                  <Award className="text-white" size={24} />
                </div>
                <span className="font-bold text-lg text-gray-900">Age</span>
              </div>
              <p className="text-gray-700 text-lg font-medium">24 Years</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Skills Section */}
      <motion.section 
        variants={itemVariants}
        role="region"
        aria-labelledby="skills-heading"
      >
        <h2 id="skills-heading" className="text-3xl font-bold text-gray-900 mb-12 text-center">Technical Expertise</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="bg-gradient-to-br from-white to-slate-50 p-8 rounded-2xl shadow-xl border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="p-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg">
                  <skill.icon className="text-white" size={28} />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">{skill.name}</h3>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4 shadow-inner">
                <motion.div
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 h-4 rounded-full shadow-sm"
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ delay: index * 0.1 + 0.5, duration: 1.2, ease: "easeOut" }}
                />
              </div>
              <p className="text-sm text-gray-600 mt-3 font-semibold">{skill.level}% Proficiency</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Experience Section */}
      <motion.section 
        variants={itemVariants}
        role="region"
        aria-labelledby="experience-heading"
      >
        <h2 id="experience-heading" className="text-3xl font-bold text-gray-900 mb-12 text-center">Professional Experience</h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{exp.title}</h3>
                  <p className="text-blue-600 font-semibold">{exp.company}</p>
                </div>
                <span className="text-gray-500 font-medium">{exp.duration}</span>
              </div>
              <p className="text-gray-700 leading-relaxed">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section 
        variants={itemVariants}
        role="region"
        aria-labelledby="projects-heading"
      >
        <h2 id="projects-heading" className="text-3xl font-bold text-gray-900 mb-12 text-center">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  project.status === 'Live' ? 'bg-green-100 text-green-600' :
                  project.status === 'Beta' ? 'bg-yellow-100 text-yellow-600' :
                  'bg-blue-100 text-blue-600'
                }`}>
                  {project.status}
                </span>
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Call to Action */}
      <motion.section 
        className="text-center py-16 bg-gradient-to-br from-blue-600 to-indigo-600 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 rounded-2xl"
        variants={itemVariants}
      >
        <h2 className="text-3xl font-bold text-white mb-6">Ready to Build Something Amazing?</h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Let's collaborate on your next project. I specialize in backend development, API creation, and modern React web applications.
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
            View All Projects
          </Link>
        </div>
      </motion.section>
    </motion.div>
  )
}

export default Home