
import React, { useState } from 'react'
import { setApproval } from '../api'
export default function ApproveToggle({ review }){
  const [approved, setApproved] = useState(false)
  async function onToggle(){
    const next = !approved; setApproved(next)
    try{ await setApproval({ reviewId: review.reviewId, listingId: review.listingId, approved: next }) }
    catch{ setApproved(!next); alert('Failed to save approval') }
  }
  return (
    <button
      className={`px-4 py-1 rounded-lg font-medium shadow transition-all duration-150 border border-slate-200 focus:outline-none ${approved ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-blue-600 text-white hover:bg-blue-700 opacity-90'}`}
      onClick={onToggle}
    >
      {approved ? 'Approved' : 'Approve'}
    </button>
  )
}
