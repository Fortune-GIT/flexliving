
# Flex Living – Reviews Dashboard (v7)
- Listings page with map at `/short-term-rentals/london`
- Property page at `/property/273513`
- Reviews show ONLY if manager has approved them in the dashboard

## Install & Run
```powershell
npm install
npm --prefix server install
npm --prefix client install
npm run dev
```
Open:
- Dashboard → http://localhost:5173/dashboard
- Browse → http://localhost:5173/short-term-rentals/london
- API → http://localhost:4000/api/reviews/hostaway
