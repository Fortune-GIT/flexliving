import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ListingCard from '../components/ListingCard'
import MapPane from '../components/MapPane'
import { fetchApproved } from '../api'
import { MapPin, CalendarDays, Users, SlidersHorizontal } from 'lucide-react'

export default function Browse() {
  const { city } = useParams()
  const [items, setItems] = useState([])
  const [selectedReviews, setSelectedReviews] = useState([])
  const [showStickyDesc, setShowStickyDesc] = useState(true)
  const lastScrollY = React.useRef(0)
  const scrollTimeout = React.useRef(null)

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/properties?city=${encodeURIComponent(city)}`)
      const list = await res.json()
      setItems(list)

      const all = []
      for (const p of list) {
        if (!p.listingIdForReviews) continue
        try {
          const ok = await fetchApproved(p.listingIdForReviews)
          ok.forEach(r => all.push({ ...r, _propertyTitle: p.title }))
        } catch { }
      }
      setSelectedReviews(all)
    })()
  }, [city])

  // Sticky description logic
  useEffect(() => {
    const paneLeft = document.querySelector('.pane-left');
    if (!paneLeft) return;
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = paneLeft.scrollTop;
          if (currentY > lastScrollY.current) {
            setShowStickyDesc(false);
            if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
          } else if (currentY < lastScrollY.current) {
            if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
            scrollTimeout.current = setTimeout(() => {
              setShowStickyDesc(true);
            }, 1500);
            setShowStickyDesc(false);
          }
          lastScrollY.current = currentY;
          ticking = false;
        });
        ticking = true;
      }
    };
    paneLeft.addEventListener('scroll', handleScroll);
    return () => {
      paneLeft.removeEventListener('scroll', handleScroll);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  return (
    <>
      <div className="layout">
        <div className="pane-left bg-white rounded-2xl shadow-md">
          <div
            style={{
              position: 'sticky',
              top: 0,
              zIndex: 40,
              background: '#fff',
              borderRadius: '1rem 1rem 0 0',
              boxShadow: '0 1px 8px rgba(30,64,175,0.04)'
            }}
          >
            <div className="filters-row">
              <button className="chip"><MapPin size={16} /> {city?.toUpperCase()}</button>
              <button className="chip"><CalendarDays size={16} /> Dates</button>
              <button className="chip"><Users size={16} /> 1 guest</button>
              <button className="chip"><SlidersHorizontal size={16} /> Filters</button>
            </div>

            {showStickyDesc && (
              <p className="sticky-desc" style={{ opacity: showStickyDesc ? 1 : 0, transition: 'opacity 0.3s', fontSize: '0.875rem', color: '#475569', padding: '0 1.5rem 0.75rem' }}>
                Furnished, flexible apartments available for short- to medium-term rent by The Flex.
                From Covent Garden lofts to Canary Wharf executive suites, our serviced apartments
                span every neighbourhood in London. Book nightly, weekly, or monthly stays and enjoy
                expertly designed spaces, high-speed Wi-Fi, fully equipped kitchens and 24/7 local
                support—your perfect London rental is ready whenever you are.
              </p>
            )}
          </div>

          <div className="text-slate-700 text-sm mb-2">{items.length} properties found</div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-[50vh] lg:pb-0">
            {items.map(p => <ListingCard key={p.propertyId} p={p} />)}
          </div>
        </div>

        <div className="pane-right bg-white rounded-2xl shadow-md">
          <MapPane items={items} />
        </div>
      </div>

      {/* Reviews Section */}
      {selectedReviews.length > 0 && (
        <section className="px-1.5 pt-2 pb-6">
          <div className="text-2xl font-bold mb-4 text-slate-800 flex items-center gap-2">
            <span className="inline-block w-2 h-6 bg-blue-500 rounded-full mr-2"></span>
            Guest Reviews
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectedReviews.map((r, idx) => (
              <div
                key={r.reviewId + '-' + idx}
                className="bg-white shadow-lg rounded-xl p-5 border border-slate-100 hover:shadow-xl transition-all duration-200"
              >
                <div className="flex items-center mb-2">
                  <div className="text-xs text-blue-600 font-semibold bg-blue-50 px-2 py-1 rounded mr-2">
                    {r._propertyTitle}
                  </div>
                  <div className="text-sm text-slate-500">{r.guestName || 'Guest'}</div>
                </div>
                <div className="text-base text-slate-700 mb-2 italic">"{r.text}"</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 
          FOOTER
       */}
      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-grid">
            {/* Join The Flex */}
            <div className="lg:col-span-1">
              <h4 className="text-xl mb-3">Join The Flex</h4>
              <p className="mb-5">
                Sign up now and stay up to date on our latest news and exclusive deals
                including 5% off your first stay!
              </p>

              <form className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="First name" className="footer-input" />
                <input type="text" placeholder="Last name" className="footer-input" />
                <input type="email" placeholder="Email address" className="col-span-2 footer-input" />
                <div className="col-span-2 grid grid-cols-3 gap-2">
                  <select className="footer-input col-span-1">
                    <option>GB +44</option>
                    <option>DZ +213</option>
                    <option>FR +33</option>
                  </select>
                  <input type="text" placeholder="Phone number" className="footer-input col-span-2" />
                </div>
                <button
                  type="button"
                  className="col-span-2 inline-flex items-center justify-center gap-2 bg-white text-[var(--brand-green)] font-semibold py-2 rounded-md hover:bg-gray-100 transition"
                >
                  Subscribe
                </button>
              </form>
            </div>

            {/* The Flex */}
            <div>
              <h4 className="text-xl mb-3">The Flex</h4>
              <p>
                Professional property management services for landlords, flexible corporate lets
                for businesses and quality accommodations for short-term and long-term guests.
              </p>
              {/* Social icons */}
              <div className="flex items-center gap-4 mt-4">
                <a href="#" aria-label="Facebook" className="hover:opacity-80 transition">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" aria-label="Instagram" className="hover:opacity-80 transition">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" aria-label="LinkedIn" className="hover:opacity-80 transition">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xl mb-3">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:underline">Blog</a></li>
                <li><a href="#" className="hover:underline">Careers</a></li>
                <li><a href="#" className="hover:underline">Terms &amp; Conditions</a></li>
                <li><a href="#" className="hover:underline">Privacy Policy</a></li>
              </ul>
            </div>

            {/* Locations */}
            <div>
              <h4 className="text-xl mb-3">Locations</h4>
              <ul className="space-y-2">
                <li>London</li>
                <li>Paris</li>
                <li>Algiers</li>
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <h4 className="text-xl mb-3">Contact Us</h4>
              <div className="font-semibold mb-2 flex items-center gap-2">
                Support Numbers
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-3">
                  <span className="country-badge">GB</span>
                  <div>
                    <div>United Kingdom</div>
                    <div className="muted">+44 77 2374 5646</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="country-badge">DZ</span>
                  <div>
                    <div>Algeria</div>
                    <div className="muted">+33 7 57 59 22 41</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="country-badge">FR</span>
                  <div>
                    <div>France</div>
                    <div className="muted">+33 6 44 64 57 17</div>
                  </div>
                </li>
              </ul>
              <a href="mailto:info@theflex.global" className="mt-4 inline-flex items-center gap-2 text-sm hover:underline">
                info@theflex.global
              </a>
            </div>
          </div>

          {/* Divider line identical to original */}
          <div className="footer-rule"></div>

          {/* Copyright */}
          <div className="copyright">
            © 2025 The Flex. All rights reserved.
          </div>
        </div>

        {/* WhatsApp FAB */}
        <button aria-label="WhatsApp" className="whatsapp-fab">
          <svg viewBox="0 0 32 32" fill="none">
            <path d="M19.8 17.6c-.3-.2-1.7-.8-1.9-.9-.3-.1-.5-.2-.7.2s-.8.9-1 .9-.5 0-1-.5-1.4-1.3-1.6-1.8.2-.6.4-.8c.2-.2.3-.3.4-.5.1-.2 0-.4 0-.6s-.7-1.7-.9-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.2 3.3 5.4 4.5 2 .9 2.8 1 3.8.9.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4s-.3-.3-.6-.5Z" fill="currentColor"/>
            <path d="M27 14.5c0-6.8-5.6-12.4-12.5-12.4C7.6 2.1 2 7.7 2 14.5c0 2.3.6 4.4 1.7 6.3L2 30l9.4-1.6c1.8 1 3.8 1.5 5.9 1.5C21.4 29.9 27 23.3 27 14.5Z" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </button>
      </footer>
    </>
  )
}
