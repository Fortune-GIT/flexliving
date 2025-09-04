
export async function fetchHostawayReviews(params={}){
  const q = new URLSearchParams(params).toString()
  const res = await fetch(`/api/reviews/hostaway${q?`?${q}`:''}`)
  if(!res.ok) throw new Error('Failed to fetch')
  return res.json()
}
export async function setApproval({reviewId, listingId, approved}){
  const res = await fetch('/api/reviews/approve',{ method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({reviewId, listingId, approved}) })
  if(!res.ok) throw new Error('Failed to save approval')
  return res.json()
}
export async function fetchApproved(listingId){
  const res = await fetch(`/api/reviews/approved?listingId=${encodeURIComponent(listingId)}`)
  if(!res.ok) throw new Error('Failed to load approved')
  return res.json()
}
export async function fetchProperty(propertyId){
  const res = await fetch(`/api/properties/${propertyId}`)
  if(!res.ok) throw new Error('Property not found')
  return res.json()
}
