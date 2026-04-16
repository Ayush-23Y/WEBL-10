import { useEffect, useRef } from "react";

function Testimonials() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll(".animate-on-scroll")
              .forEach((el) => el.classList.add("visible"));
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      quote:
        "Nexus didn't just build our product — they elevated our entire brand. The attention to detail, the performance, and the design finesse blew us away. Our conversions tripled in 30 days.",
      name: "Priya Sharma",
      role: "CEO, TechBridge India",
      avatar: "PS",
      avatarClass: "avatar-1",
    },
    {
      quote:
        "I've worked with agencies across three continents. Nexus is the only team that truly combines world-class design with engineering excellence. Worth every rupee.",
      name: "Alex Carter",
      role: "Product Lead, CloudVault",
      avatar: "AC",
      avatarClass: "avatar-2",
    },
    {
      quote:
        "From ideation to launch, the process was seamless. Nexus brought ideas I hadn't even thought of. Our app hit the top charts within two weeks of launch.",
      name: "Megha Patel",
      role: "Founder, FitPulse",
      avatar: "MP",
      avatarClass: "avatar-3",
    },
  ];

  return (
    <section className="testimonials-section" id="testimonials" ref={sectionRef}>
      <div className="container">
        <header style={{ textAlign: "center" }}>
          <div
            className="section-label animate-on-scroll"
            style={{ justifyContent: "center" }}
          >
            <span role="img" aria-label="star">⭐</span> Testimonials
            <span role="img" aria-label="star">⭐</span>
          </div>
          <h2 className="section-title animate-on-scroll delay-1">
            Trusted by{" "}
            <span className="text-cyan-gradient">Ambitious Teams</span>
          </h2>
          <p
            className="section-subtitle animate-on-scroll delay-2"
            style={{ margin: "0 auto" }}
          >
            Don't take our word for it — hear from the founders and product
            leaders who trusted us with their most important projects.
          </p>
        </header>

        <div className="testimonials-grid">
          {testimonials.map((t, index) => (
            <article
              className={`testimonial-card animate-on-scroll delay-${index + 1}`}
              key={index}
              id={`testimonial-${index + 1}`}
            >
              {/* Star rating */}
              <div className="testimonial-stars" aria-label="5 star rating">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="bi bi-star-fill"></i>
                ))}
              </div>

              <span className="testimonial-quote-icon" aria-hidden="true">❝</span>

              <p className="testimonial-text">"{t.quote}"</p>

              <div className="testimonial-author">
                <div className={`testimonial-avatar ${t.avatarClass}`} aria-hidden="true">
                  {t.avatar}
                </div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
