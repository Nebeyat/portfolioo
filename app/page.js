import Image from "next/image";

const skills = [
  { group: "Language", items: ["JavaScript"] },
  { group: "Mobile", items: ["React Native", "Expo", "Expo Router"] },
  { group: "Backend", items: ["Convex"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code"] },
];

export default function Home() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="brand">Fasika Tesfaye</a>
        <nav aria-label="Main">
          <a href="#about">About</a>
          <a href="#project">Project</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <h1>Fasika Tesfaye</h1>
            <p className="role">Mobile app developer</p>
            <p className="lead">
              Third-year Software Engineering student at Bahir Dar University. I love
              coding, solving problems and learning new programming languages.
            </p>
            <div className="actions">
              <a className="btn primary" href="mailto:fasika394@gmail.com">Email me</a>
              <a className="btn" href="https://github.com/Nebeyat">GitHub</a>
              <a className="btn" href="https://www.linkedin.com/in/fasika-tesfaye">LinkedIn</a>
            </div>
          </div>
          <div className="photo-wrap">
            <div className="photo-back" aria-hidden="true" />
            <Image
              className="photo"
              src="/fasika.jpg"
              alt="Portrait of Fasika Tesfaye"
              width={720}
              height={1280}
              priority
            />
          </div>
        </section>

        <section id="about" className="row">
          <h2>About</h2>
          <div className="row-body">
            <p>
              I have 6 months of hands-on experience building mobile apps with React
              Native and Convex. I learn by building real things that help real
              people, and I enjoy picking up new tools quickly.
            </p>
            <p>
              I study Software Engineering at Bahir Dar University and graduate in
              2028. I am looking for an internship where I can keep building products
              on a real team.
            </p>
          </div>
        </section>

        <section id="project" className="row">
          <h2>Project</h2>
          <div className="row-body">
            <article className="project">
              <h3>DeptAdvisor</h3>
              <p className="stack">React Native, Convex, JavaScript</p>
              <p>
                A mobile app that helps students choose a university department. It
                shows the skills each department builds, the workplaces graduates go
                into, and the academic stream.
              </p>
              <a className="btn light" href="https://github.com/Nebeyat">See the code on GitHub</a>
            </article>
          </div>
        </section>

        <section id="skills" className="row">
          <h2>Skills</h2>
          <div className="row-body">
            <dl className="skills">
              {skills.map((s) => (
                <div key={s.group}>
                  <dt>{s.group}</dt>
                  <dd>{s.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="education" className="row">
          <h2>Education</h2>
          <div className="row-body">
            <p className="strong">BSc in Software Engineering</p>
            <p>Bahir Dar University, third year. Expected graduation 2028.</p>
          </div>
        </section>

        <section id="contact" className="row">
          <h2>Contact</h2>
          <div className="row-body">
            <p>Have an internship or project in mind? Send me a message.</p>
            <ul className="links">
              <li><a href="mailto:fasika394@gmail.com">fasika394@gmail.com</a></li>
              <li><a href="https://github.com/Nebeyat">github.com/Nebeyat</a></li>
              <li><a href="https://www.linkedin.com/in/fasika-tesfaye">linkedin.com/in/fasika-tesfaye</a></li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Fasika Tesfaye, Bahir Dar, Ethiopia</p>
      </footer>
    </>
  );
}
