import HomeStory from "../components/home/HomeStory";

export default function Home() {
  return (
    <main className="home-page">
      <section className="hero-section">
        <h1>Danny (Daniel) DeMelfi</h1>

        <p className="hero-roles">
          <span>Computational Biologist | </span>
          <span>Data Analyst | </span>
          <span>Software Developer</span>
        </p>
      </section>

      <HomeStory />
    </main>
  );
}
