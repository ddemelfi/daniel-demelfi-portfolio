import "../styles/pages/Contact.css";

function Contact() {
  return (
    <main className="page contact-page">
      <div className="page-inner contact-inner">
        <header className="page-header contact-header">
          <h1>Contact</h1>
        </header>

        <div className="contact-layout">
          <div className="contact-intro">
            <p>
              You can reach me at any time via email, LinkedIn or GitHub. 
              You can use the buttons on the right to navigate to any of these platforms,  
              click the URL link next to it, or copy and paste the URL into your browser. 
            </p>

            <p>
              I'm always open to discussing software, research, or
              collaborative opportunities, so feel free to connect!
            </p>
          </div>

          <section className="contact-list" aria-label="Contact information">
            <div className="contact-row">
              <a
                href="mailto:demelfi.daniel@gmail.com"
                className="button-link contact-button"
              >
                Email Me
              </a>

              <a
                href="mailto:demelfi.daniel@gmail.com"
                className="contact-value"
              >
                demelfi.daniel@gmail.com
              </a>
            </div>

            <div className="contact-row">
              <a
                href="https://github.com/ddemelfi"
                target="_blank"
                rel="noreferrer"
                className="button-link contact-button"
              >
                GitHub
              </a>

              <a
                href="https://github.com/ddemelfi"
                target="_blank"
                rel="noreferrer"
                className="contact-value"
              >
                github.com/ddemelfi
              </a>
            </div>

            <div className="contact-row">
              <a
                href="https://www.linkedin.com/in/daniel-demelfi"
                target="_blank"
                rel="noreferrer"
                className="button-link contact-button"
              >
                LinkedIn
              </a>

              <a
                href="https://www.linkedin.com/in/daniel-demelfi"
                target="_blank"
                rel="noreferrer"
                className="contact-value"
              >
                linkedin.com/in/daniel-demelfi
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default Contact;