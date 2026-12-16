import Link from 'next/link';
import { SITE_AUTHOR } from '../../lib/siteConfig';

const CONTACT_EMAIL = 'sams02092000@gmail.com';
const MAILTO = `mailto:${CONTACT_EMAIL}?subject=Theme%20%26%20Color%20inquiry`;

const TOPICS = [
  {
    title: 'Report a wrong value',
    text: 'Every hex code and contrast ratio on the site is calculated, but if a number in a guide or tool looks wrong, tell us the page and the value. Corrections are checked and fixed, and the page date is updated.',
  },
  {
    title: 'Tool bugs and feature ideas',
    text: 'If the contrast checker, palette generator, color name finder or any other tool gives an odd result or does not work in your browser, describe what you did and what you expected to see.',
  },
  {
    title: 'Suggest a guide',
    text: 'Looking for colors we have not covered, such as a brand, app theme or framework palette tested for contrast? Send the topic and we will consider it for a future article.',
  },
  {
    title: 'Business and partnership questions',
    text: 'For questions about the site, collaborations or using our content with credit, email us with a short description of what you have in mind.',
  },
];

export default function ContactClient() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">Contact Us</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-10">
          Have a question, suggestion, or feedback about Theme &amp; Color? Email us and we&apos;ll get back to you as soon as we can.
        </p>

        <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2">Email</h2>
            <a
              href={MAILTO}
              className="text-xl sm:text-2xl font-semibold text-blue-700 dark:text-blue-300 hover:underline break-all"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2">Response time</h2>
            <p className="text-gray-700 dark:text-gray-300">We typically reply within 24–48 hours.</p>
          </div>

          <a
            href={MAILTO}
            className="inline-flex items-center justify-center rounded-lg bg-gray-900 dark:bg-white px-5 py-3 text-sm font-semibold text-white dark:text-gray-900 hover:opacity-90 transition-opacity"
          >
            Open email app
          </a>
        </div>

        <p className="mt-8 text-sm text-gray-500 dark:text-gray-400">
          Prefer not to use your mail app? Copy the address above and send a message from Gmail, Outlook, or any email client.
        </p>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-5">What You Can Contact Us About</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {TOPICS.map((topic) => (
              <div key={topic.title} className="rounded-xl border border-gray-200 dark:border-gray-700 p-5">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{topic.title}</h3>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{topic.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Who Reads Your Message</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            Theme &amp; Color is built and maintained by {SITE_AUTHOR.name}, a {SITE_AUTHOR.jobTitle.toLowerCase()}. Emails
            go straight to him, not to a ticket system. You can read more about the site and how the colors are checked on
            the{' '}
            <Link href="/about" className="text-blue-700 dark:text-blue-300 underline underline-offset-2">
              About page
            </Link>
            .
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            We only use your email address to reply to you. See the{' '}
            <Link href="/privacy" className="text-blue-700 dark:text-blue-300 underline underline-offset-2">
              privacy policy
            </Link>{' '}
            for details.
          </p>
        </section>
      </div>
    </div>
  );
}
