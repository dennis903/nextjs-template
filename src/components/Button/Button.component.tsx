'use client';

import classNames from 'classnames/bind';
import { type FC, type ReactNode } from 'react';

import styles from './Button.module.css';

const cx = classNames.bind(styles);

interface IButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  className?: string;
}

export const Button: FC<IButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  type = 'button',
  onClick,
  className,
}) => {
  return (
    <button
      type={type}
      className={cx('btn', variant, size, { fullWidth }, className)}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && (
        <svg
          className={cx('spinner')}
          width={18}
          height={18}
          viewBox="0 0 50 50"
        >
          <circle
            cx="25"
            cy="25"
            r="20"
            fill="none"
            stroke="#fff"
            strokeWidth="5"
            strokeDasharray="90,150"
            strokeLinecap="round"
            style={{ opacity: 0.6 }}
          />
        </svg>
      )}
      {leftIcon && <span>{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span>{rightIcon}</span>}
    </button>
  );
};
