import { useCallback, useLayoutEffect, useRef, useState } from 'react';

export default function SlidingFilterTabs({ items, activeValue, onChange, ariaLabel, className = '' }) {
  const listRef = useRef(null);
  const btnRefs = useRef(new Map());
  const [pill, setPill] = useState({ left: 0, top: 0, width: 0, height: 0, ready: false });

  const measure = useCallback(() => {
    const container = listRef.current;
    const activeBtn = btnRefs.current.get(activeValue);
    if (!container || !activeBtn) return;
    setPill({
      left: activeBtn.offsetLeft,
      top: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight,
      ready: true,
    });
  }, [activeValue]);

  useLayoutEffect(() => {
    measure();
    const container = listRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    return () => ro.disconnect();
  }, [measure, items]);

  return (
    <div
      ref={listRef}
      className={`filter-row filter-row-sliding ${className}`}
      role="tablist"
      aria-label={ariaLabel}
    >
      <span
        className={`filter-slide-pill ${pill.ready ? 'is-ready' : ''}`}
        style={{
          width: `${pill.width}px`,
          height: `${pill.height}px`,
          transform: `translate3d(${pill.left}px, ${pill.top}px, 0)`,
        }}
        aria-hidden="true"
      />
      {items.map((item) => {
        const active = item.value === activeValue;
        return (
          <button
            key={item.value}
            ref={(el) => {
              if (el) btnRefs.current.set(item.value, el);
              else btnRefs.current.delete(item.value);
            }}
            type="button"
            role="tab"
            aria-selected={active}
            className={`filter-tab ${active ? 'is-active' : ''}`}
            onClick={() => onChange(item.value)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
