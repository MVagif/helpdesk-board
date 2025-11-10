'use client';

export default function StatusMessage({ loading, error, isEmpty }) {
  if (loading) {
    return (
      <div className="flex items-center gap-2 text-gray-700">
        <span className="animate-pulse h-2 w-2 rounded-full bg-gray-400" />
        <span>Loading…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-700 bg-red-50 border border-red-200 rounded-md p-3">
        Unable to load tickets.
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="text-gray-700 bg-gray-50 border border-gray-200 rounded-md p-3">
        No tickets match your filters.
      </div>
    );
  }

  return null;
}
