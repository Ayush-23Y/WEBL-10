function Header() {
  return (
    <nav className="navbar">
      <span className="navbar-brand">MyWebsite</span>
      <div className="navbar-links">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Header;