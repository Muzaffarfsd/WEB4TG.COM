import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service — WEB4TG Studio',
  description: 'Terms of Service for WEB4TG Studio (web4tg.com) creator publishing and analytics studio.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-[#f5f5f7] px-6 py-16">
      <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#111114] p-8 md:p-12 shadow-2xl">
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-white">Terms of Service</h1>
            <p className="mt-1 text-sm text-zinc-400">
              WEB4TG Studio · web4tg.com · Last updated: December 9, 2026
            </p>
          </div>
          <Link
            href="/"
            className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-zinc-200 hover:bg-white/10"
          >
            Back to site
          </Link>
        </div>

        <div className="space-y-6 text-[15px] leading-relaxed text-zinc-300">
          <p>
            By accessing or using <strong className="text-white">WEB4TG Studio</strong> (&quot;the Application&quot;,{' '}
            <a href="https://web4tg.com/" className="text-sky-400 hover:underline">web4tg.com</a>), you agree to be bound by these Terms of Service.
          </p>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-white">1. Purpose of the Application</h2>
            <p>
              WEB4TG Studio is a desktop creator publishing and analytics application enabling authorized account owners to view
              video performance metrics, prepare captions, and upload or publish their own videos to connected platforms
              (including TikTok via official Login Kit, Display API, and Content Posting API).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-white">2. Creator Responsibility &amp; Platform Compliance</h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>You may only connect social media accounts that you own or are legally authorized to manage.</li>
              <li>
                You remain solely responsible for all videos, audio tracks, captions, privacy selections, commercial content
                disclosures, and AI-generated content labels (<code>is_aigc</code>) submitted through the Application.
              </li>
              <li>
                Every upload or publication requires your explicit review and confirmation, including compliance with{' '}
                <a href="https://www.tiktok.com/legal/terms-of-service" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">
                  TikTok&apos;s Terms of Service
                </a>,{' '}
                <a href="https://www.tiktok.com/community-guidelines" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">
                  Community Guidelines
                </a>, and{' '}
                <a href="https://www.tiktok.com/legal/page/global/music-usage-confirmation/en" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">
                  Music Usage Confirmation
                </a>.
              </li>
              <li>Automated spam, unauthorized scraping, or misuse of third-party APIs is strictly prohibited.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-white">3. Disclaimers &amp; Third-Party Platforms</h2>
            <p>
              The Application is provided &quot;as is&quot; without warranties of any kind. API availability, rate limits,
              content moderation, and platform policies are controlled solely by the respective third-party platforms.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-white">4. Termination &amp; Revocation</h2>
            <p>
              You may stop using the Application and revoke third-party OAuth access at any time through your TikTok or
              social platform account settings.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-white">5. Contact</h2>
            <p>
              Questions regarding these Terms may be directed to{' '}
              <a href="https://web4tg.com/" className="text-sky-400 hover:underline">web4tg.com</a> or via Telegram{' '}
              <a href="https://t.me/w4tg_bot" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">@w4tg_bot</a>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
