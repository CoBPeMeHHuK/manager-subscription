import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import SubscriptionItem from '@/entities/subscription/ui/SubscriptionItem.vue';

describe('SubscriptionItem Component', () => {
  it('should render and emit toggle', async () => {
    const mockItem = {
      site: 'Test Site',
      description: 'Test Description',
      image: '/test-image.jpg',
      subscribed: false,
    };

    const wrapper = mount(SubscriptionItem, {
      props: {
        item: mockItem,
      },
    });

    expect(wrapper.find('.card__title').text()).toBe('Test Site');

    const button = wrapper.findComponent({ name: 'Button' });
    await button.trigger('click');
    expect(wrapper.emitted('toggle')).toBeTruthy();
  });

  it('should show different button text for subscribed state', () => {
    const subscribedItem = {
      site: 'Subscribed Site',
      description: 'Description',
      image: '/test-image.jpg',
      subscribed: true,
    };

    const wrapper = mount(SubscriptionItem, {
      props: {
        item: subscribedItem,
      },
    });

    const button = wrapper.findComponent({ name: 'Button' });
    expect(button.props('text')).toBe('✓ Subscribed');
  });
});
