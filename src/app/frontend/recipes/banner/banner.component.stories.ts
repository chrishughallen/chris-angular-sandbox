import type { Meta, StoryObj } from '@storybook/angular';
import { BannerComponent } from './banner.component';

const meta: Meta<BannerComponent> = {
  title: 'Recipes/Banner',
  component: BannerComponent,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<BannerComponent>;

export const WinterPromo: Story = {
  args: {
    scheme: 'primary',
    headingAs: 'h2',
    heading: 'WINTER PROMO',
    message: 'Right now you can save 20%',
    ctaText: 'CLICK HERE',
  },
};

export const WinterPromoSecondary: Story = {
  args: {
    scheme: 'secondary',
    headingAs: 'h2',
    heading: 'WINTER PROMO',
    message: 'Right now you can save 20%',
    ctaText: 'CLICK HERE',
  },
};

export const WinterPromoAccent: Story = {
  args: {
    scheme: 'accent',
    headingAs: 'h2',
    heading: 'WINTER PROMO',
    message: 'Right now you can save 20%',
    ctaText: 'CLICK HERE',
  },
};

