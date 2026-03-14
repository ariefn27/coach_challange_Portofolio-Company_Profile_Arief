import "./Portofolio.css";

const projects = [
  {
    title: "Export to Oman & Yaman",
    image: "/oman yaman.jpg",
    description: "First time Export to Midle East.",
  },
  {
    title: "Presentation product to South Korea",
    image: "/korsel.jpg",
    description: "Together with the Indonesian Ministry of Trade",
  },
  {
    title: "Bussines Matching Ottawa Canada",
    image: "/ottawa.jpg",
    description: "Program by Export Center Surabaya",
  },
  {
    title: "Bussines Matching Toronto Canada",
    image: "/toronto.jpeg",
    description: "Collapopration Export Comunity",
  },
];

export default function Portofolio() {
  return (
    <section
      id="portofolio"
      className="portofolio"
      style={{
        backgroundImage: `url("/bg-portofolio.png")`,
      }}
    >
      <div className="portofolio-container">
        <h2 className="portfolio-title">My Portfolio</h2>

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div className="portfolio-card" key={index}>
              <img src={project.image} alt={project.title} />

              <div className="portfolio-overlay">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <button>View Project</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
