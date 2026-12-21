import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(prefersReducedMotion);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED_MOTION_QUERY);
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return reduced;
}

export function useSlidingIndicator(activeKey: string | null) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef(new Map<string, HTMLElement>());
  const [style, setStyle] = useState<CSSProperties>({ opacity: 0 });
  const [animated, setAnimated] = useState(false);

  const registerItem = useCallback((key: string) => {
    return (el: HTMLElement | null) => {
      if (el) {
        itemRefs.current.set(key, el);
      } else {
        itemRefs.current.delete(key);
      }
    };
  }, []);

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container || !activeKey) {
      setStyle((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
      return;
    }

    const activeEl = itemRefs.current.get(activeKey);
    if (!activeEl) {
      setStyle((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const itemRect = activeEl.getBoundingClientRect();

    if (itemRect.width === 0 || itemRect.height === 0) {
      setStyle((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
      return;
    }

    const x = itemRect.left - containerRect.left;
    const y = itemRect.top - containerRect.top;

    setStyle({
      opacity: 1,
      width: `${itemRect.width}px`,
      height: `${itemRect.height}px`,
      transform: `translate3d(${x}px, ${y}px, 0)`,
    });
  }, [activeKey]);

  useLayoutEffect(() => {
    measure();
    if (!animated && activeKey) {
      const id = window.requestAnimationFrame(() => setAnimated(true));
      return () => window.cancelAnimationFrame(id);
    }
  }, [measure, animated, activeKey]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ro = new ResizeObserver(measure);
    ro.observe(container);
    window.addEventListener('resize', measure, { passive: true });
    document.fonts?.ready.then(measure).catch(() => {});

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  return { containerRef, registerItem, style, animated };
}

export function useScrollSpy(sectionIds: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    let rafId = 0;

    const computeActive = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollY = window.scrollY;
      const viewportH = window.innerHeight;
      const maxScroll = Math.max(doc.scrollHeight - viewportH, 0);

      // Clear nav highlight when near top hero section
      const firstSection = document.getElementById(sectionIds[0]);
      if (firstSection && scrollY < firstSection.offsetTop - viewportH * 0.42) {
        setActiveId(null);
        return;
      }

      // Snap to last section when scrolled near the very bottom
      if (maxScroll > 0 && scrollY >= maxScroll - 32) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      const probe = scrollY + Math.min(viewportH * 0.32, 260);
      let current: string | null = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('hashchange', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('hashchange', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [sectionIds]);

  return activeId;
}

export function useDialogTransition(
  dialogRef: React.RefObject<HTMLDialogElement | null>,
  options?: {
    durationMs?: number;
    onAfterClose?: () => void;
  },
) {
  const durationMs = options?.durationMs ?? 220;
  const onAfterCloseRef = useRef(options?.onAfterClose);
  const closeTimerRef = useRef<number | null>(null);
  const isClosingRef = useRef(false);

  onAfterCloseRef.current = options?.onAfterClose;

  const finishClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (!dialog) return;
    dialog.classList.remove('is-closing');
    isClosingRef.current = false;
    if (dialog.open) {
      dialog.close();
    }
  }, [dialogRef]);

  const requestClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || isClosingRef.current) return;

    if (prefersReducedMotion()) {
      dialog.close();
      return;
    }

    isClosingRef.current = true;
    dialog.classList.add('is-closing');
    closeTimerRef.current = window.setTimeout(finishClose, durationMs);
  }, [dialogRef, durationMs, finishClose]);

  const openDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    isClosingRef.current = false;
    dialog.classList.remove('is-closing');
    if (!dialog.open) {
      dialog.showModal();
    }
  }, [dialogRef]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target === dialog) {
        requestClose();
      }
    };

    const handleCancel = (event: Event) => {
      if (prefersReducedMotion()) return;
      event.preventDefault();
      requestClose();
    };

    const handleClose = () => {
      isClosingRef.current = false;
      dialog.classList.remove('is-closing');
      onAfterCloseRef.current?.();
    };

    dialog.addEventListener('click', handleBackdropClick);
    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('close', handleClose);

    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
      dialog.removeEventListener('click', handleBackdropClick);
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('close', handleClose);
    };
  }, [dialogRef, requestClose]);

  return { openDialog, requestClose };
}

export function useAnimatedCounter(target: number, active: boolean, durationMs = 1100): number {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(() => (reduced ? target : 0));
  const startedRef = useRef(false);

  useEffect(() => {
    if (reduced) {
      setValue(target);
      return;
    }
    if (!active || startedRef.current) return;
    startedRef.current = true;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      // easeOutExpo for crisp landing on target
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active, durationMs, reduced, target]);

  return value;
}
