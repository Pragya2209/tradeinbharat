import Link from 'next/link';
import { siteConfig } from '@/lib/config';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1a1a] text-[#d0d0d0]">
      {/* Main Footer */}
      <div className="border-b border-[#333]">
        <div className="container py-12 md:py-14">
          <div className="grid md:grid-cols-4 gap-10 md:gap-12">
            {/* Brand Column */}
            <div className="md:col-span-1">
              <Link href="/" className="block">
                <span className="masthead-title-compact text-[22px] text-white tracking-[-0.02em]">
                  TRADE IN BHARAT
                </span>
              </Link>
              <p className="mt-5 text-[14px] leading-[1.7] text-[#b0b0b0]">
                India-first business, trade & policy knowledge platform. 
                The educational arm of Tradoi.
              </p>
              <p className="mt-5 text-[14px] text-[#b0b0b0]">
                Part of{' '}
                <a 
                  href={siteConfig.tradoi.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6bb3f0] hover:text-white font-medium transition-colors duration-150"
                >
                  Tradoi Network
                </a>
              </p>
            </div>

            {/* Categories Column */}
            <div>
              <h3 className="text-[13px] font-bold uppercase tracking-[0.1em] text-white mb-5 pb-3 border-b border-[#444]">
                Categories
              </h3>
              <ul className="space-y-3">
                {siteConfig.mainNav.map((item) => (
                  <li key={item.href}>
                    <Link 
                      href={item.href}
                      className="text-[14px] text-[#c0c0c0] hover:text-white transition-colors duration-150"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h3 className="text-[13px] font-bold uppercase tracking-[0.1em] text-white mb-5 pb-3 border-b border-[#444]">
                Company
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/about" className="text-[14px] text-[#c0c0c0] hover:text-white transition-colors duration-150">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-[14px] text-[#c0c0c0] hover:text-white transition-colors duration-150">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="text-[14px] text-[#c0c0c0] hover:text-white transition-colors duration-150">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-[14px] text-[#c0c0c0] hover:text-white transition-colors duration-150">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <a 
                    href={siteConfig.tradoi.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] text-[#c0c0c0] hover:text-white transition-colors duration-150 inline-flex items-center gap-1.5"
                  >
                    Tradoi Marketplace
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>

            {/* Connect & Newsletter Column */}
            <div>
              <h3 className="text-[13px] font-bold uppercase tracking-[0.1em] text-white mb-5 pb-3 border-b border-[#444]">
                Connect
              </h3>
              <div className="flex items-center gap-3">
                <a 
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center text-[#d0d0d0] hover:text-[#ff0000] bg-[#252525] hover:bg-[#333] rounded transition-all duration-150"
                  aria-label="YouTube"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
                <a 
                  href={siteConfig.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center text-[#d0d0d0] hover:text-white bg-[#252525] hover:bg-[#333] rounded transition-all duration-150"
                  aria-label="Twitter"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a 
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center text-[#d0d0d0] hover:text-[#0077b5] bg-[#252525] hover:bg-[#333] rounded transition-all duration-150"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a 
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center text-[#d0d0d0] hover:text-[#e4405f] bg-[#252525] hover:bg-[#333] rounded transition-all duration-150"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a 
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center text-[#d0d0d0] hover:text-[#1877f2] bg-[#252525] hover:bg-[#333] rounded transition-all duration-150"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              </div>

              {/* Newsletter - Improved UX */}
              <div className="mt-8 pt-6 border-t border-[#444]">
                <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-white mb-4">
                  Newsletter
                </h4>
                <p className="text-[14px] text-[#b0b0b0] mb-4 leading-[1.6]">
                  Get the latest business & trade insights delivered to your inbox.
                </p>
                {/* Custom Newsletter Form for better UX */}
                <form className="space-y-3">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-4 py-3 bg-[#252525] border border-[#444] text-white text-[14px] placeholder-[#888] focus:outline-none focus:border-[#666] transition-colors duration-150"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full px-4 py-3 bg-white text-[#1a1a1a] text-[13px] font-bold tracking-[0.05em] hover:bg-[#f0f0f0] transition-colors duration-150 uppercase"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Better contrast and sizing */}
      <div className="bg-[#111]">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[14px] text-[#999]">
            <p className="font-medium">
              © {currentYear} Trade in Bharat. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <Link href="/privacy" className="hover:text-white transition-colors duration-150">
                Privacy
              </Link>
              <span className="text-[#444]">·</span>
              <Link href="/terms" className="hover:text-white transition-colors duration-150">
                Terms
              </Link>
              <span className="text-[#444]">·</span>
              <Link href="/contact" className="hover:text-white transition-colors duration-150">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
