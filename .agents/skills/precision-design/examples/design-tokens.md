# Design Tokens & Component Implementation Examples

Here are concrete implementations of precision design tokens and components using Tailwind CSS and modern CSS standards.

---

## 1. CSS Custom Properties (Design Tokens)

```css
:root {
  /* 8pt Spatial Scale */
  --space-2xs: 0.125rem; /* 2px */
  --space-xs:  0.25rem;  /* 4px */
  --space-sm:  0.5rem;   /* 8px */
  --space-md:  1.0rem;   /* 16px */
  --space-lg:  1.5rem;   /* 24px */
  --space-xl:  2.0rem;   /* 32px */
  --space-2xl: 3.0rem;   /* 48px */
  --space-3xl: 4.0rem;   /* 64px */

  /* Mathematical Modular Scale (1.25 Major Third) */
  --text-xs:   0.75rem;   /* 12px / line-height: 1.00rem */
  --text-sm:   0.875rem;  /* 14px / line-height: 1.25rem */
  --text-base: 1.000rem;  /* 16px / line-height: 1.50rem */
  --text-lg:   1.250rem;  /* 20px / line-height: 1.75rem */
  --text-xl:   1.563rem;  /* 25px / line-height: 2.00rem */
  --text-2xl:  1.953rem;  /* 31px / line-height: 2.375rem */
  --text-3xl:  2.441rem;  /* 39px / line-height: 2.75rem */

  /* Optical Letter Spacing */
  --tracking-tight: -0.02em;
  --tracking-normal: 0em;
  --tracking-wide:   0.05em;

  /* Ambient Multi-Stop Shadow */
  --shadow-ambient: 
    0 1px 2px 0 rgba(15, 23, 42, 0.05),
    0 4px 12px -2px rgba(15, 23, 42, 0.08);
}
```

---

## 2. High-Precision Button Component (React + Tailwind)

Notice how it enforces:
- Minimum `44px` touch height (`min-h-[44px]`).
- Multiple visual states (`hover`, `active`, `focus-visible`, `disabled`).
- Subtle optical tracking (`tracking-tight` or `tracking-normal`).
- Accessible color contrast.

```tsx
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
}

export const PrecisionButton: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  className = '',
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium min-h-[44px] px-5 py-2.5 rounded-lg text-sm transition-all duration-150 ' +
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ' +
    'active:scale-[0.98] select-none';

  const variants = {
    primary:
      'bg-slate-900 text-white hover:bg-slate-800 active:bg-slate-950 focus-visible:ring-slate-900 shadow-sm',
    secondary:
      'bg-slate-100 text-slate-900 hover:bg-slate-200 active:bg-slate-300 focus-visible:ring-slate-400',
    outline:
      'border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 active:bg-slate-100 focus-visible:ring-slate-400',
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
```

---

## 3. Pixel-Perfect Card Component with Proximity & Elevation

```tsx
export const FeatureCard = ({
  title,
  description,
  badge,
  icon,
}: {
  title: string;
  description: string;
  badge?: string;
  icon: React.ReactNode;
}) => {
  return (
    <div className="flex flex-col justify-between p-6 rounded-xl border border-slate-200/80 bg-white shadow-sm hover:shadow-md transition-shadow duration-200">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center">
            {icon}
          </div>
          {badge && (
            <span className="text-[11px] font-semibold tracking-wide uppercase px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
              {badge}
            </span>
          )}
        </div>
        <h3 className="text-lg font-semibold text-slate-900 tracking-tight mb-2">
          {title}
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed max-w-prose">
          {description}
        </p>
      </div>
      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs font-medium text-slate-500">
        Snaps to 8pt spatial grid
      </div>
    </div>
  );
};
```
