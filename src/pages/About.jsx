import { skills, timeline } from '../data/projects'
import SkillBar from '../components/SkillBar'
import ErrorBoundary from '../components/ErrorBoundary'
import BuggyCounter from '../components/BuggyCounter'

const groupedSkills = skills.reduce((acc, skill) => {
  acc[skill.group] = acc[skill.group] || []
  acc[skill.group].push(skill)
  return acc
}, {})

export default function About() {
  return (
    <div className="page">
      <section className="section">
        <h1 className="page-title fade-in-up">About me</h1>
        <p className="page-intro fade-in-up">
          I'm a Computer Science student in India, currently working through a
          curriculum that covers Data Structures &amp; Algorithms and Math for
          Data Science — and building real projects alongside it. I like
          dark, minimal interfaces, clear state management, and shipping
          things that actually work end-to-end.
        </p>
      </section>

      <section className="section">
        <h2>Timeline</h2>
        <ol className="timeline">
          {timeline.map((item, i) => (
            <li className="timeline-item fade-in-up" key={item.title} style={{ '--delay': `${i * 0.08}s` }}>
              <div className="timeline-marker" />
              <div className="timeline-content">
                <span className="timeline-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p className="timeline-place">{item.place}</p>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <h2>Skills</h2>
        <div className="skills-groups">
          {Object.entries(groupedSkills).map(([group, items]) => (
            <div className="skills-group" key={group}>
              <h3>{group}</h3>
              <div className="skills-grid">
                {items.map((skill) => (
                  <SkillBar key={skill.name} {...skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>A live demo: error boundaries</h2>
        <p className="page-intro">
          This little counter is wired up to crash on purpose once it hits 3.
          It's wrapped in an <code>ErrorBoundary</code> component, so the rest
          of the page keeps working and you get a friendly fallback with a
          reset button instead of a blank screen.
        </p>
        <div className="demo-box">
          <ErrorBoundary>
            <BuggyCounter />
          </ErrorBoundary>
        </div>
      </section>
    </div>
  )
}
