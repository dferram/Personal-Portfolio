/*
 * ÍCONOS SVG A MEDIDA — settings / sol / luna
 * Trazos finos (1.7) con caps redondeados — más refinados que los de librería.
 * Todos usan currentColor y aceptan size + props de svg.
 */

// Sliders de control — alternativa moderna al engranaje clásico.
// Los "knobs" se deslizan al pasar `open` (el menú está abierto).
export const SettingsIcon = ({ size = 15, open = false, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    {...props}
  >
    <path d="M3.5 7.5h7.5M17.5 7.5h3" />
    <circle
      cx="14.6"
      cy="7.5"
      r="2.1"
      style={{
        transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
        transform: open ? 'translateX(-4.4px)' : 'translateX(0)',
      }}
    />
    <path d="M3.5 16.5h3M12.5 16.5h8" />
    <circle
      cx="9.6"
      cy="16.5"
      r="2.1"
      style={{
        transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
        transform: open ? 'translateX(4.4px)' : 'translateX(0)',
      }}
    />
  </svg>
);

// Sol — círculo + 8 rayos cortos con caps redondeados.
export const SunIcon = ({ size = 15, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    {...props}
  >
    <circle cx="12" cy="12" r="4.1" />
    <path d="M12 2.9v2M12 19.1v2M2.9 12h2M19.1 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
  </svg>
);

// Luna — creciente + chispa de 4 puntas (estrella rellena).
export const MoonIcon = ({ size = 15, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M20.2 13.4A8.4 8.4 0 1 1 10.6 3.8a6.7 6.7 0 0 0 9.6 9.6z" />
    <path
      d="M18.4 3.2l.55 1.5 1.5.55-1.5.55-.55 1.5-.55-1.5-1.5-.55 1.5-.55z"
      fill="currentColor"
      stroke="none"
    />
  </svg>
);
