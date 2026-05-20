const menuItems = ["About", "Skills", "Projects", "AI Works", "Process", "Contact"];

const skills = [
  "React",
  "JavaScript",
  "Vite",
  "HTML",
  "CSS",
  "Responsive Web Design",
  "AI Video Prompting",
  "UI Interaction Design"
];

const projects = [
  {
    title: "AI Video Portfolio Website",
    description: "AI 영상 작업과 프론트엔드 구현 과정을 한 페이지 문서처럼 정리한 포트폴리오입니다.",
    tags: ["React", "Vite", "CSS"],
    category: "Portfolio",
    image: "https://picsum.photos/seed/ai-video-portfolio/640/420"
  },
  {
    title: "Interview Practice Web App",
    description: "면접 질문, 답변 기록, 연습 흐름을 관리하는 사용자 중심의 웹 애플리케이션입니다.",
    tags: ["React", "JavaScript", "UI"],
    category: "Web App",
    image: "https://picsum.photos/seed/interview-practice/640/420"
  },
  {
    title: "Movie Search App",
    description: "검색과 필터링 경험을 중심으로 영화 정보를 빠르게 탐색하도록 설계한 인터페이스입니다.",
    tags: ["API", "React", "CSS"],
    category: "Search",
    image: "https://picsum.photos/seed/movie-search/640/420"
  },
  {
    title: "GitHub User Finder",
    description: "GitHub 프로필 데이터를 카드형 레이아웃으로 보여주는 개발자 검색 도구입니다.",
    tags: ["Fetch", "React", "Responsive"],
    category: "Tool",
    image: "https://picsum.photos/seed/github-user-finder/640/420"
  },
  {
    title: "Todo Dashboard",
    description: "업무 우선순위와 진행 상태를 한눈에 확인할 수 있는 미니멀 대시보드입니다.",
    tags: ["State", "CSS Grid", "UX"],
    category: "Dashboard",
    image: "https://picsum.photos/seed/todo-dashboard/640/420"
  },
  {
    title: "AI Prompt Gallery",
    description: "AI 영상 프롬프트를 목적과 분위기별로 정리해 재사용성을 높인 갤러리입니다.",
    tags: ["Prompt", "Cards", "Design"],
    category: "AI Archive",
    image: "https://picsum.photos/seed/ai-prompt-gallery/640/420"
  }
];

const aiWorks = [
  {
    title: "Futuristic Product Reveal",
    prompt: "A cinematic close-up of a translucent AI device floating above a white desk, soft studio light, minimal interface reflections, elegant motion.",
    purpose: "제품 소개 영상의 첫 장면 기획",
    mood: "Clean, futuristic, calm"
  },
  {
    title: "Interview Learning Scene",
    prompt: "A focused developer practicing an interview with an AI assistant on a laptop, warm daylight, organized notes, subtle screen glow, realistic composition.",
    purpose: "교육형 웹 서비스 홍보 콘셉트",
    mood: "Warm, focused, trustworthy"
  },
  {
    title: "Prompt Archive Motion",
    prompt: "A scrolling gallery of AI video prompts turning into short visual scenes, white background, paper-like cards, smooth transitions, editorial rhythm.",
    purpose: "프롬프트 갤러리 모션 방향",
    mood: "Organized, soft, documentary"
  }
];

const processSteps = [
  {
    title: "Research",
    description: "사용자 목적, 콘텐츠 맥락, 참고 인터페이스를 정리해 화면의 기준을 세웁니다."
  },
  {
    title: "UI Structure",
    description: "정보 우선순위와 섹션 흐름을 문서형 구조로 설계하고 반응형 기준을 정의합니다."
  },
  {
    title: "Frontend Development",
    description: "React 컴포넌트와 CSS를 이용해 안정적인 레이아웃, 상태, 인터랙션을 구현합니다."
  },
  {
    title: "AI Visual Direction",
    description: "영상 프롬프트, 분위기, 장면 구성을 다듬어 AI 비주얼 결과물의 방향을 맞춥니다."
  }
];

function App() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="app">
      <header className="site-header">
        <button className="logo" onClick={() => scrollToSection("hero")}>
          AI Frontend Notes
        </button>
        <nav className="nav-menu" aria-label="Main navigation">
          {menuItems.map((item) => (
            <button key={item} onClick={() => scrollToSection(item.toLowerCase().replace(" ", "-"))}>
              {item}
            </button>
          ))}
        </nav>
      </header>

      <main>
        <section id="hero" className="hero section">
          <div className="page-label">Portfolio Document</div>
          <h1>AI Video Frontend Portfolio</h1>
          <h2>Organized Portfolio for AI Visual Interfaces</h2>
          <p>AI 영상 제작 감각과 프론트엔드 개발 역량을 문서처럼 정리한 포트폴리오입니다.</p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => scrollToSection("projects")}>
              View Projects
            </button>
            <button className="secondary-button" onClick={() => scrollToSection("contact")}>
              Contact Me
            </button>
          </div>
        </section>

        <section id="about" className="section">
          <div className="section-heading">
            <span>01</span>
            <h2>About</h2>
          </div>
          <div className="intro-block">
            <p>
              AI 영상 프론트엔드 개발자로서 시각적 스토리텔링과 웹 인터랙션 사이의 접점을 설계합니다.
              사용자가 콘텐츠를 이해하고 탐색하는 흐름을 중요하게 생각하며, 영상 기반 콘텐츠가 웹 화면 안에서
              자연스럽게 전달되도록 구조와 움직임을 다듬습니다.
            </p>
            <p>
              React 기반 UI 구현, 반응형 레이아웃, AI 도구를 활용한 영상 프롬프트 작성, 인터랙션 설계를 함께
              다루며 정리된 문서처럼 읽히는 포트폴리오 경험을 만듭니다.
            </p>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-heading">
            <span>02</span>
            <h2>Skills</h2>
          </div>
          <div className="checklist">
            {skills.map((skill) => (
              <div className="check-item" key={skill}>
                <span className="check-mark">✓</span>
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-heading">
            <span>03</span>
            <h2>Projects</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <img src={project.image} alt={`${project.title} thumbnail`} />
                <div className="project-content">
                  <div className="card-meta">{project.category}</div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-row">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="ai-works" className="section">
          <div className="section-heading">
            <span>04</span>
            <h2>AI Works</h2>
          </div>
          <div className="callout-list">
            {aiWorks.map((work) => (
              <article className="callout-card" key={work.title}>
                <div className="callout-icon">✦</div>
                <div>
                  <h3>{work.title}</h3>
                  <p className="prompt-text">{work.prompt}</p>
                  <div className="work-detail">
                    <span>Purpose</span>
                    <p>{work.purpose}</p>
                  </div>
                  <div className="work-detail">
                    <span>Mood</span>
                    <p>{work.mood}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="section">
          <div className="section-heading">
            <span>05</span>
            <h2>Process</h2>
          </div>
          <div className="process-list">
            {processSteps.map((step, index) => (
              <article className="process-item" key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="section-heading">
            <span>06</span>
            <h2>Contact</h2>
          </div>
          <form className="contact-form">
            <label>
              이름
              <input type="text" placeholder="홍길동" />
            </label>
            <label>
              이메일
              <input type="email" placeholder="hello@example.com" />
            </label>
            <label>
              문의 내용
              <textarea placeholder="프로젝트 문의 내용을 적어주세요." rows="6" />
            </label>
            <button className="primary-button" type="button">
              Send Message
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default App;
