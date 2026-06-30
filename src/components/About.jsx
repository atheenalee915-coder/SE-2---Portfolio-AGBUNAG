import RevealOnScroll from './RevealOnScroll'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <RevealOnScroll>
          <h2 className="section-title">About Me</h2>
        </RevealOnScroll>

        <RevealOnScroll className="about-inner" style={{ marginTop: '40px' }}>
          <div className="about-accent"></div>
          <div className="about-content">
            <p>
              Driven by a passion for both analytical precision and creative expression, I am a dedicated professional who consistently strives for excellence. Throughout my academic journey, I have maintained a strong track record, always aiming for top-tier results in both comprehensive written research and hands-on project execution. Outside of my studies, I channel my focus into UI designing, where I enjoy crafting intuitive, user-centric digital experiences, and dancing, which keeps me disciplined, collaborative, and energetic. This unique blend of academic rigor and creative outlets allows me to approach professional challenges with a well-rounded, innovative, and highly motivated mindset.
            </p>
            <p>
              Building on this foundation, my immediate career objective is to bring my dedication and skills to a structured corporate environment. Having recently completed a highly rewarding internship at the Social Security System (SSS), I gained invaluable, hands-on insights into corporate operations, workflow optimization, and institutional teamwork. This experience solidified my ambition to secure a full-time role within a respected corporate institution like SSS, where I can leverage my strong work ethic, project management capabilities, and design sensibilities to contribute to impactful, large-scale goals.
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}