import "./Navbar.css";

export default function Navbar() {
  const links: string[] = [
    "Home",
    "About",
    "Skill",
    "Portofolio",
    "Experience",
    "Testimonial",
    "Contact",
  ];

  return (
    <nav className="navbar">
      <div className="logo-container">
        <img src="/logo.png" alt="logo" className="logo-img" />
        <span className="logo-text">ARIEF NUGROHO</span>
      </div>

      <ul className="nav-links">
        {links.map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`} className="nav-btn">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
