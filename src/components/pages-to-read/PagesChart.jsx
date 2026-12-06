"use client";

import { useEffect, useState } from "react";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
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
  const totalPages = data.reduce((total, book) => total + book.pages, 0);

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
      <div className="relative mx-auto h-[400px] w-full max-w-xl">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="pages"
              nameKey="name"
              innerRadius="62%"
              outerRadius="88%"
              paddingAngle={4}
              cornerRadius={10}
              startAngle={90}
              endAngle={-270}
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`${entry.name}-${index}`}
                  fill={colors[index % colors.length]}
                />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [`${value} pages`, "Pages"]} />
            <Legend
              verticalAlign="bottom"
              iconType="circle"
              iconSize={8}
              formatter={(value) => (
                <span className="text-sm text-dark/80">{shorten(value)}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Total in the middle of the donut */}
        <div className="pointer-events-none absolute inset-x-0 top-[40%] -translate-y-1/2 text-center">
          <p className="font-heading text-3xl font-bold text-dark">
            {totalPages}
          </p>
          <p className="text-sm text-dark/60">total pages</p>
        </div>
      </div>
    </div>
  );
}
