'use client';

import { ReactNode } from 'react';

interface CalloutProps {
  children: ReactNode;
  title?: string;
}

/**
 * Tip Callout - For best practices, pro tips, recommendations
 * Visual: Green border with checkmark icon
 */
export function Tip({ children, title = 'Pro Tip' }: CalloutProps) {
  return (
    <div className="callout callout-tip">
      <div className="callout-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      </div>
      <div className="callout-content">
        <div className="callout-title">{title}</div>
        <div className="callout-body">{children}</div>
      </div>
    </div>
  );
}

/**
 * Warning Callout - For cautions, things to avoid, important warnings
 * Visual: Amber/orange border with warning icon
 */
export function Warning({ children, title = 'Warning' }: CalloutProps) {
  return (
    <div className="callout callout-warning">
      <div className="callout-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      </div>
      <div className="callout-content">
        <div className="callout-title">{title}</div>
        <div className="callout-body">{children}</div>
      </div>
    </div>
  );
}

/**
 * Note Callout - For important information, additional context
 * Visual: Blue border with info icon
 */
export function Note({ children, title = 'Note' }: CalloutProps) {
  return (
    <div className="callout callout-note">
      <div className="callout-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      </div>
      <div className="callout-content">
        <div className="callout-title">{title}</div>
        <div className="callout-body">{children}</div>
      </div>
    </div>
  );
}

/**
 * GoldenRule Callout - For must-know principles, key rules
 * Visual: Gold/yellow background with star icon
 */
export function GoldenRule({ children, title = 'Golden Rule' }: CalloutProps) {
  return (
    <div className="callout callout-golden-rule">
      <div className="callout-icon">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      </div>
      <div className="callout-content">
        <div className="callout-title">{title}</div>
        <div className="callout-body">{children}</div>
      </div>
    </div>
  );
}

/**
 * KeyTakeaway Callout - For summary points, main conclusions
 * Visual: Purple accent with lightbulb icon
 */
export function KeyTakeaway({ children, title = 'Key Takeaway' }: CalloutProps) {
  return (
    <div className="callout callout-key-takeaway">
      <div className="callout-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="9" y1="18" x2="15" y2="18" />
          <line x1="10" y1="22" x2="14" y2="22" />
          <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
        </svg>
      </div>
      <div className="callout-content">
        <div className="callout-title">{title}</div>
        <div className="callout-body">{children}</div>
      </div>
    </div>
  );
}

/**
 * Example Callout - For code examples, demonstrations
 * Visual: Gray border with code icon
 */
export function Example({ children, title = 'Example' }: CalloutProps) {
  return (
    <div className="callout callout-example">
      <div className="callout-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      </div>
      <div className="callout-content">
        <div className="callout-title">{title}</div>
        <div className="callout-body">{children}</div>
      </div>
    </div>
  );
}

/**
 * Success Callout - For positive outcomes, confirmations
 * Visual: Green background with check icon
 */
export function Success({ children, title = 'Success' }: CalloutProps) {
  return (
    <div className="callout callout-success">
      <div className="callout-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      </div>
      <div className="callout-content">
        <div className="callout-title">{title}</div>
        <div className="callout-body">{children}</div>
      </div>
    </div>
  );
}
