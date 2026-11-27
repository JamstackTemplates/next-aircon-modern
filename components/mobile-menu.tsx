'use client';

import { useRef, type ReactNode } from 'react';
import { Icon } from './icons';

export function MobileMenu({ children }: { children: ReactNode }) {
  const details = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);
  return <details ref={details} className="nav-disclosure xl:hidden" onKeyDown={event => {
    if (event.key === 'Escape' && details.current?.open) {
      details.current.open = false;
      toggle.current?.focus();
    }
  }}>
    <summary ref={toggle} aria-label="Menu" className="grid size-10 list-none place-items-center rounded-ui border border-line bg-surface-2">
      <Icon name="menu" className="menu-show size-5"/><Icon name="close" className="menu-hide size-5"/>
    </summary>
    <div className="absolute inset-x-0 top-full border-b border-line bg-surface py-4 shadow-lg" onClick={event => {
      if (event.target instanceof Element && event.target.closest('a') && details.current) details.current.open = false;
    }}>
      {children}
    </div>
  </details>;
}
