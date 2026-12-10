import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy — WEB4TG Studio',
  description: 'Privacy Policy for WEB4TG Studio (web4tg.com) creator publishing and analytics integrations.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[var(--surface)] text-[var(--ink)] px-6 py-24">
      <div className="mx-auto max-w-3xl rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card-solid)] p-8 md:p-12 shadow-[var(--shadow-studio)]">
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[var(--ink)]">
              Privacy Policy
            </h1>
            <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
              WEB4TG Studio · web4tg.com · Last updated: December 10, 2026
            </p>
          </div>
          <Link
            href="/"
            className="rounded-full border border-[var(--border-strong)] px-4 py-1.5 font-mono text-xs uppercase text-[var(--ink)] hover:border-[var(--accent)]"
          >
            Back to site
          </Link>
        </div>

        <div className="space-y-6 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
          <p>
            This Privacy Policy explains how <strong className="text-[var(--ink)]">WEB4TG Studio</strong> (&quot;we&quot;, &quot;our&quot;,
            or &quot;the Application&quot;) collects, uses, and protects information when authorized creators connect
            their social media accounts, including TikTok, Instagram, Threads, YouTube, and Telegram.
          </p>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[var(--ink)]">1. Information We Access</h2>
            <p>We only access data explicitly authorized by the account owner via official OAuth 2.0 consent screens:</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-[var(--ink)]">TikTok Login Kit &amp; Display API (<code>user.info.basic</code>, <code>video.list</code>):</strong>{' '}
                creator display name, username, avatar URL, Open ID, and public video performance counters (views, likes, comments, shares).
              </li>
              <li>
                <strong className="text-[var(--ink)]">TikTok Content Posting API (<code>video.publish</code>, <code>video.upload</code>):</strong>{' '}
                creator posting capabilities (<code>/v2/post/publish/creator_info/query/</code>) and video files, captions, privacy settings,
                commercial disclosures, and AI-generated content flags (<code>is_aigc</code>) explicitly reviewed and confirmed by the creator.
              </li>
              <li>
                <strong className="text-[var(--ink)]">Other Connected Platforms (optional):</strong> account identifiers, post analytics, and media uploaded strictly by the creator.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[var(--ink)]">2. How We Use Information</h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Display connected creator profiles and video analytics inside the creator&apos;s private dashboard.</li>
              <li>Upload drafts or publish videos strictly after explicit creator review and consent confirmation.</li>
              <li>Automatically refresh OAuth tokens so authorized sessions remain active without storing platform passwords.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[var(--ink)]">3. Storage, Security &amp; No Third-Party Sharing</h2>
            <p>
              OAuth access/refresh tokens and analytics databases are stored on the creator&apos;s own secured device with owner-only file permissions.{' '}
              <strong className="text-[var(--ink)]">We never sell, rent, or share creator data or tokens with third parties, advertisers, or data brokers.</strong>
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[var(--ink)]">4. Data Retention &amp; Revocation</h2>
            <p>
              You may revoke API access at any time from your TikTok Account Settings (<em>Settings and privacy → Security → Manage app permissions</em>)
              or delete your local credentials file inside WEB4TG Studio. Upon revocation, all cached tokens and local analytics data can be deleted immediately.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[var(--ink)]">5. Contact</h2>
            <p>
              For privacy inquiries or data deletion requests, contact WEB4TG Studio at{' '}
              <a href="https://web4tg.com/" className="text-[var(--accent)] hover:underline">web4tg.com</a> or via Telegram{' '}
              <a href="https://t.me/w4tg_bot" target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:underline">@w4tg_bot</a>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
