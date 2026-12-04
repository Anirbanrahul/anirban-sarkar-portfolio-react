import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import { FaLaptopCode, FaServer, FaVial, FaTools, FaShieldAlt, FaLayerGroup, FaRobot } from 'react-icons/fa';
import './Skills.css';

const Skills = () => {
  const { technical_skills } = resumeData;

  const categories = [
    {
      key: 'frontend',
      title: 'Frontend',
      icon: <FaLaptopCode />,
      iconClass: 'frontend',
      skills: technical_skills.frontend,
    },
    {
      key: 'ai',
      title: 'AI-Driven Dev',
      icon: <FaRobot />,
      iconClass: 'ai',
      skills: technical_skills.ai_and_productivity || [],
    },
    {
      key: 'backend',
      title: 'Backend',
      icon: <FaServer />,
      iconClass: 'backend',
      skills: technical_skills.backend,
    },
    {
      key: 'testing',
      title: 'Testing & QA',
      icon: <FaVial />,
      iconClass: 'testing',
      skills: technical_skills.testing,
    },
    {
      key: 'tools',
      title: 'Tools & DevOps',
      icon: <FaTools />,
      iconClass: 'tools',
      skills: technical_skills.tools_and_devops,
    },
    {
      key: 'security',
      title: 'Security',
      icon: <FaShieldAlt />,
      iconClass: 'security',
      skills: technical_skills.security,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            <FaLayerGroup style={{ fontSize: '0.7rem' }} /> Skills
          </span>
          <h2 className="section-title">Technical Arsenal</h2>
          <p className="section-subtitle">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {categories.map((cat) => (
            <motion.div key={cat.key} className="skill-card" variants={cardVariants}>
              <div className="category-header">
                <div className={`category-icon ${cat.iconClass}`}>
                  {cat.icon}
                </div>
                <div>
                  <h3 className="category-title">{cat.title}</h3>
                  <span className="category-count">{cat.skills.length} skills</span>
                </div>
              </div>
              <div className="skills-list">
                {cat.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
