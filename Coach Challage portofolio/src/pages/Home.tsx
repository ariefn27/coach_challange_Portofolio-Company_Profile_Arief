import "./Home.css";
<link
  href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Inter:wght@300;400;500&display=swap"
  rel="stylesheet"
></link>;
export default function Home() {
  return (
    <>
      <div id="home" className="home">
        <section className="hero">
          <div className="hero-left">
            <h1>TRADER AND WEB DEVELOPMENT</h1>
            <h2>
              "Turning ideas into reality with dedication and a touch of
              curiosity."
            </h2>
            <p>
              "Building a dream isn't about the pace of your sprint, but the
              rhythm of your steps."
            </p>

            <div className="hero-buttons">
              <button className="btn">Download CV</button>

              <a href="#about" className="btn">
                Learn More
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="profile-wrapper">
              <img src="/profile.png" alt="Profile" />
              <div className="circle-animation"></div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
