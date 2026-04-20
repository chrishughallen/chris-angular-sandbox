import type { Meta, StoryObj } from '@storybook/angular';
import { ButtonComponent } from './button.component';

// 1. Define the metadata for the component
const meta: Meta<ButtonComponent> = {
  title: 'Components/Button',
  component: ButtonComponent,
  tags: ['autodocs'], // This generates documentation automatically
};

export default meta;

// 2. Define the stories
type Story = StoryObj<ButtonComponent>;

export const Primary: Story = {
  args: {
    text: 'Click Me',
    scheme: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    text: 'Click Me',
    scheme: 'secondary',
  },
};

export const Accent: Story = {
  args: {
    text: 'Click Me',
    scheme: 'accent',
  },
};

export const PrimaryOutline: Story = {
  args: {
    text: 'Click Me',
    scheme: 'primary-outline',
  },
};

export const SecondaryOutline: Story = {
  args: {
    text: 'Click Me',
    scheme: 'secondary-outline',
  },
};

export const AccentOutline: Story = {
  args: {
    text: 'Click Me',
    scheme: 'accent-outline',
  },
};

export const Light: Story = {
  args: {
    text: 'Click Me',
    scheme: 'light',
  },
};
