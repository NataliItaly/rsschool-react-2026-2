import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './button.css';

export interface ButtonProps {
  readonly children: ReactNode;
  readonly variant?: 'primary' | 'secondary' | 'tertiary';
  readonly type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
  readonly onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
  readonly ariaPressed?: boolean;
  readonly disabled?: boolean;
  readonly ariaLabel?: string;
}

export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  onClick,
  ariaPressed,
  disabled,
  ariaLabel,
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`button button--${variant}`}
      onClick={onClick}
      aria-pressed={ariaPressed}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      <span className="button__text">{children}</span>
    </button>
  );
}
