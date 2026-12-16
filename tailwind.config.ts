import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ─── MongoDB Brand ────────────────────────────────
        'brand-green': '#00ED64',
        'brand-green-dark': '#00684A',
        'brand-green-mid': '#2DCE89',
        'brand-green-soft': '#E6F9EF',
        'brand-green-pressed': '#00C954',
        'brand-teal-deep': '#001E2B',
        'brand-teal': '#215732',
        'brand-teal-mid': '#134E4A',

        // ─── Category Accents ─────────────────────────────
        'accent-purple': '#7B61FF',
        'accent-orange': '#FF7A00',
        'accent-pink': '#E040FB',
        'accent-blue': '#4DA3FF',

        // ─── Surface ──────────────────────────────────────
        'canvas': '#FFFFFF',
        'canvas-dark': '#001E2B',
        'surface': '#F4F5F7',
        'surface-soft': '#FAFAFA',
        'surface-feature': '#E6F9EF',

        // ─── Hairlines ────────────────────────────────────
        'hairline': '#E7E9EB',
        'hairline-soft': '#F0F1F2',
        'hairline-strong': '#C4C9CE',
        'hairline-dark': '#003848',

        // ─── Text ─────────────────────────────────────────
        'ink': '#001E2B',
        'charcoal': '#151921',
        'slate': '#576672',
        'steel': '#8896A4',
        'stone': '#A5B0BB',
        'muted': '#C4C9CE',
        'on-dark': '#FFFFFF',
        'on-dark-muted': '#A9C4D5',
        'on-primary': '#001E2B',

        // ─── Semantic ─────────────────────────────────────
        'semantic-warning-bg': '#FFF8E1',
        'semantic-warning-text': '#8B6914',

        // ─── shadcn/ui aliases (for compatibility) ────────
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--card-foreground)',
        },
        popover: {
          DEFAULT: 'var(--popover)',
          foreground: 'var(--popover-foreground)',
        },
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          foreground: 'var(--secondary-foreground)',
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)',
        },
        destructive: {
          DEFAULT: 'var(--destructive)',
          foreground: 'var(--destructive-foreground)',
        },
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
        chart: {
          '1': 'var(--chart-1)',
          '2': 'var(--chart-2)',
          '3': 'var(--chart-3)',
          '4': 'var(--chart-4)',
          '5': 'var(--chart-5)',
        },
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        'xxl': '24px',
        'full': '9999px',
      },
      fontFamily: {
        sans: ['var(--font-inter)', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['var(--font-source-code-pro)', 'SF Mono', 'Menlo', 'Consolas', 'monospace'],
      },
      fontSize: {
        'hero-display': ['72px', { lineHeight: '1.10', letterSpacing: '-1.5px', fontWeight: '500' }],
        'display-lg': ['56px', { lineHeight: '1.15', letterSpacing: '-1px', fontWeight: '500' }],
        'heading-1': ['48px', { lineHeight: '1.20', letterSpacing: '-0.5px', fontWeight: '500' }],
        'heading-2': ['36px', { lineHeight: '1.25', letterSpacing: '-0.5px', fontWeight: '500' }],
        'heading-3': ['28px', { lineHeight: '1.30', fontWeight: '500' }],
        'heading-4': ['22px', { lineHeight: '1.35', fontWeight: '500' }],
        'heading-5': ['18px', { lineHeight: '1.40', fontWeight: '600' }],
        'subtitle': ['18px', { lineHeight: '1.50', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '1.55', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '1.50', fontWeight: '400' }],
        'body-sm-medium': ['14px', { lineHeight: '1.50', fontWeight: '500' }],
        'caption-bold': ['13px', { lineHeight: '1.40', fontWeight: '600' }],
        'micro-uppercase': ['11px', { lineHeight: '1.40', letterSpacing: '1px', fontWeight: '600' }],
        'button-md': ['14px', { lineHeight: '1.30', fontWeight: '600' }],
        'code-md': ['14px', { lineHeight: '1.55', fontWeight: '400' }],
      },
      boxShadow: {
        'elevation-0': 'none',
        'elevation-1': 'rgba(0, 30, 43, 0.04) 0px 1px 2px 0px',
        'elevation-2': 'rgba(0, 30, 43, 0.08) 0px 4px 12px 0px',
        'elevation-3': 'rgba(0, 30, 43, 0.12) 0px 12px 24px -4px',
        'elevation-4': 'rgba(0, 30, 43, 0.16) 0px 16px 48px -8px',
      },
      maxWidth: {
        'container': '1280px',
      },
      spacing: {
        'section': '64px',
        'section-lg': '96px',
        'hero': '120px',
        'xxs': '4px',
        'xxl': '64px',
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
export default config;