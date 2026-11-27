'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

export type FilterOption = { id: string; label: string };
type FilterRecord = { id: string; categories: readonly string[] };

const FilterContext = createContext('');

export function CollectionFilter({ label, options, records, children }: {
  label: string; options: readonly FilterOption[]; records: readonly FilterRecord[]; children: ReactNode;
}) {
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState('');
  const scrollTarget = useRef<string | null>(null);

  useEffect(() => setReady(true), []);
  useEffect(() => {
    const revealAnchor = () => {
      const id = window.location.hash.slice(1);
      const entry = records.find(record => record.id === id);
      if (entry && selected && !entry.categories.includes(selected)) {
        scrollTarget.current = id;
        setSelected('');
      }
    };
    window.addEventListener('hashchange', revealAnchor);
    return () => window.removeEventListener('hashchange', revealAnchor);
  }, [selected, records]);
  useEffect(() => {
    if (!selected && scrollTarget.current) {
      document.getElementById(scrollTarget.current)?.scrollIntoView();
      scrollTarget.current = null;
    }
  }, [selected]);

  const count = selected ? records.filter(record => record.categories.includes(selected)).length : records.length;
  return <FilterContext.Provider value={selected}>
    {ready && <div className="mb-7 flex flex-wrap items-center gap-3 sm:gap-4" data-screen-only>
      <div role="group" aria-label={label} className="roc-keys inline-flex flex-wrap gap-1 rounded-ui border border-line bg-surface-2 p-1">
        {options.map(option => <button type="button" key={option.id} aria-pressed={selected === option.id}
          className="min-h-10 rounded-sm px-3 font-display text-sm font-bold hover:underline aria-pressed:bg-primary aria-pressed:text-white sm:px-4"
          onClick={() => setSelected(option.id)}>{option.label}</button>)}
      </div>
      <p aria-live="polite" className="font-readout text-sm text-muted">{count} shown</p>
    </div>}
    {children}
  </FilterContext.Provider>;
}

export function FilterItem({ categories, children, className }: {
  categories: readonly string[]; children: ReactNode; className?: string;
}) {
  const selected = useContext(FilterContext);
  return <div hidden={Boolean(selected && !categories.includes(selected))} className={className}>{children}</div>;
}
