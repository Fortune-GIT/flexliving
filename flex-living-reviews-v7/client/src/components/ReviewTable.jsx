
import React from 'react'
import RatingStars from './RatingStars'
import CategoryChips from './CategoryChips'
import ApproveToggle from './ApproveToggle'
export default function ReviewTable({ reviews }){
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-slate-200 rounded-xl shadow-md">
        <thead>
          <tr className="bg-slate-100 text-slate-700">
            <th className="px-4 py-3 text-left font-semibold">Date</th>
            <th className="px-4 py-3 text-left font-semibold">Listing</th>
            <th className="px-4 py-3 text-left font-semibold">Guest</th>
            <th className="px-4 py-3 text-left font-semibold">Review</th>
            <th className="px-4 py-3 text-left font-semibold">Score</th>
            <th className="px-4 py-3 text-left font-semibold">Categories</th>
            <th className="px-4 py-3 text-left font-semibold">Action</th>
          </tr>
        </thead>
        <tbody>
          {reviews.map((r, idx) => (
            <tr key={r.reviewId} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
              <td className="px-4 py-2 whitespace-nowrap text-sm text-slate-700">{r.submittedAt?.slice(0,10)}</td>
              <td className="px-4 py-2 text-sm text-slate-700">{r.listingName}</td>
              <td className="px-4 py-2 text-sm text-slate-700">{r.guestName || '-'}</td>
              <td className="px-4 py-2 text-sm text-slate-700" title={r.text} style={{maxWidth:'420px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{r.text}</td>
              <td className="px-4 py-2"><RatingStars value={r.stars5 || 0} /></td>
              <td className="px-4 py-2"><CategoryChips categories={r.categories} /></td>
              <td className="px-4 py-2"><ApproveToggle review={r} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
