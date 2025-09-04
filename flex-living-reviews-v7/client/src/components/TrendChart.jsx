
import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
export default function TrendChart({ data=[] }){
  return (<div style={{height:'160px'}}>
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis domain={[0,10]} />
        <Tooltip />
        <Line type="monotone" dataKey="avgScore10" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  </div>)
}
