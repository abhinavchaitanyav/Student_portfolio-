import { Link } from 'react-router-dom'
import { useProjects } from '../context/ProjectsContext'
import ProjectCard from '../components/ProjectCard'
import SkillBar from '../components/SkillBar'
import { skills } from '../data/projects'

export default function Home() {
  const { featuredProjects, bookmarkIds, toggleBookmark } = useProjects()
  const topSkills = skills.slice(0, 5)

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-text">
          <p className="hero-eyebrow fade-in">Hi, I'm</p>
          <h1 className="hero-title fade-in-up">Abhinav Chaitanya Vasam</h1>
          <div className="hero-typed fade-in-up">
            <span className="hero-prompt">$</span>
            <span className="typed-line">
              building web apps with React &amp; a love for clean UI
            </span>
            <span className="cursor" aria-hidden="true" />
          </div>
          <p className="hero-sub fade-in-up">
            Computer Science student, India · I build small, focused web apps
            and learn by shipping them.
          </p>
          <div className="hero-actions fade-in-up">
            <Link to="/projects" className="btn btn-primary">
              See my projects
            </Link>
            <Link to="/contact" className="btn btn-ghost">
              Get in touch
            </Link>
          </div>
        </div>

        <div className="hero-card fade-in-up">
          <div className="hero-card-header">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
            <span className="hero-card-title">about-me.json</span>
          </div>
          <pre className="hero-card-body">
{`{
  "name": "Abhinav Chaitanya Vasam ",
  "role": "CS Student",
  "based_in": "India",
  "stack": ["React", "Node", "Java"],
  "currently_building": "VenueFast",
  "open_to": ["internships", "collab"]
}`}
          </pre>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Featured projects</h2>
          <Link to="/projects" className="link-arrow">
            View all →
          </Link>
        </div>
        <div className="project-grid">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isBookmarked={bookmarkIds.includes(project.id)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Core skills</h2>
          <Link to="/about" className="link-arrow">
            More about me →
          </Link>
        </div>
        <div className="skills-grid">
          {topSkills.map((skill) => (
            <SkillBar key={skill.name} {...skill} />
          ))}
        </div>
      </section>
    </div>
  )
}
