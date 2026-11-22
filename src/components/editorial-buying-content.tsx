import { Link } from '@tanstack/react-router';
import type { EditorialContent } from '@/data/targeted-page-content';

export function EditorialLinks({ links }: { links: EditorialContent['links'] }) {
  return <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm">{links.map(link => <li key={link.path}><Link to={link.path} className="font-medium underline underline-offset-4">{link.label}</Link></li>)}</ul>;
}

export function EditorialBuyingContent({ content }: { content: EditorialContent }) {
  return <section className="mt-12 border-t pt-8">
    <div className="grid gap-6 md:grid-cols-2">{content.sections.map(section => <div key={section.heading}><h2 className="font-display text-xl font-semibold">{section.heading}</h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{section.text}</p></div>)}</div>
    <h2 className="mt-8 font-display text-2xl font-bold">Questions before you choose</h2>
    <div className="mt-4 divide-y border-y">{content.faqs.map(faq => <details open key={faq.q} className="py-4"><summary className="cursor-pointer font-semibold">{faq.q}</summary><p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{faq.a}</p></details>)}</div>
    <EditorialLinks links={content.links} />
  </section>;
}