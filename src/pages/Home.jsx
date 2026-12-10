import { Link } from '../router'
import { useProperties } from '../context/PropertyContext'
import { CITIES } from '../data/properties'
import { formatPrice } from '../utils/format'
import SearchBar from '../components/SearchBar'
import PropertyCard from '../components/PropertyCard'
import PropertyImage from '../components/PropertyImage'
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CheckIcon,
  MapPinIcon,
  ShieldIcon,
  SparklesIcon,
  StarIcon,
} from '../components/Icons'

const CITY_ORDER = ['New York', 'Los Angeles', 'Miami', 'Austin']

const VALUES = [
  {
    icon: ShieldIcon,
    title: 'Verified listings',
    text: 'Every home is checked for accuracy before it goes live, so what you see is what you visit.',
  },
  {
    icon: MapPinIcon,
    title: 'Local expertise',
    text: 'Advisors who know the street, the schools and the quiet corners — not just the postcode.',
  },
  {
    icon: SparklesIcon,
    title: 'A calmer process',
    text: 'Save, compare and request viewings in one place. No noise, no pressure, no endless tabs.',
  },
]

const STEPS = [
  {
    number: '01',
    icon: MapPinIcon,
    title: 'Search with intent',
    text: 'Filter by city, budget and property type to see homes that actually fit.',
  },
  {
    number: '02',
    icon: CheckCircleIcon,
    title: 'Tour and compare',
    text: 'Save your favourites, line up viewings and compare the details side by side.',
  },
  {
    number: '03',
    icon: SparklesIcon,
    title: 'Move with confidence',
    text: 'Work with a Haven advisor from offer to keys — clear steps, one point of contact.',
  },
]

export default function Home() {
  const { properties } = useProperties()
  const featured = properties.filter((property) => property.featured).slice(0, 6)
  const featuredHero = properties.find((property) => property.id === 'grove-villa') || properties[0]

  const cities = CITY_ORDER.map((name) => CITIES.find((city) => city.name === name)).filter(Boolean)

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Property finder, reimagined
            </span>
            <h1 className="hero-title">
              Find a place you&apos;ll <span className="text-accent">love</span> to live.
            </h1>
            <p className="hero-text">
              Browse verified homes for sale and rent, explore neighbourhoods with local
              experts, and book viewings — all in one calm, considered place.
            </p>

            <div className="hero-trust">
              <div className="avatar-stack" aria-hidden="true">
                <span>MC</span>
                <span>DR</span>
                <span>SL</span>
                <span>JB</span>
              </div>
              <div>
                <div className="hero-rating">
                  <StarIcon size={14} />
                  <strong>4.9</strong>
                  <span>from 1,200+ movers</span>
                </div>
                <p>Trusted by buyers, renters and owners nationwide.</p>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image">
              <PropertyImage
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80"
                alt="A modern home with a pool at dusk"
                eager
              />
            </div>

            <div className="floating-card floating-price">
              <span className="floating-label">Featured home</span>
              <strong>{formatPrice(featuredHero?.price, featuredHero?.purpose)}</strong>
              <span className="floating-meta">
                {featuredHero?.area}, {featuredHero?.city}
              </span>
            </div>

            <div className="floating-card floating-verified">
              <span className="verified-icon">
                <CheckIcon size={16} />
              </span>
              <div>
                <strong>Verified listing</strong>
                <span>Checked by Haven</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container hero-search">
          <SearchBar />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Where to live</span>
              <h2 className="section-title">Explore by city</h2>
              <p className="section-text">Four cities, four very different rhythms. Start with the one that feels like you.</p>
            </div>
            <Link to="/properties" className="link-arrow">
              All locations <ArrowRightIcon size={16} />
            </Link>
          </div>

          <div className="city-grid">
            {cities.map((city) => {
              const count = properties.filter((property) => property.city === city.name).length
              return (
                <Link
                  key={city.name}
                  to={`/properties?city=${encodeURIComponent(city.name)}`}
                  className="city-card"
                >
                  <PropertyImage src={city.image} alt={`${city.name} skyline`} />
                  <span className="city-shade" />
                  <span className="city-info">
                    <span className="city-name">{city.name}</span>
                    <span className="city-count">
                      {count} {count === 1 ? 'listing' : 'listings'}
                    </span>
                  </span>
                  <span className="city-go" aria-hidden="true">
                    <ArrowRightIcon size={16} />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Handpicked for you</span>
              <h2 className="section-title">Featured properties</h2>
              <p className="section-text">A small, considered selection of homes worth a closer look.</p>
            </div>
            <Link to="/properties" className="link-arrow">
              View all properties <ArrowRightIcon size={16} />
            </Link>
          </div>

          <div className="property-grid">
            {featured.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head section-head-center">
            <div>
              <span className="eyebrow">Why Haven</span>
              <h2 className="section-title">A better way to find home</h2>
              <p className="section-text">
                The tools of a modern marketplace, with the judgement of a good local agent.
              </p>
            </div>
          </div>

          <div className="value-grid">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <div className="value-card" key={title}>
                <span className="value-icon">
                  <Icon size={22} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="step-grid">
            {STEPS.map(({ number, icon: Icon, title, text }) => (
              <div className="step-card" key={number}>
                <div className="step-top">
                  <span className="step-number">{number}</span>
                  <Icon size={20} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="owner-cta">
            <div className="owner-copy">
              <span className="eyebrow">For owners</span>
              <h2>Sell or rent your property with Haven.</h2>
              <p>
                Reach serious buyers and renters, present your home beautifully, and manage
                every enquiry from a single dashboard.
              </p>
              <ul className="owner-list">
                <li><CheckIcon size={16} /> Free to list, no obligation</li>
                <li><CheckIcon size={16} /> Professional photography guidance</li>
                <li><CheckIcon size={16} /> A dedicated advisor on every listing</li>
              </ul>
              <div className="owner-actions">
                <Link to="/add-property" className="btn btn-light">
                  List your property
                </Link>
                <Link to="/dashboard" className="owner-link">
                  Owner dashboard <ArrowRightIcon size={15} />
                </Link>
              </div>
            </div>
            <div className="owner-media">
              <PropertyImage
                src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80"
                alt="A bright, modern living room"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
