'use client';

import { useState } from 'react';

/**
 * Newsletter CTA Section Component
 * 
 * A full-featured newsletter subscription section with loading/success/error states.
 * Used on the homepage.
 */
export default function NewsletterCTA() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) return;

    setStatus('loading');
    
    try {
      // Simulate API call - replace with actual newsletter service integration
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStatus('success');
      setEmail('');
      // Reset after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-[#fafafa] to-[#f5f5f5] border-t border-[#e8e8e8]">
      <div className="container">
        <div className="max-w-xl mx-auto text-center">
          {/* Small badge */}
          <span className="inline-block text-[10px] font-bold uppercase tracking-[0.12em] text-[#0066cc] mb-4">
            Newsletter
          </span>
          
          <h2 className="text-[26px] md:text-[32px] font-serif font-bold leading-[1.1] text-[#111] tracking-[-0.025em]">
            Stay ahead in Indian business & trade
          </h2>
          <p className="mt-4 text-[15px] text-[#555] leading-[1.6] max-w-md mx-auto">
            Expert insights, regulatory updates, and growth opportunities — delivered weekly.
          </p>
          
          {/* Form with state management */}
          <div className="mt-8">
            {status === 'success' ? (
              <div className="py-4 px-6 bg-[#dcfce7] border border-[#bbf7d0] rounded-lg max-w-md mx-auto">
                <div className="flex items-center justify-center gap-2 text-[#15803d]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-semibold text-[15px]">Thank you for subscribing!</span>
                </div>
                <p className="mt-1 text-[13px] text-[#166534]">Check your inbox for confirmation.</p>
              </div>
            ) : status === 'error' ? (
              <div className="py-4 px-6 bg-[#fee2e2] border border-[#fecaca] rounded-lg max-w-md mx-auto">
                <div className="flex items-center justify-center gap-2 text-[#dc2626]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span className="font-semibold text-[15px]">Something went wrong</span>
                </div>
                <p className="mt-1 text-[13px] text-[#b91c1c]">Please try again.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="input flex-1"
                    required
                    disabled={status === 'loading'}
                  />
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn btn-primary btn-md whitespace-nowrap px-8 disabled:opacity-70"
                  >
                    {status === 'loading' ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Subscribing...
                      </span>
                    ) : (
                      'Subscribe Free'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
          
          {/* Trust indicators */}
          <div className="mt-5 flex items-center justify-center gap-4 text-[11px] text-[#888]">
            <span className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-[#0d7a3e]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
              </svg>
              No spam
            </span>
            <span className="text-[#ddd]">•</span>
            <span className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-[#0d7a3e]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
              </svg>
              Unsubscribe anytime
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
