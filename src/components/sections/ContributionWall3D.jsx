import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';

const API_URL = 'https://github-contributions-api.jogruber.de/v4/';

// Isometric grid metrics
const TILE_W = 10.5;          // half-width of a tile (grid step on screen x)
const TILE_H = 4;             // half-height of a tile — flatter slope for a wider skyline band
const CUBE_W = TILE_W * 0.84; // cube footprint — slightly smaller than the tile to leave gaps
const CUBE_H = TILE_H * 0.84;
const SLAB_H = 3;             // height of days without contributions
const MIN_BAR = 8;
const MAX_BAR = 72;
const DAYS = 7;
const MARGIN = { x: 26, top: 18, bottom: 34 };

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

// Grid-space point -> isometric screen point
const iso = (gx, gy) => [(gx - gy) * TILE_W, (gx + gy) * TILE_H];

const localeOf = (language) => (language === 'es' ? 'es-ES' : 'en-US');

export default function ContributionWall3D({ username, colors, muted, visible }) {
  const { t, language } = useI18n();
  const [days, setDays] = useState(null);
  const [total, setTotal] = useState(0);
  const [failed, setFailed] = useState(false);
  const wrapRef = useRef(null);
  const tipRef = useRef(null);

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

  const model = useMemo(() => {
    if (!days?.length) return null;

    const locale = language === 'es' ? 'es-ES' : 'en-US';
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

    // Painter's algorithm: draw back rows first so front cubes occlude correctly
    cubes.sort((a, b) => a.x + a.y - (b.x + b.y));

    return { cubes, months, weeks, locale };
  }, [days, colors, language]);

  const cubesJsx = useMemo(() => {
    if (!model) return null;

    // Tooltip is updated via ref (no re-render) so hovering stays cheap
    const showTip = (e, c) => {
      const el = tipRef.current;
      const rect = wrapRef.current?.getBoundingClientRect();
      if (!el || !rect) return;
      el.textContent = `${c.count} ${language === 'es' ? 'contribuciones' : 'contributions'} · ${c.date.toLocaleDateString(model.locale, { day: 'numeric', month: 'short', year: 'numeric' })}`;
      el.style.left = `${e.clientX - rect.left}px`;
      el.style.top = `${e.clientY - rect.top - 8}px`;
      el.style.opacity = '1';
    };
    const hideTip = () => {
      if (tipRef.current) tipRef.current.style.opacity = '0';
    };

    return model.cubes.map(c => {
      const cx = (c.x - c.y) * TILE_W;
      const cy = (c.x + c.y) * TILE_H;
      const base = colors[c.level];

      const topPts = `${cx},${cy - CUBE_H - c.h} ${cx + CUBE_W},${cy - c.h} ${cx},${cy + CUBE_H - c.h} ${cx - CUBE_W},${cy - c.h}`;
      const leftPts = `${cx},${cy + CUBE_H - c.h} ${cx - CUBE_W},${cy - c.h} ${cx - CUBE_W},${cy} ${cx},${cy + CUBE_H}`;
      const rightPts = `${cx + CUBE_W},${cy - c.h} ${cx},${cy + CUBE_H - c.h} ${cx},${cy + CUBE_H} ${cx + CUBE_W},${cy}`;

      return (
        <g
          key={c.key}
          className={visible ? 'cw3d-cube' : 'cw3d-hidden'}
          style={{ '--d': `${c.x * 30 + c.y * 10}ms` }}
          onMouseEnter={e => showTip(e, c)}
          onMouseMove={e => showTip(e, c)}
          onMouseLeave={hideTip}
        >
          <title>{`${c.date.toLocaleDateString(model.locale, { day: 'numeric', month: 'short', year: 'numeric' })}: ${c.count}`}</title>
          <polygon points={leftPts} fill={shade(base, 0.72)} />
          <polygon points={rightPts} fill={shade(base, 0.5)} />
          <polygon points={topPts} fill={shade(base, 1.08)} />
        </g>
      );
    });
  }, [model, colors, visible, language]);

  if (failed) {
    return (
      <div className="min-w-[720px] h-[280px] flex items-center justify-center text-muted text-sm">
        {t('github.wallError')}
      </div>
    );
  }

  if (!model) {
    return (
      <div className="min-w-[720px] h-[380px] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
      </div>
    );
  }

  // Ground slab (parallelogram padded half a tile around the grid)
  const ground = [
    iso(-1, -1),
    iso(model.weeks, -1),
    iso(model.weeks, DAYS),
    iso(-1, DAYS),
  ].map(p => p.join(',')).join(' ');

  const minX = -8 * TILE_W;
  const maxX = (model.weeks + 1) * TILE_W;
  const maxY = (model.weeks + DAYS) * TILE_H;
  const viewBox = `${minX - MARGIN.x} ${-MAX_BAR - MARGIN.top} ${maxX - minX + MARGIN.x * 2} ${maxY + MAX_BAR + MARGIN.top + MARGIN.bottom}`;

  return (
    <div ref={wrapRef} className="relative min-w-[720px] max-w-5xl mx-auto">
      <svg
        viewBox={viewBox}
        className="w-full h-auto block"
        role="img"
        aria-label={`${total} ${t('github.lastYear')}`}
      >
        <polygon
          points={ground}
          fill={muted}
          fillOpacity="0.08"
          stroke={muted}
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeLinejoin="round"
        />

        {cubesJsx}

        {model.months.map(m => {
          const [lx, ly] = iso(m.x, DAYS - 0.5);
          return (
            <text
              key={`${m.label}-${m.x}`}
              x={lx}
              y={ly + 16}
              textAnchor="middle"
              fontSize="11"
              fill={muted}
            >
              {m.label}
            </text>
          );
        })}
      </svg>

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

      <div className="flex items-center justify-between gap-4 px-2 mt-1 text-xs">
        <span className="text-muted">
          <span className="font-bold text-foreground">{total.toLocaleString(localeOf(language))}</span>{' '}
          {t('github.lastYear')}
        </span>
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
    </div>
  );
}
