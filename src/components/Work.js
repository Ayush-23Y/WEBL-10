import { useEffect, useRef } from "react";

function Work() {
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

  const projects = [
    {
      category: "SaaS Platform",
      title: "NovaBoard — Analytics Dashboard",
      desc: "Real-time data visualization platform serving 10,000+ daily active users with sub-100ms query times.",
      gradient: "work-gradient-1",
      emoji: "📊",
      large: true,
    },
    {
      category: "E-Commerce",
      title: "Luminary Shop",
      desc: "Premium fashion storefront with AI-powered recommendations.",
      gradient: "work-gradient-2",
      emoji: "🛍️",
      large: false,
    },
    {
      category: "Mobile App",
      title: "FitPulse — Health Tracker",
      desc: "Cross-platform fitness app with 50K downloads in first month.",
      gradient: "work-gradient-3",
      emoji: "💪",
      large: false,
    },
    {
      category: "Web App",
      title: "EcoTrack Dashboard",
      desc: "Sustainability monitoring tool used by Fortune 500 companies.",
      gradient: "work-gradient-4",
      emoji: "🌱",
      large: false,
    },
  ];

  return (
    <section className="work-section" id="work" ref={sectionRef}>
      <div className="container">
        <div className="work-header">
          <div>
            <div className="section-label animate-on-scroll">Our Work</div>
            <h2 className="section-title animate-on-scroll delay-1">
              Projects We're{" "}
              <span className="text-gradient">Proud Of</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="btn-secondary-outline animate-on-scroll delay-2"
            style={{ whiteSpace: "nowrap" }}
          >
            <i className="bi bi-arrow-right"></i>
            See All Projects
          </a>
        </div>

        <div className="work-grid">
          {projects.map((project, index) => (
            <article
              className={`work-card${project.large ? " work-card-large" : ""} animate-on-scroll delay-${index + 1}`}
              key={index}
              id={`project-${index + 1}`}
            >
              <div className="work-card-arrow" aria-hidden="true">
                <i className="bi bi-arrow-up-right"></i>
              </div>

              <div className="work-card-image">
                <div className={`work-visual ${project.gradient}`}>
                  <span style={{ fontSize: project.large ? "5rem" : "3.5rem", filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.4))" }}>
                    {project.emoji}
                  </span>
                </div>
                <div className="work-card-overlay"></div>
              </div>

              <div className="work-card-info">
                <div className="work-card-category">{project.category}</div>
                <h3 className="work-card-title">{project.title}</h3>
                <p className="work-card-desc">{project.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Work;
