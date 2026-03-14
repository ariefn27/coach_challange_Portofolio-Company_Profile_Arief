import "./About.css";

export default function About() {
  return (
    <section
      id="about"
      className="about"
      style={{ backgroundImage: `url("/bg-aboutme.jpeg")` }}
    >
      <div className="about-container">
        <div className="about-card">
          <h2>About Me</h2>
          <p>
            "Hi, I’m Arief! I come from an export background, but I’m now diving
            deep into the world of Fullstack Web Development. I’m currently
            building my expertise in Frontend and working my way toward the
            Backend. I created this site to document my progress and showcase my
            projects."
          </p>
        </div>

        <div className="about-photo-wrapper">
          <div className="about-photo">
            <img src="/profileabout.jpeg" alt="Professional" />
          </div>

          <div className="about-degree">
            <h3>Arief Nugroho. S.ST</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
