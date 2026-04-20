import type { Meta, StoryObj } from '@storybook/angular';
import { HeadingComponent } from './heading.component';

const meta: Meta<HeadingComponent> = {
  title: 'Components/Heading',
  component: HeadingComponent,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<HeadingComponent>;

export const Default: Story = {
  args: {
    tag: 'h2',
    color: 'default',
    text: 'Heading',
  },
};

export const Primary: Story = {
  args: {
    tag: 'h2',
    color: 'primary',
    text: 'Primary heading',
  },
};

export const Muted: Story = {
  args: {
    tag: 'h2',
    color: 'muted',
    text: 'Muted heading',
  },
};

