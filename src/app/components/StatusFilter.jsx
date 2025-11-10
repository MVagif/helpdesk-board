'use client';

const options = ['All', 'Open', 'In Progress', 'On Hold', 'Resolved'];

export default function StatusFilter({ value, onChange }) {
  return (
    <label className="flex flex-col">
      <span className="text-sm font-medium mb-1">Status</span>
      <select
        className="border rounded-md px-3 py-2"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
