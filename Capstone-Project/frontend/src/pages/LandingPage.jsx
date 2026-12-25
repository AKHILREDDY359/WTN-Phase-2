import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FolioCoverFace, FolioPosterContent, FolioSpineFace } from '../components/FolioArtwork';
import { useAuth } from '../context/AuthContext';
import { ARCHIVE_FOLIOS, RULER_LABELS } from '../data/archiveFolios';

const N = ARCHIVE_FOLIOS.length; // 12
const COPIES = 3;
const TOTAL = N * COPIES; // 36
const INITIAL_INDEX = 5; // Appointment Desk

const INK_CIRCLES = [
  [150, 330, 0],
  [340, 600, 120],
  [250, 120, 220],
  [90, 760, 300],
  [400, 250, 360],
  [260, 860, 420],
  [230, 470, 180],
];

function smoothstep(t) {
  return t * t * (3 - 2 * t);
}

function mod(n, m) {
  return ((n % m) + m) % m;
}

function relIndex(v, s) {
  let r = mod(v - s, TOTAL);
  if (r >= TOTAL / 2) r -= TOTAL;
  return r;
}

export function LandingPage() {
  const navigate = useNavigate();
  const { isAuthenticated, loginAsDemo } = useAuth();

  const [activeIdx, setActiveIdx] = useState(INITIAL_INDEX);
  const [menuOpen, setMenuOpen] = useState(false);
  const [detailFolio, setDetailFolio] = useState(null);
  const [finePointer, setFinePointer] = useState(false);

  const probeRef = useRef(null);
  const tapeRefs = useRef([]);
  const spineFaceRefs = useRef([]);
  const coverFaceRefs = useRef([]);
  const playRingRef = useRef(null);
  const timelineDotRef = useRef(null);
  const cursorRef = useRef(null);

  const titleMaskRef = useRef(null);
  const subMaskRef = useRef(null);
  const yearMaskRef = useRef(null);

  const detailRef = useRef(null);
  const detailTextRefs = useRef([]);
  const inkCircleRefs = useRef([]);

  // Mutable animation state held outside React render cycle for 60fps single rAF loop
  const stateRef = useRef({
    s: INITIAL_INDEX + N,
    T: INITIAL_INDEX + N,
    lastActive: INITIAL_INDEX,
    dragging: false,
    dragMoved: false,
    dragStartX: 0,
    dragStartT: INITIAL_INDEX + N,
    wheelTimer: null,
    mx: -200,
    my: -200,
    cx: -200,
    cy: -200,
    tiltX: 0,
    tiltY: 0,
    dotPos: INITIAL_INDEX + 1,
    hoveredV: -1,
    lifts: new Float32Array(TOTAL),
    detailOpen: false,
    menuOpen: false,
    cursorMode: '',
  });

  const metricsRef = useRef({
    W: 1200,
    H_win: 800,
    H: 380,
    ws: 64,
    d: 200,
    gap: 13,
    U: 494,
    P: 1400,
    shelfCenterY: 336,
    XS: [],
  });

  // Check pointer capability
  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Keep refs in sync with React overlays
  useEffect(() => {
    stateRef.current.detailOpen = Boolean(detailFolio);
  }, [detailFolio]);

  useEffect(() => {
    stateRef.current.menuOpen = menuOpen;
  }, [menuOpen]);

  // Helper: mask-slide caption text swap
  const swapMaskLine = (container, text, dir, isReduced) => {
    if (!container) return;
    const oldSpans = Array.from(container.children);
    const nextSpan = document.createElement('span');
    nextSpan.textContent = text;
    nextSpan.style.display = 'block';
    nextSpan.style.willChange = 'transform';
    container.appendChild(nextSpan);

    if (isReduced) {
      oldSpans.forEach((el) => el.remove());
      return;
    }

    oldSpans.forEach((el) => {
      const currentTransform = getComputedStyle(el).transform;
      const startT = currentTransform === 'none' ? 'translateY(0%)' : currentTransform;
      const anim = el.animate(
        [
          { transform: startT },
          { transform: `translateY(${-dir * 105}%)` },
        ],
        { duration: 650, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' }
      );
      anim.onfinish = () => el.remove();
    });

    nextSpan.animate(
      [
        { transform: `translateY(${dir * 105}%)` },
        { transform: 'translateY(0%)' },
      ],
      { duration: 650, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' }
    );
  };

  // Seed initial caption spans once
  useEffect(() => {
    const folio = ARCHIVE_FOLIOS[INITIAL_INDEX];
    const seed = (el, txt) => {
      if (!el) return;
      el.innerHTML = '';
      const span = document.createElement('span');
      span.textContent = txt;
      span.style.display = 'block';
      el.appendChild(span);
    };
    seed(titleMaskRef.current, folio.title);
    seed(subMaskRef.current, folio.subtitle);
    seed(yearMaskRef.current, `${folio.code} — ${folio.tag}`);
  }, []);

  // Recompute arc metrics
  const measure = () => {
    const W = window.innerWidth;
    const H_win = window.innerHeight;
    const isPhone = W <= 767;
    const probeH = probeRef.current ? probeRef.current.getBoundingClientRect().height : 360;
    const H = Math.max(180, probeH);
    const ws = (H * 142) / 840;
    const d = (H * 474) / 900;
    const gap = H * 0.018;
    const U = isPhone ? H * 1.15 : H * 1.45;
    const P = 1400;
    const shelfCenterY = H_win * (isPhone ? 0.43 : 0.42);

    // Precompute screen-space x integral in 2px steps
    const steps = Math.ceil((3 * U) / 2);
    const XS = new Array(steps + 1);
    let acc = 0;
    for (let i = 0; i <= steps; i++) {
      XS[i] = acc;
      const u = i * 2;
      acc += 2 / (1 + Math.pow(u / U, 1.6));
    }

    metricsRef.current = { W, H_win, H, ws, d, gap, U, P, shelfCenterY, XS };

    // Apply face widths & transforms once per resize
    for (let v = 0; v < TOTAL; v++) {
      const sp = spineFaceRefs.current[v];
      const cv = coverFaceRefs.current[v];
      if (sp) {
        sp.style.width = `${ws}px`;
        sp.style.left = `${-ws / 2}px`;
        sp.style.transform = `translateZ(${d / 2}px)`;
      }
      if (cv) {
        cv.style.width = `${d}px`;
        cv.style.left = `${-d / 2}px`;
        cv.style.transform = `rotateY(90deg) translateZ(${ws / 2}px)`;
      }
    }

    if (playRingRef.current) {
      playRingRef.current.style.left = `${W / 2 - d / 2 - 22}px`;
      playRingRef.current.style.top = `${shelfCenterY + H / 2 - 28}px`;
    }
  };

  // Single requestAnimationFrame loop driving shelf physics, shading, dot, tilt, cursor
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    measure();
    window.addEventListener('resize', measure);

    const onPointerMove = (e) => {
      stateRef.current.mx = e.clientX;
      stateRef.current.my = e.clientY;
      const target = e.target;
      if (target.closest('button, a, .timeline-hit')) {
        stateRef.current.cursorMode = 'btn';
      } else {
        stateRef.current.cursorMode = '';
      }
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const xsc = (u, XS) => {
      const idx = Math.min(XS.length - 1, Math.floor(Math.abs(u) / 2));
      return Math.sign(u) * (XS[idx] || 0);
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const st = stateRef.current;
      const m = metricsRef.current;

      // Spring s toward T
      const kSpring = reduced ? 1 : 1 - Math.exp(-(st.dragging ? 18 : 5.2) * dt);
      st.s += (st.T - st.s) * kSpring;

      // Keep s bounded around middle loops
      if (st.s > 4 * N) {
        st.s -= 3 * N;
        st.T -= 3 * N;
      } else if (st.s < -2 * N) {
        st.s += 3 * N;
        st.T += 3 * N;
      }

      const settled = Math.abs(st.T - st.s) < 0.3;
      const onCover =
        !st.detailOpen &&
        !st.menuOpen &&
        settled &&
        Math.abs(st.mx - m.W / 2) <= 0.55 * m.d &&
        Math.abs(st.my - m.shelfCenterY) <= 0.55 * m.H;

      // Cover 3D tilt toward cursor
      const targetTiltY = onCover
        ? ((st.mx - m.W / 2) / (0.55 * m.d)) * 8
        : ((st.mx - m.W / 2) / Math.max(1, m.W)) * 4;
      const targetTiltX = onCover ? -((st.my - m.shelfCenterY) / (m.H / 2)) * 5 : 0;
      const kTilt = reduced ? 1 : 1 - Math.exp(-7 * dt);
      st.tiltY += (targetTiltY - st.tiltY) * kTilt;
      st.tiltX += (targetTiltX - st.tiltX) * kTilt;

      // Update active film caption via mask slide
      const curActive = mod(Math.round(st.s), N);
      if (curActive !== st.lastActive) {
        const dir = st.T >= st.s ? 1 : -1;
        st.lastActive = curActive;
        setActiveIdx(curActive);
        const f = ARCHIVE_FOLIOS[curActive];
        swapMaskLine(titleMaskRef.current, f.title, dir, reduced);
        swapMaskLine(subMaskRef.current, f.subtitle, dir, reduced);
        swapMaskLine(yearMaskRef.current, `${f.code} — ${f.tag}`, dir, reduced);
      }

      // Position all 36 virtual tapes along the receding curved bowl
      const kLift = reduced ? 1 : 1 - Math.exp(-12 * dt);
      for (let v = 0; v < TOTAL; v++) {
        const el = tapeRefs.current[v];
        if (!el) continue;

        const r = relIndex(v, st.s);
        const absR = Math.abs(r);
        const o = smoothstep(Math.max(0, 1 - absR));
        const B = absR < 1 ? (r + Math.sin(Math.PI * r) / Math.PI) / 2 : Math.sign(r) * 0.5;
        const u = r * (m.ws + m.gap) + (m.d - m.ws + 1.4 * m.gap) * B;

        if (Math.abs(u) > m.U * 2.45) {
          el.style.display = 'none';
          continue;
        }
        el.style.display = 'block';

        const isHovered = !st.detailOpen && !st.menuOpen && st.hoveredV === v && absR > 0.5;
        st.lifts[v] += ((isHovered ? 1 : 0) - st.lifts[v]) * kLift;
        const lift = st.lifts[v];

        const sc = 1 / (1 + Math.pow(Math.abs(u) / m.U, 1.6));
        const k = 1 / sc;
        const z = m.P * (1 - k) + o * m.H * 0.1;
        const x = xsc(u, m.XS) * k;
        const y = (m.H * 0.5 * (1 - sc) * 0.42 + o * m.H * 0.012 - lift * m.H * 0.05) * k;

        const rotY = Math.sign(u) * Math.min(1, Math.abs(u) / m.U) * 26 * (1 - o) - 90 * o + st.tiltY * o;
        const rotX = st.tiltX * o;

        el.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        el.style.zIndex = String(Math.round(3000 + z));

        const sp = spineFaceRefs.current[v];
        const cv = coverFaceRefs.current[v];
        if (sp) {
          sp.style.setProperty('--shade', String(Math.min(0.6, o * 0.55 + (1 - sc) * 0.32)));
          sp.style.visibility = o > 0.96 ? 'hidden' : 'visible';
        }
        if (cv) {
          cv.style.setProperty('--shade', String((1 - o) * 0.82));
          // Keep cover faces hidden on receding spines so left-side spines stay crisp & symmetric
          cv.style.visibility = o > 0.02 ? 'visible' : 'hidden';
        }
      }

      // Play ring scale
      if (playRingRef.current) {
        const ringScale = st.detailOpen || st.menuOpen ? 0 : smoothstep(Math.max(0, 1 - Math.abs(st.T - st.s) * 3));
        playRingRef.current.style.transform = `scale(${ringScale})`;
      }

      // Timeline dot glide (interpolating folio index 1..12)
      const fIdx = mod(Math.floor(st.s), N);
      const frac = st.s - Math.floor(st.s);
      const posA = fIdx + 1;
      const posB = mod(fIdx + 1, N) + 1;
      let targetDot = posA + (posB - posA) * frac;
      if (Math.abs(posB - posA) > 6) {
        targetDot = frac < 0.5 ? posA : posB;
      }
      if (Math.abs(targetDot - st.dotPos) > 4 || reduced) {
        st.dotPos = targetDot;
      } else {
        st.dotPos += (targetDot - st.dotPos) * (1 - Math.exp(-14 * dt));
      }
      if (timelineDotRef.current) {
        const pct = ((st.dotPos - 1) / (N - 1)) * 100;
        timelineDotRef.current.style.left = `${pct}%`;
      }

      // Custom cobalt cursor smoothing
      if (cursorRef.current) {
        const kCur = reduced ? 1 : 1 - Math.exp(-16 * dt);
        st.cx += (st.mx - st.cx) * kCur;
        st.cy += (st.my - st.cy) * kCur;
        cursorRef.current.style.transform = `translate3d(${st.cx}px, ${st.cy}px, 0)`;

        let mode = st.cursorMode;
        if (!mode) {
          if (onCover) mode = 'open';
          else if (st.hoveredV >= 0) mode = 'spine';
        }
        cursorRef.current.className = `arc-cursor ${mode}`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', measure);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e) => {
      if (menuOpen) {
        if (e.key === 'Escape') setMenuOpen(false);
        return;
      }
      if (detailFolio) {
        if (e.key === 'Escape') closeDetail();
        return;
      }
      if (e.key === 'ArrowLeft') {
        stateRef.current.T = Math.round(stateRef.current.T) - 1;
      } else if (e.key === 'ArrowRight') {
        stateRef.current.T = Math.round(stateRef.current.T) + 1;
      } else if (e.key === 'Enter') {
        const idx = mod(Math.round(stateRef.current.s), N);
        openDetail(idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Open detail sheet with clip-path growth + ink-blot poster reveal
  const openDetail = (idx) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const folio = ARCHIVE_FOLIOS[idx];
    const st = stateRef.current;

    // Snap shelf slightly if close
    st.T = Math.round(st.s);
    const activeV = tapeRefs.current.findIndex((_, v) => Math.abs(relIndex(v, st.s)) < 0.5);
    const coverEl = activeV >= 0 ? coverFaceRefs.current[activeV] : null;
    const rect = coverEl ? coverEl.getBoundingClientRect() : null;

    setDetailFolio(folio);

    requestAnimationFrame(() => {
      const sheet = detailRef.current;
      if (!sheet) return;

      const W = window.innerWidth;
      const H = window.innerHeight;
      const fromClip = rect
        ? `inset(${Math.max(0, rect.top)}px ${Math.max(0, W - rect.right)}px ${Math.max(0, H - rect.bottom)}px ${Math.max(0, rect.left)}px round 3px)`
        : 'inset(20% 35% 20% 35% round 3px)';

      sheet.getAnimations().forEach((a) => a.cancel());
      sheet.animate(
        [{ clipPath: fromClip }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }],
        {
          duration: reduced ? 1 : 1050,
          easing: 'cubic-bezier(.76,0,.18,1)',
          fill: 'both',
        }
      );

      // Mask-slide text lines
      detailTextRefs.current.forEach((el, i) => {
        if (!el) return;
        el.getAnimations().forEach((a) => a.cancel());
        el.animate(
          [{ transform: 'translateY(110%)' }, { transform: 'translateY(0%)' }],
          {
            duration: reduced ? 1 : 900,
            delay: reduced ? 0 : 620 + i * 75,
            easing: 'cubic-bezier(.2,.8,.2,1)',
            fill: 'both',
          }
        );
      });

      // Ink-blot circle mask reveal
      inkCircleRefs.current.forEach((circle, i) => {
        if (!circle) return;
        circle.getAnimations().forEach((a) => a.cancel());
        const [, , delay] = INK_CIRCLES[i];
        circle.setAttribute('r', reduced ? '720' : '0');
        const anim = circle.animate([{ r: '0px' }, { r: '720px' }], {
          duration: reduced ? 1 : 1250,
          delay: reduced ? 0 : 520 + delay,
          easing: 'cubic-bezier(.22,1,.36,1)',
          fill: 'both',
        });
        anim.onfinish = () => circle.setAttribute('r', '720');
      });
    });
  };

  const closeDetail = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sheet = detailRef.current;
    if (!sheet) {
      setDetailFolio(null);
      return;
    }

    const st = stateRef.current;
    const activeV = tapeRefs.current.findIndex((_, v) => Math.abs(relIndex(v, st.s)) < 0.5);
    const coverEl = activeV >= 0 ? coverFaceRefs.current[activeV] : null;
    const rect = coverEl ? coverEl.getBoundingClientRect() : null;
    const W = window.innerWidth;
    const H = window.innerHeight;
    const toClip = rect
      ? `inset(${Math.max(0, rect.top)}px ${Math.max(0, W - rect.right)}px ${Math.max(0, H - rect.bottom)}px ${Math.max(0, rect.left)}px round 3px)`
      : 'inset(20% 35% 20% 35% round 3px)';

    sheet.getAnimations().forEach((a) => a.cancel());
    const anim = sheet.animate(
      [{ clipPath: 'inset(0px 0px 0px 0px round 0px)' }, { clipPath: toClip }],
      {
        duration: reduced ? 1 : 850,
        easing: 'cubic-bezier(.76,0,.18,1)',
        fill: 'both',
      }
    );
    anim.onfinish = () => {
      sheet.getAnimations().forEach((a) => a.cancel());
      setDetailFolio(null);
    };
  };

  // Drag / wheel handlers on the shelf
  const onShelfPointerDown = (e) => {
    if (detailFolio || menuOpen) return;
    stateRef.current.dragging = true;
    stateRef.current.dragMoved = false;
    stateRef.current.dragStartX = e.clientX;
    stateRef.current.dragStartT = stateRef.current.T;
  };

  const onShelfPointerMove = (e) => {
    if (!stateRef.current.dragging) return;
    const dx = e.clientX - stateRef.current.dragStartX;
    if (Math.abs(dx) > 5) stateRef.current.dragMoved = true;
    const step = metricsRef.current.ws + metricsRef.current.gap;
    stateRef.current.T = stateRef.current.dragStartT - dx / Math.max(20, step);
  };

  const onShelfPointerUp = () => {
    if (!stateRef.current.dragging) return;
    stateRef.current.dragging = false;
    if (stateRef.current.dragMoved) {
      stateRef.current.T = Math.round(stateRef.current.T);
    }
  };

  const onShelfWheel = (e) => {
    if (detailFolio || menuOpen) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const step = metricsRef.current.ws + metricsRef.current.gap;
    stateRef.current.T += (delta / Math.max(20, step)) * 0.45;
    clearTimeout(stateRef.current.wheelTimer);
    stateRef.current.wheelTimer = setTimeout(() => {
      stateRef.current.T = Math.round(stateRef.current.T);
    }, 160);
  };

  const onTapeClick = (v) => {
    if (stateRef.current.dragMoved) {
      stateRef.current.dragMoved = false;
      return;
    }
    const r = relIndex(v, stateRef.current.s);
    if (Math.abs(r) < 0.5 && Math.abs(stateRef.current.T - stateRef.current.s) < 0.3) {
      openDetail(mod(v, N));
    } else {
      stateRef.current.T = Math.round(stateRef.current.T + r);
    }
  };

  const onTimelineClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const targetIdx = Math.round(frac * (N - 1));
    const curMod = mod(Math.round(stateRef.current.T), N);
    let diff = targetIdx - curMod;
    if (diff > N / 2) diff -= N;
    if (diff < -N / 2) diff += N;
    stateRef.current.T = Math.round(stateRef.current.T) + diff;
  };

  const enterModule = (route, roleHint) => {
    if (!isAuthenticated) {
      loginAsDemo(roleHint || 'PATIENT');
    }
    navigate(route);
  };

  return (
    <div
      className={`archive-hero-lock ${finePointer && !detailFolio && !menuOpen ? 'has-custom-cursor' : ''}`}
      onWheel={onShelfWheel}
      onPointerMove={onShelfPointerMove}
      onPointerUp={onShelfPointerUp}
      onPointerLeave={onShelfPointerUp}
    >
      {/* Hidden probe to measure --H accurately */}
      <div ref={probeRef} style={{ height: 'var(--H)', position: 'fixed', visibility: 'hidden', pointerEvents: 'none' }} />

      {/* Paper grain texture overlay */}
      <div className="paper-grain" />

      {/* Giant vertical halftone watermark columns */}
      <div className="halftone-col" style={{ left: '2.4vw', top: '12vh' }}>
        CARE
      </div>
      <div className="halftone-col" style={{ right: '2.4vw', top: '8vh' }}>
        CLINIC
      </div>

      {/* Top Bar */}
      <header className="fixed inset-x-0 top-0 z-30 flex h-[60px] items-center justify-between px-4 text-cobalt md:h-[76px] md:px-9">
        <div className="flex items-center gap-4">
          <Link to="/" className="lbl text-cobalt hover:opacity-75">
            MEDCORE
          </Link>
          <span className="h-px w-[22px] bg-cobalt md:w-[40px]" />
          <span className="lbl text-cobalt">CLINICAL ARCHIVE</span>
        </div>

        <div className="flex items-center gap-[34px]">
          <nav className="hidden items-center gap-[34px] md:flex">
            <button type="button" onClick={() => enterModule('/dashboard', 'PATIENT')} className="lbl text-cobalt hover:opacity-70">
              CONSOLE
            </button>
            <button type="button" onClick={() => enterModule('/dashboard/doctors', 'PATIENT')} className="lbl text-cobalt hover:opacity-70">
              DOCTORS
            </button>
            <Link to="/login" className="lbl text-cobalt hover:opacity-70">
              SIGN IN
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-3 w-[26px] flex-col justify-between"
          >
            <span className="block h-[1.5px] w-full bg-cobalt" />
            <span className="block h-[1.5px] w-full bg-cobalt" />
          </button>
        </div>
      </header>

      {/* Floor Shadow */}
      <div className="archive-floor-shadow" />

      {/* Curved 3D Archive Shelf */}
      <section
        className="shelf-viewport"
        onPointerDown={onShelfPointerDown}
        aria-label="Interactive hospital clinical archive shelf"
      >
        <div className="shelf-stage">
          {Array.from({ length: TOTAL }, (_, v) => {
            const folio = ARCHIVE_FOLIOS[v % N];
            return (
              <div
                key={v}
                ref={(el) => (tapeRefs.current[v] = el)}
                className="tape-box"
                onClick={() => onTapeClick(v)}
                onPointerEnter={() => {
                  stateRef.current.hoveredV = v;
                }}
                onPointerLeave={() => {
                  if (stateRef.current.hoveredV === v) stateRef.current.hoveredV = -1;
                }}
              >
                <div ref={(el) => (spineFaceRefs.current[v] = el)} className="tape-face sp">
                  <FolioSpineFace folio={folio} />
                </div>
                <div ref={(el) => (coverFaceRefs.current[v] = el)} className="tape-face cv">
                  <FolioCoverFace folio={folio} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Floating cobalt open ring anchored to center cover bottom-left */}
      <button
        ref={playRingRef}
        type="button"
        onClick={() => openDetail(activeIdx)}
        aria-label="Open active module folio"
        className="fixed z-20 flex h-[42px] w-[42px] items-center justify-center rounded-full border border-cobalt"
        style={{
          backgroundColor: 'rgba(236, 232, 224, 0.82)',
          transformOrigin: 'center center',
        }}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="#1F3FB0">
          <path d="M2 1.2L10.4 6 2 10.8V1.2z" />
        </svg>
      </button>

      {/* Caption under the center cover */}
      <div
        className="fixed left-1/2 z-20 grid -translate-x-1/2 justify-items-center gap-[10px] text-center"
        style={{ top: 'calc(var(--cy) + var(--H) / 2 + 4.2vh)', width: 'min(80vw, 640px)' }}
      >
        <div
          ref={titleMaskRef}
          className="mask-line w-full font-semibold tracking-[-0.015em] text-cobalt"
          style={{ fontSize: 'clamp(27px, 3.4vw, 46px)', lineHeight: 1.08 }}
        />
        <div
          ref={subMaskRef}
          className="mask-line lbl text-cobalt"
          style={{ fontSize: '9.5px', letterSpacing: '0.24em' }}
        />
        <span className="block h-px w-[18px] bg-cobalt" />
        <div
          ref={yearMaskRef}
          className="mask-line font-medium text-ink"
          style={{ fontSize: '10.5px', letterSpacing: '0.08em' }}
        />
      </div>

      {/* Left / Right Arrows flanking the caption title */}
      <button
        type="button"
        aria-label="Previous module"
        onClick={() => {
          stateRef.current.T = Math.round(stateRef.current.T) - 1;
        }}
        className="fixed z-20 flex h-[44px] w-[44px] items-center justify-center text-cobalt transition hover:scale-110 max-md:bottom-[118px] max-md:left-4 md:left-[calc(50%-min(19vw,250px))] md:top-[calc(var(--cy)+var(--H)/2+4.2vh+2px)] md:-translate-x-1/2"
      >
        <svg width="24" height="12" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M6 1L1 6l5 5M1 6h23" />
        </svg>
      </button>

      <button
        type="button"
        aria-label="Next module"
        onClick={() => {
          stateRef.current.T = Math.round(stateRef.current.T) + 1;
        }}
        className="fixed z-20 flex h-[44px] w-[44px] items-center justify-center text-cobalt transition hover:scale-110 max-md:bottom-[118px] max-md:right-4 md:left-[calc(50%+min(19vw,250px))] md:top-[calc(var(--cy)+var(--H)/2+4.2vh+2px)] md:-translate-x-1/2"
      >
        <svg width="24" height="12" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M18 1l5 5-5 5M23 6H0" />
        </svg>
      </button>

      {/* Bottom Timeline Ruler (01 -> 12 Folios) */}
      <div className="timeline-hit fixed bottom-[54px] left-4 right-4 z-20 h-[40px] md:bottom-[64px] md:left-9 md:right-9">
        <div
          className="relative h-full w-full cursor-pointer"
          onClick={onTimelineClick}
        >
          {/* Base cobalt rule */}
          <div className="absolute inset-x-0 top-[12px] h-px bg-cobalt opacity-75" />

          {/* Ticks */}
          {Array.from({ length: 34 }, (_, i) => {
            const pct = (i / 33) * 100;
            const isMajor = i % 3 === 0;
            return (
              <span
                key={i}
                className="absolute top-[12px] w-px bg-cobalt"
                style={{
                  left: `${pct}%`,
                  height: isMajor ? '13px' : '7px',
                  opacity: isMajor ? 0.75 : 0.4,
                }}
              />
            );
          })}

          {/* Major labels */}
          {RULER_LABELS.map(({ pos, label }, idx) => {
            const pct = ((pos - 1) / (N - 1)) * 100;
            const align =
              idx === 0 ? 'translate-x-0' : idx === RULER_LABELS.length - 1 ? '-translate-x-full' : '-translate-x-1/2';
            return (
              <span
                key={label}
                className={`absolute top-[29px] whitespace-nowrap font-sans font-medium text-cobalt ${align} ${
                  idx % 2 === 1 ? 'hidden md:inline' : ''
                }`}
                style={{ left: `${pct}%`, fontSize: '9.5px', letterSpacing: '0.08em' }}
              >
                {label}
              </span>
            );
          })}

          {/* Gliding cobalt dot */}
          <span
            ref={timelineDotRef}
            className="absolute top-[8px] h-[9px] w-[9px] -translate-x-1/2 rounded-full bg-cobalt"
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="fixed bottom-[24px] left-4 right-4 z-20 flex items-center justify-between text-cobalt md:left-9 md:right-9">
        <span className="lbl text-[9.5px] md:text-[10.5px]">© MEDCORE HOSPITAL ARCHIVE · WTN PHASE 2</span>
        <div className="flex items-center gap-2 lbl text-[9.5px] md:text-[10.5px]">
          <Link to="/login" className="hover:opacity-70">LOGIN</Link>
          <span>/</span>
          <Link to="/register" className="hover:opacity-70">REGISTER</Link>
          <span className="hidden sm:inline">/</span>
          <button
            type="button"
            onClick={() => enterModule('/dashboard', 'PATIENT')}
            className="hidden hover:opacity-70 sm:inline"
          >
            CONSOLE
          </button>
        </div>
      </footer>

      {/* Custom 58px Cobalt Cursor (desktop only) */}
      <div ref={cursorRef} className="arc-cursor">
        <div className="arc-cursor-ring" />
        <div className="arc-cursor-dot" />
        <div className="arc-cursor-label">
          OPEN
          <br />
          FOLIO
        </div>
      </div>

      {/* Full-Screen Detail Sheet (clip-path grows out of center cover + SVG ink-blot reveal) */}
      {detailFolio && (
        <div ref={detailRef} className="detail-sheet">
          {/* Top bar inside sheet */}
          <button
            type="button"
            onClick={closeDetail}
            className="box-lbl lbl fixed left-5 top-5 z-20 text-ink md:left-9 md:top-7"
          >
            CLOSE / ESC
          </button>

          <div className="fixed right-5 top-6 z-20 hidden items-center gap-4 text-cobalt md:right-9 md:top-8 md:flex">
            <span className="lbl">MEDCORE</span>
            <span className="h-px w-[40px] bg-cobalt" />
            <span className="lbl">CLINICAL ARCHIVE</span>
          </div>

          <div className="grid min-h-screen items-center gap-10 px-6 pb-14 pt-24 md:grid-cols-2 md:gap-[4vw] md:px-[7vw] md:pr-[6vw] md:pt-[110px]">
            {/* Left column */}
            <div className="order-2 flex max-w-[520px] flex-col gap-[18px] md:order-1">
              <div className="mask-line">
                <span
                  ref={(el) => (detailTextRefs.current[0] = el)}
                  className="lbl block text-cobalt"
                >
                  {detailFolio.subtitle}
                </span>
              </div>

              <div className="mask-line">
                <h1
                  ref={(el) => (detailTextRefs.current[1] = el)}
                  className="font-semibold leading-[0.98] tracking-[-0.03em] text-cobalt"
                  style={{ fontSize: 'clamp(42px, 5.2vw, 76px)' }}
                >
                  {detailFolio.title}
                </h1>
              </div>

              <div className="mask-line">
                <p
                  ref={(el) => (detailTextRefs.current[2] = el)}
                  className="lbl text-muted"
                  style={{ fontSize: '10px' }}
                >
                  {detailFolio.meta}
                </p>
              </div>

              <div className="mask-line">
                <p
                  ref={(el) => (detailTextRefs.current[3] = el)}
                  className="max-w-[42ch] font-serif text-[17.5px] leading-[1.52] text-ink"
                >
                  {detailFolio.synopsis}
                </p>
              </div>

              <div className="mask-line">
                <p
                  ref={(el) => (detailTextRefs.current[4] = el)}
                  className="font-serif text-[14.5px] italic text-muted"
                >
                  {detailFolio.credit}
                </p>
              </div>

              <div className="mask-line pt-2">
                <div ref={(el) => (detailTextRefs.current[5] = el)} className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => enterModule(detailFolio.route, detailFolio.requiresAuthRole || 'PATIENT')}
                    className="cobalt-outline-btn h-[44px] px-6"
                  >
                    {detailFolio.actionLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => enterModule('/dashboard', 'ADMIN')}
                    className="ink-btn h-[44px] px-5"
                  >
                    ADMIN CONSOLE
                  </button>
                </div>
              </div>
            </div>

            {/* Right column: SVG poster revealed by 7 ragged ink-blot circles */}
            <div className="order-1 flex justify-center md:order-2 md:justify-end">
              <svg
                viewBox="0 0 474 900"
                className="w-auto shadow-[0_32px_60px_-28px_rgba(20,16,10,0.42)]"
                style={{ height: 'min(100%, 78vh)', maxHeight: '78vh' }}
              >
                <defs>
                  <filter id="ink-bleed" x="-25%" y="-25%" width="150%" height="150%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="3" seed="7" result="noise" />
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="noise"
                      scale="120"
                      xChannelSelector="R"
                      yChannelSelector="G"
                    />
                  </filter>
                  <mask id="poster-ink-mask">
                    <rect width="474" height="900" fill="black" />
                    <g filter="url(#ink-bleed)">
                      {INK_CIRCLES.map(([cx, cy], i) => (
                        <circle
                          key={i}
                          ref={(el) => (inkCircleRefs.current[i] = el)}
                          cx={cx}
                          cy={cy}
                          r="0"
                          fill="white"
                        />
                      ))}
                    </g>
                  </mask>
                </defs>
                <g mask="url(#poster-ink-mask)">
                  <FolioPosterContent folio={detailFolio} />
                </g>
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Burger Navigation Sheet */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-sheet px-6 py-7 md:px-12 md:py-10">
          <div className="flex items-center justify-between border-b border-ink pb-5">
            <div className="flex items-center gap-4 text-cobalt">
              <span className="lbl">MEDCORE</span>
              <span className="h-px w-[32px] bg-cobalt" />
              <span className="lbl">INDEX</span>
            </div>
            <button type="button" onClick={() => setMenuOpen(false)} className="box-lbl lbl text-ink">
              CLOSE / ESC
            </button>
          </div>

          <div className="mx-auto grid max-w-[1100px] gap-12 py-12 md:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="lbl mb-5 text-muted">ALL HOSPITAL MODULES</p>
              <div className="divide-y divide-ink/15 border-y border-ink/15">
                {[
                  { num: '01', name: 'Console Overview', route: '/dashboard', role: 'PATIENT' },
                  { num: '02', name: 'Departments', route: '/dashboard/departments', role: 'PATIENT' },
                  { num: '03', name: 'Doctors & Availability', route: '/dashboard/doctors', role: 'PATIENT' },
                  { num: '04', name: 'Appointments', route: '/dashboard/appointments', role: 'PATIENT' },
                  { num: '05', name: 'EMR & Prescriptions', route: '/dashboard/records', role: 'PATIENT' },
                  { num: '06', name: 'Billing & Payments', route: '/dashboard/billing', role: 'PATIENT' },
                  { num: '07', name: 'Patient History', route: '/dashboard/history', role: 'PATIENT' },
                  { num: '08', name: 'Patient Directory', route: '/dashboard/patients', role: 'ADMIN' },
                ].map((item) => (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      enterModule(item.route, item.role);
                    }}
                    className="flex w-full items-center justify-between py-4 text-left transition hover:pl-2"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="lbl text-muted">{item.num}</span>
                      <span className="font-serif text-2xl text-ink hover:text-cobalt md:text-3xl">
                        {item.name}
                      </span>
                    </span>
                    <span className="lbl text-cobalt">OPEN &rarr;</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8">
              <div>
                <p className="lbl mb-4 text-muted">QUICK DEMO ACCESS</p>
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      loginAsDemo('PATIENT');
                      navigate('/dashboard');
                    }}
                    className="cobalt-btn h-11 w-full"
                  >
                    Enter as Patient (Ananya Rao)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      loginAsDemo('DOCTOR');
                      navigate('/dashboard');
                    }}
                    className="cobalt-outline-btn h-11 w-full"
                  >
                    Enter as Doctor (Dr. Kavya Menon)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      loginAsDemo('ADMIN');
                      navigate('/dashboard');
                    }}
                    className="ink-btn h-11 w-full"
                  >
                    Enter as Admin (Akhil Reddy)
                  </button>
                </div>

                <div className="mt-6 flex gap-3">
                  <Link to="/login" onClick={() => setMenuOpen(false)} className="lbl text-cobalt underline underline-offset-4">
                    Sign In Page
                  </Link>
                  <Link to="/register" onClick={() => setMenuOpen(false)} className="lbl text-ink underline underline-offset-4">
                    Patient Signup
                  </Link>
                </div>
              </div>

              <div className="border-t border-ink/20 pt-5">
                <p className="font-serif text-sm italic text-muted">
                  Wipro TalentNext Phase 2 Capstone — 7 Spring Boot Microservices, Eureka Discovery,
                  API Gateway (JWT), MySQL, Apache Kafka &amp; Resilience4J.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
