import { SubmissionForm } from '../components/SubmissionForm'
import { Link } from 'react-router-dom'
import { agencies, marketplaceProjects } from '../data'
import { PageHero, Stars } from '../components/Layout'

export function MarketplaceHomePage() {
  return (
    <>
      <PageHero
        title="Marketplace"
        subtitle="Prepare Your Project Brief & Receive Proposals for FREE"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Marketplace' }]}
      />
      <section className="section">
        <div className="container">
          <div className="hire-panel" style={{ marginBottom: '2rem' }}>
            <div>
              <h2>Are you a Client?</h2>
              <p>Tell us about your project and get matched with up to 5 verified agencies.</p>
              <Link className="btn btn-ghost" to="/marketplace/project-brief">
                Submit Project Brief
              </Link>
            </div>
            <div>
              <h2>Are you an Agency?</h2>
              <p>Gain access to qualified leads by becoming a Marketplace Member.</p>
              <Link className="btn btn-ghost" to="/marketplace/membership">
                View Membership
              </Link>
            </div>
          </div>

          <h2>Exclusively Recommended</h2>
          <div className="agency-grid" style={{ margin: '1rem 0 2rem' }}>
            {agencies.slice(0, 3).map((a) => (
              <Link key={a.id} to={`/agency/profile/${a.slug}`} className="agency-card">
                <div className="agency-logo">{a.name.slice(0, 2).toUpperCase()}</div>
                <h3>{a.name}</h3>
                <p>{a.tagline}</p>
                <div className="meta">
                  <Stars value={a.rating} /> {a.city}
                </div>
              </Link>
            ))}
          </div>

          <div className="section-head">
            <div>
              <h2>Explore the Latest Projects</h2>
            </div>
            <Link className="btn btn-outline" to="/marketplace/faqs">
              Marketplace FAQs
            </Link>
          </div>
          <table className="project-table">
            <thead>
              <tr>
                <th>Project type</th>
                <th>Industry</th>
                <th>Description</th>
                <th>Budget</th>
              </tr>
            </thead>
            <tbody>
              {marketplaceProjects.map((p) => (
                <tr key={p.id}>
                  <td>
                    <strong>{p.type}</strong>
                    <span className="project-id">ID {p.id}</span>
                  </td>
                  <td>{p.industry}</td>
                  <td>{p.description}</td>
                  <td className="project-budget">{p.budget}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}

export function MarketplaceFaqsPage() {
  return (
    <>
      <PageHero
        title="Marketplace FAQs"
        subtitle="How DesignsWorkLife Marketplace connects brands with verified agencies."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Marketplace', to: '/marketplace' },
          { label: 'FAQs' },
        ]}
      />
      <section className="section">
        <div className="container prose">
          <div className="faq">
            <details open>
              <summary>Who can post a project?</summary>
              <p>Any business looking for an agency partner. Matching is free for brands.</p>
            </details>
            <details>
              <summary>Who can bid on projects?</summary>
              <p>Only verified agencies with an active Marketplace Membership.</p>
            </details>
            <details>
              <summary>How long until I meet agencies?</summary>
              <p>Meeting dates depend on agency availability. A downloaded draft does not schedule a call.</p>
            </details>
            <details>
              <summary>Must I hire one of the shortlisted agencies?</summary>
              <p>
                No. Compare project scope and costs before choosing a partner.
              </p>
            </details>
          </div>
          <Link className="btn btn-primary" to="/marketplace/project-brief">
            Submit a Project Brief
          </Link>
        </div>
      </section>
    </>
  )
}


export function ProjectBriefPage() {
  return (
    <>
      <PageHero
        title="Get Connected With The Right Agency Partner"
        subtitle="Organize your goals, budget and timeline before contacting agencies."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Marketplace' },
          { label: 'Project Brief' },
        ]}
      />
      <section className="section">
        <div className="container" style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '1.1fr 0.9fr' }}>
          <div className="card">
            <h2>Tell Us About Your Project</h2>
            <p className="meta">Project details</p>
            <SubmissionForm kind="project" label="Send project brief">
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
                  Work Email*
                  <input name="email" required type="email" />
                </label>
                <label>
                  Phone
                  <input name="phone" />
                </label>
                <label>
                  Select Budget*
                  <select name="budget" required defaultValue="">
                    <option value="" disabled>
                      Select Budget
                    </option>
                    <option>$15,000 or less</option>
                    <option>$15,001 - $25,000</option>
                    <option>$25,001 - $50,000</option>
                    <option>$50,001 - $100,000</option>
                    <option>$100,001 - $250,000</option>
                    <option>$250,001 - $500,000</option>
                    <option>$500,001 - $999,999</option>
                    <option>$1,000,000 and up</option>
                  </select>
                </label>
                <label>
                  Services Needed*
                  <select name="service" required defaultValue="">
                    <option value="" disabled>
                      Services Needed
                    </option>
                    <option>Web Design</option>
                    <option>Software Development</option>
                    <option>Digital Marketing</option>
                    <option>Branding</option>
                    <option>App Development</option>
                    <option>Business Services</option>
                    <option>eCommerce</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>
                  Project Description*
                  <textarea name="description" required placeholder="Timeline, goals, must-haves…" />
                </label>
                <label style={{ fontWeight: 500 }}>
                  <span style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <input name="newsletter" type="checkbox" /> I&apos;d like to receive occasional insights from DesignsWorkLife.
                  </span>
                </label>
                <p className="meta">
                  Review the <Link to="/terms">Terms of Use</Link> and <Link to="/privacy">Privacy Policy</Link> before sharing project details.
                </p>
            </SubmissionForm>
          </div>
          <div>
            <div className="hire-steps" style={{ marginBottom: '1.5rem' }}>
              <div className="hire-step">
                <div className="step-num" style={{ background: 'var(--purple-soft)', color: 'var(--purple)' }}>
                  1
                </div>
                <div>Specify your budget, timeline and project requirements</div>
              </div>
              <div className="hire-step">
                <div className="step-num" style={{ background: 'var(--purple-soft)', color: 'var(--purple)' }}>
                  2
                </div>
                <div>Compare portfolios in the <Link to="/agency">agency directory</Link></div>
              </div>
              <div className="hire-step">
                <div className="step-num" style={{ background: 'var(--purple-soft)', color: 'var(--purple)' }}>
                  3
                </div>
                <div>Share your brief directly with the agencies on your shortlist</div>
              </div>
            </div>
            <div className="card">
              <h3>Common Questions</h3>
              <div className="faq">
                <details open>
                  <summary>Are there any hidden costs?</summary>
                  <p>Preparing a brief is free. Confirm project fees directly with each agency.</p>
                </details>
                <details>
                  <summary>When will I meet agencies?</summary>
                  <p>Meeting dates depend on agency availability. A downloaded draft does not schedule a call.</p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export function MembershipPage() {
  return (
    <>
      <PageHero
        title="Agency Membership"
        subtitle="Compare project access, directory visibility and personal support. Request a quote for the plan that fits your agency."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Marketplace' },
          { label: 'Membership' },
        ]}
      />
      <section className="section">
        <div className="container membership-plans">
          <div className="pricing-grid">
            {[
              {
                name: 'Basic',
                intro: 'For agencies that want to find and bid on new projects.',
                icon: 'M3 7h18v13H3z M8 7V4h8v3 M3 11l9 3 9-3 M12 12v4',
                features: ['Bid on exclusive Marketplace projects', 'Live feed of US Gov & Edu projects'],
              },
              {
                name: 'Advanced',
                intro: 'For teams researching prospects and building directory visibility.',
                icon: 'M3 3v18h18 M6 15l5-6 4 3 6-8 M15 4h6v6',
                featured: true,
                features: [
                  'Everything in Basic',
                  'Top 10 Ranking in Agency Directory*',
                  'Company Insights',
                  'Person Level Insights',
                ],
              },
              {
                name: 'Premium',
                intro: 'For agencies that want hands-on help finding the right leads.',
                icon: 'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
                features: [
                  'Everything in Advanced',
                  'Dedicated Relationship Manager',
                  'Priority lead matching',
                ],
              },
            ].map((tier) => (
              <div className={`price-card ${tier.featured ? 'featured' : ''}`} key={tier.name}>
                <h2>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={tier.icon} /></svg>
                  {tier.name}
                </h2>
                <p>{tier.intro}</p>
                <ul className="checklist">
                  {tier.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Link className={tier.featured ? 'btn btn-primary' : 'btn btn-outline'}
                  to={`/contact-us?plan=${tier.name}`}>
                  Request a {tier.name} quote →

                </Link>
              </div>
            ))}
          </div>
          <p className="meta" style={{ marginTop: '1rem' }}>
            All plans require a minimum one-year commitment, paid upfront. * Top positions depend on category availability.
          </p>
        </div>
      </section>
    </>
  )
}

export function BenefitsPage() {
  return (
    <>
      <PageHero
        title="The Benefits Of Listing Your Agency On DesignsWorkLife"
        subtitle="Place your agency in front of thousands of decision-makers searching for a partner every day."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Benefits' }]}
      />
      <section className="section">
        <div className="container prose">
          <h2>More Brand Visibility & Site Visits</h2>
          <p>
            We promote listed agencies across search, social, email, display, outreach, and press —
            targeting leaders who can move selection forward.
          </p>
          <h2>Personalized Assistance</h2>
          <p>
            Use the <Link to="/submit-agency">agency form</Link> to prepare your listing details.
          </p>
          <h2>Help Brands Find The Right Fit</h2>
          <p>
            Brands compare categories, location, expertise, cost, team size, hourly rates, clients,
            and reviews — plus free concierge matching.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link className="btn btn-primary" to="/submit-agency">
              Submit your agency
            </Link>
            <Link className="btn btn-outline" to="/marketplace/project-brief">
              Tell us about your project
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
