import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Button from '@/shared/ui/Button.vue';

describe('Button Component', () => {
  it('should render and emit click', async () => {
    const wrapper = mount(Button, {
      props: {
        text: 'Test Button',
      },
    });

    expect(wrapper.text()).toBe('Test Button');
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeTruthy();
  });

  it('should be disabled when disabled prop is true', () => {
    const wrapper = mount(Button, {
      props: {
        text: 'Disabled Button',
        disabled: true,
      },
    });

    expect(wrapper.find('button').attributes('disabled')).toBeDefined();
  });
});
