import "../styles/pages/Projects.css";

const projects = [
  {
    number: "Project 1",
    title: "Predicting TCR Recognition of the SARS-CoV-2 YLQ Epitope using an Ensemble DRF Model",
    githubUrl: "https://github.com/Weng-lab-NIH/YLQ_drf_model",
    githubText: "github.com/Weng-lab-NIH/YLQ_drf_model",
    description:
      "This repository contains a trained ensemble model for predicting recognition of the SARS-CoV-2 spike YLQ epitope from paired TCR alpha and beta sequences. " +
      "The model uses amino-acid 3-mer features derived from CDR regions of the TCR and uses decision trees based on feature importance to determine the posterior " + 
      "probability of binding to the dominant epitope.",
  },
  {
    number: "Project 2",
    title: "VDJ Doublet Removal",
    githubUrl: "https://github.com/Weng-lab-NIH/VDJ-Doublet-Removal",
    githubText: "github.com/Weng-lab-NIH/VDJ-Doublet-Removal",
    description:
      "This repository contains scripts for identifying and removing Scripts for identifying doublets based on TCR CDR3 beta chain and optionally " +
      "BCR IGH chain. Cell doublets refer to two cells that share the same 10x barcode either through co-encapsulation in one droplet or due to barcode " +
      "collisions which leads to one barcode capturing transcripts from two cells.",
  },
];

function Projects() {
  return (
    <main className="page projects-page">
      <div className="page-inner projects-inner">
        <header className="projects-header">
          <h1>Projects</h1>
        </header>

        <section className="projects-list" aria-label="Project list">
          {projects.map((project) => (
            <article className="project-entry" key={project.title}>
              <p className="project-number">{project.number}</p>

              <h2>{project.title}</h2>

              <div className="project-link-row">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="button-link project-github-button"
                >
                  GitHub
                </a>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-github-url"
                >
                  {project.githubText}
                </a>
              </div>

              <div className="project-description">
                <h3>Description</h3>
                <p>{project.description}</p>
              </div>
            </article>
          ))}
        </section>

        <p className="projects-more">And more to come...</p>
      </div>
    </main>
  );
}

export default Projects;