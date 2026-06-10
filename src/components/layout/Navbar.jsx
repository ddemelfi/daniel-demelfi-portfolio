import { Link } from "react-router-dom";

function Navbar() {
  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontSize: "1.05rem",
    fontWeight: 500,
  };

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        width: "100%",
        boxSizing: "border-box",
        padding: "1.15rem 2.25rem",

        display: "flex",
        alignItems: "center",

        background: "transparent",
        color: "white",
      }}
    >
      <h2
        style={{
          margin: 0,
          marginRight: "auto",
          fontSize: "1.55rem",
          fontWeight: 700,
        }}
      >
        Danny DeMelfi
      </h2>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: "40px",
        }}
      >
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/projects" style={linkStyle}>Projects</Link>
        <Link to="/writing" style={linkStyle}>Research</Link>
        <Link to="/resume" style={linkStyle}>Resume</Link>
        <Link to="/contact" style={linkStyle}>Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;