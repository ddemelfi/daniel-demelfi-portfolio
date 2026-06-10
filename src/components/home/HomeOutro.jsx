import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import profilePicture from "/danny_picture.jpg";
import "../../styles/components/HomeOutro.css";

export default function HomeOutro() {
  const codeRef = useRef(null);

  const codeIsVisible = useInView(codeRef, {
    once: false,
    amount: 0.6,
  });

  return (
    <section className="home-outro">
      <motion.div
        className="outro-image-wrap"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.25 }}
        transition={{ duration: 0.7 }}
      >
        <img
          src={profilePicture}
          alt="Danny DeMelfi"
          className="outro-image"
        />
      </motion.div>

      <motion.div
        className="outro-text"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.25 }}
        transition={{ duration: 0.7 }}
      >
        <h2>Thanks for visiting.</h2>

        <p>
          If you are interested in learning more about my background,
            projects, research experience, writing, or ways to contact me,
            please explore the other sections of this site. I'm always open to collaborating 
            on projects, discussing research, or networking with other professionals in the field. 
        </p>

        <div
          ref={codeRef}
          className={`code-animation ${
            codeIsVisible ? "code-animation-active" : ""
          }`}
          aria-label="If work is not done, do work"
        >
          <div className="code-line code-line-one">
            <span className="code-keyword">if</span>
            <span className="code-white">{" ("}</span>
            <span className="code-variable">work</span>
            <span className="code-operator"> != </span>
            <span className="code-variable">done</span>
            <span className="code-white">{") {"}</span>
          </div>

          <div className="code-line code-line-two code-indent">
            <span className="code-function">do_work</span>
            <span className="code-white">{"();"}</span>
          </div>

          <div className="code-line code-line-three">
            <span className="code-white">{"}"}</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}