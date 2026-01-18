'use client';

import classNames from 'classnames/bind';
import React, { ReactNode, useEffect } from 'react';

import styles from './Modal.module.css';

const cx = classNames.bind(styles);

interface IModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  closeOnBackdropClick?: boolean;
  showCloseButton?: boolean;
}

export const Modal = ({
  open,
  onClose,
  children,
  closeOnBackdropClick = true,
  showCloseButton = true,
}: IModalProps) => {
  // ESC 키로 닫기
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={cx('backdrop')}
      onClick={closeOnBackdropClick ? onClose : undefined}
      aria-modal="true"
      role="dialog"
      tabIndex={-1}
    >
      <div className={cx('modal')} onClick={(e) => e.stopPropagation()}>
        {showCloseButton && (
          <button
            className={cx('closeBtn')}
            aria-label="Close modal"
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        )}
        {children}
      </div>
    </div>
  );
};
