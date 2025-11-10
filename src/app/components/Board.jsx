'use client';

import { useEffect, useMemo, useState } from 'react';
import StatusFilter from './StatusFilter';
import PriorityFilter from './PriorityFilter';
import SearchBox from './SearchBox';
import TicketList from './TicketList';
import MyQueueSummary from './MyQueueSummary';
import StatusMessage from './StatusMessage';

const statusSteps = {
  'Open': ['In Progress', 'On Hold'],
  'In Progress': ['Resolved', 'On Hold'],
  'On Hold': ['In Progress', 'Resolved'],
  'Resolved': ['Resolved']
};

const prioritySteps = {
  'Low': ['Medium'],
  'Medium': ['Low', 'High'],
  'High': ['Medium', 'Critical'],
  'Critical': ['High']
};

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function Board() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({ status: 'All', priority: 'All' });
  const [search, setSearch] = useState('');
  const [queue, setQueue] = useState({});

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch('/api/tickets', { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!cancelled) setTickets(data);
      } catch (e) {
        if (!cancelled) setError(e.message || 'Failed to load tickets');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!tickets.length) return;
    const interval = setInterval(() => {
      setTickets(prev => {
        if (!prev.length) return prev;
        const idx = randomInt(0, prev.length - 1);
        const t = prev[idx];
        if (!t) return prev;

        const mutateStatus = Math.random() < 0.6;
        const next = { ...t };
        if (mutateStatus) {
          const choices = statusSteps[next.status] || [next.status];
          next.status = choices[randomInt(0, choices.length - 1)];
        } else {
          const choices = prioritySteps[next.priority] || [next.priority];
          next.priority = choices[randomInt(0, choices.length - 1)];
        }
        next.updatedAt = new Date().toISOString();

        const copy = [...prev];
        copy[idx] = next;
        return copy;
      });
    }, randomInt(6000, 10000));

    return () => clearInterval(interval);
  }, [tickets.length]);

  const visibleTickets = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tickets.filter(t => {
      const statusOK = filters.status === 'All' || t.status === filters.status;
      const prioOK = filters.priority === 'All' || t.priority === filters.priority;
      const searchOK =
        q === '' ||
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q);
      return statusOK && prioOK && searchOK;
    });
  }, [tickets, filters, search]);

  const onChangeStatus = v => setFilters(f => ({ ...f, status: v }));
  const onChangePriority = v => setFilters(f => ({ ...f, priority: v }));
  const onChangeSearch = v => setSearch(v);

  const onAddToQueue = id => setQueue(q => (q[id] ? q : { ...q, [id]: true }));
  const onRemoveFromQueue = id => setQueue(q => {
    const copy = { ...q };
    delete copy[id];
    return copy;
  });
  const onClearQueue = () => setQueue({});

  return (
    <section className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <StatusFilter value={filters.status} onChange={onChangeStatus} />
        <PriorityFilter value={filters.priority} onChange={onChangePriority} />
        <SearchBox value={search} onChange={onChangeSearch} />
        <MyQueueSummary
          tickets={tickets}
          queue={queue}
          onRemove={onRemoveFromQueue}
          onClear={onClearQueue}
        />
      </div>

      <StatusMessage
        loading={loading}
        error={error}
        isEmpty={!loading && !error && visibleTickets.length === 0}
      />

      {!loading && !error && visibleTickets.length > 0 && (
        <TicketList
          tickets={visibleTickets}
          queue={queue}
          onAddToQueue={onAddToQueue}
        />
      )}
    </section>
  );
}
