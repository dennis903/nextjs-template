# Component Pattern Example: Modal Feature

This document demonstrates how to implement a **Global Shared Component** (Design System). We use a Button component as the standard example.

## File Structure context

```bash
src/components/Modal/
├── Modal.component.tsx
├── Modal.module.css
└── Modal.stories.tsx
```

## 1. Component (\*.component.tsx)

```typescript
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
```

## 2. Module.css (\*.module.css)

```css
.backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fadeIn 0.2s;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.modal {
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
  min-width: 320px;
  max-width: 90vw;
  padding: 32px 24px;
  position: relative;
  animation: popIn 0.18s;
}

@keyframes popIn {
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.closeBtn {
  position: absolute;
  top: 18px;
  right: 18px;
  font-size: 1.4rem;
  color: #bbb;
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.2s;
}
.closeBtn:hover {
  color: #333;
}
```

## 3. Stories (\*.stories.tsx)

```typescript
import type { Meta, StoryObj } from '@storybook/nextjs';
import React, { useState } from 'react';

import { Button } from '../Button/Button.component';
import { Modal } from './Modal.component';

// Adjust the import path as necessary

const meta: Meta<typeof Modal> = {
  title: 'UI/Modal',
  component: Modal,
  tags: ['autodocs'],
  argTypes: {
    open: { control: { type: 'boolean' } },
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  args: {
    open: true,
    onClose: () => alert('닫기'),
    children: (
      <div>
        <h2 style={{ marginBottom: 8 }}>Modal Title</h2>
        <p>Storybook에서 보는 기본 모달</p>
      </div>
    ),
  },
};

export const Playground = {
  render: (args: React.ComponentProps<typeof Modal>) => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Modal</Button>
        <Modal {...args} open={open} onClose={() => setOpen(false)}>
          <div>
            <h2 style={{ marginBottom: 8 }}>Modal Title</h2>
            <p>여기는 모달 컨텐츠입니다.</p>
          </div>
        </Modal>
      </>
    );
  },
  args: {
    closeOnBackdropClick: true,
    showCloseButton: true,
  },
};
```
