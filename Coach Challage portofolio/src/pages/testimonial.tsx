import "./Testimonial.css";

const testimonials = [
  {
    name: "Mr. Rofik",
    image: "/testimonial/rofik.png",
    rating: 5,
    text: "Arief is highly professional and delivers clean, scalable solutions. His attention to detail is impressive and the results exceeded expectations.",
  },
  {
    name: "Mrs. Nora",
    image: "/testimonial/Nora.png",
    rating: 4,
    text: "Great experience working together. Strong management sense and very communicative throughout the project process.",
  },
  {
    name: "Mr. William",
    image: "/testimonial/william.png",
    rating: 3,
    text: "Solid developer with good technical understanding. Always open to feedback and improvement.",
  },
];

export default function Testimonial() {
  return (
    <section
      id="testimonial"
      className="testimonial"
      style={{
        backgroundImage: `url("/bg-testimonial.jpg")`,
      }}
    >
      <h2 className="testimonial-title">Testimonial</h2>

      <div className="testimonial-grid">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <div className="testimonial-img">
              <img src={item.image} alt={item.name} />
            </div>

            <div className="testimonial-content">
              <h3>{item.name}</h3>

              <div className="stars">
                {"★".repeat(item.rating)}
                {"☆".repeat(5 - item.rating)}
              </div>

              <p>“ {item.text} ”</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
