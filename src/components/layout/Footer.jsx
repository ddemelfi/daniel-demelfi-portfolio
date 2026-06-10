import { Link } from "react-router-dom";
import "../../styles/components/Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-message">
          <h2>You’ve reached the bottom.</h2>

          <p>
            The navigation bar is still waiting at the top of the page, but
            these links work too.
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/">Home</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/writing">Research</Link>
          <Link to="/resume">Resume</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="footer-dog">
          <p>Since you're here, look at this dog on a skateboard:</p>

          <pre aria-label="ASCII art of a dog">
{`      / \\__
     (    @\\___
      /         O
     /   (_____/
     /_____/ U
     /----\\
    /   |  \\-@
   /    @   \\
  /    __   |
  |___/  \\__| 
\\===============/
   O         O`}
          </pre>
        </div>

        <p className="footer-credit">
          Built by Danny DeMelfi.
          {/*<br/>
          AI tools were used in the development. But the Dog was all me :D
          <br/>
          (That was a joke, most of this was me)*/}
        </p>
      </div>
    </footer>
  );
}

export default Footer;