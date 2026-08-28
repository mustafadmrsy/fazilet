"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

interface DonutSlice {
  label: string;
  value: number;
  color: string;
}

export function DonutChart({ data, total }: { data: DonutSlice[]; total: number }) {
  return (
    <div className="relative mx-auto size-44">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="label"
            innerRadius="68%"
            outerRadius="100%"
            paddingAngle={2}
            stroke="none"
          >
            {data.map((slice) => (
              <Cell key={slice.label} fill={slice.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="font-serif-display text-2xl font-bold text-ink-900">{total}</p>
        <p className="text-xs text-ink-500">Toplam</p>
      </div>
    </div>
  );
}
