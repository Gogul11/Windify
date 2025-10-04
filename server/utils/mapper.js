export const cssToTailwindMap = {
  // Colors
  'color': (v) => ({
      '#000': 'text-black',
      '#fff': 'text-white',
      '#333': 'text-gray-800',
      'red': 'text-red-500',
      'blue': 'text-blue-500',
      'green': 'text-green-500',
  }[v] || null),

  'background-color': (v) => ({
      '#000': 'bg-black',
      '#fff': 'bg-white',
      '#007bff': 'bg-blue-500',
      'red': 'bg-red-500',
      'green': 'bg-green-500',
      'blue': 'bg-blue-500',
  }[v] || null),

  // Spacing
  'margin': (v) => ({
      '0': 'm-0',
      '4px': 'm-1',
      '8px': 'm-2',
      '16px': 'm-4',
      '20px': 'm-5',
      '24px': 'm-6',
  }[v] || null),

  'padding': (v) => ({
      '0': 'p-0',
      '4px': 'p-1',
      '8px': 'p-2',
      '16px': 'p-4',
      '20px': 'p-5',
      '24px': 'p-6',
  }[v] || null),

  // Font
  'font-size': (v) => ({
      '0.75rem': 'text-xs',
      '0.875rem': 'text-sm',
      '1rem': 'text-base',
      '1.25rem': 'text-lg',
      '1.5rem': 'text-xl',
      '2rem': 'text-2xl',
      '2.5rem': 'text-3xl',
  }[v] || null),

  'font-weight': (v) => ({
      '400': 'font-normal',
      '500': 'font-medium',
      '600': 'font-semibold',
      '700': 'font-bold',
  }[v] || null),

  // Layout
  'display': (v) => ({
      'block': 'block',
      'inline-block': 'inline-block',
      'flex': 'flex',
      'grid': 'grid',
      'inline': 'inline',
      'none': 'hidden',
  }[v] || null),

  'justify-content': (v) => ({
      'center': 'justify-center',
      'flex-start': 'justify-start',
      'flex-end': 'justify-end',
      'space-between': 'justify-between',
      'space-around': 'justify-around',
      'space-evenly': 'justify-evenly',
  }[v] || null),

  'align-items': (v) => ({
      'center': 'items-center',
      'flex-start': 'items-start',
      'flex-end': 'items-end',
      'stretch': 'items-stretch',
      'baseline': 'items-baseline',
  }[v] || null),

  'gap': (v) => ({
      '4px': 'gap-1',
      '8px': 'gap-2',
      '16px': 'gap-4',
      '20px': 'gap-5',
      '24px': 'gap-6',
  }[v] || null),

  // Border
  'border-radius': (v) => ({
      '0': 'rounded-none',
      '4px': 'rounded-sm',
      '8px': 'rounded',
      '12px': 'rounded-md',
      '16px': 'rounded-lg',
      '9999px': 'rounded-full',
  }[v] || null),

  'border-width': (v) => ({
      '0': 'border-0',
      '1px': 'border',
      '2px': 'border-2',
      '4px': 'border-4',
      '8px': 'border-8',
  }[v] || null),
};
