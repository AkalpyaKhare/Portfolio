
import React from "react";
import {
  AiOutlineArrowRight,
  AiOutlineGithub,
  AiOutlineLinkedin,
  AiOutlineMail,
  AiOutlineCode,
  AiOutlineLaptop,
  AiOutlineSafety,
  AiOutlineDatabase,
  AiOutlineGlobal,
  AiOutlineHeart
} from "react-icons/ai";

import "./Home.css";

const skills = [
  {
    title: "Programming",
    icon: <AiOutlineCode />,
    items: ["C", "C++", "Java", "Python", "JavaScript", "Rust", "MATLAB"]
  },
  {
    title: "Development",
    icon: <AiOutlineLaptop />,
    items: ["Flutter", "Node.js", "Express.js", "REST APIs"]
  },
  {
    title: "Databases",
    icon: <AiOutlineDatabase />,
    items: ["MySQL", "MongoDB"]
  },
  {
    title: "Core Computer Science",
    icon: <AiOutlineLaptop />,
    items: ["DSA", "OOP", "DBMS", "OS", "CN", "COA", "Automata Theory"]
  },
  {
    title: "Design & Creative Tools",
    icon: <AiOutlineHeart />,
    items: ["Figma", "Canva", "Blender", "UI/UX", "Graphic Design"]
  },
  {
    title: "Tools & Platforms",
    icon: <AiOutlineGlobal />,
    items: ["Git", "GitHub", "UiPath"]
  }
];

const projects = [
  {
    title: "Mini-Shell",
    category: "C++ / SYSTEMS PROGRAMMING",
    description:
      "A command-line shell project exploring operating system concepts, command parsing, process execution and filesystem interaction.",
    technologies: ["C++", "Operating Systems", "Systems Programming"]
  },
  {
    title: "Study Dashboard",
    category: "WEB DEVELOPMENT",
    description:
      "An academic productivity dashboard designed to organise subject-wise goals, daily tasks, progress, deadlines and revision schedules.",
    technologies: ["JavaScript", "Web Development", "UI Design"]
  }
];

const experiences = [
  {
    role: "SheFi Scholar",
    organization: "SheFi",
    period: "Web3 & Emerging Technology Education",
    description:
      "Part of a global learning community exploring Web3, decentralized finance, blockchain technology and emerging innovations."
  }
];

const activities = [
  {
    role: "Core Member",
    organization: "Coding Ninjas KIIT",
    period: "2024 — 2026",
    description:
      "Contributed to coding contests, workshops and technical learning sessions involving 100+ participants. Also worked on promotional graphics and UI assets."
  },
  {
    role: "Senior Designer",
    organization: "NSS KIIT",
    period: "2024 — Present",
    description:
      "Created visual content for community initiatives, awareness campaigns and social activities."
  },
  {
    role: "Graphic Designer",
    organization: "KITPD2S, KIIT",
    period: "2024 — Present",
    description:
      "Designed posters, banners and promotional materials for events and institutional activities."
  },
  {
    role: "Volunteer",
    organization: "Women Start-a-thon",
    period: "August — October 2024",
    description:
      "Supported coordination and outreach for women-oriented startup initiatives."
  }
];

const profiles = [
  {
    name: "GitHub",
    username: "@AkalpyaKhare",
    description: "Explore my projects, code and development experiments.",
    link: "https://github.com/AkalpyaKhare",
    icon: <AiOutlineGithub />
  },
  {
    name: "CodeChef",
    username: "@coder_akalpya",
    description: "Competitive programming and algorithmic problem solving.",
    link: "https://www.codechef.com/users/coder_akalpya",
    icon: <AiOutlineCode />
  },
  {
    name: "LeetCode",
    username: "100+ PROBLEMS",
    description: "Data structures, algorithms and problem-solving practice.",
    link: "https://leetcode.com/",
    icon: <AiOutlineCode />
  },
  {
    name: "TryHackMe",
    username: "@Akalpyakhare",
    description: "My cybersecurity learning journey and practical challenges.",
    link: "https://tryhackme.com/p/Akalpyakhare",
    icon: <AiOutlineSafety />
  },
  {
    name: "LinkedIn",
    username: "Akalpya Khare",
    description: "Connect with me and explore my professional journey.",
    link: "https://www.linkedin.com/in/akalpya-khare/",
    icon: <AiOutlineLinkedin />
  }
];

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="section-title">
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function Home() {
  return (
    <main className="home-container">

      {/* HERO */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <span className="hero-greeting">
            <span className="greeting-dot"></span>
            HELLO THERE! WELCOME TO MY SPACE
          </span>

          <h1>
            I'm <span>Akalpya</span>
            <br />
            Khare.
          </h1>

          <h3>
            Computer Science Undergraduate
            <span className="hero-divider">|</span>
            Software Developer
          </h3>

          <p>
            I'm a Computer Science student passionate about software
            development, problem solving and technology. I also enjoy
            UI/UX design and creating digital experiences that are
            both functional and visually engaging.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="button-primary">
              Explore My Work <AiOutlineArrowRight />
            </a>

            <a href="#contact" className="button-outline">
              Get In Touch
            </a>
          </div>

          <div className="hero-social-links">
            <a href="https://github.com/AkalpyaKhare" target="_blank" rel="noreferrer" aria-label="GitHub">
              <AiOutlineGithub />
            </a>
            <a href="https://www.linkedin.com/in/akalpya-khare/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <AiOutlineLinkedin />
            </a>
            <a href="#contact" aria-label="Contact">
              <AiOutlineMail />
            </a>
          </div>
        </div>

        <div className="hero-image-area">
          <div className="hero-image-decoration"></div>
          <div className="hero-image-wrapper">
            <img src="/cute-girl.png" alt="Illustrated portrait" />
          </div>

          <div className="hero-image-note">
            <span className="note-heart">♡</span>
            <div>
              <strong>Curious mind.</strong>
              <span>Creative soul.</span>
            </div>
          </div>
        </div>

        <div className="hero-bottom-note">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line"></span>
        </div>
      </section>

      {/* ABOUT */}
      <section className="home-section" id="about">
        <SectionTitle
          eyebrow="A LITTLE ABOUT ME"
          title="Get to know me"
          subtitle="A little bit about my journey, interests and what I love doing."
        />

        <div className="about-grid">
          <div className="about-text">
            <h3>
              Learning, building
              <br />
              and creating <span>every day.</span>
            </h3>

            <p>
              I'm pursuing a B.Tech in Computer Science and Engineering
              at KIIT University. I enjoy understanding how technology
              works and using that knowledge to build useful things.
            </p>

            <p>
              My interests include programming, data structures and
              algorithms, operating systems, cybersecurity and
              software development.
            </p>

            <p>
              Outside coding, I enjoy UI/UX design, graphic design and
              creative projects. I believe good technology should work
              beautifully and feel intuitive to use.
            </p>
          </div>

          <div className="about-details">
            <div className="detail-card">
              <span>EDUCATION</span>
              <h4>B.Tech Computer Science</h4>
              <p>KIIT University</p>
              <small>2024 — 2028</small>
            </div>

            <div className="detail-card">
              <span>LOCATION</span>
              <h4>Bhubaneswar</h4>
              <p>Odisha, India</p>
            </div>

            <div className="detail-card">
              <span>INTERESTS</span>
              <h4>Technology & Creativity</h4>
              <p>Software · Systems · Design</p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="home-section" id="skills">
        <SectionTitle
          eyebrow="WHAT I WORK WITH"
          title="My Skills"
          subtitle="Technologies, tools and concepts I'm familiar with and continue to develop."
        />

        <div className="skills-grid">
          {skills.map((skill) => (
            <article className="skill-card" key={skill.title}>
              <div className="skill-icon">{skill.icon}</div>
              <h3>{skill.title}</h3>

              <div className="skill-list">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="home-section" id="experience">
        <SectionTitle
          eyebrow="MY JOURNEY"
          title="Experience & Learning"
          subtitle="Communities and learning experiences that have shaped my interests."
        />

        <div className="experience-list">
          {experiences.map((item) => (
            <article className="experience-card" key={item.role}>
              <div className="experience-marker"></div>

              <div>
                <span className="experience-period">{item.period}</span>
                <h3>{item.role}</h3>
                <h4>{item.organization}</h4>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="home-section" id="projects">
        <SectionTitle
          eyebrow="THINGS I'VE BUILT"
          title="My Projects"
          subtitle="Some of my explorations in software development and computer science."
        />

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-card-top">
                <span>PROJECT 0{index + 1}</span>
                <AiOutlineLaptop />
              </div>

              <span className="project-category">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="home-section" id="activities">
        <SectionTitle
          eyebrow="BEYOND THE CLASSROOM"
          title="Leadership & Activities"
          subtitle="Contributing, collaborating and learning with communities."
        />

        <div className="activities-list">
          {activities.map((activity) => (
            <article className="activity-item" key={activity.organization}>
              <div className="activity-period">{activity.period}</div>

              <div className="activity-content">
                <h3>{activity.role}</h3>
                <h4>{activity.organization}</h4>
                <p>{activity.description}</p>
              </div>

              <AiOutlineArrowRight className="activity-arrow" />
            </article>
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="home-section" id="achievements">
        <SectionTitle
          eyebrow="A LITTLE PROGRESS"
          title="Achievements"
          subtitle="Milestones from my coding and problem-solving journey."
        />

        <div className="achievement-grid">
          <div className="achievement-card">
            <strong>100+</strong>
            <span>LeetCode Problems</span>
          </div>

          <div className="achievement-card">
            <strong>1551</strong>
            <span>CodeChef Highest Rating · 2 Star</span>
          </div>

          <div className="achievement-card">
            <strong>250+</strong>
            <span>DSA Problems Across Platforms</span>
          </div>
        </div>
      </section>

      {/* PROFILES */}
      <section className="home-section" id="profiles">
        <SectionTitle
          eyebrow="LET'S CONNECT"
          title="Find Me Online"
          subtitle="A few places where I learn, build and share my work."
        />

        <div className="profiles-grid">
          {profiles.map((profile) => (
            <a
              href={profile.link}
              target="_blank"
              rel="noreferrer"
              className="profile-card"
              key={profile.name}
            >
              <div className="profile-icon">{profile.icon}</div>

              <div className="profile-content">
                <h3>{profile.name}</h3>
                <span>{profile.username}</span>
                <p>{profile.description}</p>
              </div>

              <AiOutlineArrowRight className="profile-arrow" />
            </a>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="home-section contact-section" id="contact">
        <SectionTitle
          eyebrow="SAY HELLO"
          title="Let's Connect"
          subtitle="Have an interesting opportunity, project or idea? I'd love to hear from you."
        />

        <a
          href="https://www.linkedin.com/in/akalpya-khare/"
          target="_blank"
          rel="noreferrer"
          className="button-primary"
        >
          Connect With Me <AiOutlineArrowRight />
        </a>

        <div className="contact-socials">
          <a href="https://github.com/AkalpyaKhare" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/akalpya-khare/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://tryhackme.com/p/Akalpyakhare" target="_blank" rel="noreferrer">
            TryHackMe
          </a>
        </div>
      </section>

      <footer className="home-footer">
        <span>MADE WITH <span className="footer-heart">♥</span> BY AKALPYA</span>
        <span>© 2026 · ALL RIGHTS RESERVED</span>
      </footer>

    </main>
  );
}

export default Home;
