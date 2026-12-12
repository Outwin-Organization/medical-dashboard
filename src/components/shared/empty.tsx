import React from 'react';

interface EmptyProps {
  icon?: React.ElementType;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  showAction?: boolean;
}

export default function Empty({
  icon: Icon,
  message,
  actionLabel,
  onAction,
  showAction = false,
}: EmptyProps) {
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center">
      {Icon && <Icon className="text-muted-foreground h-10 w-10 opacity-40" />}

      {message && (
        <p className="text-muted-foreground max-w-md text-sm">{message}</p>
      )}

      {showAction && onAction && (
        <button
          onClick={onAction}
          className="border-border bg-secondary text-secondary-foreground hover:bg-muted mt-2 rounded-full border px-5 py-2 text-xs font-semibold transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
