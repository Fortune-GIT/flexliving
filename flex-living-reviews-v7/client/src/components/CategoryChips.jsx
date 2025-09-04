
import React from 'react'
export default function CategoryChips({ categories=[] }){
  return (<div className="flex flex-wrap gap-1">
    {categories.map(c=> <span key={c.key} className="badge">{c.key}: {c.rating}</span>)}
  </div>)
}
