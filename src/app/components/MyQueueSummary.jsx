'use client';

export default function MyQueueSummary({ tickets, queue, onRemove, onClear }) {
  const queuedIds = Object.keys(queue);
  const count = queuedIds.length;
  const items = tickets.filter(t => queue[t.id]);

  return (
    <div className="border rounded-md p-3 bg-white">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">
          My Queue <span className="text-sm text-gray-600">({count})</span>
        </h2>
        <button
          onClick={onClear}
          disabled={count === 0}
          className={`text-sm px-2 py-1 rounded border
            ${count === 0
              ? 'text-gray-400 border-gray-200 cursor-not-allowed'
              : 'text-red-600 border-red-300 hover:bg-red-50'}`}
        >
          Clear Queue
        </button>
      </div>

      {count === 0 ? (
        <p className="text-sm text-gray-500 mt-2">No tickets selected.</p>
      ) : (
        <ul className="mt-2 space-y-1 max-h-40 overflow-auto pr-1">
          {items.map(t => (
            <li key={t.id} className="flex items-start justify-between gap-2">
              <span className="text-sm">{t.title}</span>
              <button
                onClick={() => onRemove(t.id)}
                className="text-xs text-gray-600 hover:text-red-600"
                aria-label={`Remove ${t.title}`}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
