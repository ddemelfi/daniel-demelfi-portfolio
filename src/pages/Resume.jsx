import { Link } from "react-router-dom";
import "../styles/pages/Resume.css";

function DocumentEntry({ title, shortTitle, file }) {
  return (
    <article className="document-entry">
      <h2>{title}</h2>

      <a
        href={file}
        target="_blank"
        rel="noreferrer"
        className="document-preview-link"
        aria-label={`Open ${title} in a new tab`}
      >
        <div className="document-preview">
          <iframe
            src={`${file}#page=1&toolbar=0&navpanes=0&scrollbar=0`}
            title={`${title} preview`}
            className="document-frame"
            tabIndex="-1"
          />

          <div className="document-preview-overlay">
            <span>Open {shortTitle}</span>
          </div>
        </div>
      </a>

      <a
        href={file}
        download
        className="button-link document-download"
      >
        Download {shortTitle}
      </a>
    </article>
  );
}

function Resume() {
  return (
    <main className="page resume-page">
      <div className="page-inner resume-inner">
        <header className="page-header resume-header">
          <h1>Resume &amp; CV</h1>

          <p>
            Here, you can find the most up-to-date versions of my CV and
            resume. If you require more information or have a question,
            please see the{" "}
            <Link to="/contact" className="text-link">
              Contact page
            </Link>
            .
          </p>
        </header>

        <section
          className="documents-layout"
          aria-label="Resume and curriculum vitae"
        >
          <DocumentEntry
            title="Curriculum Vitae"
            shortTitle="CV"
            file="/documents/DeMelfi_CV_2026.pdf"
          />

          <div className="document-divider" aria-hidden="true" />

          <DocumentEntry
            title="Resume"
            shortTitle="Resume"
            file="/documents/DeMelfi_Resume_2026.pdf"
          />
        </section>
      </div>
    </main>
  );
}

export default Resume;