import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import "../../styles/components/HomeStory.css";
import HomeOutro from "./HomeOutro";



export default function HomeStory() {
  const storyRef = useRef(null);

  /*
    Tracks scrolling only within the HomeStory section.

    0 = beginning of the story
    1 = end of the story
  */
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start start", "end end"],
  });

  /*
    The cell first grows, then shrinks to create
    the effect of the camera zooming outward.
  */
  const cellScale = useTransform(
    scrollYProgress,
    [0, 0.18, 0.38, 0.62, 1],
    [0.65, 1.35, 1.1, 0.55, 0.42]
  );

  /*
    Gives the cell some gentle rotation while scrolling.
  */
  const cellRotate = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 160]
  );

  /*
    Changes the blob into a rounder cell shape.
  */
  const cellRoundness = useTransform(
    scrollYProgress,
    [0, 0.2, 0.45, 1],
    ["42%", "50%", "48%", "50%"]
  );

  /*
    The nucleus appears as the blob becomes a cell.
  */
  const nucleusScale = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4],
    [0.2, 0.8, 1]
  );

  const nucleusOpacity = useTransform(
    scrollYProgress,
    [0.05, 0.22],
    [0, 1]
  );

  /*
    Extra cells appear after the main cell starts
    shrinking, which creates the zoom-out effect.
  */
  const surroundingCellsOpacity = useTransform(
    scrollYProgress,
    [0.42, 0.62],
    [0, 1]
  );

  const surroundingCellsScale = useTransform(
    scrollYProgress,
    [0.42, 0.68],
    [0.4, 1]
  );

  /*
    Data points appear near the end of the story.
  */
  const dataOpacity = useTransform(
    scrollYProgress,
    [0.68, 0.86],
    [0, 1]
  );

  /*
    The original cell fades slightly once the
    data-analysis layer becomes visible.
  */
  const cellOpacity = useTransform(
    scrollYProgress,
    [0.76, 0.95],
    [1, 0.35]
  );

  return (
    <section
      ref={storyRef}
      className="story-section"
    >
      <div className="sticky-visual">
        <div className="cell-scene">
          {/* Main growing cell */}
          <motion.div
            className="cell-blob"
            style={{
              scale: cellScale,
              rotate: cellRotate,
              borderRadius: cellRoundness,
              opacity: cellOpacity,
            }}
          >
            <motion.div
              className="cell-nucleus"
              style={{
                scale: nucleusScale,
                opacity: nucleusOpacity,
              }}
            />

            <div className="cell-organelle organelle-one" />
            <div className="cell-organelle organelle-two" />
            <div className="cell-organelle organelle-three" />
            <div className="cell-organelle organelle-four" />

            <div className="cell-membrane" />
          </motion.div>

          {/* Additional cells revealed during the zoom-out */}
          <motion.div
            className="surrounding-cells"
            style={{
              opacity: surroundingCellsOpacity,
              scale: surroundingCellsScale,
            }}
          >
            <div className="small-cell small-cell-one" />
            <div className="small-cell small-cell-two" />
            <div className="small-cell small-cell-three" />
            <div className="small-cell small-cell-four" />
            <div className="small-cell small-cell-five" />
            <div className="small-cell small-cell-six" />
          </motion.div>

          {/* Data-analysis visual shown near the end */}
          <motion.div
            className="data-layer"
            style={{
              opacity: dataOpacity,
            }}
          >
            <div className="data-point data-point-one" />
            <div className="data-point data-point-two" />
            <div className="data-point data-point-three" />
            <div className="data-point data-point-four" />
            <div className="data-point data-point-five" />
            <div className="data-point data-point-six" />
            <div className="data-point data-point-seven" />
            <div className="data-point data-point-eight" />
          </motion.div>
        </div>
      </div>

      <div className="story-text">
          <StoryCard
            title="About Me"
            body={"Hello, I’m Danny (Daniel) DeMelfi. I am interested in computer science and research, particularly in the realm of bioinformatics. " +
              "I believe the best part about research is when I discover new insights into the underlying mechanisms of data - whether that is in the " +
              "context of biological systems, or pattern recognition in code. I love learning new things and applying my learned knowledge to solve problems. " +
              "I value research and development that is driven by curiosity of the unknown and seeking solutions to make a positive contribution to science " +
              "and have a direct impact on people's lives. One day I hope that my work can contribute to improving human health and well-being, through research, " +
              "software development, or a combination of the two. "
            }
          />

          <StoryCard
            title="Background"
            body={"In the spring of 2023, I graduated from Lafayette College with a B.S. Degree in Computer Science. During my time at Lafayette, I " +
              "completed coursework in data structures, algorithms, software engineering, databases, machine learning, and much more. As the head of " +
              "Lafayette College's computer science department, Chun Wai Liew explained, the opportunity of a liberal arts education is that is allows you " +
              "to explore more than just your major, and to learn how to learn. Whether that is through sculpture classes or philosophy courses, you are " +
              "exposed to new ideas and ways of thinking about the world. Through coursework and extra-curricular activities like forensics speech and debate, " +
              "becoming a Resident Advisor, and leadership roles across campus, I developed stronger communication, teamwork, and flexibility across all disciplines. " 
            }
          />

          <StoryCard
            title="Research"
            body={"After my senior year, I worked at a local accounting firm where I balanced checking accounts and provided financial consulting services." +
              "In April 2024, I transitioned to a postbaccalaureate research fellowship At the National Institute on Aging, as part of the lymphocyte "+
              "differentiation section (LDS) of the lab of Molecular Biology and Immunology (LMBI) under mentorship of Dr. Nan Ping Weng M.D. PhD. " +
              "My work involved single-cell analysis, sequencing pipelines, immune profiling, T-cell receptor analysis, data visualization, and creating "+
              "reproducible workflows using tools like Python, R, Bash, Linux, Seurat, and HPC systems. I transitioned to this position as the main dry lab "+
              "researcher tasked with organizing and managing the data and codebase for the lab's projects. In addition to my own research projects, " +
              "I also established a computational pipeline and guidelines for maintenance of the workflows I established, while providing support to "+
              "the other researchers in the lab. I am grateful for the opportunity to have worked in this position, and I am excited to continue building on this research experience in future roles."
            }
          />

          <StoryCard
            title="Future"
            body={"I’m now looking for opportunities where I can keep growing as a developer and data-focused problem solver. " +
              "I’m especially interested in software engineering, bioinformatics, computational biology, and research technology roles. " +
              "I hope to find a position where I can continue to learn and grow, while contributing to projects that have a visible impact from the work I do. " +
              "I would love to find a role where I can stay in research and continue to build on my experience in data analysis and software development, " +
              "but I am also open to exploring other opportunities in the tech industry, as I grow my coding portfolio. In the long-term, I hope to pursue a graduate degree " +
              "with a focus in computer science and machine learning, with the goal of becoming a research scientist or developer in the field of computational biology. " +
              "I am eager to start my next chapter, and I would greatly value any opportunity that allows me to grow more in my field." 
            }
          />

          <StoryCard
            title="More About Me"
            body={"Outside of work, I enjoy a variety of hobbies. I like to stay active with long distance running (upwards of 10 miles per day!), and bouldering. " +
              "To stay active in my mind, I also really enjoy games and puzzles of all kinds, particularly with tabletop RPGs like Dungeons and Dragons, which " +
              "helps me stay creative and provides an outlet for my imagination to run wild. I also love to cook, bake, crochet, make art, and meditate!"
            }
          />
          <HomeOutro />
        </div>
    </section>
  );
}

function StoryCard({ title, body }) {
  return (
    <motion.div
      className="story-card"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.4 }}
      transition={{ duration: 0.6 }}
    >
      <h2>{title}</h2>
      <p>{body}</p>
    </motion.div>
  );
}