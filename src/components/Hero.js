function Hero() {
  return (
    <div className="hero">
      <h1>Welcome to My Website!</h1>
      <p>I am learning web development. This is my first website.</p>
      <button onClick={() => document.querySelector("#contact").scrollIntoView({ behavior: "smooth" })}>
        Get In Touch
      </button>
    </div>
  );
}

export default Hero;