
import React, { useEffect, useMemo, useState } from 'react'
import { fetchHostawayReviews } from '../api'
import RatingStars from '../components/RatingStars'
import TrendChart from '../components/TrendChart'
import ReviewTable from '../components/ReviewTable'
import { Link } from 'react-router-dom'

function Filters({ value, onChange }){
  const set=(k,v)=>onChange({ ...value, [k]: v })
  return (
    <section className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 mb-6 grid gap-6 md:grid-cols-4">
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-slate-600 mb-1">Min Rating (0-10)</label>
        <input className="px-3 py-2 rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" type="number" min="0" max="10" step="0.5" value={value.minScore10 ?? ''} onChange={e=>set('minScore10', e.target.value)} placeholder="0-10" />
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-slate-600 mb-1">Type</label>
        <select className="px-3 py-2 rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" value={value.type ?? ''} onChange={e=>set('type', e.target.value)}>
          <option value="">All</option>
          <option value="guest-to-host">guest-to-host</option>
          <option value="host-to-guest">host-to-guest</option>
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-slate-600 mb-1">From</label>
        <input className="px-3 py-2 rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" type="date" value={value.from ?? ''} onChange={e=>set('from', e.target.value)} placeholder="mm/dd/yyyy" />
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-slate-600 mb-1">To</label>
        <input className="px-3 py-2 rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" type="date" value={value.to ?? ''} onChange={e=>set('to', e.target.value)} placeholder="mm/dd/yyyy" />
      </div>
    </section>
  )
}

function CategoryChips({ cats={}}){
  return <div className="flex flex-wrap gap-1">{Object.entries(cats).map(([k,v])=> <span key={k} className="badge">{k}: {v}</span>)}</div>
}

export default function Dashboard(){
  const [filters, setFilters] = useState({ minScore10:'', type:'', from:'', to:'' })
  const [data, setData] = useState({ listings:{}, reviews:[] })
  const [loading, setLoading] = useState(false)
  async function load(){ setLoading(true); try{ const res = await fetchHostawayReviews(filters); setData(res); } finally{ setLoading(false) } }
  useEffect(()=>{ load() }, [filters.minScore10, filters.type, filters.from, filters.to])
  const listingArray = useMemo(()=> Object.values(data.listings || {}), [data])
  const reviews = data.reviews || []
  return (
    <div className="space-y-8 px-4 py-6 bg-slate-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">Manager Dashboard</h1>
        <p className="text-slate-600 text-base">Overview of property performance, reviews, and trends.</p>
      </div>
      <div className="mb-6">
        <Filters value={filters} onChange={setFilters} />
      </div>
      {loading && <div className="text-slate-500">Loading…</div>}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {listingArray.map(l => (
          <div key={l.listingId} className="bg-white shadow-lg rounded-xl p-6 flex flex-col gap-4 border border-slate-100 hover:shadow-xl transition-all duration-200">
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="font-semibold text-lg text-slate-800">{l.listingName}</div>
                <div className="text-xs text-slate-500">{l.count} reviews</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-slate-500">Avg score (0-10)</div>
                <div className="text-xl font-bold text-blue-700">{l.avgScore10 ?? '-'}</div>
                <RatingStars value={l.avgStars5 || 0} />
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-1">Trend</div>
              <TrendChart data={l.timeline} />
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-1">Category Averages</div>
              <CategoryChips cats={l.categoryAverages} />
            </div>
            <div className="flex justify-end mt-2">
              <Link to={`/property/273513`} className="btn btn-sm bg-blue-600 text-white hover:bg-blue-700 rounded px-3 py-1 font-medium shadow">View public page</Link>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <AllReviews reviews={reviews} />
      </div>
    </div>
  )
}

function AllReviews({reviews}){
  return (
    <section className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 mt-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-blue-900 tracking-tight">All Reviews</h2>
        <span className="text-base text-slate-500">{reviews.length} rows</span>
      </div>
      <ReviewTable reviews={reviews} />
    </section>
  )
}
