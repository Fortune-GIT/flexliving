
import React from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});

export default function MapPane({ items=[] }){
  const center = [51.5072, -0.1276]
  return (
    <div className="map-card">
      <MapContainer center={center} zoom={11} style={{height:'100%', width:'100%'}} scrollWheelZoom={false}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
        {items.filter(p=>Array.isArray(p.coords)).map(p=>(
          <Marker key={p.propertyId} position={p.coords}>
            <Popup>
              <div style={{minWidth:160}}>
                <div className="font-medium">{p.title}</div>
                <div className="text-xs text-slate-600">{p.location}</div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
