
import React, { useState } from 'react'

export default function ListingCard({ p }){
  const [loaded, setLoaded] = useState(false)
  return (
    <article className="listing-card">
      <div className={`listing-media ${loaded?'':'skeleton'}`}>
        <img
          src={p.images?.[0]}
          alt={p.title}
          loading="lazy"
          decoding="async"
          onLoad={()=>setLoaded(true)}
          onError={(e)=>{ e.currentTarget.style.opacity=.2; setLoaded(true) }}
        />
        {p.pricePerNight && (
          <div className="price-badge">£{p.pricePerNight}<br />
            <span className="text-xs text-slate-500 font-normal block mt-0.7">per night</span>
          </div>
        )}
      </div>
      <div className="listing-body">
        <div className="font-semibold mb-0.5">{p.title}</div>
        <div className="meta mb-1">{p.location}</div>
        <div className="meta flex items-center gap-3 text-[12.5px]">
          <span>{p.bedrooms} Bedrooms</span>
          <span>{p.baths} Bathrooms</span>
          <span>Up to {p.guests} guests</span>
        </div>
      </div>
    </article>
  )
}
