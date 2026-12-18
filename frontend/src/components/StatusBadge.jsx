export default function StatusBadge({ label, ok }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
        ok
          ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30'
          : 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30'
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          ok ? 'bg-emerald-400' : 'bg-amber-400'
        }`}
      />
      {label}
    </span>
  );
}
