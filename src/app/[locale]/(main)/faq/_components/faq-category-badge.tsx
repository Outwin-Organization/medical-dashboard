export function CategoryBadge({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide uppercase transition-colors duration-200 ${
        active
          ? 'border-sidebar-primary/35 bg-sidebar-primary text-primary-foreground'
          : 'border-border bg-secondary text-secondary-foreground hover:bg-muted'
      }`}
    >
      {label}
    </button>
  );
}
