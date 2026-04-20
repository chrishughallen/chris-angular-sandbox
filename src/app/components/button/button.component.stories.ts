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
    // Assuming your button has an @Input() label: string
    text: 'Click Me',
  },
};
