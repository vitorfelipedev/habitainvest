import { useId } from 'react';

export interface ToggleOption<T> {
  label: string;
  value: T;
}

interface ToggleGroupProps<T> {
  label?: string;
  options: ToggleOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export default function ToggleGroup<T extends string | number>({
  label,
  options,
  value,
  onChange,
  className = '',
}: ToggleGroupProps<T>) {
  const groupId = useId();

  return (
    <div className={className}>
      {label && (
        <label
          id={groupId}
          className="text-text-dim block mb-2 font-semibold text-medium pl-1"
        >
          {label}
        </label>
      )}

      <div
        role="group"
        aria-labelledby={label ? groupId : undefined}
        className="flex bg-surface-900 p-1 rounded-xl border border-border-subtle"
      >
        {options.map((option) => {
          const isActive = value === option.value;

          return (
            <button
              key={String(option.value)}
              type="button"
              onClick={() => onChange(option.value)}
              aria-pressed={isActive}
              className={`flex-1 py-2 text-medium font-medium rounded-lg transition-colors ${
                isActive
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'text-text-dim hover:text-text-main'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
