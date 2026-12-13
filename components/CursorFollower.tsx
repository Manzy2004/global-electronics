import React, { useEffect, useRef } from 'react';

type CursorMode = 'default' | 'link' | 'button' | 'view' | 'text';

type CursorConfig = {
  mode: CursorMode;
  label: string;
  magnetic: boolean;
};

const DEFAULT_CONFIG: CursorConfig = { mode: 'default', label: '', magnetic: false };

const LABELS: Record<string, string> = {
  view: 'View',
  explore: 'Explore',
  contact: 'Contact',
  button: 'Open',
  shop: 'Shop',
  book: 'Book',
  send: 'Send'
};

const getCursorConfig = (target: EventTarget | null): CursorConfig => {
  if (!(target instanceof Element)) return DEFAULT_CONFIG;

  const explicit = target.closest<HTMLElement>('[data-cursor]');
  if (explicit) {
    const key = (explicit.dataset.cursor || '').toLowerCase().trim();
    const label = explicit.dataset.cursorLabel || LABELS[key] || (key ? key.charAt(0).toUpperCase() + key.slice(1) : '');
    const mode: CursorMode = key === 'view' || key === 'explore' ? 'view' : key === 'button' || key === 'book' || key === 'send' || key === 'shop' ? 'button' : 'link';
    const magnetic = explicit.dataset.cursorMagnetic !== 'false' && (explicit.dataset.cursorMagnetic === 'true' || mode === 'button' || mode === 'view');
    return { mode, label, magnetic };
  }

  const field = target.closest('input, textarea, select, [contenteditable="true"]');
  if (field) return { mode: 'text', label: '', magnetic: false };

  const interactive = target.closest<HTMLElement>('a, button, [role="button"]');
  if (interactive) {
    const tag = interactive.tagName.toLowerCase();
    const isButtonLike = tag === 'button' || interactive.getAttribute('role') === 'button' || interactive.classList.contains('btn');
    const mode: CursorMode = isButtonLike ? 'button' : 'link';
    const text = (interactive.dataset.cursorLabel || interactive.textContent || '').trim().toLowerCase();
    let label = '';
    if (mode === 'button') {
      if (text.includes('book')) label = 'Book';
      else if (text.includes('shop')) label = 'Shop';
      else if (text.includes('quote') || text.includes('request')) label = 'Send';
      else if (text.includes('contact') || text.includes('whatsapp') || text.includes('call')) label = 'Contact';
      else if (text.includes('view') || text.includes('explore')) label = 'View';
      else label = '';
    }
    return { mode, label, magnetic: mode === 'button' };
  }

  return DEFAULT_CONFIG;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const CursorFollower: React.FC = () => {
  const auraRef = useRef<HTMLSpanElement | null>(null);
  const dotRef = useRef<HTMLSpanElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!pointerQuery.matches || motionQuery.matches) return;

    const aura = auraRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!aura || !dot || !label) return;

    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let auraX = pointerX;
    let auraY = pointerY;
    let dotX = pointerX;
    let dotY = pointerY;
    let raf = 0;
    let visible = false;
    let activeEl: HTMLElement | null = null;
    let config: CursorConfig = DEFAULT_CONFIG;

    const render = () => {
      raf = 0;

      // Magnetic target: gently pull the aura toward the center of selected interactive elements.
      let targetX = pointerX;
      let targetY = pointerY;
      let magnetScale = 1;

      if (config.magnetic && activeEl && config.mode !== 'default' && config.mode !== 'text') {
        const rect = activeEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = pointerX - cx;
          const dy = pointerY - cy;
          const maxPull = 10;
          targetX = cx + clamp(dx * 0.18, -maxPull, maxPull);
          targetY = cy + clamp(dy * 0.18, -maxPull, maxPull);
          magnetScale = 1;
        }
      }

      auraX += (targetX - auraX) * 0.18;
      auraY += (targetY - auraY) * 0.18;
      dotX += (pointerX - dotX) * 0.35;
      dotY += (pointerY - dotY) * 0.35;

      aura.style.transform = `translate3d(${auraX}px, ${auraY}px, 0) scale(${magnetScale})`;
      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;

      const dx = Math.abs(targetX - auraX) + Math.abs(pointerX - dotX);
      const dy = Math.abs(targetY - auraY) + Math.abs(pointerY - dotY);
      if (visible && (dx > 0.2 || dy > 0.2)) {
        raf = window.requestAnimationFrame(render);
      }
    };

    const ensureFrame = () => {
      if (!raf) raf = window.requestAnimationFrame(render);
    };

    const show = () => {
      if (visible) return;
      visible = true;
      aura.style.opacity = '1';
      dot.style.opacity = '1';
    };

    const hide = () => {
      visible = false;
      aura.style.opacity = '0';
      dot.style.opacity = '0';
      aura.dataset.mode = 'default';
      aura.dataset.label = 'false';
      label.textContent = '';
      activeEl = null;
      config = DEFAULT_CONFIG;
    };

    const applyConfig = (next: CursorConfig, el: HTMLElement | null) => {
      config = next;
      activeEl = el;
      aura.dataset.mode = next.mode;
      const hasLabel = Boolean(next.label) && (next.mode === 'view' || next.mode === 'button' || next.mode === 'link');
      aura.dataset.label = hasLabel ? 'true' : 'false';
      label.textContent = hasLabel ? next.label : '';
      dot.dataset.mode = next.mode;
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      show();
      ensureFrame();
    };

    const onPointerOver = (event: PointerEvent) => {
      const raw = event.target;
      if (!(raw instanceof Element)) {
        applyConfig(DEFAULT_CONFIG, null);
        return;
      }

      const next = getCursorConfig(raw);
      const interactive = raw.closest<HTMLElement>('[data-cursor], a, button, [role="button"], input, textarea, select');
      applyConfig(next, interactive);
      ensureFrame();
    };

    const onPointerDown = () => {
      aura.dataset.pressed = 'true';
    };

    const onPointerUp = () => {
      aura.dataset.pressed = 'false';
    };

    const onPointerLeave = () => hide();
    const onBlur = () => hide();

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('blur', onBlur);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('blur', onBlur);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <span ref={auraRef} className="cursor-aura" aria-hidden="true" data-mode="default" data-label="false" data-pressed="false">
        <span ref={labelRef} className="cursor-aura-label" />
      </span>
      <span ref={dotRef} className="cursor-dot" aria-hidden="true" data-mode="default" />
    </>
  );
};

export default CursorFollower;
