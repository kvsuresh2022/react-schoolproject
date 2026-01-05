import './Home.css'
import Pricing from '@/components/Pricing'

export default function Home() {
  const scrollToSubscribe = () => {
    const el = document.getElementById('subscribe')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const subscribe = (plan: 'monthly' | 'yearly' | 'school') => {
    alert(`Subscribing to: ${plan}`)
  }

  return (
      <div className="home">
        <nav className="nav">
          <div className="nav__left">
            <a href="/" className="nav__brand" aria-label="Home">
              <span className="nav__logo" aria-hidden="true">🎓</span>
              <span className="nav__brandText">GcsePrep</span>
            </a>
            <ul className="nav__links">
              <li><a href="#packages">Learning &amp; revision packages</a></li>
              <li className="nav__dropdown">
                <button type="button" className="nav__dropdownBtn" aria-haspopup="true" aria-expanded="false">
                  Resources
                  <svg viewBox="0 0 24 24" className="chev" aria-hidden="true">
                    <path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </button>
              </li>
              <li><a href="#about">About11+</a></li>
              <li className="nav__dropdown" />
            </ul>
          </div>
          <div className="nav__right">
            <a className="btn btn--ghost" href="#login">Log in</a>
          </div>
        </nav>

        <header className="hero">
          <div className="hero__content">
            <h1 className="hero__title">Everything you need for exam success</h1>

            <div className="hero__pills">
              <span className="pill">Ages 7–11</span>
              <span className="pill">Grammar &amp; independent</span>
            </div>

            <form
                className="hero__form"
                onSubmit={(e) => {
                  e.preventDefault()
                  const email = String(new FormData(e.currentTarget).get('email') ?? '')
                  alert(`Thanks! We’ll be in touch at ${email}`)
                }}
            >
              <label htmlFor="email" className="sr-only">Enter your email</label>
              <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="input"
                  aria-describedby="email-help"
              />
              <button type="submit" className="btn btn--primary btn--lg">Try for free</button>
            </form>

            <p id="email-help" className="hero__help">No spam. Unsubscribe anytime.</p>

            <button
                type="button"
                className="scrollCue"
                onClick={scrollToSubscribe}
                aria-label="Scroll to subscription benefits"
            >
              See benefits
              <svg className="scrollCue__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 5v14M5 12l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          </div>
        </header>

        <section id="subscribe" className="subscribe" aria-label="Subscribe today">
          <h2 className="subscribe__title">
            Subscribe to <span className="brand">11+</span> today
          </h2>

          {/* Text-only CTA banner */}
          <div className="ctaBanner ctaBanner--textOnly" role="note" aria-label="Free trial">
            <strong>Try it free for 30 days</strong>
          </div>

          <p className="signin">
            Already have an account? <a href="/signin">Sign in</a>
          </p>

          <div className="features" aria-label="Benefits">
            <ul className="features__col">
              <li>Over 18,000 ready-made resources</li>
              <li>Full curriculum coverage</li>
            </ul>
            <ul className="features__col">
              <li>Easy to find what you need</li>
              <li>Great-value subscription</li>
            </ul>
            <ul className="features__col">
              <li>Access to everything</li>
              <li>New things added all the time</li>
            </ul>
          </div>
        </section>

        {/* Pricing as separate component */}
        <Pricing onSubscribe={subscribe} />
      </div>
  )
}