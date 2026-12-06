"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { getReadIds } from "@/components/lib/localStorage";
import EmptyState from "@/components/ui/EmptyState";

const colors = [
  "#23BE0A",
  "#59C6D2",
  "#FFAC33",
  "#FF6B6B",
  "#8884D8",
  "#0088FE",
  "#FFBB28",
  "#00C49F",
  "#FF8042",
];

const shorten = (name) => (name.length > 14 ? `${name.slice(0, 14)}…` : name);

export default function PagesChart({ books }) {
  const [readIds, setReadIds] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setReadIds(getReadIds());
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  if (!ready) return null;

  const data = books
    .filter((book) => readIds.includes(book.bookId))
    .map((book) => ({ name: book.bookName, pages: book.totalPages }));

  if (data.length === 0) {
    return (
      <EmptyState
        title="Nothing to chart yet"
        message="Mark a few books as Read and their page counts will show up here."
      />
    );
  }

  return (
    <div className="rounded-3xl bg-soft p-4 md:p-8">
      <div className="h-[420px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="name"
              interval={0}
              tickFormatter={shorten}
              tick={{ fontSize: 12 }}
            />
            <YAxis />
            <Tooltip cursor={{ fill: "rgba(0,0,0,0.05)" }} />
            <Bar dataKey="pages" name="Pages" radius={[8, 8, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
