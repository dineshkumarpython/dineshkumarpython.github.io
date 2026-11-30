import { useState, useCallback } from 'react';

export default function CopyEmail({ email }: { email: string }) {
  const [toastVisible, setToastVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Fallback for browsers without clipboard API
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setToastVisible(true);
    setTimeout(() => {
      setToastVisible(false);
      setCopied(false);
    }, 2500);
  }, [email]);

  return (
    <>
      <button
        onClick={copy}
        className="group flex items-center gap-3 px-6 py-4 rounded-xl border transition-all duration-200 w-full text-left hover:border-[var(--brand)] hover:bg-[var(--brand-dim)] focus-visible:outline-none"
        style={{ borderColor: 'var(--border)', background: 'var(--surface-1)' }}
        aria-label={`Copy email address ${email} to clipboard`}
        aria-live="polite"
        aria-atomic="true"
      >
        <span
          className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors"
          style={{ background: 'var(--brand-dim)' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--brand)' }} aria-hidden="true">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-xs mb-0.5" style={{ color: 'var(--text-muted)' }}>Email</p>
          <p className="font-mono text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
            {email}
          </p>
        </div>
        <span
          className="shrink-0 flex items-center gap-1 text-xs font-medium transition-colors"
          style={{ color: copied ? '#10b981' : 'var(--text-muted)' }}
        >
          {copied ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
              Copy
            </>
          )}
        </span>
      </button>

      {toastVisible && (
        <div
          className="toast"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          ✓ Email address copied to clipboard
        </div>
      )}
    </>
  );
}
