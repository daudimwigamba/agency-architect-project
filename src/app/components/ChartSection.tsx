"use client";

import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent } from "@/components/ui/card";

const data = [
  { name: "Mon", value: 400 },
  { name: "Tue", value: 300 },
  { name: "Wed", value: 800 },
  { name: "Thu", value: 600 },
  { name: "Fri", value: 900 },
  { name: "Sat", value: 1200 },
  { name: "Sun", value: 700 },
];

export default function ChartSection() {
  return (
    <Card>
      <CardContent className="p-6">
      <h2 className="font-semibold mb-4">Revenue Trends</h2>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="name" />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#2563eb" />
        </LineChart>
      </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
