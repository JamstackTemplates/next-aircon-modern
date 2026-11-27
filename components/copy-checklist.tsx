'use client';

import { useEffect, useState } from 'react';
import { Icon } from './icons';

export function CopyChecklist({ items, label }: { items: readonly string[]; label: string }) {
  const [canCopy, setCanCopy] = useState(false);
  const [status, setStatus] = useState('');
  useEffect(() => setCanCopy(Boolean(navigator.clipboard?.writeText)), []);
  if (!canCopy) return null;
  return <div data-screen-only>
    <button type="button" className="button button-quiet mt-4 min-h-10! text-sm" onClick={async () => {
      try {
        await navigator.clipboard.writeText(items.map(item => `• ${item}`).join('\n'));
        setStatus('Copied');
      } catch {
        setStatus('Select the checklist text to copy it.');
      }
    }} aria-label={label}><Icon name="copy" className="size-4"/>{label}</button>
    <span role="status" className="ml-3 text-sm font-semibold">{status}</span>
  </div>;
}
