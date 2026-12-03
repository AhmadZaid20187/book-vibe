export default function BookTags({ tags = [] }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
