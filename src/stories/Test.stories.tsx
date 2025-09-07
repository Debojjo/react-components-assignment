import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta = {
  title: 'Test/TailwindTest',
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
        TailwindCSS Test
      </h1>
      <p className="text-gray-700 dark:text-gray-300">
        This text should be styled with TailwindCSS and switch colors in dark mode.
      </p>
    </div>
  ),
};