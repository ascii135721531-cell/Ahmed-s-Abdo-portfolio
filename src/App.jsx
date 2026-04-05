import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import AhmedImage from './assets/Ahmed_abdo.jpg';

const navLinks = ["Home", "About", "Projects", "Contact"];
const heroLines = [
  "Full Stack Developer",
  "AI Explorer",
  "Digital Innovator",
  "Building modern web experiences",
];
const projects = [
  {
    title: "Restaurant Website",
    description: "Designed and developed a modern responsive restaurant website with polished UI/UX and fast performance.",
    tags: ["React", "Responsive Design", "UI/UX"],
  },
  {
    title: "Digital Product Launch",
    description: "Built digital product concepts and validation-driven online solutions for smart user experiences.",
    tags: ["Product Design", "Web Flow", "Marketing"],
  },
  {
    title: "Web Portfolio Suite",
    description: "Published multiple web projects to sharpen real-world development, responsive layout, and component architecture.",
    tags: ["React", "Modern UI", "Performance"],
  },
];

const styles = {
  page: {
    minHeight: "100vh",
    background: "radial-gradient(circle at top, rgba(0,255,255,0.12), transparent 25%), radial-gradient(circle at bottom right, rgba(255,0,255,0.16), transparent 22%), #050505",
    color: "#f7f7f7",
    overflowX: "hidden",
  },
  nav: {
    position: "fixed",
    left: 0,
    top: 0,
    width: "100px",
    height: "100vh",
    padding: "24px 10px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    background: "rgba(10, 10, 10, 0.78)",
    borderRight: "1px solid rgba(255,255,255,0.12)",
    backdropFilter: "blur(18px)",
    zIndex: 20,
  },
  navLink: {
    writingMode: "vertical-rl",
    transform: "rotate(180deg)",
    color: "#d9d9d9",
    fontSize: "0.85rem",
    letterSpacing: "0.18em",
    textDecoration: "none",
    margin: "18px 0",
  },
  sectionWrapper: {
    maxWidth: "1200px",
    marginLeft: "120px",
    padding: "40px 36px 80px",
  },
  sectionCard: {
    width: "100%",
    borderRadius: "28px",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.12)",
    backdropFilter: "blur(20px)",
    boxShadow: "0 30px 90px rgba(0, 0, 0, 0.35)",
    padding: "40px",
  },
  badge: {
    display: "inline-flex",
    padding: "8px 18px",
    borderRadius: "999px",
    background: "rgba(0,255,255,0.12)",
    border: "1px solid rgba(0,255,255,0.25)",
    color: "#d7ffff",
    fontSize: "0.85rem",
    letterSpacing: "0.06em",
  },
};

function FloatingOrb() {
  const ref = useRef();
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.18;
      ref.current.rotation.x += delta * 0.12;
    }
  });
  return (
    <mesh ref={ref} scale={1.5} position={[0, 0, 0]}>
      <torusKnotGeometry args={[0.85, 0.18, 128, 32]} />
      <meshStandardMaterial color="#02f8ff" emissive="#9d00ff" metalness={0.8} roughness={0.18} emissiveIntensity={0.55} />
    </mesh>
  );
}

function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 48 }}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 2,
        opacity: 0.62,
      }}
    >
      <ambientLight intensity={0.85} />
      <pointLight position={[4, 4, 5]} intensity={1.2} color="#ff00ff" />
      <pointLight position={[-4, -2, 5]} intensity={0.8} color="#00ffff" />
      <FloatingOrb />
    </Canvas>
  );
}

function HeroParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 14 }, (_, index) => ({
        left: `${10 + Math.random() * 80}%`,
        top: `${10 + Math.random() * 80}%`,
        size: 8 + Math.random() * 18,
        delay: index * 0.25,
        color: Math.random() > 0.5 ? "#00ffff" : "#ff00ff",
      })),
    []
  );

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 1 }}>
      {particles.map((particle, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.12, 0.72, 0.16], y: [0, -22, 0] }}
          transition={{ duration: 7 + Math.random() * 4, repeat: Infinity, ease: "easeInOut", delay: particle.delay }}
          style={{
            position: "absolute",
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            borderRadius: "50%",
            background: particle.color,
            filter: "blur(16px)",
          }}
        />
      ))}
    </div>
  );
}

function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "18px" }}>
        <div
          style={{
            width: "58px",
            height: "58px",
            borderRadius: "50%",
            border: "2px solid rgba(0,255,255,0.8)",
            overflow: "hidden",
            boxShadow: "0 0 20px rgba(0,255,255,0.2)",
          }}
        >
          <img
            src={AhmedImage}
            alt="Ahmed Abd-Elazeem"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <div style={{ textAlign: "center" }}>
          <p style={{ fontSize: "0.72rem", color: "#c3faff", margin: 0 }}>Ahmed</p>
          <p style={{ fontSize: "0.65rem", color: "#8abfff", margin: 0 }}>Full Stack</p>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        {navLinks.map((link) => (
          <motion.a
            key={link}
            href={`#${link.toLowerCase()}`}
            whileHover={{ y: -4, color: "#00ffff" }}
            style={styles.navLink}
          >
            {link}
          </motion.a>
        ))}
      </div>

      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <span style={{ width: "3px", height: "100px", background: "linear-gradient(180deg, #00ffff, #ff00ff)", borderRadius: "999px" }} />
      </div>
    </nav>
  );
}

function Section({ id, title, children, split = false }) {
  return (
    <section id={id} style={{ marginBottom: "64px" }}>
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9 }}
        style={{ marginBottom: "28px" }}
      >
        <span style={styles.badge}>{title.toUpperCase()}</span>
        <h2 style={{ marginTop: "18px", fontSize: "clamp(2.3rem, 4vw, 3.4rem)", lineHeight: 1.05, letterSpacing: "-0.05em" }}>
          {title}
        </h2>
      </motion.div>
      <div style={{ ...styles.sectionCard, display: "grid", gap: "28px", gridTemplateColumns: split ? "repeat(2, minmax(0, 1fr))" : "1fr" }}>
        {children}
      </div>
    </section>
  );
}

function ProjectCard({ title, description, tags }) {
  return (
    <motion.article
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      style={{
        borderRadius: "24px",
        padding: "28px",
        border: "1px solid rgba(255,255,255,0.12)",
        background: "rgba(255,255,255,0.04)",
        boxShadow: "0 30px 90px rgba(0,0,0,0.25)",
        minHeight: "220px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <p style={{ margin: 0, color: "#8affff", fontSize: "0.85rem", letterSpacing: "0.12em" }}>Case Study</p>
        <h3 style={{ margin: "18px 0 10px", fontSize: "1.5rem" }}>{title}</h3>
        <p style={{ margin: 0, color: "#d8d8d8", lineHeight: 1.8 }}>{description}</p>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "22px" }}>
        {tags.map((tag) => (
          <span key={tag} style={{ padding: "8px 12px", borderRadius: "999px", background: "rgba(0,255,255,0.12)", color: "#dffcff", fontSize: "0.75rem" }}>
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

function App() {
  const [step, setStep] = useState(0);
  const [typedName, setTypedName] = useState("");
  const fullName = "Ahmed Abd-Elazeem Ahmed Ali";

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    let writeIndex = 0;
    const typeTimer = setInterval(() => {
      setTypedName(fullName.slice(0, writeIndex + 1));
      writeIndex += 1;
      if (writeIndex === fullName.length) {
        clearInterval(typeTimer);
      }
    }, 90);

    const subtitleTimer = setInterval(() => {
      setStep((state) => (state + 1) % heroLines.length);
    }, 3200);

    return () => {
      clearInterval(typeTimer);
      clearInterval(subtitleTimer);
    };
  }, []);

  return (
    <div style={styles.page}>
      <Navbar />
      <main style={styles.sectionWrapper}>
        <section
          id="home"
          style={{
            minHeight: "100vh",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            marginBottom: "68px",
          }}
        >
          <HeroParticles />
          <HeroCanvas />
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            style={{
              position: "relative",
              zIndex: 3,
              width: "100%",
              maxWidth: "980px",
              padding: "48px",
              borderRadius: "32px",
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(0,0,0,0.45)",
              boxShadow: "0 40px 120px rgba(0,0,0,0.45)",
              backdropFilter: "blur(22px)",
              overflow: "hidden",
            }}
          >
            <div style={{ display: "flex", gap: "16px", alignItems: "center", marginBottom: "22px" }}>
              <span style={styles.badge}>Cairo, Egypt</span>
              <span style={{ color: "#aaa", fontSize: "0.92rem" }}>Full Stack Developer  AI Explorer</span>
            </div>
            <h1 style={{ margin: 0, fontSize: "clamp(3rem, 6vw, 5.5rem)", fontFamily: "monospace", lineHeight: 1, color: "#ffffff" }}>
              {typedName}
              <span style={{ color: "#00ffff" }}>_</span>
            </h1>
            <p style={{ marginTop: "22px", fontSize: "1.18rem", maxWidth: "760px", color: "#d3d3d3" }}>
              {heroLines[step]}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "32px" }}>
              <a
                href="#projects"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "14px 26px",
                  borderRadius: "999px",
                  background: "linear-gradient(135deg, rgba(0,255,255,0.22), rgba(255,0,255,0.22))",
                  border: "1px solid rgba(255,255,255,0.16)",
                  color: "#f8f8ff",
                  textDecoration: "none",
                  fontWeight: 600,
                }}
              >
                View Projects
              </a>
              <a
                href="#contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "14px 26px",
                  borderRadius: "999px",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "#dfefff",
                  textDecoration: "none",
                }}
              >
                Contact Me
              </a>
            </div>
          </motion.div>
        </section>

        <Section id="about" title="About Me" split>
          <div>
            <p style={{ color: "#d3d3d3", lineHeight: 1.9, fontSize: "1rem" }}>
              Ahmed Abd-Elazeem Ahmed Ali is a motivated high school developer from Cairo, Egypt. His career objective is to build responsive modern web experiences, explore AI-driven innovation, and deliver digital products that solve real-world problems.
            </p>
            <p style={{ marginTop: "24px", color: "#c7c7c7", lineHeight: 1.85 }}>
              Currently studying at WE School for Applied Technology. Technical interests include Full Stack Engineering, Artificial Intelligence, Digital Marketing, and Graphic Design.
            </p>
          </div>
          <div style={{ display: "grid", gap: "18px" }}>
            <div style={{ padding: "24px", borderRadius: "24px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <h3 style={{ margin: 0, color: "#00ffff" }}>Education</h3>
              <p style={{ margin: "12px 0 0", color: "#d3d3d3", lineHeight: 1.75 }}>
                WE School for Applied Technology  Cairo
                <br /> High School Student (2nd Secondary)
                <br /> Expected Graduation: 20XX
              </p>
            </div>
            <div style={{ padding: "24px", borderRadius: "24px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <h3 style={{ margin: 0, color: "#ff00ff" }}>Technical Skills</h3>
              <div style={{ marginTop: "16px", display: "grid", gap: "10px" }}>
                {[
                  "JavaScript (Intermediate)",
                  "HTML5 & CSS3 (Intermediate)",
                  "Node.js (Intermediate)",
                  "Responsive Web Design",
                  "Basic Backend Concepts",
                  "Digital Product Development",
                ].map((skill) => (
                  <p key={skill} style={{ margin: 0, color: "#d7d7d7", fontSize: "0.95rem" }}>
                     {skill}
                  </p>
                ))}
              </div>
            </div>
            <div style={{ padding: "24px", borderRadius: "24px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <h3 style={{ margin: 0, color: "#ffffff" }}>Tools & Strengths</h3>
              <div style={{ marginTop: "16px", display: "grid", gap: "8px" }}>
                {[
                  "VS Code",
                  "Photoshop",
                  "Canva",
                  "Git & GitHub",
                  "Fast Learner",
                  "Creative Thinker",
                  "Organized",
                  "Adaptable",
                ].map((item) => (
                  <span key={item} style={{ display: "inline-flex", padding: "9px 12px", borderRadius: "999px", background: "rgba(0,255,255,0.1)", color: "#eeffff", fontSize: "0.84rem" }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div style={{ display: "grid", gap: "22px", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <div style={{ display: "grid", gap: "24px", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
            <div style={{ padding: "28px", borderRadius: "24px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)" }}>
              <h3 style={{ margin: 0, color: "#00ffff" }}>Get In Touch</h3>
              <p style={{ margin: "16px 0 0", color: "#dcdcdc", lineHeight: 1.8 }}>
                Email: <a href="mailto:ascii135721531@gmail.com" style={{ color: "#f5ffff", textDecoration: "underline" }}>ascii135721531@gmail.com</a>
                <br /> Phone: <a href="tel:+201286326524" style={{ color: "#f5ffff", textDecoration: "underline" }}>+20 128 632 6524</a>
                <br /> GitHub: <a href="https://github.com/ascii135721531-cell" target="_blank" rel="noreferrer" style={{ color: "#f5ffff", textDecoration: "underline" }}>ascii135721531-cell</a>
              </p>
            </div>
            <div style={{ padding: "28px", borderRadius: "24px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)" }}>
              <h3 style={{ margin: 0, color: "#ff00ff" }}>Career Summary</h3>
              <p style={{ margin: "16px 0 0", color: "#dcdcdc", lineHeight: 1.8 }}>
                Fast learner with a results-driven mentality and strong passion for technology. Actively building impactful web products while continuing self-development in AI, full stack engineering, and digital innovation.
              </p>
            </div>
          </div>
        </Section>
      </main>
    </div>
  );
}

export default App;
