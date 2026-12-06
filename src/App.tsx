import { useState } from 'react';
import { Button, Card, Dropdown, Text } from './library';
import './App.css';

const projects = [
  {
    title: 'UI Garden',
    number: '12',
    category: 'React',
    image: 'library.svg',
    description:
      'A reusable React component library with Storybook stories, typed props, and default and disabled states.',
    tech: ['React', 'TypeScript', 'Storybook', 'styled-components'],
    link: '#library',
    label: 'Try the component library',
  },
  {
    title: 'Build quality checks',
    number: '13',
    category: 'DevOps',
    image: 'pipeline.svg',
    description:
      'A quality gateway that combines Prettier, ESLint, Jest, Husky pre-commit hooks, GitHub Actions and Docker production delivery.',
    tech: ['GitHub Actions', 'Husky', 'Jest', 'Docker'],
    link: 'projects/pipeline.html',
    label: 'Read project details',
  },
  {
    title: 'Europe Gallery',
    number: '01',
    category: 'PHP',
    image: 'gallery.svg',
    description:
      'A PHP image gallery featuring Italy, Germany, Switzerland and Denmark, rendered from an array using a foreach loop with photographer credits.',
    tech: ['PHP', 'HTML', 'CSS'],
    link: 'projects/gallery.html',
    label: 'View gallery preview',
  },
];
const resources = [
  {
    icon: '⚛',
    title: 'React documentation',
    summary: 'Learn component composition, state and rendering.',
    link: 'https://react.dev/learn',
  },
  {
    icon: '◈',
    title: 'Storybook',
    summary: 'Document and explore reusable components in isolation.',
    link: 'https://storybook.js.org/docs',
  },
  {
    icon: '▣',
    title: 'Docker documentation',
    summary: 'Build reproducible images and run containers.',
    link: 'https://docs.docker.com/',
  },
  {
    icon: '↗',
    title: 'GitHub Actions',
    summary: 'Automate tests and build verification on code changes.',
    link: 'https://docs.github.com/en/actions',
  },
  {
    icon: '</>',
    title: 'MDN Web Docs',
    summary: 'Reference accessible HTML, CSS and JavaScript.',
    link: 'https://developer.mozilla.org/',
  },
  {
    icon: '✓',
    title: 'Testing Library',
    summary: 'Write tests that reflect how users interact with applications.',
    link: 'https://testing-library.com/docs/',
  },
];

function App() {
  const [filter, setFilter] = useState('All');
  const [disabled, setDisabled] = useState(false);
  const [count, setCount] = useState(0);
  const visible = projects.filter(
    (project) => filter === 'All' || project.category === filter,
  );
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="nav">
        <a className="brand" href="#main">
          <span>AS</span> Anantvir Sandhu
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#resources">Resources</a>
          <a href="#setup">Setup</a>
        </nav>
        <a className="github" href="https://github.com/asandhu-33">
          GitHub ↗
        </a>
      </header>
      <main id="main">
        <section className="hero wrap" aria-labelledby="intro">
          <div>
            <p className="eyebrow">PORTFOLIO / 2026</p>
            <h1 id="intro">
              Anantvir
              <br />
              Kaur Sandhu<span>.</span>
            </h1>
            <p className="lead">
              Full Stack Web Development student at RRC Polytech, Winnipeg.
              Exploring the intersection of thoughtful interfaces, reusable
              software and reliable delivery.
            </p>
            <a className="cta" href="#work">
              Explore my coursework ↓
            </a>
            <p className="meta">
              RRC POLYTECH · EXPECTED GRADUATION APRIL 2027
            </p>
          </div>
          <aside className="hero-panel">
            <p>THE DEVELOPMENT JOURNEY</p>
            <div className="orb" aria-hidden="true">
              {'{ }'}
            </div>
            <h2>
              From idea
              <br />
              to interface.
            </h2>
            <div className="panel-bottom">
              <span>01 / LEARN</span>
              <span>02 / BUILD</span>
              <span>03 / SHIP</span>
            </div>
          </aside>
        </section>
        <section className="wrap section" id="work">
          <p className="eyebrow">01 / SELECTED WORK</p>
          <div className="section-head">
            <div>
              <h2>Course projects</h2>
              <p>Practical assignments in development and delivery.</p>
            </div>
            <div className="filter">
              <span>Filter projects</span>
              <Dropdown
                placeholder="All projects"
                options={['All', 'React', 'DevOps', 'PHP'].map((value) => ({
                  value,
                  label: value,
                }))}
                onChange={setFilter}
              />
            </div>
          </div>
          <p className="result" aria-live="polite">
            Showing {visible.length} of {projects.length} projects
          </p>
          <div className="project-grid">
            {visible.map((p) => (
              <article className="project" key={p.title}>
                <div className="project-meta">
                  <span>ASSIGNMENT {p.number}</span>
                  <span>{p.category}</span>
                </div>
                <Card
                  title={p.title}
                  description={p.description}
                  imageSrc={`projects/${p.image}`}
                  imageAlt={`${p.title} conceptual illustration`}
                />
                <div className="tags">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <a className="detail" href={p.link}>
                  {p.label} ↗
                </a>
              </article>
            ))}
          </div>
        </section>
        <section className="wrap section" id="library">
          <p className="eyebrow">LIVE COMPONENT DEMO</p>
          <h2>Reusable by design.</h2>
          <div className="demo">
            <div>
              <Text text="The button and dropdown below are imported from my earlier component library." />
              <p aria-live="polite">Clicks: {count}</p>
              <Button
                text="Try the button"
                backgroundColor="#275c4b"
                disabled={disabled}
                onClick={() => setCount((n) => n + 1)}
              />
            </div>
            <div>
              <p>Preview component state</p>
              <Dropdown
                placeholder="Choose state"
                options={[
                  { label: 'Default', value: 'default' },
                  { label: 'Disabled', value: 'disabled' },
                ]}
                onChange={(value) => setDisabled(value === 'disabled')}
              />
            </div>
          </div>
        </section>
        <section className="wrap section" id="skills">
          <p className="eyebrow">02 / TOOLKIT</p>
          <h2>Skills & technologies</h2>
          <div className="skill-grid">
            <article>
              <h3>Frontend development</h3>
              <p>
                Build responsive interfaces using components, styles and
                interactive state.
              </p>
              <div className="tags">
                {['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'].map(
                  (t) => (
                    <span key={t}>{t}</span>
                  ),
                )}
              </div>
            </article>
            <article>
              <h3>Server-side development</h3>
              <p>
                Use PHP to render dynamic page content from structured data.
              </p>
              <div className="tags">
                <span>PHP</span>
                <span>Arrays</span>
                <span>Templates</span>
              </div>
            </article>
            <article>
              <h3>Testing & delivery</h3>
              <p>
                Check formatting, lint and tests before generating production
                builds and running containers.
              </p>
              <div className="tags">
                {[
                  'Jest',
                  'ESLint',
                  'Prettier',
                  'Storybook',
                  'Git',
                  'GitHub Actions',
                  'Docker',
                  'Nginx',
                ].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </article>
          </div>
        </section>
        <section className="wrap section" id="resources">
          <p className="eyebrow">03 / KEEP LEARNING</p>
          <h2>Resources</h2>
          <div className="resource-grid">
            {resources.map((r) => (
              <article key={r.title}>
                <span className="resource-icon" aria-hidden="true">
                  {r.icon}
                </span>
                <h3>{r.title}</h3>
                <p>{r.summary}</p>
                <a href={r.link}>Open resource ↗</a>
              </article>
            ))}
          </div>
        </section>
        <section className="wrap section" id="setup">
          <p className="eyebrow">04 / WORKSPACE</p>
          <h2>Developer setup</h2>
          <p>
            Suggested configuration for working on this React and Docker
            project.
          </p>
          <div className="setup-grid">
            <article>
              <h3>VS Code</h3>
              <p>
                Enable format on save with Prettier, ESLint diagnostics and the
                integrated terminal.
              </p>
              <pre>
                {
                  '{\n  "editor.formatOnSave": true,\n  "editor.defaultFormatter": "esbenp.prettier-vscode",\n  "editor.fontFamily": "Consolas, monospace"\n}'
                }
              </pre>
              <a href="https://code.visualstudio.com/docs">
                VS Code documentation ↗
              </a>
            </article>
            <article>
              <h3>Terminal & font</h3>
              <p>
                PowerShell or Bash, Node.js 22, npm, Git and Docker Desktop.
                Suggested editor font: Consolas, with monospace fallback.
              </p>
              <pre>
                {
                  'npm ci\nnpm run check\nnpm run build\ndocker compose up --build -d'
                }
              </pre>
              <a href="https://learn.microsoft.com/en-us/windows/terminal/">
                Terminal documentation ↗
              </a>
            </article>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap footer">
          <div>
            <strong>Anantvir Kaur Sandhu</strong>
            <p>RRC Polytech · Assignment 14</p>
          </div>
          <a href="#main">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
export default App;
