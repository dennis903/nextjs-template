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
