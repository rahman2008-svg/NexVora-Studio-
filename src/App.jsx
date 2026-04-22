import { useState, useEffect, useRef, useCallback } from "react";

// ─── TEMPLATES ───────────────────────────────────────────────────────────────
const TEMPLATES = {
  blank: {
    label: "Blank",
    icon: "📄",
    desc: "খালি পাতা থেকে শুরু",
    files: {
      "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>My Website</title>
  <link rel="stylesheet" href="styles.css"/>
</head>
<body>
  <h1>Hello World 👋</h1>
  <p>Start building your website!</p>
  <script src="script.js"></script>
</body>
</html>`,
      "styles.css": `* { margin: 0; padding: 0; box-sizing: border-box; }
body {
  font-family: 'Segoe UI', sans-serif;
  background: #0f0f1a;
  color: #e2e8f0;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  text-align: center;
}
h1 { font-size: 3rem; color: #a78bfa; margin-bottom: 1rem; }
p { color: #94a3b8; font-size: 1.2rem; }`,
      "script.js": `console.log('NexVora Studio - Ready! 🚀');`,
    },
  },
  portfolio: {
    label: "Portfolio",
    icon: "🎨",
    desc: "Personal portfolio website",
    files: {
      "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>My Portfolio</title>
  <link rel="stylesheet" href="styles.css"/>
</head>
<body>
  <nav class="navbar">
    <div class="logo">Rahman.</div>
    <ul>
      <li><a href="#about">About</a></li>
      <li><a href="#work">Work</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
  <section class="hero" id="about">
    <div class="badge">Available for work ✦</div>
    <h1>I Build <span class="highlight">Digital</span><br/>Experiences</h1>
    <p>Full-stack developer & designer crafting beautiful, functional web experiences.</p>
    <a href="#work" class="btn">View My Work →</a>
  </section>
  <section class="work" id="work">
    <h2>Selected Work</h2>
    <div class="grid">
      <div class="card">
        <div class="card-img" style="background:linear-gradient(135deg,#667eea,#764ba2)"></div>
        <h3>Project One</h3>
        <p>Web Application</p>
      </div>
      <div class="card">
        <div class="card-img" style="background:linear-gradient(135deg,#f093fb,#f5576c)"></div>
        <h3>Project Two</h3>
        <p>Mobile Design</p>
      </div>
      <div class="card">
        <div class="card-img" style="background:linear-gradient(135deg,#4facfe,#00f2fe)"></div>
        <h3>Project Three</h3>
        <p>Brand Identity</p>
      </div>
    </div>
  </section>
  <section class="contact" id="contact">
    <h2>Let's Work Together</h2>
    <p>Open for freelance projects & collaborations</p>
    <a href="mailto:hello@example.com" class="btn">Say Hello →</a>
  </section>
  <script src="script.js"></script>
</body>
</html>`,
      "styles.css": `* { margin: 0; padding: 0; box-sizing: border-box; }
:root {
  --accent: #a78bfa;
  --bg: #080812;
  --card: #0f0f22;
  --text: #e2e8f0;
  --muted: #64748b;
}
body { font-family: 'Segoe UI', sans-serif; background: var(--bg); color: var(--text); }
.navbar {
  position: fixed; top: 0; width: 100%; padding: 1.2rem 4rem;
  display: flex; justify-content: space-between; align-items: center;
  background: rgba(8,8,18,0.8); backdrop-filter: blur(20px);
  border-bottom: 1px solid #ffffff10; z-index: 100;
}
.logo { font-size: 1.5rem; font-weight: 800; color: var(--accent); }
nav ul { list-style: none; display: flex; gap: 2rem; }
nav ul a { color: var(--muted); text-decoration: none; font-size: 0.9rem; transition: color 0.3s; }
nav ul a:hover { color: var(--text); }
.hero {
  min-height: 100vh; display: flex; flex-direction: column;
  justify-content: center; align-items: center; text-align: center;
  padding: 6rem 2rem 4rem;
  background: radial-gradient(ellipse 60% 50% at 50% 0%, #1a0a3e 0%, transparent 70%);
}
.badge {
  display: inline-block; background: #a78bfa22; border: 1px solid #a78bfa55;
  color: var(--accent); padding: 0.4rem 1.2rem; border-radius: 999px;
  font-size: 0.85rem; margin-bottom: 2rem;
}
h1 { font-size: clamp(2.5rem,6vw,5rem); font-weight: 900; line-height: 1.1; margin-bottom: 1.5rem; }
.highlight {
  background: linear-gradient(135deg, #a78bfa, #60a5fa);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
}
.hero p { color: var(--muted); font-size: 1.2rem; max-width: 500px; margin-bottom: 2.5rem; }
.btn {
  display: inline-block; padding: 0.9rem 2.2rem;
  background: linear-gradient(135deg, #7c3aed, #4f46e5);
  color: #fff; text-decoration: none; border-radius: 999px;
  font-weight: 600; font-size: 0.95rem; transition: transform 0.2s, box-shadow 0.2s;
}
.btn:hover { transform: translateY(-2px); box-shadow: 0 12px 40px #7c3aed55; }
.work { padding: 6rem 4rem; }
.work h2, .contact h2 { font-size: 2.5rem; font-weight: 800; text-align: center; margin-bottom: 3rem; }
.grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(280px,1fr)); gap: 1.5rem; max-width: 900px; margin: 0 auto; }
.card { background: var(--card); border: 1px solid #ffffff08; border-radius: 16px; overflow: hidden; transition: transform 0.3s; }
.card:hover { transform: translateY(-6px); }
.card-img { height: 180px; }
.card h3 { padding: 1rem 1.2rem 0.3rem; font-size: 1.1rem; }
.card p { padding: 0 1.2rem 1.2rem; color: var(--muted); font-size: 0.9rem; }
.contact { padding: 6rem 2rem; text-align: center; background: radial-gradient(ellipse 50% 80% at 50% 100%, #1a0a3e 0%, transparent 70%); }
.contact p { color: var(--muted); margin-bottom: 2rem; font-size: 1.1rem; }`,
      "script.js": `// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' });
  });
});
console.log('Portfolio Ready! ✨');`,
    },
  },
  landing: {
    label: "Landing Page",
    icon: "🚀",
    desc: "Product / startup landing page",
    files: {
      "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>LaunchPad - Build Faster</title>
  <link rel="stylesheet" href="styles.css"/>
</head>
<body>
  <nav>
    <div class="brand">⚡ LaunchPad</div>
    <a href="#" class="cta-nav">Get Started Free</a>
  </nav>
  <header class="hero">
    <div class="pill">🎉 New — Version 2.0 is live!</div>
    <h1>Build Products<br/><span>10x Faster</span></h1>
    <p>The all-in-one platform for modern teams. Ship features, not infrastructure.</p>
    <div class="hero-btns">
      <a href="#" class="btn-primary">Start for Free →</a>
      <a href="#" class="btn-ghost">▶ Watch Demo</a>
    </div>
    <div class="stats">
      <div><strong>50K+</strong><span>Developers</span></div>
      <div><strong>99.9%</strong><span>Uptime</span></div>
      <div><strong>4.9★</strong><span>Rating</span></div>
    </div>
  </header>
  <section class="features">
    <h2>Everything you need</h2>
    <div class="feat-grid">
      <div class="feat">⚡ <h3>Lightning Fast</h3><p>Deploy in seconds, not hours.</p></div>
      <div class="feat">🔒 <h3>Secure by Default</h3><p>Enterprise-grade security built-in.</p></div>
      <div class="feat">📊 <h3>Analytics</h3><p>Real-time insights and monitoring.</p></div>
      <div class="feat">🤝 <h3>Collaboration</h3><p>Work together, ship together.</p></div>
    </div>
  </section>
  <section class="cta-section">
    <h2>Ready to launch?</h2>
    <p>Join 50,000+ teams building the future</p>
    <a href="#" class="btn-primary">Get Started — It's Free</a>
  </section>
  <script src="script.js"></script>
</body>
</html>`,
      "styles.css": `* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Segoe UI', sans-serif; background: #030712; color: #f1f5f9; }
nav {
  display: flex; justify-content: space-between; align-items: center;
  padding: 1.2rem 4rem; position: sticky; top: 0;
  background: #030712cc; backdrop-filter: blur(16px);
  border-bottom: 1px solid #ffffff0a; z-index: 99;
}
.brand { font-size: 1.3rem; font-weight: 800; color: #38bdf8; }
.cta-nav {
  background: #0ea5e9; color: #fff; padding: 0.5rem 1.4rem;
  border-radius: 8px; text-decoration: none; font-size: 0.9rem; font-weight: 600;
  transition: background 0.2s;
}
.cta-nav:hover { background: #0284c7; }
.hero {
  text-align: center; padding: 7rem 2rem 5rem;
  background: radial-gradient(ellipse 80% 60% at 50% 0%, #0c1a3a 0%, transparent 70%);
}
.pill {
  display: inline-block; background: #0ea5e911; border: 1px solid #0ea5e933;
  color: #38bdf8; padding: 0.4rem 1.2rem; border-radius: 999px; font-size: 0.85rem; margin-bottom: 2rem;
}
h1 { font-size: clamp(2.8rem, 7vw, 5.5rem); font-weight: 900; line-height: 1.05; margin-bottom: 1.5rem; }
h1 span { color: #38bdf8; }
.hero p { color: #94a3b8; font-size: 1.2rem; max-width: 520px; margin: 0 auto 2.5rem; }
.hero-btns { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; margin-bottom: 4rem; }
.btn-primary {
  background: #0ea5e9; color: #fff; padding: 0.9rem 2.2rem;
  border-radius: 10px; text-decoration: none; font-weight: 700; font-size: 1rem;
  transition: transform 0.2s, box-shadow 0.2s;
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 36px #0ea5e955; }
.btn-ghost {
  background: transparent; color: #94a3b8; border: 1px solid #334155;
  padding: 0.9rem 2.2rem; border-radius: 10px; text-decoration: none; font-size: 1rem;
  transition: border-color 0.2s, color 0.2s;
}
.btn-ghost:hover { border-color: #38bdf8; color: #38bdf8; }
.stats { display: flex; gap: 3rem; justify-content: center; flex-wrap: wrap; }
.stats div { display: flex; flex-direction: column; }
.stats strong { font-size: 1.8rem; font-weight: 800; color: #f1f5f9; }
.stats span { color: #64748b; font-size: 0.85rem; }
.features { padding: 6rem 2rem; }
.features h2 { text-align: center; font-size: 2.2rem; font-weight: 800; margin-bottom: 3rem; }
.feat-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(240px,1fr)); gap: 1.5rem; max-width: 900px; margin: 0 auto; }
.feat {
  background: #0f172a; border: 1px solid #1e293b; border-radius: 16px;
  padding: 2rem; font-size: 1.8rem; transition: border-color 0.3s;
}
.feat:hover { border-color: #0ea5e955; }
.feat h3 { font-size: 1.05rem; margin: 0.8rem 0 0.5rem; color: #f1f5f9; }
.feat p { color: #64748b; font-size: 0.9rem; }
.cta-section {
  text-align: center; padding: 6rem 2rem;
  background: radial-gradient(ellipse 60% 80% at 50% 100%, #0c1a3a 0%, transparent 70%);
}
.cta-section h2 { font-size: 2.5rem; font-weight: 800; margin-bottom: 1rem; }
.cta-section p { color: #94a3b8; margin-bottom: 2rem; font-size: 1.1rem; }`,
      "script.js": `console.log('LaunchPad is live! 🚀');
// Animate on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting) e.target.style.opacity = 1;
  });
}, { threshold: 0.1 });
document.querySelectorAll('.feat').forEach(el => {
  el.style.opacity = 0;
  el.style.transition = 'opacity 0.6s';
  observer.observe(el);
});`,
    },
  },
  blog: {
    label: "Blog",
    icon: "✍️",
    desc: "Clean minimal blog layout",
    files: {
      "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>The Dev Blog</title>
  <link rel="stylesheet" href="styles.css"/>
</head>
<body>
  <header>
    <div class="container">
      <div class="site-title">✦ The Dev Blog</div>
      <nav><a href="#">Home</a><a href="#">Articles</a><a href="#">About</a></nav>
    </div>
  </header>
  <main class="container">
    <div class="featured">
      <div class="tag">Featured</div>
      <h1>How I Built a Full-Stack App in a Weekend</h1>
      <p>A deep dive into the tools, decisions, and trade-offs that went into shipping fast without cutting corners...</p>
      <div class="meta">
        <span class="avatar">R</span>
        <div><strong>Rahman</strong><span>June 12, 2025 · 8 min read</span></div>
      </div>
    </div>
    <h2 class="section-title">Recent Articles</h2>
    <div class="posts">
      <article class="post">
        <div class="post-meta">JavaScript · 5 min</div>
        <h3>Understanding Async/Await</h3>
        <p>Master asynchronous JavaScript once and for all with these clear examples.</p>
        <a href="#">Read →</a>
      </article>
      <article class="post">
        <div class="post-meta">CSS · 4 min</div>
        <h3>CSS Grid vs Flexbox</h3>
        <p>When to use which layout method and why it matters for your projects.</p>
        <a href="#">Read →</a>
      </article>
      <article class="post">
        <div class="post-meta">React · 7 min</div>
        <h3>State Management in 2025</h3>
        <p>The landscape has changed. Here's what actually works at scale today.</p>
        <a href="#">Read →</a>
      </article>
    </div>
  </main>
  <script src="script.js"></script>
</body>
</html>`,
      "styles.css": `* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: Georgia, 'Times New Roman', serif; background: #fafaf8; color: #1a1a1a; }
.container { max-width: 800px; margin: 0 auto; padding: 0 1.5rem; }
header {
  padding: 1.5rem 0; border-bottom: 2px solid #1a1a1a;
  display: flex; align-items: center;
}
header .container { width: 100%; max-width: 800px; display: flex; justify-content: space-between; align-items: center; }
.site-title { font-size: 1.4rem; font-weight: 900; letter-spacing: -0.02em; }
nav { display: flex; gap: 1.8rem; }
nav a { text-decoration: none; color: #555; font-family: 'Segoe UI', sans-serif; font-size: 0.9rem; }
nav a:hover { color: #000; }
.featured {
  margin: 4rem 0; padding: 3rem; background: #1a1a1a; color: #fafaf8; border-radius: 12px;
}
.tag {
  display: inline-block; background: #f59e0b; color: #000;
  font-family: 'Segoe UI', sans-serif; font-size: 0.75rem; font-weight: 700;
  padding: 0.25rem 0.8rem; border-radius: 4px; margin-bottom: 1.2rem; text-transform: uppercase;
}
.featured h1 { font-size: 2rem; line-height: 1.2; margin-bottom: 1rem; }
.featured p { color: #a1a1a1; font-size: 1.05rem; line-height: 1.7; margin-bottom: 1.5rem; }
.meta { display: flex; align-items: center; gap: 0.8rem; }
.avatar {
  width: 40px; height: 40px; border-radius: 50%; background: #f59e0b;
  color: #000; display: flex; align-items: center; justify-content: center;
  font-weight: 800; font-family: 'Segoe UI', sans-serif;
}
.meta strong { display: block; font-size: 0.95rem; font-family: 'Segoe UI', sans-serif; }
.meta span { color: #666; font-size: 0.8rem; font-family: 'Segoe UI', sans-serif; }
.section-title { font-size: 1.3rem; margin-bottom: 1.5rem; padding-bottom: 0.5rem; border-bottom: 1px solid #e5e5e5; }
.posts { display: flex; flex-direction: column; gap: 0; }
.post { padding: 2rem 0; border-bottom: 1px solid #e5e5e5; }
.post-meta { font-family: 'Segoe UI', sans-serif; font-size: 0.8rem; color: #888; margin-bottom: 0.6rem; text-transform: uppercase; letter-spacing: 0.05em; }
.post h3 { font-size: 1.4rem; margin-bottom: 0.6rem; line-height: 1.3; }
.post p { color: #555; font-size: 1rem; line-height: 1.6; margin-bottom: 0.8rem; }
.post a { font-family: 'Segoe UI', sans-serif; color: #000; font-weight: 700; font-size: 0.9rem; text-decoration: none; }
.post a:hover { text-decoration: underline; }`,
      "script.js": `console.log('Blog loaded! ✍️');`,
    },
  },
  resume: {
    label: "Resume",
    icon: "📋",
    desc: "Professional resume / CV page",
    files: {
      "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>Rahman - Resume</title>
  <link rel="stylesheet" href="styles.css"/>
</head>
<body>
  <div class="resume">
    <header class="r-header">
      <div>
        <h1>Rahman Ahmed</h1>
        <p class="title">Full-Stack Developer</p>
      </div>
      <div class="contact-info">
        <span>📧 hello@rahman.dev</span>
        <span>🌐 rahman.dev</span>
        <span>📍 Dhaka, Bangladesh</span>
      </div>
    </header>
    <div class="r-body">
      <aside class="sidebar">
        <section>
          <h2>Skills</h2>
          <div class="skill-group">
            <h4>Frontend</h4>
            <div class="skills">
              <span>React</span><span>TypeScript</span><span>CSS</span><span>Next.js</span>
            </div>
          </div>
          <div class="skill-group">
            <h4>Backend</h4>
            <div class="skills">
              <span>Node.js</span><span>Python</span><span>PostgreSQL</span>
            </div>
          </div>
        </section>
        <section>
          <h2>Education</h2>
          <div class="edu">
            <strong>BSc Computer Science</strong>
            <span>BUET, 2020–2024</span>
          </div>
        </section>
        <section>
          <h2>Languages</h2>
          <div class="lang"><span>Bengali</span><div class="bar"><div style="width:100%"></div></div></div>
          <div class="lang"><span>English</span><div class="bar"><div style="width:85%"></div></div></div>
        </section>
      </aside>
      <main class="r-main">
        <section>
          <h2>Summary</h2>
          <p>Passionate full-stack developer with 4+ years of experience building scalable web applications. I love turning complex problems into elegant, simple solutions.</p>
        </section>
        <section>
          <h2>Experience</h2>
          <div class="job">
            <div class="job-header">
              <div><strong>Senior Developer</strong> · TechCorp BD</div>
              <span class="period">2022 – Present</span>
            </div>
            <ul>
              <li>Led development of React dashboard serving 10K+ users</li>
              <li>Reduced API response time by 60% through optimization</li>
              <li>Mentored 3 junior developers</li>
            </ul>
          </div>
          <div class="job">
            <div class="job-header">
              <div><strong>Frontend Developer</strong> · StartupXYZ</div>
              <span class="period">2020 – 2022</span>
            </div>
            <ul>
              <li>Built responsive UI components used across 5 products</li>
              <li>Implemented CI/CD pipeline reducing deployment time by 40%</li>
            </ul>
          </div>
        </section>
        <section>
          <h2>Projects</h2>
          <div class="project">
            <strong>NexVora Studio</strong> — No-code website builder built with React. 500+ users.
          </div>
          <div class="project">
            <strong>Dr. AI</strong> — Bengali medical assistant app powered by Claude API.
          </div>
        </section>
      </main>
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>`,
      "styles.css": `* { margin: 0; padding: 0; box-sizing: border-box; }
body { background: #f1f5f9; font-family: 'Segoe UI', sans-serif; padding: 2rem; }
.resume {
  max-width: 900px; margin: 0 auto; background: #fff;
  border-radius: 16px; overflow: hidden; box-shadow: 0 20px 60px rgba(0,0,0,0.12);
}
.r-header {
  background: #1e1b4b; color: white; padding: 2.5rem 3rem;
  display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;
}
.r-header h1 { font-size: 2.2rem; font-weight: 900; margin-bottom: 0.3rem; }
.title { color: #a78bfa; font-size: 1rem; font-weight: 500; }
.contact-info { display: flex; flex-direction: column; gap: 0.4rem; text-align: right; }
.contact-info span { color: #c4b5fd; font-size: 0.85rem; }
.r-body { display: grid; grid-template-columns: 240px 1fr; }
.sidebar { background: #faf5ff; padding: 2rem; border-right: 1px solid #ede9fe; }
.r-main { padding: 2rem 2.5rem; }
section { margin-bottom: 2rem; }
h2 {
  font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em;
  color: #7c3aed; margin-bottom: 1rem; padding-bottom: 0.5rem; border-bottom: 2px solid #ede9fe;
}
.skill-group { margin-bottom: 1rem; }
.skill-group h4 { font-size: 0.8rem; color: #6b7280; margin-bottom: 0.5rem; }
.skills { display: flex; flex-wrap: wrap; gap: 0.4rem; }
.skills span {
  background: #ede9fe; color: #7c3aed; padding: 0.2rem 0.6rem;
  border-radius: 6px; font-size: 0.75rem; font-weight: 600;
}
.edu strong { display: block; font-size: 0.9rem; }
.edu span { color: #6b7280; font-size: 0.8rem; }
.lang { display: flex; flex-direction: column; gap: 0.3rem; margin-bottom: 0.8rem; }
.lang span { font-size: 0.85rem; color: #374151; }
.bar { background: #ede9fe; height: 6px; border-radius: 3px; overflow: hidden; }
.bar div { background: #7c3aed; height: 100%; border-radius: 3px; }
.r-main p { color: #374151; line-height: 1.7; font-size: 0.95rem; }
.job { margin-bottom: 1.5rem; }
.job-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.6rem; }
.job-header strong { font-size: 0.95rem; }
.period { color: #9ca3af; font-size: 0.8rem; white-space: nowrap; margin-left: 1rem; }
.job ul { list-style: none; padding-left: 0; }
.job li { color: #4b5563; font-size: 0.88rem; padding: 0.2rem 0 0.2rem 1rem; position: relative; }
.job li::before { content: '▸'; position: absolute; left: 0; color: #7c3aed; }
.project { color: #374151; font-size: 0.9rem; margin-bottom: 0.8rem; padding: 0.8rem; background: #faf5ff; border-left: 3px solid #7c3aed; border-radius: 0 8px 8px 0; }`,
      "script.js": `console.log('Resume loaded! 📋');`,
    },
  },
};

// ─── SYNTAX HIGHLIGHT ────────────────────────────────────────────────────────
function syntaxHL(code = "", lang = "html") {
  let s = code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  // strings
  s = s.replace(/(["'`])(?:(?!\1)[^\\]|\\.)*?\1/g, m => `<span style="color:#a3e635">${m}</span>`);
  // comments
  s = s.replace(/(\/\/[^\n]*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->)/g, m => `<span style="color:#475569;font-style:italic">${m}</span>`);
  if (lang === "html") {
    s = s.replace(/(&lt;\/?)([\w-]+)/g, (_, a, b) => `${a}<span style="color:#f87171">${b}</span>`);
    s = s.replace(/([\w-]+=)/g, m => `<span style="color:#c084fc">${m}</span>`);
  } else if (lang === "css") {
    s = s.replace(/([\w-]+)(\s*:)/g, (_, p, c) => `<span style="color:#67e8f9">${p}</span>${c}`);
    s = s.replace(/(\.[a-zA-Z][\w-]*|#[\w-]+)/g, m => `<span style="color:#f9a8d4">${m}</span>`);
  } else {
    s = s.replace(/\b(const|let|var|function|return|if|else|for|while|class|import|export|default|async|await|new|this|typeof|true|false|null|undefined|=&gt;)\b/g, m => `<span style="color:#c084fc">${m}</span>`);
    s = s.replace(/\b(\d+\.?\d*)\b/g, m => `<span style="color:#fbbf24">${m}</span>`);
  }
  return s;
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
const DEFAULT_FILES = TEMPLATES.blank.files;

export default function NexVoraStudio() {
  const [files, setFiles] = useState(() => {
    try {
      const saved = localStorage.getItem("nexvora_v2_files");
      return saved ? JSON.parse(saved) : { ...DEFAULT_FILES };
    } catch { return { ...DEFAULT_FILES }; }
  });
  const [activeFile, setActiveFile] = useState("index.html");
  const [panel, setPanel] = useState("editor"); // editor | preview | split
  const [sidebar, setSidebar] = useState("files"); // files | templates | deploy
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notification, setNotification] = useState(null);
  const [fontSize, setFontSize] = useState(13);
  const [theme, setTheme] = useState("dark");
  const [newFileInput, setNewFileInput] = useState("");
  const [showNewFile, setShowNewFile] = useState(false);
  const [deployStep, setDeployStep] = useState(0);
  const [previewKey, setPreviewKey] = useState(0);
  const [wordWrap, setWordWrap] = useState(false);
  const textareaRef = useRef(null);
  const highlightRef = useRef(null);
  const iframeRef = useRef(null);

  // Auto-save to localStorage
  useEffect(() => {
    localStorage.setItem("nexvora_v2_files", JSON.stringify(files));
  }, [files]);

  // Update preview
  useEffect(() => {
    if (panel === "preview" || panel === "split") updatePreview();
  }, [files, panel]);

  const updatePreview = () => {
    const html = files["index.html"] || "";
    const css = `<style>${files["styles.css"] || ""}</style>`;
    const js = `<script>${files["script.js"] || ""}<\/script>`;
    if (iframeRef.current) {
      iframeRef.current.srcdoc = html.replace("</head>", css + "</head>").replace("</body>", js + "</body>");
    }
    setPreviewKey(k => k + 1);
  };

  const showNotif = (msg, type = "ok") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const saveNow = () => {
    localStorage.setItem("nexvora_v2_files", JSON.stringify(files));
    showNotif("✅ প্রজেক্ট সেভ হয়েছে!");
  };

  const downloadZIP = async () => {
    // Use JSZip from CDN via dynamic import simulation
    showNotif("⬇️ ZIP তৈরি হচ্ছে...", "info");
    try {
      const script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";
      document.head.appendChild(script);
      script.onload = async () => {
        const zip = new window.JSZip();
        Object.entries(files).forEach(([name, content]) => zip.file(name, content));
        const blob = await zip.generateAsync({ type: "blob" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = "nexvora-project.zip"; a.click();
        URL.revokeObjectURL(url);
        showNotif("✅ ZIP ডাউনলোড হচ্ছে!");
      };
    } catch {
      downloadAllSeparate();
    }
  };

  const downloadAllSeparate = () => {
    Object.entries(files).forEach(([name, content]) => {
      const blob = new Blob([content], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = name; a.click();
      URL.revokeObjectURL(url);
    });
    showNotif(`⬇️ ${Object.keys(files).length}টি ফাইল ডাউনলোড হচ্ছে!`);
  };

  const downloadSingleHTML = () => {
    const html = files["index.html"] || "";
    const combined = html
      .replace("</head>", `<style>${files["styles.css"] || ""}</style></head>`)
      .replace("</body>", `<script>${files["script.js"] || ""}<\/script></body>`)
      .replace(/<link[^>]*href="styles\.css"[^>]*>/g, "")
      .replace(/<script[^>]*src="script\.js"[^>]*><\/script>/g, "");
    const blob = new Blob([combined], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "index.html"; a.click();
    URL.revokeObjectURL(url);
    showNotif("✅ Single HTML ডাউনলোড হচ্ছে!");
  };

  const loadTemplate = (key) => {
    if (window.confirm(`"${TEMPLATES[key].label}" template লোড করলে বর্তমান কোড মুছে যাবে। নিশ্চিত?`)) {
      setFiles({ ...TEMPLATES[key].files });
      setActiveFile("index.html");
      setSidebar("files");
      showNotif(`✨ "${TEMPLATES[key].label}" template লোড হয়েছে!`);
    }
  };

  const createNewFile = () => {
    if (!newFileInput.trim()) return;
    const name = newFileInput.includes(".") ? newFileInput : newFileInput + ".html";
    if (files[name]) { showNotif("⚠️ এই নামে ফাইল আছে!", "err"); return; }
    setFiles(f => ({ ...f, [name]: `<!-- ${name} -->\n` }));
    setActiveFile(name);
    setShowNewFile(false);
    setNewFileInput("");
    showNotif(`📄 "${name}" তৈরি!`);
  };

  const deleteFile = (name) => {
    if (Object.keys(files).length === 1) { showNotif("⚠️ শেষ ফাইল মুছতে পারবেন না!", "err"); return; }
    if (!window.confirm(`"${name}" মুছবেন?`)) return;
    const newFiles = { ...files };
    delete newFiles[name];
    setFiles(newFiles);
    if (activeFile === name) setActiveFile(Object.keys(newFiles)[0]);
    showNotif(`🗑️ "${name}" মুছে গেছে!`);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const el = textareaRef.current;
      const s = el.selectionStart, end = el.selectionEnd;
      const val = files[activeFile];
      const newVal = val.substring(0, s) + "  " + val.substring(end);
      setFiles(f => ({ ...f, [activeFile]: newVal }));
      setTimeout(() => { el.selectionStart = el.selectionEnd = s + 2; }, 0);
    }
    if ((e.ctrlKey || e.metaKey) && e.key === "s") { e.preventDefault(); saveNow(); }
  };

  const syncScroll = () => {
    if (textareaRef.current && highlightRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
      highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  const isDark = theme === "dark";
  const C = {
    bg: isDark ? "#0c0c1d" : "#f1f5f9",
    sidebar: isDark ? "#0f0f22" : "#e8eaf0",
    editor: isDark ? "#09091a" : "#ffffff",
    header: isDark ? "#11112a" : "#dde1eb",
    border: isDark ? "#1c1c3a" : "#c8cce0",
    text: isDark ? "#cbd5e1" : "#1e293b",
    muted: isDark ? "#475569" : "#6b7280",
    accent: "#7c3aed",
    accentL: "#a78bfa",
    active: isDark ? "#1a1a40" : "#dde0f8",
  };

  const langFromExt = (name) => {
    if (name.endsWith(".html")) return "html";
    if (name.endsWith(".css")) return "css";
    if (name.endsWith(".js")) return "javascript";
    if (name.endsWith(".json")) return "json";
    return "html";
  };

  const fileIcon = (name) => {
    if (name.endsWith(".html")) return "🌐";
    if (name.endsWith(".css")) return "🎨";
    if (name.endsWith(".js")) return "⚡";
    if (name.endsWith(".json")) return "📋";
    return "📄";
  };

  const DEPLOY_STEPS = [
    {
      icon: "⬇️", title: "ধাপ ১: Download করো",
      content: (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <p style={{ color: C.muted, fontSize: 13, lineHeight: 1.6 }}>নিচের যেকোনো একটি উপায়ে ডাউনলোড করো:</p>
          <button onClick={downloadZIPBtn} style={btnStyle("#7c3aed")}>📦 ZIP Download (সব ফাইল)</button>
          <button onClick={downloadSingleHTML} style={btnStyle("#0ea5e9")}>📄 Single HTML (সব একসাথে)</button>
          <button onClick={downloadAllSeparate} style={btnStyle("#059669")}>🗂️ সব ফাইল আলাদা</button>
        </div>
      )
    },
    {
      icon: "🐙", title: "ধাপ ২: GitHub এ Upload করো",
      content: (
        <ol style={{ paddingLeft: 18, fontSize: 13, color: C.muted, lineHeight: 2 }}>
          <li><a href="https://github.com" target="_blank" style={{ color: C.accentL }}>github.com</a> এ লগিন করো</li>
          <li><strong style={{ color: C.text }}>New Repository</strong> তৈরি করো</li>
          <li><strong style={{ color: C.text }}>Upload files</strong> বাটন চাপো</li>
          <li>ডাউনলোড করা ফাইল <strong style={{ color: C.text }}>drag করো</strong></li>
          <li><strong style={{ color: C.text }}>Commit changes</strong> চাপো ✅</li>
        </ol>
      )
    },
    {
      icon: "🚀", title: "ধাপ ৩: Deploy করো",
      content: (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ background: isDark ? "#0c2231" : "#e0f2fe", border: "1px solid #0ea5e9", borderRadius: 10, padding: 12 }}>
            <div style={{ fontWeight: 700, marginBottom: 6, fontSize: 13 }}>🔵 Vercel (সেরা)</div>
            <ol style={{ paddingLeft: 18, fontSize: 12, color: C.muted, lineHeight: 1.9 }}>
              <li><a href="https://vercel.com" target="_blank" style={{ color: "#38bdf8" }}>vercel.com</a> এ লগিন করো</li>
              <li>"New Project" → GitHub repo বেছে নাও</li>
              <li>Deploy চাপো → লাইভ! 🎉</li>
            </ol>
          </div>
          <div style={{ background: isDark ? "#0c1f2c" : "#e0f7ee", border: "1px solid #059669", borderRadius: 10, padding: 12 }}>
            <div style={{ fontWeight: 700, marginBottom: 6, fontSize: 13 }}>🟢 Netlify (বিকল্প)</div>
            <ol style={{ paddingLeft: 18, fontSize: 12, color: C.muted, lineHeight: 1.9 }}>
              <li><a href="https://netlify.com" target="_blank" style={{ color: "#34d399" }}>netlify.com</a> এ লগিন করো</li>
              <li>"New site" → GitHub connect করো</li>
              <li>Deploy site চাপো → লাইভ! 🎉</li>
            </ol>
          </div>
        </div>
      )
    }
  ];

  function downloadZIPBtn() { downloadZIP(); }
  function btnStyle(bg) {
    return {
      background: bg, color: "#fff", border: "none", borderRadius: 8,
      padding: "8px 14px", cursor: "pointer", fontSize: 13, fontWeight: 600,
      textAlign: "left", transition: "opacity 0.2s"
    };
  }

  return (
    <div style={{
      display: "flex", flexDirection: "column", height: "100vh",
      background: C.bg, color: C.text, fontFamily: "'Segoe UI', sans-serif",
      overflow: "hidden"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: ${C.accentL}; }
        @keyframes fadeIn { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        .hov:hover { opacity: 0.8; }
        .file-row:hover { background: ${C.active} !important; }
        .tab-btn:hover { background: ${C.active} !important; }
        a { color: inherit; }
      `}</style>

      {/* NOTIFICATION */}
      {notification && (
        <div style={{
          position: "fixed", top: 14, right: 14, zIndex: 9999,
          background: notification.type === "err" ? "#7f1d1d" : isDark ? "#1e1b4b" : "#312e81",
          border: `1px solid ${notification.type === "err" ? "#ef4444" : C.accentL}`,
          color: "#fff", padding: "9px 16px", borderRadius: 10,
          fontSize: 13, fontWeight: 500, boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
          animation: "fadeIn 0.25s ease"
        }}>{notification.msg}</div>
      )}

      {/* ── TOPBAR ── */}
      <div style={{
        display: "flex", alignItems: "center", height: 50,
        background: C.header, borderBottom: `1px solid ${C.border}`,
        padding: "0 12px", gap: 8, flexShrink: 0
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 160 }}>
          <button onClick={() => setSidebarOpen(o => !o)} style={{
            background: "none", border: "none", color: C.muted, cursor: "pointer", fontSize: 15, padding: 4
          }}>☰</button>
          <div style={{
            width: 26, height: 26, borderRadius: 7,
            background: "linear-gradient(135deg,#7c3aed,#4f46e5)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, fontWeight: 900, color: "#fff"
          }}>N</div>
          <span style={{
            fontWeight: 800, fontSize: 14, letterSpacing: "-0.02em",
            background: "linear-gradient(90deg,#a78bfa,#60a5fa)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>NexVora Studio</span>
          <span style={{
            fontSize: 9, background: "#7c3aed", color: "#fff",
            padding: "2px 5px", borderRadius: 4, fontWeight: 700, letterSpacing: "0.05em"
          }}>v2</span>
        </div>

        {/* File tabs */}
        <div style={{ display: "flex", flex: 1, overflowX: "auto", gap: 2, alignItems: "flex-end", height: "100%", paddingTop: 8 }}>
          {Object.keys(files).map(name => (
            <div key={name} className="tab-btn" onClick={() => setActiveFile(name)} style={{
              display: "flex", alignItems: "center", gap: 5,
              padding: "5px 12px", cursor: "pointer",
              borderRadius: "7px 7px 0 0", userSelect: "none",
              background: name === activeFile ? C.editor : "transparent",
              borderTop: `2px solid ${name === activeFile ? C.accentL : "transparent"}`,
              fontSize: 12, fontWeight: name === activeFile ? 600 : 400,
              color: name === activeFile ? C.accentL : C.muted,
              whiteSpace: "nowrap", transition: "all 0.15s",
              marginBottom: name === activeFile ? -1 : 0
            }}>
              <span>{fileIcon(name)}</span>
              <span>{name}</span>
              {Object.keys(files).length > 1 && (
                <span onClick={e => { e.stopPropagation(); deleteFile(name); }} style={{
                  color: C.muted, cursor: "pointer", fontSize: 14, lineHeight: 1,
                  opacity: 0.5, marginLeft: 2
                }}>×</span>
              )}
            </div>
          ))}
          <button onClick={() => setShowNewFile(true)} style={{
            background: "none", border: "none", color: C.muted,
            cursor: "pointer", fontSize: 18, padding: "4px 8px",
            alignSelf: "center", marginBottom: 2
          }} title="নতুন ফাইল">+</button>
        </div>

        {/* Right controls */}
        <div style={{ display: "flex", gap: 5, alignItems: "center", flexShrink: 0 }}>
          {/* Panel toggle */}
          {[
            { v: "editor", icon: "✏️", label: "Editor" },
            { v: "split", icon: "⬛⬜", label: "Split" },
            { v: "preview", icon: "👁️", label: "Preview" },
          ].map(p => (
            <button key={p.v} onClick={() => { setPanel(p.v); if (p.v !== "editor") updatePreview(); }} style={{
              background: panel === p.v ? C.accentL + "22" : "none",
              border: `1px solid ${panel === p.v ? C.accentL : C.border}`,
              color: panel === p.v ? C.accentL : C.muted,
              borderRadius: 7, padding: "4px 10px", cursor: "pointer", fontSize: 11, fontWeight: 600
            }}>{p.icon}</button>
          ))}

          <button onClick={() => setTheme(t => t === "dark" ? "light" : "dark")} style={{
            background: C.active, border: `1px solid ${C.border}`,
            color: C.text, cursor: "pointer", borderRadius: 7, padding: "4px 8px", fontSize: 13
          }}>{isDark ? "☀️" : "🌙"}</button>

          <button onClick={() => setFontSize(s => Math.max(10, s - 1))} style={{
            background: C.active, border: `1px solid ${C.border}`, color: C.text,
            cursor: "pointer", borderRadius: 7, padding: "4px 7px", fontSize: 11, fontWeight: 700
          }}>A-</button>
          <button onClick={() => setFontSize(s => Math.min(22, s + 1))} style={{
            background: C.active, border: `1px solid ${C.border}`, color: C.text,
            cursor: "pointer", borderRadius: 7, padding: "4px 7px", fontSize: 11, fontWeight: 700
          }}>A+</button>

          <button onClick={saveNow} style={{
            background: C.active, border: `1px solid ${C.border}`,
            color: C.text, cursor: "pointer", borderRadius: 7,
            padding: "4px 12px", fontSize: 12, fontWeight: 600
          }}>💾 সেভ</button>

          <button onClick={downloadZIP} style={{
            background: "linear-gradient(135deg,#7c3aed,#4f46e5)",
            border: "none", color: "#fff", cursor: "pointer",
            borderRadius: 7, padding: "4px 12px", fontSize: 12, fontWeight: 700
          }}>⬇️ Download</button>

          <button onClick={() => { setSidebar("deploy"); setSidebarOpen(true); }} style={{
            background: "linear-gradient(135deg,#059669,#0d9488)",
            border: "none", color: "#fff", cursor: "pointer",
            borderRadius: 7, padding: "4px 12px", fontSize: 12, fontWeight: 700
          }}>🚀 Deploy</button>
        </div>
      </div>

      {/* ── BODY ── */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

        {/* ── SIDEBAR ── */}
        {sidebarOpen && (
          <div style={{
            width: 220, background: C.sidebar, borderRight: `1px solid ${C.border}`,
            display: "flex", flexDirection: "column", flexShrink: 0
          }}>
            {/* Sidebar tabs */}
            <div style={{
              display: "flex", borderBottom: `1px solid ${C.border}`, flexShrink: 0
            }}>
              {[
                { id: "files", icon: "📁", label: "Files" },
                { id: "templates", icon: "✨", label: "Templates" },
                { id: "deploy", icon: "🚀", label: "Deploy" },
              ].map(t => (
                <button key={t.id} onClick={() => setSidebar(t.id)} style={{
                  flex: 1, background: sidebar === t.id ? C.active : "none",
                  border: "none", borderBottom: `2px solid ${sidebar === t.id ? C.accentL : "transparent"}`,
                  color: sidebar === t.id ? C.accentL : C.muted,
                  cursor: "pointer", padding: "8px 4px", fontSize: 10, fontWeight: 600,
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 2, transition: "all 0.15s"
                }}>
                  <span style={{ fontSize: 14 }}>{t.icon}</span>
                  <span>{t.label}</span>
                </button>
              ))}
            </div>

            {/* FILES panel */}
            {sidebar === "files" && (
              <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                <div style={{
                  padding: "8px 10px", display: "flex", justifyContent: "space-between", alignItems: "center",
                  borderBottom: `1px solid ${C.border}`
                }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: 1 }}>ফাইলসমূহ</span>
                  <button onClick={() => setShowNewFile(true)} style={{
                    background: C.accent, border: "none", color: "#fff",
                    borderRadius: 5, padding: "2px 8px", fontSize: 15, cursor: "pointer", lineHeight: 1.3
                  }}>+</button>
                </div>
                <div style={{ flex: 1, overflowY: "auto" }}>
                  {Object.keys(files).map(name => (
                    <div key={name} className="file-row" onClick={() => setActiveFile(name)} style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      padding: "7px 10px", cursor: "pointer",
                      background: name === activeFile ? C.active : "transparent",
                      borderLeft: `2px solid ${name === activeFile ? C.accentL : "transparent"}`,
                      transition: "all 0.15s"
                    }}>
                      <span style={{ fontSize: 12, display: "flex", gap: 7, alignItems: "center" }}>
                        <span>{fileIcon(name)}</span>
                        <span style={{ fontWeight: name === activeFile ? 600 : 400 }}>{name}</span>
                      </span>
                      {Object.keys(files).length > 1 && (
                        <span onClick={e => { e.stopPropagation(); deleteFile(name); }} style={{
                          color: "#ef4444", cursor: "pointer", fontSize: 13, opacity: 0.6
                        }}>✕</span>
                      )}
                    </div>
                  ))}
                </div>

                {/* New file input */}
                {showNewFile && (
                  <div style={{ padding: 10, borderTop: `1px solid ${C.border}` }}>
                    <input
                      autoFocus value={newFileInput}
                      onChange={e => setNewFileInput(e.target.value)}
                      onKeyDown={e => { if (e.key === "Enter") createNewFile(); if (e.key === "Escape") setShowNewFile(false); }}
                      placeholder="filename.html"
                      style={{
                        width: "100%", background: C.editor, border: `1px solid ${C.accentL}`,
                        borderRadius: 7, color: C.text, padding: "7px 10px", fontSize: 12, outline: "none", marginBottom: 6
                      }}
                    />
                    <div style={{ display: "flex", gap: 6 }}>
                      <button onClick={createNewFile} style={{
                        flex: 1, background: C.accent, border: "none", color: "#fff",
                        borderRadius: 7, padding: 6, fontSize: 12, fontWeight: 600, cursor: "pointer"
                      }}>তৈরি করো</button>
                      <button onClick={() => setShowNewFile(false)} style={{
                        flex: 1, background: C.active, border: `1px solid ${C.border}`,
                        color: C.text, borderRadius: 7, padding: 6, fontSize: 12, cursor: "pointer"
                      }}>বাতিল</button>
                    </div>
                  </div>
                )}

                <div style={{ padding: 10, borderTop: `1px solid ${C.border}`, display: "flex", flexDirection: "column", gap: 6 }}>
                  <button onClick={downloadZIP} style={{
                    background: `${C.accent}22`, border: `1px solid ${C.accentL}55`,
                    color: C.accentL, cursor: "pointer", borderRadius: 8,
                    padding: "7px 10px", fontSize: 11, fontWeight: 600, width: "100%"
                  }}>📦 ZIP Download</button>
                  <button onClick={downloadSingleHTML} style={{
                    background: "#0ea5e922", border: "1px solid #0ea5e944",
                    color: "#38bdf8", cursor: "pointer", borderRadius: 8,
                    padding: "7px 10px", fontSize: 11, fontWeight: 600, width: "100%"
                  }}>📄 Single HTML</button>
                </div>
              </div>
            )}

            {/* TEMPLATES panel */}
            {sidebar === "templates" && (
              <div style={{ flex: 1, overflowY: "auto", padding: 10 }}>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Template বেছে নাও</div>
                {Object.entries(TEMPLATES).map(([key, tmpl]) => (
                  <div key={key} onClick={() => loadTemplate(key)} style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "10px 10px", marginBottom: 6, cursor: "pointer",
                    background: isDark ? "#1a1a35" : "#e8eaf5",
                    border: `1px solid ${C.border}`, borderRadius: 10,
                    transition: "all 0.2s"
                  }} className="file-row">
                    <span style={{ fontSize: 22 }}>{tmpl.icon}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13 }}>{tmpl.label}</div>
                      <div style={{ color: C.muted, fontSize: 11 }}>{tmpl.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* DEPLOY panel */}
            {sidebar === "deploy" && (
              <div style={{ flex: 1, overflowY: "auto" }}>
                {/* Step tabs */}
                <div style={{ display: "flex", borderBottom: `1px solid ${C.border}` }}>
                  {DEPLOY_STEPS.map((s, i) => (
                    <button key={i} onClick={() => setDeployStep(i)} style={{
                      flex: 1, background: deployStep === i ? C.active : "none",
                      border: "none", borderBottom: `2px solid ${deployStep === i ? "#059669" : "transparent"}`,
                      color: deployStep === i ? "#34d399" : C.muted,
                      cursor: "pointer", padding: "8px 4px", fontSize: 9, fontWeight: 600,
                      display: "flex", flexDirection: "column", alignItems: "center", gap: 2
                    }}>
                      <span style={{ fontSize: 14 }}>{s.icon}</span>
                      <span>ধাপ {i + 1}</span>
                    </button>
                  ))}
                </div>
                <div style={{ padding: 14 }}>
                  <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 12, color: C.text }}>
                    {DEPLOY_STEPS[deployStep].icon} {DEPLOY_STEPS[deployStep].title}
                  </div>
                  {DEPLOY_STEPS[deployStep].content}
                  {deployStep < DEPLOY_STEPS.length - 1 && (
                    <button onClick={() => setDeployStep(s => s + 1)} style={{
                      width: "100%", background: "linear-gradient(135deg,#059669,#0d9488)",
                      border: "none", color: "#fff", cursor: "pointer",
                      borderRadius: 8, padding: "8px", fontSize: 12, fontWeight: 700, marginTop: 14
                    }}>পরবর্তী ধাপ →</button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── EDITOR AREA ── */}
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          {/* Code editor */}
          {(panel === "editor" || panel === "split") && (
            <div style={{
              flex: panel === "split" ? "0 0 50%" : 1,
              display: "flex", flexDirection: "column", overflow: "hidden",
              borderRight: panel === "split" ? `1px solid ${C.border}` : "none"
            }}>
              {/* Status bar */}
              <div style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "3px 14px", background: C.header,
                borderBottom: `1px solid ${C.border}`, fontSize: 10, color: C.muted, flexShrink: 0
              }}>
                <div style={{ display: "flex", gap: 12 }}>
                  <span>{activeFile}</span>
                  <span>{langFromExt(activeFile).toUpperCase()}</span>
                  <span>{fontSize}px</span>
                  <button onClick={() => setWordWrap(w => !w)} style={{
                    background: wordWrap ? C.accentL + "22" : "none",
                    border: "none", color: wordWrap ? C.accentL : C.muted,
                    cursor: "pointer", fontSize: 10, padding: 0
                  }}>Wrap {wordWrap ? "ON" : "OFF"}</button>
                </div>
                <div style={{ display: "flex", gap: 12 }}>
                  <span>Lines: {(files[activeFile] || "").split("\n").length}</span>
                  <span>Ctrl+S সেভ করে</span>
                </div>
              </div>

              {/* Editor */}
              <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
                {/* Line nums */}
                <div style={{
                  position: "absolute", left: 0, top: 0, bottom: 0, width: 44,
                  background: isDark ? "#070714" : "#e8eaf0",
                  borderRight: `1px solid ${C.border}`, color: C.muted,
                  fontFamily: "'JetBrains Mono', monospace", fontSize: fontSize * 0.85,
                  overflowY: "hidden", padding: "12px 0",
                  userSelect: "none", zIndex: 2,
                  display: "flex", flexDirection: "column", alignItems: "flex-end", paddingRight: 7
                }}>
                  {(files[activeFile] || "").split("\n").map((_, i) => (
                    <div key={i} style={{ lineHeight: `${fontSize * 1.75}px`, opacity: 0.45 }}>{i + 1}</div>
                  ))}
                </div>

                {/* Highlight layer */}
                <pre ref={highlightRef} style={{
                  position: "absolute", left: 44, top: 0, right: 0, bottom: 0,
                  margin: 0, padding: "12px 14px",
                  fontFamily: "'JetBrains Mono', monospace", fontSize,
                  lineHeight: `${fontSize * 1.75}px`,
                  overflow: "hidden", pointerEvents: "none",
                  background: "transparent", color: C.text,
                  whiteSpace: wordWrap ? "pre-wrap" : "pre",
                  wordBreak: wordWrap ? "break-all" : "normal", zIndex: 0
                }} dangerouslySetInnerHTML={{
                  __html: syntaxHL(files[activeFile] || "", langFromExt(activeFile))
                }} />

                {/* Textarea */}
                <textarea
                  ref={textareaRef}
                  value={files[activeFile] || ""}
                  onChange={e => setFiles(f => ({ ...f, [activeFile]: e.target.value }))}
                  onKeyDown={handleKeyDown}
                  onScroll={syncScroll}
                  spellCheck={false}
                  style={{
                    position: "absolute", left: 44, top: 0, right: 0, bottom: 0,
                    padding: "12px 14px", margin: 0, border: "none", outline: "none",
                    resize: "none", background: "transparent",
                    color: "transparent", caretColor: C.accentL,
                    fontFamily: "'JetBrains Mono', monospace", fontSize,
                    lineHeight: `${fontSize * 1.75}px`,
                    zIndex: 3, overflow: "auto",
                    whiteSpace: wordWrap ? "pre-wrap" : "pre",
                    wordBreak: wordWrap ? "break-all" : "normal"
                  }}
                />
              </div>
            </div>
          )}

          {/* Preview */}
          {(panel === "preview" || panel === "split") && (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
              <div style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "5px 14px", background: C.header,
                borderBottom: `1px solid ${C.border}`, flexShrink: 0
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ display: "flex", gap: 5 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }} />
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#f59e0b" }} />
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#22c55e" }} />
                  </div>
                  <span style={{ fontSize: 11, color: C.muted }}>Live Preview</span>
                </div>
                <button onClick={updatePreview} style={{
                  background: "#059669", border: "none", color: "#fff",
                  cursor: "pointer", borderRadius: 6, padding: "3px 10px", fontSize: 11, fontWeight: 700
                }}>⟳ Refresh</button>
              </div>
              <iframe
                ref={iframeRef}
                style={{
                  flex: 1, border: "none",
                  background: "#fff"
                }}
                title="preview"
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "3px 14px", background: "linear-gradient(90deg,#7c3aed,#4f46e5)",
        fontSize: 10, color: "#c4b5fd", flexShrink: 0
      }}>
        <span>✦ NexVora Studio v2 — No-Code + Code Builder</span>
        <span>Auto-saved to browser · {Object.keys(files).length} files</span>
        <span>Code → Download → GitHub → Deploy 🚀</span>
      </div>
    </div>
  );
}
