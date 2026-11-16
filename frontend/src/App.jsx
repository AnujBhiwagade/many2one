
import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  ChevronDown,
  CirclePlay,
  Link as LinkIcon,
  Menu,
  Plus,
  Sparkles,
  X,
} from 'lucide-react'
import './App.css'

const initialLinks = [
  { id: 1, label: 'My Portfolio', detail: 'Explore my latest work', icon: '↗' },
  { id: 2, label: 'YouTube Channel', detail: 'Videos, tutorials & more', icon: '▶' },
  { id: 3, label: 'Instagram', detail: 'A little bit of my world', icon: '◎' },
]

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [links, setLinks] = useState(initialLinks)

  function addExampleLink() {
    setLinks((current) => [
      ...current,
      {
        id: Date.now(),
        label: 'New link',
        detail: 'Your next big thing',
        icon: '↗',
      },
    ])
  }

  return (
    <main className="site-shell">
      <nav className="navbar">
        <a className="brand" href="#home" aria-label="Blend Dito home">
          <span className="brand-mark">
            <LinkIcon size={21} strokeWidth={2.6} />
          </span>
          <span>Many<span className="brand-light">2one</span></span>
        </a>

        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`nav-links ${mobileMenuOpen ? 'nav-links-open' : ''}`}>
          <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#preview" onClick={() => setMobileMenuOpen(false)}>Explore</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>About us</a>
          <a className="nav-login" href="#get-started" onClick={() => setMobileMenuOpen(false)}>Log in</a>
          <a className="button button-dark nav-cta" href="#get-started" onClick={() => setMobileMenuOpen(false)}>
            Get started <ArrowRight size={16} />
          </a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="announcement">
            <Sparkles size={14} />
            <span>Your corner of the internet</span>
            <ArrowRight size={14} />
          </div>

          <h1>
            Everything you are.
            <br />
            <span className="headline-accent">All in one link.</span>
          </h1>

          <p className="hero-description">
            Your work, your world, your people. Bring everything
            you create together in one beautiful place.
          </p>

          <form
            className="username-form"
            id="get-started"
            onSubmit={(event) => {
              event.preventDefault()
              document.getElementById('preview')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <span className="username-prefix">many2one.com/</span>
            <input
              aria-label="Choose your username"
              placeholder="yourname"
              maxLength={30}
              pattern="[A-Za-z0-9_-]+"
              title="Use letters, numbers, hyphens or underscores"
              required
            />
            <button className="button button-purple" type="submit">
              Claim yours <ArrowRight size={16} />
            </button>
          </form>

          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true">
              <span>A</span><span>M</span><span>J</span><span>K</span>
            </div>
            <p><strong>Your next chapter starts here.</strong><br />Free to start. Yours to make.</p>
          </div>
        </div>

        <div className="hero-visual" id="preview">
          <div className="visual-decoration decoration-one" />
          <div className="visual-decoration decoration-two" />

          <div className="profile-card">
            <div className="profile-cover">
              <span className="cover-label">A LITTLE SPACE, ALL YOURS</span>
              <div className="cover-orbit orbit-one" />
              <div className="cover-orbit orbit-two" />
              <span className="cover-star">✳</span>
            </div>

            <div className="profile-content">
              <div className="profile-avatar">a.</div>
              <h2>Alex Morgan</h2>
              <p className="profile-handle">@alexcreates</p>
              <p className="profile-bio">Designer, dreamer & collector of little moments ✳</p>

              <div className="social-row" aria-label="Social links">
  <a href="https://instagram.com" aria-label="Instagram">◎</a>
  <a href="https://youtube.com" aria-label="YouTube">▶</a>
  <a href="#features" aria-label="More links">
    <LinkIcon size={19} />
  </a>
</div>

              <div className="preview-links">
                {links.map((link, index) => (
                  <a
                    className={`preview-link preview-link-${index % 3}`}
                    href="#features"
                    key={link.id}
                  >
                    <span className="link-icon">{link.icon}</span>
                    <span className="link-copy">
                      <strong>{link.label}</strong>
                      <small>{link.detail}</small>
                    </span>
                    <ArrowDownRight className="link-arrow" size={17} />
                  </a>
                ))}
              </div>

              <button className="add-link-demo" onClick={addExampleLink}>
                <Plus size={16} /> Add another link
              </button>

              <div className="profile-footer">
                <span><Sparkles size={12} /> Made with Many2one</span>
                <CirclePlay size={15} />
              </div>
            </div>
          </div>

          <div className="floating-note floating-note-top">
            <span className="note-icon"><Check size={16} /></span>
            <span><strong>All together.</strong><small>One simple link.</small></span>
          </div>

          <div className="floating-note floating-note-bottom">
            <span className="note-sparkle">✳</span>
            <span><strong>Make it yours</strong><small>Your style, your rules.</small></span>
          </div>
        </div>
      </section>

      <section className="trust-strip" id="features">
        <p>ONE LINK. ENDLESS POSSIBILITIES.</p>
        <div className="trust-items">
          <span><Check size={15} /> Your links, organized</span>
          <span><Check size={15} /> Your style, your way</span>
          <span><Check size={15} /> Free to get started</span>
        </div>
      </section>

      <section className="feature-section" id="about">
        <div className="section-heading">
          <span className="eyebrow">LESS SCATTERED. MORE YOU.</span>
          <h2>Everything connects <span>here.</span></h2>
          <p>One little link can bring your whole world together.</p>
        </div>

        <div className="feature-grid">
          <article className="feature-card feature-card-purple">
            <div className="feature-icon"><LinkIcon size={22} /></div>
            <h3>Your links, one home</h3>
            <p>Bring your work, socials and favorite places together in one shareable page.</p>
            <a href="#preview">See how it works <ArrowRight size={15} /></a>
          </article>

          <article className="feature-card feature-card-peach">
            <div className="feature-icon"><Sparkles size={22} /></div>
            <h3>Make it feel like you</h3>
            <p>Build a page that feels personal, expressive and unmistakably yours.</p>
            <a href="#preview">Find your style <ArrowRight size={15} /></a>
          </article>

          <article className="feature-card feature-card-green">
            <div className="feature-icon"><ArrowDownRight size={22} /></div>
            <h3>Share one simple link</h3>
            <p>Make it easier for people to discover what you do and where to find you.</p>
            <a href="#get-started">Get started <ArrowRight size={15} /></a>
          </article>
        </div>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark"><LinkIcon size={19} /></span>
          <span>Many<span className="brand-light">2one</span></span>
        </a>
        <p>A little link. A lot of you.</p>
        <a href="#home">Back to top <ChevronDown className="footer-chevron" size={15} /></a>
        <span className="footer-copy">© 2026 Many 2 one</span>
      </footer>
    </main>
  )
}

export default App
