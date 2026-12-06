import { HiChevronDown } from "react-icons/hi";

export const sortOptions = [
  { value: "rating", label: "Rating" },
  { value: "totalPages", label: "Number of pages" },
  { value: "yearOfPublishing", label: "Publisher year" },
];

export default function SortDropdown({ value, onChange }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Sort books"
        className="cursor-pointer appearance-none rounded-lg bg-primary py-3 pl-6 pr-12 font-semibold text-white outline-none transition hover:brightness-95"
      >
        <option value="">Sort By</option>
        {sortOptions.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="bg-white text-black"
          >
            {option.label}
          </option>
        ))}
      </select>
      <HiChevronDown
        size={20}
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white"
      />
    </div>
  );
}
