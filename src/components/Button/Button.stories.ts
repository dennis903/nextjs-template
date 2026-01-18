import type { Meta, StoryObj } from '@storybook/nextjs';

import { Button } from '../';

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Button',
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { variant: 'primary', children: 'Primary' },
};

export const Secondary: Story = {
  args: { variant: 'secondary', children: 'Secondary' },
};

export const Outline: Story = {
  args: { variant: 'outline', children: 'Outline' },
};

export const Danger: Story = {
  args: { variant: 'danger', children: 'Danger' },
};

export const Small: Story = {
  args: { size: 'sm', children: 'Small' },
};

export const Large: Story = {
  args: { size: 'lg', children: 'Large' },
};

export const Loading: Story = {
  args: { loading: true, children: 'Loading...' },
};

export const FullWidth: Story = {
  args: { fullWidth: true, children: 'Full Width' },
};

export const Disabled: Story = {
  args: { disabled: true, children: 'Disabled' },
};
