import "../styles/pages/Writing.css";

const researchItems = [
  {
    title: "SARS-CoV-2 infection establishes a stable CD8+ T cell response against a dominant spike epitope YLQ using restricted T cell receptors",
    period: "2024–2026",
    type: "Longitudinal computational immunology study",
    status: "Manuscript in preparation",
    linkStatus: "Public link not currently available",

    summary:
      "This project investigates how antigen-specific CD8+ T-cell " +
      "populations differ across individuals and change over time following " +
      "SARS-CoV-2 vaccination or exposure.",

    description: [
      "This project investigates how antigen-specific CD8+ T-cell " +
        "populations differ between individuals who develop stronger or " +
        "more limited immune responses following SARS-CoV-2 vaccination " +
        "or exposure. The work focuses primarily on T cells recognizing " +
        "the YLQPRTFLL epitope and examines cellular phenotype, clonal " +
        "expansion, gene expression, and T-cell receptor sequence " +
        "characteristics over time.",

      "Using single-cell RNA sequencing, paired T-cell receptor " +
        "sequencing, and longitudinal clinical metadata, we analyzed how " +
        "specific T-cell clones move between naïve, central-memory, " +
        "effector-memory, and activated states through UMAP clustering and pathway analysis. " +
        "The project also evaluates experimentally confirmed binders and uses their alpha and beta chain sequences to " +
        "group positive and negative TCRs into training pools for a classification model. " +
        "The goal is to construct a Random Forest Model that can predict the binding of a TCR towards YLQ and other epitopes. ",

      "My role included developing and maintaining computational pipelines, " +
        "integrating multimodal single-cell datasets, performing quality " +
        "control, analyzing T-cell receptor repertoires, creating " +
        "longitudinal visualizations, and creating a prediction model for TCR binding. ",
    ],

    links: [],
  },

  {
    title: "UMI Consensus Generation for Single-Cell RNA-seq Data for Genotype Calling",
    period: "2025",
    type: "Poster research project",
    status: "Completed",
    linkStatus: "No public file currently available",

    summary:
      "This project uses the arcasHLA tool to genotype donors based on the available single cell data. " +
      "It improves on the read based calling by using a base consensus approach to generate more " +
      "confident reads based on shared UMIs, which reduces the error that can occur during PCR amplification.",

    description: [
      "Errors can arise from the amplification process during PCR, leading to read based errors. Although the effects of these errors " +
        "typically only affect a few base pairs per read, it has significant potential to produce errors in the calling method employed by " +
        "arcasHLA, which relies on the presence of specific base pairs to determine the HLA type. By using a UMI consensus approach, we can " +
        "mitigate the effects of these errors by generating a consensus sequence for each UMI, which more accurately represents the donor's HLA type.",

      "The differences of the Human Leukocyte Antigen (HLA) alleles often vary by very few base pairs. ArcasHLA works by extracting the " +
        "chr6 region of a bam file, then aligning the reads to a reference database of HLA alleles to determine the most likely HLA type by abundance. " +
        "This method is effective when the reads are accurate, but can be significantly affected by errors in the reads. By using a UMI consensus approach, we can " +
        "generate more accurate reads for arcasHLA to use, which can improve the accuracy of the HLA typing results, though the depth is reduced to class I alleles.",

        "Currently, this project is in collaboration with another trainee at the NIA, and we are working on generating a per base confidence and tuning the consensus " +
        "to only span the base pairs with low error rates across the UMI consensus, which should allow us to retain more depth and improve the accuracy of the HLA typing results. ",
    ],

    links: [],
  },

  /*
    To add another research item later, use:

    {
      title: "Research Project Title",
      period: "2023–2024",
      type: "Completed research project",
      status: "No publication planned",
      linkStatus: "No public file currently available",

      summary:
        "Provide a short summary that remains visible before the detailed " +
        "description is expanded.",

      description: [
        "Explain the research question, scientific motivation, and the " +
          "dataset or experimental system involved.",

        "Explain the methods, your role, and the primary result or outcome.",
      ],

      links: [],
    },

    To add a poster or presentation link:

    links: [
      {
        label: "View Poster",
        url: "/documents/research-poster.pdf",
      },
    ],

    To add a published paper:

    {
      title: "Published Paper Title",
      period: "2027",
      type: "Peer-reviewed publication",
      status: "Published",
      linkStatus: "Publication available",

      summary:
        "Provide a concise summary of the research question and findings.",

      description: [
        "Provide the longer abstract-like description here.",
      ],

      links: [
        {
          label: "View Publication",
          url: "https://doi.org/example",
        },
      ],
    },
  */
];

const researchDocuments = [
  /*
    To add a research document later, use:

    {
      title: "Research Statement",
      date: "2026",

      description:
        "A summary of my research experience, current interests, and future " +
        "research directions.",

      file: "/documents/Daniel-DeMelfi-Research-Statement.pdf",
    },

    Another example:

    {
      title: "Scientific Writing Sample",
      date: "2026",

      description:
        "A longer-form scientific or technical writing sample covering one " +
        "of my primary research interests.",

      file: "/documents/Daniel-DeMelfi-Writing-Sample.pdf",
    },
  */
];

function Writing() {
  return (
    <main className="page writing-page">
      <div className="page-inner writing-inner">
        <header className="page-header writing-header">
          <h1>Research</h1>

          <p>
            This page contains descriptions of my research projects, their
            publication or presentation status, and related research
            documents.
          </p>
        </header>

        <section className="writing-section">
          <div className="writing-section-heading">
            <div className="writing-section-title-row">
              <h2>Research</h2>
              <span className="writing-section-line" aria-hidden="true" />
            </div>

            <p>
              Research projects, manuscripts, posters, presentations, and
              completed scientific work. Each project is listed once with its
              current status and any publicly available materials.
            </p>
          </div>

          <div className="research-list">
            {researchItems.map((item) => (
              <article className="research-entry" key={item.title}>
                <div className="research-meta">
                  <span>{item.period}</span>
                  <span aria-hidden="true">•</span>
                  <span>{item.type}</span>
                </div>

                <h3>{item.title}</h3>

                <dl className="research-status-list">
                  <div>
                    <dt>Status</dt>
                    <dd>{item.status}</dd>
                  </div>

                  <div>
                    <dt>Link status</dt>
                    <dd>{item.linkStatus}</dd>
                  </div>
                </dl>

                <p className="research-summary">{item.summary}</p>

                <details className="research-details">
                  <summary>
                    <span className="details-closed-text">
                      Read Full Description
                    </span>

                    <span className="details-open-text">
                      Close Description
                    </span>
                  </summary>

                  <div className="research-details-content">
                    {item.description.map((paragraph, index) => (
                      <p key={`${item.title}-${index}`}>{paragraph}</p>
                    ))}
                  </div>
                </details>

                {item.links.length > 0 && (
                  <div className="research-links">
                    {item.links.map((link) => (
                      <a
                        key={`${item.title}-${link.url}`}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="button-link"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="writing-section research-documents-section">
          <div className="writing-section-heading">
            <div className="writing-section-title-row">
              <h2>Research Documents</h2>
              <span className="writing-section-line" aria-hidden="true" />
            </div>

            <p>
              Other Research-related documents, such as research statements, writing samples, and more.
            </p>
          </div>

          {researchDocuments.length > 0 ? (
            <div className="research-documents-list">
              {researchDocuments.map((document) => (
                <article
                  className="research-document-entry"
                  key={document.title}
                >
                  <div className="research-meta">
                    <span>{document.date}</span>
                    <span aria-hidden="true">•</span>
                    <span>Research document</span>
                  </div>

                  <h3>{document.title}</h3>

                  <p>{document.description}</p>

                  <div className="document-link-row">
                    <a
                      href={document.file}
                      target="_blank"
                      rel="noreferrer"
                      className="button-link"
                    >
                      View Document
                    </a>

                    <a
                      href={document.file}
                      download
                      className="button-link"
                    >
                      Download PDF
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="writing-placeholder">
              Research statements and related documents will be added here
              when they become available.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

export default Writing;