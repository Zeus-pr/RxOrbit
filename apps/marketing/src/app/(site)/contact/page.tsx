import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact-form';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  'Write to RxOrbit',
  'Write to RxOrbit. The note is not open yet.',
  '/contact',
);

export default function ContactPage() {
  return (
    <main className="contact-page" data-tone="light">
      <h1 id="content" tabIndex={-1}>
        Write to RxOrbit
      </h1>
      <ContactForm />
    </main>
  );
}
