
import React from 'react'
export default function RatingStars({ value=0 }){
  const stars = Math.max(0, Math.min(5, Math.round(value*2)/2))
  const full = Math.floor(stars)
  const half = stars - full >= 0.5
  return (<div className="flex items-center gap-0.5">
    {Array.from({length:5}).map((_,i)=>{
      if(i<full) return <span key={i}>★</span>
      if(i===full && half) return <span key={i}>☆</span>
      return <span key={i} className="opacity-40">☆</span>
    })}
    <span className="text-xs text-slate-500 ml-1">{stars.toFixed(1)}</span>
  </div>)
}
