import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function FooterContact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = profile.contact.emailHref;
    }
  };

  return (
    <footer id="contact" className="scroll-mt-16 bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl">
              {profile.contact.heading}
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/70 sm:text-[15px]">
              {profile.contact.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={profile.contact.emailHref}
                className="inline-flex items-center gap-2 border border-white bg-white px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-transparent hover:text-white"
              >
                <Mail className="h-4 w-4" />
                <span>Kirim Email</span>
              </a>
            </div>
          </div>

          <div className="space-y-6 text-sm lg:col-span-5">
            <div>
              <p className="text-xs text-white/50">Email</p>
              <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={profile.contact.emailHref}
                  className="break-all text-white hover:underline sm:break-normal"
                >
                  {profile.contact.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Salin alamat email"
                  className="inline-flex w-fit shrink-0 items-center gap-1.5 border border-white/25 px-3 py-1.5 text-xs text-white/85 transition-colors hover:border-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emeraldDot" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs text-white/50">Lokasi</p>
              <p className="mt-1 text-white">{profile.contact.location}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.fullName}
          </p>
          <a href="#top" className="hover:text-white">
            Kembali ke atas ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
