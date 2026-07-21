import { forwardRef, useId, type InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, id, error, className = '', ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;

    return (
      <div className={className}>
        <label
          htmlFor={inputId}
          className="text-medium mb-2 text-text-dim block pl-1 font-semibold"
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={`w-full p-3 bg-surface-900 border rounded-xl text-text-main focus:outline-none transition-colors ${
            error
              ? 'border-danger-500 focus:border-danger-500'
              : 'border-border-subtle focus:border-brand-400'
          }`}
          {...props}
        />
        {error && (
          <span className="text-sm text-danger-400 mt-1 block pl-1">
            {error}
          </span>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
export default Input;
