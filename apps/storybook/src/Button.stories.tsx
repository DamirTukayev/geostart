import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@geostart/ui-kit';

const meta = {
  title: 'UI Kit/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Основная кнопка',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Второстепенная кнопка',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Контурная кнопка',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Призрачная кнопка',
  },
};
