import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { FaTimes } from 'react-icons/fa';

const API_URL = 'https://github-contributions-api.jogruber.de/v4/';

// Isometric projection metrics
const ISO_W = 14.85; // horizontal pixels per grid unit (at 45° yaw)
const ISO_D = 5.66;  // vertical pixels per grid unit (at 45° yaw)
const FOOT = 0.42;   // half footprint of a bar in grid units (leaves a gap)
const SLAB_H = 3;    // height of days without contributions
const MIN_BAR = 8;
const MAX_BAR = 72;
const DAYS = 7;
const TILT_RANGE = [0.3, 1.15];
const ZOOM_RANGE = [0.45, 3];
const DEFAULT_VIEW = { yaw: 0.94, tilt: 0.5, userZoom: 1, panX: 0, panY: 0 };
const EDGE_PAD = 8;     // px bleed margin on sides/top
const BOTTOM_PAD = 16;  // small breathing room between labels and canvas edge
const MIN_CANVAS_H = 300;
const MAX_CANVAS_H = 640;
const VIEW_FIELDS = ['yaw', 'tilt', 'userZoom', 'panX', 'panY'];
const VIEW_LERP = 0.16; // per-frame damping factor — smooths every camera move

const hex2rgb = (hex) => {
  const c = hex.replace('#', '');
  return [
    parseInt(c.slice(0, 2), 16),
    parseInt(c.slice(2, 4), 16),
    parseInt(c.slice(4, 6), 16),
  ];
};

const shade = (hex, factor) =>
  '#' +
  hex2rgb(hex)
    .map(v => Math.max(0, Math.min(255, Math.round(v * factor))).toString(16).padStart(2, '0'))
    .join('');

const localeOf = (language) => (language === 'es' ? 'es-ES' : 'en-US');

const clamp = (v, [lo, hi]) => Math.max(lo, Math.min(hi, v));

const normAngle = (a) => {
  while (a > Math.PI) a -= 2 * Math.PI;
  while (a < -Math.PI) a += 2 * Math.PI;
  return a;
};

export default function ContributionWall3D({ username, colors, muted, visible }) {
  const { t, language } = useI18n();
  const [days, setDays] = useState(null);
  const [total, setTotal] = useState(0);
  const [failed, setFailed] = useState(false);
  const [events, setEvents] = useState({ status: 'idle', map: {}, minDay: null });
  const [commitData, setCommitData] = useState({}); // {dateKey: {status, commits}}
  const [selected, setSelected] = useState(null); // cube object
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const tipRef = useRef(null);

  const viewRef = useRef({ ...DEFAULT_VIEW, panX: 0, panY: 0 });
  const targetRef = useRef({ ...DEFAULT_VIEW, panX: 0, panY: 0 });
  const refs = useRef({}); // shared mutable state for the render loop
  const markRef = useRef(null); // schedules a repaint

  // ---- Contribution data ----
  useEffect(() => {
    const ctrl = new AbortController();
    queueMicrotask(() => {
      setDays(null);
      setFailed(false);
    });

    fetch(`${API_URL}${username}?y=last`, { signal: ctrl.signal })
      .then(res => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then(data => {
        const list = data.contributions ?? [];
        setDays(list);
        setTotal(data.total?.lastYear ?? list.reduce((sum, d) => sum + d.count, 0));
      })
      .catch(err => {
        if (err.name !== 'AbortError') setFailed(true);
      });

    return () => ctrl.abort();
  }, [username]);

  // ---- Public events (recent ~90 days, public repos only) for day details.
  // Lazy: fetched only on the first day click — 3 requests/visit otherwise
  // would burn through the 60 req/h unauthenticated limit. Cached 1h.
  const eventsRequested = useRef(false);
  useEffect(() => {
    if (!selected || eventsRequested.current) return;
    eventsRequested.current = true;

    let alive = true;
    const CK = `gh_events_${username}`;
    try {
      const cached = JSON.parse(localStorage.getItem(CK) || 'null');
      if (cached && Date.now() - cached.ts < 3600e3) {
        queueMicrotask(() =>
          setEvents({ status: 'done', map: cached.map, minDay: cached.minDay })
        );
        return () => { alive = false; };
      }
    } catch { /* corrupt cache — refetch */ }

    (async () => {
      const map = {};
      try {
        for (let page = 1; page <= 3; page++) {
          const res = await fetch(
            `https://api.github.com/users/${username}/events/public?per_page=100&page=${page}`
          );
          if (!res.ok) break;
          const list = await res.json();
          if (!Array.isArray(list) || list.length === 0) break;

          for (const ev of list) {
            const key = ev.created_at?.slice(0, 10);
            if (!key) continue;
            const e = (map[key] ||= {
              prs: [],
              issues: [],
              other: 0,
              nonContrib: 0,
            });
            const full = ev.repo?.name;
            const repo = full?.split('/')[1] ?? full;

            switch (ev.type) {
              case 'PullRequestEvent':
                e.prs.push({
                  repo,
                  action: ev.payload?.action,
                  title: ev.payload?.pull_request?.title,
                });
                break;
              case 'IssuesEvent':
                e.issues.push({
                  repo,
                  action: ev.payload?.action,
                  title: ev.payload?.issue?.title,
                });
                break;
              case 'PullRequestReviewEvent':
                e.other++;
                break;
              // Event types that do not count as contributions on the graph
              // (stars, deletes, creates, comments, forks, releases, wiki…)
              default:
                e.nonContrib++;
            }
          }
          if (list.length < 100) break;
        }
      } catch {
        /* rate-limited or offline — the panel still shows the daily count */
      }
      if (alive) {
        const keys = Object.keys(map).sort();
        // minDay = bottom of the contiguous coverage window (pages come newest-first)
        const minDay = keys[0] ?? null;
        try {
          localStorage.setItem(CK, JSON.stringify({ ts: Date.now(), map, minDay }));
        } catch { /* quota */ }
        setEvents({ status: 'done', map, minDay });
      }
    })();
    return () => {
      alive = false;
    };
  }, [selected, username]);

  // Lazily search real public commits for the selected day. The Search API
  // indexes pushes much faster than the events feed and preserves each
  // commit's local date (with its stored UTC offset), which is exactly how
  // the contribution graph buckets days.
  const fetchedDays = useRef(new Set());
  useEffect(() => {
    if (!selected || !days?.length) return;
    const key = selected.key;
    if (fetchedDays.current.has(key)) return;
    fetchedDays.current.add(key);

    let alive = true;
    const CK = `gh_c_${username}_${key}`;
    try {
      const cached = JSON.parse(localStorage.getItem(CK) || 'null');
      if (cached && Date.now() - cached.ts < 864e5) {
        queueMicrotask(() =>
          setCommitData(d => ({ ...d, [key]: { status: 'done', commits: cached.commits } }))
        );
        return () => { alive = false; };
      }
    } catch { /* corrupt cache — refetch */ }

    queueMicrotask(() =>
      setCommitData(d => ({ ...d, [key]: { status: 'loading', commits: [] } }))
    );

    const t0 = Date.parse(`${key}T00:00:00Z`);
    const fmt = t => new Date(t).toISOString().slice(0, 10);
    const range = `${fmt(t0 - 864e5)}..${fmt(t0 + 864e5)}`; // cover every UTC offset

    fetch(
      `https://api.github.com/search/commits?q=author:${username}+committer-date:${range}&per_page=100`
    )
      .then(res => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then(data => {
        if (!alive) return;
        const commits = (Array.isArray(data.items) ? data.items : [])
          .filter(c => c.commit?.committer?.date?.slice(0, 10) === key)
          .map(c => ({ repo: c.repository?.name }));
        try {
          localStorage.setItem(CK, JSON.stringify({ ts: Date.now(), commits }));
        } catch { /* quota */ }
        setCommitData(d => ({ ...d, [key]: { status: 'done', commits } }));
      })
      .catch(() => {
        fetchedDays.current.delete(key); // allow retry on the next click
        if (alive) setCommitData(d => ({ ...d, [key]: { status: 'error', commits: [] } }));
      });

    return () => {
      alive = false;
    };
  }, [selected, days, username]);

  const model = useMemo(() => {
    if (!days?.length) return null;

    const locale = localeOf(language);
    const padStart = new Date(`${days[0].date}T00:00:00`).getDay();
    const weeks = Math.ceil((padStart + days.length) / DAYS);
    const maxCount = Math.max(1, ...days.map(d => d.count));

    const cubes = [];
    const months = [];
    let lastMonth = -1;

    days.forEach((d, i) => {
      const idx = i + padStart;
      const x = Math.floor(idx / DAYS);
      const y = idx % DAYS;
      const date = new Date(`${d.date}T00:00:00`);

      cubes.push({
        key: d.date,
        x,
        y,
        h: d.count > 0 ? MIN_BAR + Math.sqrt(d.count / maxCount) * (MAX_BAR - MIN_BAR) : SLAB_H,
        count: d.count,
        level: Math.min(d.level, colors.length - 1),
        date,
      });

      if (date.getMonth() !== lastMonth) {
        lastMonth = date.getMonth();
        // If two labels would land almost on top of each other (e.g. a trailing
        // single day of the previous month), keep only the newer one
        if (months.length && x - months[months.length - 1].x < 3) months.pop();
        months.push({
          x,
          label: date.toLocaleDateString(locale, { month: 'short' }).replace('.', ''),
        });
      }
    });

    return { cubes, months, weeks };
  }, [days, colors, language]);

  // Sync render-loop state
  useEffect(() => {
    const R = refs.current;
    R.model = model;
    R.colors = colors;
    R.muted = muted;
    R.lang = language;
    markRef.current?.();
  }, [model, colors, muted, language]);

  useEffect(() => {
    refs.current.selected = selected?.key ?? null;
    markRef.current?.();
  }, [selected]);

  // Reveal animation starts when the wall is on screen and data is ready
  useEffect(() => {
    const R = refs.current;
    R.visible = visible;
    if (visible && model && R.animStart == null) {
      R.animStart = performance.now();
    }
    markRef.current?.();
  }, [visible, model]);

  // ---- Canvas render + interaction ----
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    const R = refs.current;
    const view = viewRef.current;
    const target = targetRef.current;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let raf = 0;
    const mark = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    markRef.current = mark;

    const resize = () => {
      const w = wrap.clientWidth;
      const h = 560;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      R.cssW = w;
      R.cssH = h;
      R.base = null; // refit on next draw
      R.vf = null;
      mark();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    // Projection: grid point -> screen point (rotation around the grid center)
    const proj = (gx, gy, z) => {
      const m = R.model;
      if (!R.base && m) R.base = fitBase(m, R.cssW, R.cssH);
      const b = R.base;
      if (!b) return [0, 0];
      const gcx = (m?.weeks ?? 53) / 2;
      const gcy = DAYS / 2;
      const dx = gx - gcx;
      const dy = gy - gcy;
      const cos = Math.cos(view.yaw);
      const sin = Math.sin(view.yaw);
      const rx = dx * cos - dy * sin;
      const ry = dx * sin + dy * cos;
      const f = R.vf ?? b;
      const s = f.s * view.userZoom;
      return [
        R.cssW / 2 + (rx * ISO_W - f.cx) * s + view.panX,
        b.ay + (ry * ISO_D * view.tilt - z - f.cy) * s + view.panY,
      ];
    };

    // Projection-space bounding box of the whole wall at a given yaw/tilt.
    // Uses every cube's real top corners — actual heights, not a hypothetical
    // MAX_BAR — so the box stays tight (no phantom headroom).
    const extents = (m, yaw, tilt) => {
      const gcx = m.weeks / 2;
      const gcy = DAYS / 2;
      const cs = Math.cos(yaw);
      const sn = Math.sin(yaw);
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      const push = (gx, gy, z) => {
        const rx = (gx - gcx) * cs - (gy - gcy) * sn;
        const ry = (gx - gcx) * sn + (gy - gcy) * cs;
        const px = rx * ISO_W;
        const py = ry * ISO_D * tilt - z;
        if (px < minX) minX = px;
        if (px > maxX) maxX = px;
        if (py < minY) minY = py;
        if (py > maxY) maxY = py;
      };
      for (const [gx, gy] of [
        [-1, -1], [m.weeks, -1], [m.weeks, DAYS], [-1, DAYS],
        [0, -0.9], [m.weeks, -0.9], [0, DAYS + 0.9], [m.weeks, DAYS + 0.9],
      ]) push(gx, gy, 0);
      push(gcx, gcy, -6);
      for (const c of m.cubes) {
        const f = FOOT;
        push(c.x - f, c.y - f, c.h);
        push(c.x + f, c.y - f, c.h);
        push(c.x + f, c.y + f, c.h);
        push(c.x - f, c.y + f, c.h);
      }
      return { minX, maxX, minY, maxY: maxY + 44 }; // +44 room for labels
    };

    const fitBase = (m, w, h) => {
      const e = extents(m, view.yaw, view.tilt);
      const extW = e.maxX - e.minX;
      const extH = e.maxY - e.minY;
      // Width-bound scale → the canvas takes exactly the height the wall needs
      let s = (w - 2 * EDGE_PAD) / extW;
      const targetH = Math.min(Math.max(Math.round(extH * s + EDGE_PAD + BOTTOM_PAD), MIN_CANVAS_H), MAX_CANVAS_H);
      if (targetH !== R.cssH) {
        canvas.style.height = `${targetH}px`;
        canvas.height = Math.max(1, Math.round(targetH * dpr));
        R.cssH = targetH;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); // canvas resize resets the transform
      }
      s = Math.min(s, (R.cssH - EDGE_PAD - BOTTOM_PAD) / extH);
      return {
        s,
        cx: (e.minX + e.maxX) / 2,
        cy: (e.minY + e.maxY) / 2,
        ay: (EDGE_PAD + R.cssH - BOTTOM_PAD) / 2, // center of the usable region
      };
    };

    const fillQuad = (pts, color) => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    };

    const strokeQuad = (pts, color, width) => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    };

    // Visible faces of a cube: top + the two side faces facing the camera
    const cubeFaces = (c, hh) => {
      const f = FOOT;
      const x0 = c.x - f, x1 = c.x + f, y0 = c.y - f, y1 = c.y + f;
      const A = proj(x0, y0, hh), B = proj(x1, y0, hh);
      const C = proj(x1, y1, hh), D = proj(x0, y1, hh);
      const A0 = proj(x0, y0, 0), B0 = proj(x1, y0, 0);
      const C0 = proj(x1, y1, 0), D0 = proj(x0, y1, 0);
      const xDir = Math.sin(view.yaw) >= 0 ? 1 : -1;
      const yDir = Math.cos(view.yaw) >= 0 ? 1 : -1;
      return {
        xFace: xDir > 0 ? [B, C, C0, B0] : [A, D, D0, A0],
        yFace: yDir > 0 ? [C, D, D0, C0] : [A, B, B0, A0],
        top: [A, B, C, D],
      };
    };

    const drawCube = (c, hh) => {
      const base = R.colors[c.level];
      const faces = cubeFaces(c, hh);
      fillQuad(faces.xFace, shade(base, 0.5));
      fillQuad(faces.yFace, shade(base, 0.72));
      fillQuad(faces.top, shade(base, 1.08));
      if (R.hover === c.key) {
        ctx.globalAlpha = 0.22;
        fillQuad(faces.xFace, '#ffffff');
        fillQuad(faces.yFace, '#ffffff');
        fillQuad(faces.top, '#ffffff');
        ctx.globalAlpha = 1;
      }
      if (R.selected === c.key) {
        const lw = 1.6;
        strokeQuad(faces.xFace, R.colors[3], lw);
        strokeQuad(faces.yFace, R.colors[3], lw);
        strokeQuad(faces.top, R.colors[3], lw);
      }
    };

    const inQuad = (px, py, q) => {
      let sign = 0;
      for (let i = 0; i < 4; i++) {
        const a = q[i];
        const b = q[(i + 1) % 4];
        const cr = (b[0] - a[0]) * (py - a[1]) - (b[1] - a[1]) * (px - a[0]);
        if (cr !== 0) {
          const s = cr > 0 ? 1 : -1;
          if (sign === 0) sign = s;
          else if (s !== sign) return false;
        }
      }
      return true;
    };

    const hitTest = (px, py) => {
      if (!R.visible) return null;
      const sorted = R.sorted;
      if (!sorted) return null;
      for (let i = sorted.length - 1; i >= 0; i--) {
        const c = sorted[i];
        const faces = cubeFaces(c, c.hh ?? c.h);
        if (inQuad(px, py, faces.top) || inQuad(px, py, faces.xFace) || inQuad(px, py, faces.yFace)) {
          return c;
        }
      }
      return null;
    };

    const draw = () => {
      const w = R.cssW;
      const h = R.cssH;
      if (!w || !h) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const m = R.model;
      if (!m) return;
      if (!R.base) R.base = fitBase(m, w, h);

      const now = performance.now();

      // Damped catch-up: the rendered view eases toward the interaction target
      let catching = false;
      for (const f of VIEW_FIELDS) {
        const d = f === 'yaw' ? normAngle(target[f] - view[f]) : target[f] - view[f];
        if (Math.abs(d) > 1e-4) {
          view[f] += d * VIEW_LERP;
          catching = true;
        } else {
          view[f] = target[f];
        }
      }
      R.catching = catching;

      // Refit scale+center for the live view: rotating changes the bounding
      // box, so the wall eases in/out instead of clipping at the edges
      if (!R.vf || R.vf.yaw !== view.yaw || R.vf.tilt !== view.tilt || R.vf.m !== m || R.vf.w !== R.cssW) {
        const e = extents(m, view.yaw, view.tilt);
        R.vf = {
          yaw: view.yaw, tilt: view.tilt, m, w: R.cssW,
          s: Math.min((R.cssW - 2 * EDGE_PAD) / (e.maxX - e.minX), (R.cssH - EDGE_PAD - BOTTOM_PAD) / (e.maxY - e.minY)),
          cx: (e.minX + e.maxX) / 2,
          cy: (e.minY + e.maxY) / 2,
        };
      }

      const cos = Math.cos(view.yaw);
      const sin = Math.sin(view.yaw);

      // Ground slab
      const gp = [
        proj(-1, -1, 0),
        proj(m.weeks, -1, 0),
        proj(m.weeks, DAYS, 0),
        proj(-1, DAYS, 0),
      ];
      ctx.globalAlpha = 0.08;
      fillQuad(gp, R.muted);
      ctx.globalAlpha = 0.2;
      strokeQuad(gp, R.muted, 1);
      ctx.globalAlpha = 1;

      // Painter's order by depth along the view direction
      const sorted = m.cubes
        .slice()
        .sort((a, b) => a.x * sin + a.y * cos - (b.x * sin + b.y * cos));
      R.sorted = sorted;

      let animating = false;
      if (R.visible) {
        for (const c of sorted) {
          let k = 1;
          if (R.animStart != null) {
            const p = Math.min(1, Math.max(0, (now - R.animStart - (c.x * 30 + c.y * 10)) / 550));
            k = 1 - Math.pow(1 - p, 3);
            if (p < 1) animating = true;
          }
          c.hh = c.h * k;
          drawCube(c, c.hh);
        }
      }
      R.animating = animating;

      // Month labels on the long edge facing the camera
      if (Math.abs(cos) >= 0.35) {
        const edge = cos >= 0 ? DAYS + 0.9 : -0.9;
        ctx.font = '600 11px "Space Grotesk", sans-serif';
        ctx.fillStyle = R.muted;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        for (const mo of m.months) {
          const p = proj(mo.x, edge, 0);
          const half = ctx.measureText(mo.label).width / 2;
          const lx = Math.min(Math.max(p[0], half + 2), w - half - 2);
          ctx.fillText(mo.label, lx, p[1] + 10);
        }
      }
    };

    function frame() {
      raf = 0;
      draw();
      if (R.animating || R.catching) mark();
    }

    // ---- Interaction ----
    const pointers = new Map();
    let dragMoved = 0;
    let downAt = 0;
    let panMode = false;
    let pinchPrev = null;

    const pinchInfo = () => {
      const [a, b] = [...pointers.values()];
      return {
        d: Math.hypot(a.x - b.x, a.y - b.y),
        cx: (a.x + b.x) / 2,
        cy: (a.y + b.y) / 2,
      };
    };

    const showTip = (e, c) => {
      const el = tipRef.current;
      const rect = wrap.getBoundingClientRect();
      if (!el) return;
      el.textContent = `${c.count} ${R.lang === 'es' ? 'contribuciones' : 'contributions'} · ${c.date.toLocaleDateString(localeOf(R.lang), { day: 'numeric', month: 'short', year: 'numeric' })}`;
      el.style.left = `${e.clientX - rect.left}px`;
      el.style.top = `${e.clientY - rect.top - 8}px`;
      el.style.opacity = '1';
    };
    const hideTip = () => {
      if (tipRef.current) tipRef.current.style.opacity = '0';
    };

    const onDown = e => {
      canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        dragMoved = 0;
        downAt = performance.now();
        panMode = e.shiftKey || e.button === 1;
      }
      if (pointers.size === 2) pinchPrev = pinchInfo();
      canvas.style.cursor = 'grabbing';
      hideTip();
    };

    const onMove = e => {
      const p = pointers.get(e.pointerId);
      if (p) {
        const dx = e.clientX - p.x;
        const dy = e.clientY - p.y;
        p.x = e.clientX;
        p.y = e.clientY;
        dragMoved += Math.abs(dx) + Math.abs(dy);
        if (pointers.size === 1) {
          if (panMode) {
            target.panX += dx;
            target.panY += dy;
          } else {
            target.yaw += dx * 0.007;
            target.tilt = clamp(target.tilt + dy * 0.005, TILT_RANGE);
          }
          mark();
        } else if (pointers.size === 2 && pinchPrev) {
          const cur = pinchInfo();
          target.userZoom = clamp(target.userZoom * (cur.d / pinchPrev.d), ZOOM_RANGE);
          target.panX += cur.cx - pinchPrev.cx;
          target.panY += cur.cy - pinchPrev.cy;
          pinchPrev = cur;
          mark();
        }
        return;
      }

      // Hover (no button pressed)
      const rect = canvas.getBoundingClientRect();
      const hit = hitTest(e.clientX - rect.left, e.clientY - rect.top);
      const key = hit?.key ?? null;
      if (key !== (R.hover ?? null)) {
        R.hover = key;
        canvas.style.cursor = hit ? 'pointer' : 'grab';
        mark();
      }
      if (hit) showTip(e, hit);
      else hideTip();
    };

    const onUp = e => {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinchPrev = null;
      if (pointers.size === 0) {
        canvas.style.cursor = 'grab';
        if (dragMoved < 6 && performance.now() - downAt < 500) {
          const rect = canvas.getBoundingClientRect();
          const hit = hitTest(e.clientX - rect.left, e.clientY - rect.top);
          setSelected(hit ?? null);
        }
      }
    };

    const onLeave = () => {
      R.hover = null;
      hideTip();
      mark();
    };

    const onDblClick = () => {
      Object.assign(target, DEFAULT_VIEW);
      mark();
    };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('dblclick', onDblClick);

    return () => {
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('dblclick', onDblClick);
    };
  }, []);

  const selEvents = selected ? events.map[selected.key] : null;
  const selCommits = selected ? commitData[selected.key] : null;
  const contribsLabel = language === 'es' ? 'contribuciones' : 'contributions';

  // Public accounting for the day: commits (search API) + PRs/issues/reviews
  // (events feed). The remainder is what GitHub would label "private".
  const pubCommits = selCommits?.commits ?? [];
  const commitGroups = Object.entries(
    pubCommits.reduce((acc, c) => {
      acc[c.repo] = (acc[c.repo] ?? 0) + 1;
      return acc;
    }, {})
  ).sort((a, b) => b[1] - a[1]);
  const publicCount =
    pubCommits.length +
    (selEvents?.prs.length ?? 0) +
    (selEvents?.issues.length ?? 0) +
    (selEvents?.other ?? 0);
  const detailDone = events.status === 'done' && selCommits?.status === 'done';
  const insideWindow =
    selected != null && events.minDay != null && selected.key >= events.minDay;
  const unaccounted =
    detailDone && publicCount > 0 ? Math.max(0, selected.count - publicCount) : 0;

  return (
    <div ref={wrapRef} className="relative max-w-5xl mx-auto">
      <canvas ref={canvasRef} className="block w-full" style={{ touchAction: 'none', cursor: 'grab' }} />

      {/* Loading / error overlays — the canvas stays mounted so its setup effect always runs */}
      {!model && !failed && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4">
          <div
            className="grid w-full max-w-3xl gap-[4px]"
            style={{ gridTemplateColumns: 'repeat(26, minmax(0, 1fr))' }}
            aria-hidden="true"
          >
            {Array.from({ length: 26 * 7 }).map((_, i) => {
              const col = Math.floor(i / 7);
              const row = i % 7;
              return (
                <span
                  key={i}
                  className="skeleton aspect-square w-full rounded-[3px]"
                  style={{ '--skeleton-delay': `${col * 55 + row * 22}ms` }}
                />
              );
            })}
          </div>
        </div>
      )}
      {failed && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-muted text-sm">
          {t('github.wallError')}
        </div>
      )}

      {/* Hover tooltip */}
      <div
        ref={tipRef}
        className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap opacity-0"
        style={{
          left: 0,
          top: 0,
          background: 'var(--color-foreground)',
          color: 'var(--color-primary)',
          transition: 'opacity 0.12s ease',
        }}
      />

      {/* Day detail panel */}
      {selected && (
        <div className="absolute top-3 right-3 z-30 w-[290px] max-w-[82%] animate-fadeInScale rounded-2xl border border-black/10 dark:border-white/10 bg-primary/95 backdrop-blur-md p-5 shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
                {selected.date.toLocaleDateString(localeOf(language), {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </p>
              <p className="mt-1 text-3xl font-black text-foreground leading-none">
                {selected.count}{' '}
                <span className="text-sm font-bold text-muted">{contribsLabel}</span>
              </p>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="shrink-0 rounded-lg p-1.5 text-muted hover:bg-black/5 dark:hover:bg-white/10 hover:text-foreground transition-colors"
              aria-label="Close"
            >
              <FaTimes size={13} />
            </button>
          </div>

          <div className="mt-4 max-h-[280px] overflow-y-auto space-y-3 pr-1 text-xs">
            {(!selCommits || selCommits.status === 'loading') && (
              <p className="text-muted">{t('github.loadingActivity')}</p>
            )}
            {selCommits?.status === 'error' && (
              <p className="text-muted">{t('github.rateLimited')}</p>
            )}

            {commitGroups.length > 0 && (
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent mb-1.5">
                  Commits ({pubCommits.length})
                </p>
                <ul className="space-y-1.5">
                  {commitGroups.map(([repo, n]) => (
                    <li key={repo} className="leading-snug">
                      <span className="font-bold text-foreground">{repo}</span>
                      <span className="text-muted">
                        {' '}— {n} commit{n !== 1 ? 's' : ''}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selEvents?.prs.length > 0 && (
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent mb-1.5">
                  Pull Requests
                </p>
                <ul className="space-y-1.5">
                  {selEvents.prs.slice(0, 4).map((p, i) => (
                    <li key={i} className="leading-snug">
                      <span className="font-bold text-foreground">{p.repo}</span>
                      <span className="text-muted"> — {p.action}: {p.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selEvents?.issues.length > 0 && (
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent mb-1.5">
                  Issues
                </p>
                <ul className="space-y-1.5">
                  {selEvents.issues.slice(0, 4).map((p, i) => (
                    <li key={i} className="leading-snug">
                      <span className="font-bold text-foreground">{p.repo}</span>
                      <span className="text-muted"> — {p.action}: {p.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selEvents?.other > 0 && (
              <p className="text-muted">
                {t('github.moreEvents').replace('{n}', selEvents.other)}
              </p>
            )}

            {detailDone && publicCount === 0 && (
              <p className="text-muted leading-relaxed">
                {insideWindow ? t('github.privateOnly') : t('github.noPublicDetail')}
              </p>
            )}
            {unaccounted > 0 && (
              <p className="rounded-lg bg-black/5 dark:bg-white/[0.07] px-2.5 py-1.5 text-muted italic">
                {t(insideWindow ? 'github.privateMore' : 'github.privateUncertain').replace('{n}', unaccounted)}
              </p>
            )}
          </div>
        </div>
      )}

      {model && (
        <div className="flex items-center justify-between gap-4 px-2 mt-1 text-xs">
          <span className="text-muted">
            <span className="font-bold text-foreground">{total.toLocaleString(localeOf(language))}</span>{' '}
            {t('github.lastYear')}
          </span>
          <span className="hidden sm:block text-muted/70 text-[11px]">{t('github.hint')}</span>
          <span className="flex items-center gap-1.5 text-muted">
            {t('github.less')}
            {colors.map(c => (
              <span
                key={c}
                className="inline-block w-[11px] h-[11px] rounded-[3px]"
                style={{ backgroundColor: c }}
              />
            ))}
            {t('github.more')}
          </span>
        </div>
      )}
    </div>
  );
}
