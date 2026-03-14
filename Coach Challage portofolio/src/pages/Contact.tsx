import "./Contact.css";
import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(form);

    alert("Message prepared for email sending.");
  };

  const whatsapp = "https://wa.me/+6285607038615";

  return (
    <section
      id="contact"
      className="contact"
      style={{ backgroundImage: `url("/bg-contact.png")` }}
    >
      <h2 className="contact-title">Contact Me</h2>

      <p className="contact-sub">Let's build something amazing together</p>

      <div className="contact-wrapper">
        {/* LEFT CARD */}

        <div className="contact-card">
          <h3>Contact Info</h3>
          <a href="mailto:ariefn27@gmail.com" className="contact-item">
            <img src="/icons/email.png" />

            <span>ariefn27@gmail.com</span>
          </a>

          <a href={whatsapp} target="_blank" className="contact-item">
            <img src="/icons/whatsapp.png" />

            <span>+62 856 070 38615</span>
          </a>

          <a
            href="Kec. Gempol https://share.google/236ZZQBZ2ojDOznXR"
            target="_blank"
            className="contact-item"
          >
            <img src="/icons/location.png" />

            <span>Pasuruan, Indonesia</span>
          </a>
          <div className="social-title">Social Media</div>

          <div className="social">
            <a href="https://discordapp.com/users/arief7107" target="_blank">
              <img src="/icons/discord.png" />
            </a>

            <a href="https://https://github.com/ariefn27" target="_blank">
              <img src="/icons/github.png" />
            </a>

            <a href="https://linkedin.com" target="_blank">
              <img src="/icons/linkedin.png" />
            </a>

            <a href="https://www.instagram.com/ngopi_iman/" target="_blank">
              <img src="/icons/instagram.png" />
            </a>
          </div>
        </div>

        {/* FORM */}

        <form className="contact-card" onSubmit={handleSubmit}>
          <h3>Contact Form</h3>

          <input
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
          />

          <button type="submit" className="send-btn">
            SEND MESSAGE
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
