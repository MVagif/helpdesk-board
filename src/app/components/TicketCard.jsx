'use client';

function Pill({ children, tone }) {
  const base = 'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium';
  const toneClass = {
    gray: 'bg-gray-100 text-gray-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    red: 'bg-red-100 text-red-800',
    green: 'bg-green-100 text-green-800',
    blue: 'bg-blue-100 text-blue-800',
    orange: 'bg-orange-100 text-orange-800',
    purple: 'bg-purple-100 text-purple-800'
  }[tone] || 'bg-gray-100 text-gray-800';
  return <span className={`${base} ${toneClass}`}>{children}</span>;
}

function toneForPriority(p) {
  if (p === 'Critical') return 'red';
  if (p === 'High') return 'orange';
  if (p === 'Medium') return 'yellow';
  return 'gray';
}

function toneForStatus(s) {
  if (s === 'Open') return 'blue';
  if (s === 'In Progress') return 'purple';
  if (s === 'On Hold') return 'yellow';
  if (s === 'Resolved') return 'green';
  return 'gray';
}

export default function TicketCard({ ticket, inQueue, onAdd }) {
  const last = new Date(ticket.updatedAt);
  const lastStr = isNaN(last) ? ticket.updatedAt : last.toLocaleString();

  return (
    <article className="border rounded-lg p-4 shadow-sm bg-white">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-lg leading-snug">{ticket.title}</h3>
        <button
          onClick={onAdd}
          disabled={inQueue}
          className={`shrink-0 rounded-md px-3 py-1.5 text-sm font-medium border
            ${inQueue
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-black text-white border-black hover:opacity-90'}`}
          aria-disabled={inQueue}
        >
          {inQueue ? 'Queued' : 'Add to My Queue'}
        </button>
      </div>

      <p className="text-sm text-gray-700 mt-2">{ticket.description}</p>

      <div className="flex flex-wrap items-center gap-2 mt-3">
        <Pill tone={toneForPriority(ticket.priority)}>Priority: {ticket.priority}</Pill>
        <Pill tone={toneForStatus(ticket.status)}>Status: {ticket.status}</Pill>
        <Pill tone="gray">Assignee: {ticket.assignee}</Pill>
      </div>

      <div className="text-xs text-gray-500 mt-3">
        Updated: {lastStr}
      </div>

      {inQueue && (
        <p className="text-xs text-gray-600 mt-2">
          This ticket is already in <span className="font-medium">My Queue</span>.
        </p>
      )}
    </article>
  );
}
