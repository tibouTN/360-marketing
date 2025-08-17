import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jan", clients: 12 },
  { name: "Feb", clients: 18 },
  { name: "Mar", clients: 14 },
  { name: "Apr", clients: 28 },
  { name: "May", clients: 20 },
  { name: "Jun", clients: 30 },
];

export default function ClientsChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="clients" radius={[4,4,0,0]} fill="#3b82f6" />
      </BarChart>
    </ResponsiveContainer>
  );
}
