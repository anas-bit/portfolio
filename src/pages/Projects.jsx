import { motion } from 'framer-motion' // eslint-disable-line no-unused-vars

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "M&P Courier Services",
      description: "Complete courier management system with website and CRM functionality for tracking shipments, managing customers, and handling logistics operations.",
      tech: ["Laravel", "React", "MySQL", "Bootstrap"],
      status: "Live"
    },
    {
      id: 2,
      title: "Camera SDK",
      description: "Comprehensive camera SDK solution including backend API, license verification system, admin panel for management, and customer portal for users.",
      tech: ["Node.js", "React", "PostgreSQL", "Docker"],
      status: "Live"
    },
    {
      id: 3,
      title: "Qadri Group",
      description: "Enterprise backend system with CRM functionality for managing business operations, customer relationships, and data analytics.",
      tech: ["Laravel", "MySQL", "Microservices", "Docker"],
      status: "Live"
    },
    {
      id: 4,
      title: "MyShare - Donation App",
      description: "A donation sharing platform with robust backend API and comprehensive admin panel for managing donations, users, and charitable activities.",
      tech: ["Node.js", "React", "PostgreSQL", "Microservices"],
      status: "Live"
    },
    {
      id: 5,
      title: "BePro - Service Booking",
      description: "Professional service booking application with backend API and admin panel for managing service providers, bookings, and customer interactions.",
      tech: ["Laravel", "React", "MySQL", "Docker"],
      status: "Live"
    },
    {
      id: 6,
      title: "Flutter Mobile Apps",
      description: "Cross-platform mobile applications with modern UI/UX design, Firebase integration, and real-time functionality.",
      tech: ["Flutter", "Dart", "Firebase", "Android"],
      status: "Live"
    },
    {
      id: 7,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with payment processing, inventory management, and analytics dashboard for online retail businesses.",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      status: "Live"
    },
    {
      id: 8,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, project tracking, and team collaboration features.",
      tech: ["Next.js", "TypeScript", "PostgreSQL", "Socket.io"],
      status: "Live"
    },
    {
      id: 9,
      title: "Weather Dashboard",
      description: "A responsive weather dashboard with location-based forecasts, interactive maps, and detailed weather analytics.",
      tech: ["React", "Tailwind CSS", "OpenWeather API"],
      status: "Live"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
      <motion.div variants={itemVariants}>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">My Projects</h1>
        <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
          A showcase of professional projects I've developed, featuring backend systems, mobile applications, 
          and full-stack solutions with modern technologies.
        </p>
      </motion.div>
      
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
      >
        {projects.map((project) => (
          <motion.div 
            key={project.id} 
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            variants={itemVariants}
          >
            <div className="p-6">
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
              
              <p className="text-gray-700 mb-6 leading-relaxed">{project.description}</p>
              
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span 
                    key={tech} 
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}

export default Projects