'use client';

export default function SearchBox({ value, onChange }) {
  return (
    <label className="flex flex-col">
      <span className="text-sm font-medium mb-1">Search</span>
      <input
        type="text"
        placeholder="Title or description..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border rounded-md px-3 py-2"
      />
    </label>
  );
}
