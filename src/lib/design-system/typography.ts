export const typography = {
  fontFamily: {
    ui: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
    code: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
  },
  fontSize: {
    'display-xl': '40px',
    'display-lg': '32px',
    'heading-xl': '24px',
    'heading-lg': '20px',
    'heading-md': '18px',
    'heading-sm': '16px',
    'body-lg': '18px',
    'body-md': '16px',
    'body-sm': '14px',
    'caption': '12px',
    'code-md': '14px',
    'code-sm': '12px',
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
  },
  letterSpacing: {
    tight: '-0.02em',
    normal: '0em',
  },
} as const;
