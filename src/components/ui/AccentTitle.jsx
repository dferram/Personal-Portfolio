// Última palabra del título en color acento — tratamiento editorial
// compartido por los headers de sección (About, Projects, Contact, …).
export default function AccentTitle({ text }) {
  const words = (text ?? '').trim().split(/\s+/).filter(Boolean);
  const last = words.pop() ?? '';
  const first = words.join(' ');

  return (
    <>
      {first}
      {first ? ' ' : null}
      <span className="text-accent">{last}</span>
    </>
  );
}
