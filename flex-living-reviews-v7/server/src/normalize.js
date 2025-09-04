
function toISO(input){ if(!input) return null; const iso=input.replace(' ','T')+'Z'; return new Date(iso).toISOString(); }
function slugify(name){ return name.toLowerCase().replace(/[^a-z0-9\s-]/g,'').trim().replace(/\s+/g,'-').replace(/-+/g,'-'); }
function avg(nums){ const a=nums.filter(n=>typeof n==='number'&&!isNaN(n)); if(!a.length) return null; return a.reduce((x,y)=>x+y,0)/a.length; }

function normalizeHostawayReview(r){
  const categories = Array.isArray(r.reviewCategory) ? r.reviewCategory.map(c=>({key:c.category, rating: typeof c.rating==='number'?c.rating:null})) : [];
  const overall10 = typeof r.rating === 'number' ? r.rating : avg(categories.map(c=>c.rating));
  return {
    reviewId: r.id,
    listingId: r.listingId || slugify(r.listingName || 'unknown-listing'),
    listingName: r.listingName || 'Unknown Listing',
    channel: 'hostaway',
    type: r.type || null,
    status: r.status || null,
    submittedAt: toISO(r.submittedAt),
    guestName: r.guestName || null,
    text: r.publicReview || '',
    categories,
    overallScore10: overall10,
    stars5: typeof overall10 === 'number' ? Math.round((overall10 / 10) * 5 * 10) / 10 : null
  };
}

function aggregateByListing(normalized){
  const byListing = {};
  for(const rev of normalized){
    const k = rev.listingId;
    if(!byListing[k]) byListing[k] = { listingId: rev.listingId, listingName: rev.listingName, count:0, avgScore10:null, avgStars5:null, categoryAverages:{}, timeline:{} };
    const b = byListing[k];
    b.count++;
    if(!b._scores) b._scores=[];
    if(typeof rev.overallScore10 === 'number') b._scores.push(rev.overallScore10);
    for(const c of rev.categories){
      if(!b._cat) b._cat={}; if(!b._cat[c.key]) b._cat[c.key]=[]; if(typeof c.rating==='number') b._cat[c.key].push(c.rating);
    }
    if(rev.submittedAt){
      const d=new Date(rev.submittedAt); const ym=`${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,'0')}`;
      if(!b.timeline[ym]) b.timeline[ym]={sum:0,count:0};
      if(typeof rev.overallScore10==='number'){ b.timeline[ym].sum+=rev.overallScore10; b.timeline[ym].count+=1; }
    }
  }
  for(const k of Object.keys(byListing)){
    const b=byListing[k];
    if(b._scores?.length){ const a=b._scores.reduce((x,y)=>x+y,0)/b._scores.length; b.avgScore10=Math.round(a*10)/10; b.avgStars5=Math.round((a/10)*5*10)/10; }
    if(b._cat){ const catAvg={}; for(const key of Object.keys(b._cat)){ const arr=b._cat[key]; catAvg[key]=Math.round((arr.reduce((x,y)=>x+y,0)/arr.length)*10)/10; } b.categoryAverages=catAvg; }
    const timeline=[]; for(const ym of Object.keys(b.timeline)){ const {sum,count}=b.timeline[ym]; timeline.push({month:ym, avgScore10: Math.round((sum/count)*10)/10, count}); }
    timeline.sort((a,b)=>a.month.localeCompare(b.month)); b.timeline=timeline; delete b._scores; delete b._cat;
  }
  return byListing;
}

module.exports = { normalizeHostawayReview, aggregateByListing };
