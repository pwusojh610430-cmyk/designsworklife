import { useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { marketplaceProjects, newsArticles } from '../data'
import { AgencyDirectoryBlock } from '../components/AgencyDirectoryBlock'
import { AwardsShowcaseBlock } from '../components/AwardsShowcaseBlock'
import { BrandMark } from '../components/BrandMark'
import { ReviewsBanner } from '../components/ReviewsBanner'
import { openNewsletter } from '../components/Layout'

const newsTabs = [
  { id: 'latest', label: 'Latest', topicPath: '/news' },
  { id: 'ai', label: 'AI', topicPath: '/news/topic/ai' },
  { id: 'creative', label: 'Creative', topicPath: '/news/topic/creative' },
  { id: 'marketing', label: 'Marketing', topicPath: '/news/topic/marketing' },
  { id: 'ecommerce', label: 'Ecommerce', topicPath: '/news/topic/ecommerce' },
  { id: 'technology', label: 'Technology', topicPath: '/news/topic/tech' },
] as const

const homeArticles = newsArticles.filter(article => !article.hideFromHome)
const picks: Record<string, string[]> = {
  ai: [
    'gemini-omni-continuity',
    'chatgpt-sponsored-agent-store',
    'claude-comedy-cut',
    'amazon-agent-stock',
    'google-ask-advisor-feed',
    'shopify-chatgpt-ad-crop',
    'alexa-shopping-product-fit',
  ],
  creative: [
    'dr-pepper-fan-song-edit',
    'lays-farm-two-commercials',
    'claude-comedy-cut',
    'gemini-omni-continuity',
    'focus-timer-empty-screen',
    'macbook-neo-studio-desk',
    'shopify-chatgpt-ad-crop',
  ],
  marketing: [
    'lays-farm-two-commercials',
    'amazon-agent-stock',
    'covey-skincare-reorder',
    'dr-pepper-fan-song-edit',
    'google-ask-advisor-feed',
    'chatgpt-sponsored-agent-store',
    'claude-comedy-cut',
  ],
  ecommerce: [
    'covey-skincare-reorder',
    'alexa-price-history-bundle',
    'shopify-chatgpt-ad-crop',
    'alexa-shopping-product-fit',
    'google-ask-advisor-feed',
    'amazon-agent-stock',
    'chatgpt-sponsored-agent-store',
  ],
  technology: [
    'focus-timer-empty-screen',
    'macbook-neo-studio-desk',
    'gemini-omni-continuity',
    'google-ask-advisor-feed',
    'alexa-price-history-bundle',
    'chatgpt-sponsored-agent-store',
    'amazon-agent-stock',
  ],
}

function filterNews(tab: string) {
  if (tab === 'latest') return homeArticles
  const topic = tab === 'technology' ? 'tech' : tab
  const matches = homeArticles.filter(n => n.topics.includes(topic) || n.category.toLowerCase() === topic)
  const preferred = picks[tab] ?? []
  const rank = (slug: string) => preferred.includes(slug) ? preferred.indexOf(slug) : preferred.length
  return matches.sort((a, b) => rank(a.slug) - rank(b.slug))
}

const projectArt: Record<string, string> = {
  '16080': 'clinic',
  '26024': 'campaign',
  '26023': 'membership',
  '16079': 'finance',
}

export function HomePage() {
  const [tab, setTab] = useState<string>('latest')
  const activeTab = newsTabs.find((t) => t.id === tab) ?? newsTabs[0]
  const filtered = filterNews(tab)
  const list = filtered.length ? filtered : homeArticles
  const featured = list[0]
  const side = list.slice(1, 7)

  function onTabKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const idx = newsTabs.findIndex((t) => t.id === tab)
    if (idx < 0) return
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      const next =
        e.key === 'ArrowRight'
          ? newsTabs[(idx + 1) % newsTabs.length]
          : newsTabs[(idx - 1 + newsTabs.length) % newsTabs.length]
      setTab(next.id)
      const btn = e.currentTarget.querySelector<HTMLButtonElement>(`#news-tab-${next.id}`)
      btn?.focus()
    }
  }

  return (
    <>
      <div className="home-intro">
      <section className="hero hero-home" aria-labelledby="home-hero-title">
        <div className="container hero-home-inner">
          <p className="hero-kicker">B2B Discovery Platform for Brands & Agencies</p>
          <h1 id="home-hero-title">Helping Brands Find the Right Creative Partners</h1>
          <ul className="hero-pill">
            <li>Showcase Your Work</li>
            <li>Build Visibility</li>
            <li>Find Partners</li>
          </ul>
        </div>
      </section>

      <section className="home-news" aria-labelledby="trending-news-heading">
        <div className="container">
          <div className="news-toolbar">
            <div className="news-toolbar-brand" id="trending-news-heading">
              <span className="news-flame" aria-hidden="true">
                <BrandMark size={20} />
              </span>
              <span>Trending Brand Stories</span>
            </div>
            <div
              className="news-tabs"
              role="tablist"
              aria-label="News topics"
              onKeyDown={onTabKeyDown}
            >
              {newsTabs.map((t) => (
                <button
                  key={t.id}
                  id={`news-tab-${t.id}`}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  aria-controls="news-panel"
                  tabIndex={tab === t.id ? 0 : -1}
                  className={tab === t.id ? 'active' : ''}
                  onClick={() => setTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <button type="button" className="btn btn-subscribe" onClick={openNewsletter}>
              Subscribe <span aria-hidden="true">›</span>
            </button>
          </div>

          <div
            className="news-home-grid"
            id="news-panel"
            role="tabpanel"
            aria-labelledby={`news-tab-${tab}`}
            key={tab}
          >
            <article className="news-featured">
              <Link to={`/news/${featured.slug}`} className="news-featured-link">
                <div className="news-media">
                  <img
                    src={featured.hero}
                    alt={featured.heroAlt}
                    width={800}
                    height={450}
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
                <h2>{featured.title}</h2>
              </Link>
              <Link to={activeTab.topicPath} className="news-more-link">
                View more {activeTab.label.toLowerCase()} news <span aria-hidden="true">›</span>
              </Link>
            </article>

            <div className="news-home-side">
              {side.map((n) => (
                <Link key={n.slug} to={`/news/${n.slug}`} className="news-side-card">
                  <div className="news-media">
                    <img
                      src={n.hero}
                      alt={n.heroAlt}
                      width={480}
                      height={270}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3>{n.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      </div>
      <section className="stats-banner">
        <div className="container stats-banner-inner">
          <div className="stats-banner-items">
            <div className="stats-banner-item">
              <svg viewBox="0 0 56 54" aria-hidden="true">
                <path d="M30 11H8v34h32V27M15 35h9M15 28h4M15 21h8" />
                <path d="M26 30l2-8L43 7l6 6-15 15Z M39 11l6 6" />
              </svg>
              <div><strong>Independent</strong><span>Editorial analysis</span></div>
            </div>
            <div className="stats-banner-item">
              <svg viewBox="0 0 56 54" aria-hidden="true">
                <path d="M7 8v36h41M15 36v-6M26 36V25M37 36V21M47 36V18" />
                <path d="M10 22l12-10 9 4L47 5M38 5h9v9" />
              </svg>
              <div><strong>Industry</strong><span>News & trends</span></div>
            </div>
            <div className="stats-banner-item">
              <svg viewBox="0 0 56 54" aria-hidden="true">
                <path d="M29 6a21 21 0 1 1-1 0M28 10v2M28 42v2M11 27h2M43 27h2" />
                <path d="M38 17l-6 14-14 6 6-14Z M26 26l4 3" />
              </svg>
              <div><strong>Practical</strong><span>Strategy guides</span></div>
            </div>
          </div>
          <Link to="/benefits" className="btn btn-green">
            Get Featured <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7" /></svg>
          </Link>
        </div>
      </section>

      <AgencyDirectoryBlock showcase />

      <ReviewsBanner />

      <section className="marketplace-section" aria-labelledby="marketplace-projects-title">
        <div className="container marketplace-section-inner">
          <h2 id="marketplace-projects-title" className="marketplace-section-title">
            Latest <span>Marketplace</span> Projects
          </h2>
          <div className="project-gallery">
            {marketplaceProjects.slice(0, 4).map(project => (
              <article key={project.id} className="project-preview">
                <img alt="" loading="lazy" width="480" height="220"
                  src={`${import.meta.env.BASE_URL}images/projects/${projectArt[project.id] ?? 'campaign'}.svg`} />
                <div className="project-copy">
                  <h3>{project.type}</h3>
                  <p>{project.industry}</p>
                  <div className="project-price"><span>Budget</span><strong>{project.budget}</strong></div>
                  <details>
                    <summary>Project brief</summary>
                    <p>{project.description}</p>
                    <small>Project ID {project.id}</small>
                  </details>
                </div>
              </article>
            ))}
          </div>
          <div className="marketplace-section-cta">
            <Link className="btn-skew" to="/marketplace/project-brief">
              <span className="btn-skew-inner">
                Post Your Project <span aria-hidden="true">›</span>
              </span>
            </Link>
            <Link className="btn-skew btn-skew-outline" to="/marketplace">
              <span className="btn-skew-inner">
                See All Active Projects <span aria-hidden="true">›</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <AwardsShowcaseBlock />
    </>
  )
}
