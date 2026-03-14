import "./Experience.css";

const experiences = [
  {
    company: "PT.INDO PRIMA BAITYA",
    position: "Owner",
    description:
      "Lead company operations including marketing strategy, client partnerships, sales activities, and operational management.",
    image: "/experience/exp1.jpg",
  },
  {
    company: "CV.DANISHA ARTAMARA",
    position: "Project Manager",
    description:
      "Managed project execution, coordinated teams, and ensured project delivery aligned with timeline and objectives.",
    image: "/experience/exp2.png",
  },
  {
    company: "CV.MANUFACTURE INDONESIA",
    position: "Assistant Operations Manager",
    description:
      "Supervised operational activities, improved workflow efficiency, and supported production management.",
    image: "/experience/exp3.png",
  },
  {
    company: "PT.SUNRISE STEEL",
    position: "Team Leader ",
    description:
      "Led production team activities ensuring safety, efficiency, and quality standards.",
    image: "/experience/exp4.jpeg",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="experience"
      style={{
        backgroundImage: `url("/bg-experience.jpg")`,
      }}
    >
      <h2 className="experience-title">Experience</h2>

      <div className="experience-grid">
        {experiences.map((exp, index) => (
          <div
            className="card"
            key={index}
            style={{
              backgroundImage: `url(${exp.image})`,
            }}
          >
            <div className="card-overlay">
              <h3 className="position">{exp.position}</h3>
              <p className="description">{exp.description}</p>
              <span className="company">{exp.company}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
