'use client';

import { useState, useEffect, useRef } from 'react';

interface NewsletterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NewsletterModal({ isOpen, onClose }: NewsletterModalProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const modalRef = useRef<HTMLDivElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

  // Focus the email input when modal opens
  useEffect(() => {
    if (isOpen && emailInputRef.current) {
      emailInputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      // Focus trapping
      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          // Shift + Tab
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement?.focus();
          }
        } else {
          // Tab
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement?.focus();
          }
        }
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) return;

    setStatus('loading');

    // Simulate API call - replace with actual newsletter service integration
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      // For now, just simulate success
      setStatus('success');
      setMessage('Thank you for subscribing! Check your inbox for confirmation.');
      setEmail('');

      // Close modal after success
      setTimeout(() => {
        onClose();
        setStatus('idle');
        setMessage('');
      }, 2000);
    } catch {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="newsletter-modal-title"
    >
      <div
        ref={modalRef}
        className="modal-content max-w-md animate-slide-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[#e8e8e8]">
          <div className="flex items-start justify-between">
            <div>
              <h2 id="newsletter-modal-title" className="font-serif text-[24px] font-bold text-[#1a1a1a] tracking-[-0.02em]">
                Subscribe to Trade in Bharat
              </h2>
              <p className="mt-2 text-[14px] text-[#555] leading-[1.5]">
                Get the latest business & trade insights delivered to your inbox.
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-1 text-[#888] hover:text-[#1a1a1a] transition-colors duration-150"
              aria-label="Close newsletter subscription modal"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {status === 'success' ? (
            <div className="text-center py-4">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#dcfce7] flex items-center justify-center">
                <svg className="w-6 h-6 text-[#16a34a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-[#1a1a1a] font-medium text-[15px]">{message}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-[13px] font-medium text-[#1a1a1a] mb-1.5">
                    Email address
                  </label>
                  <input
                    ref={emailInputRef}
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 border border-[#d0d0d0] text-[14px] focus:outline-none focus:border-[#0066cc] transition-colors duration-150 rounded"
                    required
                    disabled={status === 'loading'}
                    aria-describedby={status === 'error' ? 'newsletter-error' : undefined}
                  />
                </div>

                {status === 'error' && (
                  <p id="newsletter-error" className="text-[13px] text-[#dc2626]" role="alert">{message}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full px-6 py-3.5 bg-[#0066cc] text-white text-[13px] font-bold tracking-[0.04em] uppercase hover:bg-[#0077dd] transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed rounded"
                >
                  {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
                </button>
              </div>

              <p className="mt-4 text-[11px] text-[#888] text-center">
                No spam. Unsubscribe anytime. We respect your privacy.
              </p>
            </form>
          )}
        </div>

        {/* What you'll get */}
        <div className="px-6 pb-6">
          <div className="p-4 bg-[#fafafa] border border-[#e8e8e8]">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#555] mb-3">
              What you&apos;ll receive
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#555]">
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 text-[#0066cc] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Weekly digest of business & trade insights</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 text-[#0066cc] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>New guides and how-to articles</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 text-[#0066cc] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Policy updates that affect your business</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// Inline newsletter form for footer
export function NewsletterForm({ variant = 'default' }: { variant?: 'default' | 'dark' }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) return;

    setStatus('loading');

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const isDark = variant === 'dark';

  return (
    <form onSubmit={handleSubmit} className="w-full">
      {status === 'success' ? (
        <p className={`text-[14px] font-medium ${isDark ? 'text-[#4ade80]' : 'text-[#16a34a]'}`}>
          Thank you for subscribing!
        </p>
      ) : status === 'error' ? (
        <p className={`text-[14px] font-medium ${isDark ? 'text-[#f87171]' : 'text-[#dc2626]'}`}>
          Something went wrong. Please try again.
        </p>
      ) : (
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className={`flex-1 min-w-0 px-4 py-3 text-[14px] rounded focus:outline-none transition-colors duration-150 ${isDark
                ? 'bg-[#1a1a1a] border border-[#3a3a3a] text-white placeholder-[#888] focus:border-[#60a5fa]'
                : 'border border-[#d0d0d0] text-[#1a1a1a] placeholder-[#888] focus:border-[#0066cc]'
              }`}
            required
            disabled={status === 'loading'}
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className={`px-6 py-3 text-[13px] font-bold tracking-[0.04em] uppercase transition-all duration-150 disabled:opacity-50 rounded whitespace-nowrap ${isDark
                ? 'bg-[#0066cc] text-white hover:bg-[#0077dd]'
                : 'bg-[#0066cc] text-white hover:bg-[#0055aa]'
              }`}
          >
            {status === 'loading' ? '...' : 'Subscribe'}
          </button>
        </div>
      )}
    </form>
  );
}
