import { SubmissionForm } from '../components/SubmissionForm'
import { Link, useSearchParams } from 'react-router-dom'
import { categories } from '../data'
import { PageHero } from '../components/Layout'

const teams = [
  ['Editorial', 'We follow campaigns from the first idea to the finished ad and explain the choices behind them.', '/news', 'Read brand stories'],
  ['Design Curation', 'We look closely at typography, layout and usability across websites, apps, packaging and print.', '/best-designs', 'Explore Best Designs'],
  ['Agency Research', 'We compare portfolios, client reviews and service specialties to help brands build a shortlist.', '/agency', 'Browse the directory'],
  ['Marketplace', 'We help brands turn an early idea into a project brief with a clear scope, budget and timeline.', '/marketplace', 'Visit the marketplace'],
] as const

export function AboutPage() {
  return (
    <>
      <PageHero
        title="Team & Story"
        subtitle="Meet the teams behind DesignsWorkLife."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Team & Story' }]}
      />
      <div className="container about-content">
        <section className="about-story">
          <div>
            <span className="agency-index-kicker">Our story</span>
            <h2>Who made that?</h2>
            <p>Sometimes a project starts with a screenshot. A shop owner saves a checkout page that feels effortless. A founder brings a piece of packaging to a meeting. The next question is often the same. Who could do that for us?</p>
            <p>We built DesignsWorkLife to connect those moments of inspiration with the search for a creative partner. Here you can study the work, compare agencies and write a brief while the idea is still fresh.</p>
            <Link to="/methodology">How we rank agencies →</Link>
          </div>
          <img src={import.meta.env.BASE_URL + 'images/pixabay/teamwork-3213924_1280.jpg'} alt="A group working together around a table" />
        </section>
        <section className="about-teams">
          <h2>How we work together</h2>
          <div className="about-roles">
            {teams.map(([title, description, path, link]) => (
              <div key={path}>
                <h3>{title}</h3>
                <p>{description}</p>
                <Link to={path}>{link} →</Link>
              </div>
            ))}
          </div>
        </section>
        <div className="about-contact">
          <h2>Interested in working with us?</h2>
          <Link className="btn btn-primary" to="/contact-us">Contact Us →</Link>
        </div>
        <section className="about-services">
          <h2>Browse agencies by service</h2>
          {categories.map(group => (
            <details key={group.name}>
              <summary>{group.name}</summary>
              <div className="chip-row">
                {group.items.map(item => (
                  <Link className="chip" key={item.slug} to={`/agency/${item.slug}`}>{item.label}</Link>
                ))}
              </div>
            </details>
          ))}
        </section>
      </div>
    </>
  )
}

export function MethodologyPage() {
  return (
    <>
      <PageHero
        title="Agency Ranking Methodology"
        subtitle="How we optimize user–agency fit with a transparent Base Score."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Methodology' }]}
      />
      <section className="section">
        <div className="container prose">
          <p>
            Our Agency Ranking Methodology is built on a Base Score. Five signals matter most when
            brands compare partners:
          </p>
          <ul>
            <li>
              <strong>Reviews</strong> — Bayesian smoothing with a 3.5-star baseline so tiny sample
              sizes cannot dominate a category
            </li>
            <li>
              <strong>Portfolio</strong> — completed projects with samples and case studies that
              prove delivery, not just claims
            </li>
            <li>
              <strong>Awards / Press</strong> — independent reputation signals from juries and media
            </li>
            <li>
              <strong>Team bios</strong> — named expertise, leadership, and delivery capacity
            </li>
            <li>
              <strong>Top Services</strong> — up to 10 services; order communicates specialization
            </li>
          </ul>
          <h2>How scores are interpreted</h2>
          <p>
            Example: one five-star review alone does not equal a perfect listing. With Bayesian
            smoothing, a single five-star review may surface near 4.3 stars, while twenty-nine
            five-star reviews approach a full 5.0.
          </p>
          <h2>Agency badges</h2>
          <div className="chip-row">
            <span className="badge verified">Verified</span>
            <span className="badge">AI Leader</span>
            <span className="badge winner">Award Winner</span>
            <span className="badge">Thought Leader</span>
          </div>
          <p style={{ marginTop: '1rem' }}>
            Badges highlight verification status, specialty leadership, and awards — they never
            replace the Base Score, and paid placements are labeled separately from organic
            rankings.
          </p>
          <h2>Keep your profile competitive</h2>
          <p>
            Update portfolios, invite authentic reviews, and order top services carefully. Brands
            filter by category, location, expertise, and budget every day.
          </p>
          <div className="info-cta-row" style={{ marginTop: '1.5rem' }}>
            <Link className="btn btn-primary" to="/submit-agency">
              Submit your agency
            </Link>
            <Link className="btn btn-outline" to="/benefits">
              See listing benefits
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export function ContactPage() {
  const [params] = useSearchParams()
  const requested = params.get('plan') ?? ''
  const plan = ['Basic', 'Advanced', 'Premium'].includes(requested) ? requested : ''
  const inquiry = plan ? plan + ' membership quote' : ''
  return (
    <>
      <PageHero
        title="What Can We Help You With?"
        subtitle="Prepare a project inquiry, agency listing question, story tip or partnership proposal."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />
      <section className="section">
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="card">
            <SubmissionForm key={plan} kind="contact" label="Send message">
              <label>
                  Inquiry Type*
                  <select name="inquiry" required defaultValue={inquiry}>
                    {plan && <option>{inquiry}</option>}
                    <option value="" disabled>
                      Select
                    </option>
                    <option>List your business or advertise</option>
                    <option>Partnership opportunities</option>
                    <option>Find an agency or get matched</option>
                    <option>Best Designs submission</option>
                    <option>Other</option>
                  </select>
                </label>
                <div className="form-row">
                  <label>
                    First Name*
                    <input name="first" required />
                  </label>
                  <label>
                    Last Name*
                    <input name="last" required />
                  </label>
                </div>
                <label>
                  Email*
                  <input name="email" type="email" required />
                </label>
                <label>
                  Phone
                  <input name="phone" />
                </label>
                <label>
                  Company Name
                  <input name="company" />
                </label>
                <label>
                  Website
                  <input name="website" />
                </label>
                <label>
                  Tell Us More*
                  <textarea name="message" required />
                </label>
            </SubmissionForm>
          </div>
        </div>
      </section>
    </>
  )
}
