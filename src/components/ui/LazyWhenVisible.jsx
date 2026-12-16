"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Renders children only after the placeholder enters (or nears) the viewport.
 * Cuts main-thread cost from Calendly, RealScout, and other below-fold embeds.
 */
export default function LazyWhenVisible({
  children,
  rootMargin = "320px 0px",
  minHeight = 320,
  className = "",
  fallback = null,
  onVisible,
}) {
  const hostRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = hostRef.current;
    if (!node || visible) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          onVisible?.();
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible, rootMargin]);

  return (
    <div
      ref={hostRef}
      className={className}
      style={!visible && minHeight ? { minHeight: `${minHeight}px` } : undefined}
    >
      {visible ? children : fallback}
    </div>
  );
}