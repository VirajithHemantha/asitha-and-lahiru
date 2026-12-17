import React, { useEffect, useState } from 'react';
import { Link2, Copy, Check, MessageSquareText } from 'lucide-react';
import { PREFIXES, PrefixLabel, buildDisplayName, buildGreeting, buildGuestLink } from './guestLink';
import { WEDDING } from './config';

const buildMessage = (displayName: string, link: string) =>
  `${buildGreeting(displayName)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${WEDDING.couple.groom} & ${WEDDING.couple.bride}`;

export default function Admin() {
  const [prefix, setPrefix] = useState<PrefixLabel>('Mr.');
  const [guestName, setGuestName] = useState('');
  const [generated, setGenerated] = useState<{ link: string; greeting: string; message: string } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2000);
    return () => clearTimeout(t);
  }, [toast]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = buildDisplayName(prefix, guestName);
    if (!displayName) return;

    const link = buildGuestLink(window.location.origin, prefix, guestName);
    setGenerated({ link, greeting: buildGreeting(displayName), message: buildMessage(displayName, link) });
  };

  const copy = async (text: string, note: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for browsers that block the async clipboard API (e.g. non-HTTPS).
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    setToast(note);
  };

  const fieldClass =
    'w-full rounded-[10px] border border-[#c9a24c]/45 bg-white px-4 py-3 text-[#4d412f] placeholder:text-[#b9a888] focus:border-[#a07c2c] focus:outline-none focus:ring-1 focus:ring-[#c9a24c]/40 transition-colors';
  const copyBtn =
    'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold transition disabled:cursor-not-allowed disabled:opacity-40';

  return (
    <div
      className="h-[100dvh] overflow-y-auto bg-[#fbf8f1] px-4 py-12"
      style={{ fontFamily: "'Montserrat', Arial, sans-serif" }}
    >
      <div className="mx-auto max-w-xl rounded-[28px] bg-gradient-to-b from-[#ecd9a0] via-[#c9a24c] to-[#a07c2c] p-[1.5px] shadow-[0_40px_80px_-40px_rgba(120,86,30,0.5)]">
        <div className="rounded-[26.5px] bg-white p-6 md:p-10">
          <h1 className="mb-1 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.34em] text-[#a07c2c]">
            <Link2 className="h-5 w-5 text-[#c9a24c]" />
            Invitation Links
          </h1>
          <p className="mb-8 text-center text-sm text-[#8a7a60]">
            {WEDDING.couple.groom} &amp; {WEDDING.couple.bride}
          </p>

          <form onSubmit={handleGenerate} className="space-y-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="prefix" className="text-[0.85rem] font-semibold text-[#a07c2c]">
                Select Prefix
              </label>
              <select
                id="prefix"
                value={prefix}
                onChange={(e) => setPrefix(e.target.value as PrefixLabel)}
                className={fieldClass}
              >
                {PREFIXES.map((p) => (
                  <option key={p.code} value={p.label}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="guest-name" className="text-[0.85rem] font-semibold text-[#a07c2c]">
                Guest Name
              </label>
              <input
                id="guest-name"
                type="text"
                placeholder="e.g. Sanjaya"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className={fieldClass}
                required
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-br from-[#c9a24c] to-[#a07c2c] py-4 font-bold text-white shadow-[0_14px_30px_-12px_rgba(120,86,30,0.6)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
            >
              <MessageSquareText className="h-4 w-4" />
              Generate Link
            </button>
          </form>

          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-[#c9a24c]/35 bg-[#fdfaf2] p-4">
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#a07c2c]">Link</p>
              <p className="break-all text-sm text-[#4d412f]">
                {generated ? (
                  <a href={generated.link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    {generated.link}
                  </a>
                ) : (
                  <span className="text-[#b9a888]">Fill in the form and click Generate Link.</span>
                )}
              </p>
            </div>

            {generated && (
              <div className="rounded-2xl border border-[#c9a24c]/35 bg-white p-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#a07c2c]">Message preview</p>
                <p className="mb-3 text-lg font-semibold text-[#a07c2c]">{generated.greeting}</p>
                <pre className="whitespace-pre-wrap break-words text-[0.9rem] leading-[1.7] text-[#4d412f]" style={{ fontFamily: 'inherit' }}>
                  {generated.message}
                </pre>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                disabled={!generated}
                onClick={() => generated && copy(generated.link, 'Link copied!')}
                className={`${copyBtn} border border-[#c9a24c]/50 text-[#a07c2c] hover:bg-[#c9a24c]/10`}
              >
                <Copy className="h-4 w-4" />
                Copy Link Only
              </button>
              <button
                type="button"
                disabled={!generated}
                onClick={() => generated && copy(generated.message, 'Message copied!')}
                className={`${copyBtn} bg-gradient-to-br from-[#c9a24c] to-[#a07c2c] text-white shadow-[0_10px_20px_-12px_rgba(120,86,30,0.7)]`}
              >
                <Copy className="h-4 w-4" />
                Copy Full Message
              </button>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#4d412f] px-5 py-2.5 text-sm font-semibold text-white shadow-lg"
        >
          <Check className="h-4 w-4 text-[#ecd9a0]" />
          {toast}
        </div>
      )}
    </div>
  );
}
