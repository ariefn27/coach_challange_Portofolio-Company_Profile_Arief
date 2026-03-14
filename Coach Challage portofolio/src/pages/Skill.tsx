import "./Skill.css";

const skills = [
  { name: "HTML", logo: "/HTML.png" },
  { name: "CSS", logo: "/CSS.png" },
  { name: "JavaScript", logo: "/JS.png" },
  { name: "React", logo: "/RCT.png" },
  { name: "Vite", logo: "/VTE.png" },
  { name: "Autocad", logo: "/CAD.png" },
  { name: "CorelDraw", logo: "/CDR.png" },
  { name: "SketchUp", logo: "/SKP.png" },
  { name: "CapCut", logo: "/CPT.png" },
  { name: "Adobe Premier", logo: "/PR.png" },
];

export default function Skill() {
  return (
    <section
      id="skill"
      className="skill"
      style={{
        backgroundImage: `url("/bg-skill.png")`,
      }}
    >
      <div className="skill-container">
        <h2 className="skill-title">My Skills</h2>

        <div className="skill-grid">
          {skills.map((item) => (
            <div className="skill-card" key={item.name}>
              <div className="skill-logo">
                <img src={item.logo} alt={item.name} />
              </div>
              <p>{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
