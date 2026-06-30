import RevealOnScroll from './RevealOnScroll'

const skills = [
  { name: 'HTML', icon: '< >' },
  { name: 'CSS', icon: '# ' },
  { name: 'JavaScript', icon: 'JS' },
  { name: 'React', icon: 'Re' },
  { name: 'Node.js', icon: 'N' },
  { name: 'GitHub', icon: 'GH' },
]

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <RevealOnScroll>
          <h2 className="section-title">Technical Skills</h2>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-pill" key={skill.name}>
                <span className="skill-icon">{skill.icon}</span>
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}