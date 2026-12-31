import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import ContentSection from '@/components/sections/ContentSection';
import FeatureGrid from '@/components/sections/FeatureGrid';
import CTABanner from '@/components/sections/CTABanner';
import Accordion from '@/components/ui/Accordion';
import ScrollReveal from '@/components/ui/ScrollReveal';

export const metadata = {
  title: 'Custom Salesforce Development',
  description: 'Custom Salesforce development for finance, operations, and specialist processes. Apex, Lightning components, integrations, and bespoke applications.',
  keywords: ['Salesforce development', 'Apex development', 'Lightning components', 'Salesforce integration', 'custom CRM development'],
  openGraph: {
    title: 'Custom Salesforce Development | Appdraft',
    description: 'Custom Salesforce development for finance, operations, and specialist processes.',
    url: 'https://appdraft.com/services/custom-development',
  },
  alternates: {
    canonical: 'https://appdraft.com/services/custom-development',
  },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Custom Salesforce Development',
  description: 'Custom Salesforce development services including Apex development, Lightning components, system integrations, and bespoke business applications.',
  provider: {
    '@type': 'Organization',
    name: 'Appdraft',
    url: 'https://appdraft.com',
  },
  serviceType: 'Software Development',
  areaServed: {
    '@type': 'Country',
    name: 'United Kingdom',
  },
};

// Contextual icons for Custom Development features
const icons = {
  pointToPoint: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  middleware: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
  ),
  document: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  accounting: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  ),
  payment: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
  ),
  telephony: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  ),
  automation: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  ),
};

const faqItems = [
  { title: 'What is the difference between Salesforce configuration and custom development?', content: 'Configuration means using Salesforce\'s built-in tools, including fields, layouts and reports, to set up the system without writing code. Custom development means writing Apex code or Lightning Web Components to build functionality that does not exist out of the box.' },
  { title: 'Do you build Salesforce integrations with third-party systems?', content: 'Yes. We integrate Salesforce with accounting software, ERP systems, marketing platforms, telephony, and custom internal tools. We have built our own Salesforce-Xero integration product as well as bespoke client solutions.' },
  { title: 'Do you work on fixed price or time and materials?', content: 'Time and materials. Most fixed-price quotes will factor in an element of risk of overrun, so they are often inflated, which we think is unfair to the client. With time and materials you only pay for what you actually consume. We give clear estimates upfront and keep you informed throughout.' },
  { title: 'When does it make sense to build custom versus using an AppExchange app?', content: 'AppExchange apps are faster and lower risk for common requirements. Custom development makes sense when you have a specific workflow no off-the-shelf app covers, when data security prevents third-party access, or when the long-term licensing cost of an app exceeds a one-off build.' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map(item => ({ '@type': 'Question', name: item.title, acceptedAnswer: { '@type': 'Answer', text: item.content } })),
};

const developmentTypes = [
  {
    title: 'Finance and procurement tools',
    content: 'Purchase order tracking, credit control workflows, payment scheduling, quote-to-cash automation.',
  },
  {
    title: 'Operational and inventory systems',
    content: 'Inventory tools, asset tracking, project and task coordination.',
  },
  {
    title: 'Specialist process platforms',
    content: 'Patient management systems and other tailored solutions for regulated or complex service environments.',
  },
];

const examples = [
  { title: 'Deal Builder', description: 'Quotes built on the opportunity, with bundles, margin and tax worked out on every line, and a branded PDF at the end.', href: '/accelerators/deal-builder', link: 'See Deal Builder' },
  { title: 'Salesforce and Xero', description: 'Invoices raised from the Salesforce record, with payments, credit notes and status coming back from Xero.', href: '/accelerators/salesforce-xero', link: 'See Salesforce and Xero' },
  { title: 'Performance dashboards', description: 'Interactive dashboards inside Salesforce, with targets measured to the day and the records behind every number.', href: '/accelerators/performance-dashboard', link: 'See the dashboard' },
  { title: 'Custom Agentforce sales agents', description: 'An agent that qualifies new leads and books meetings with the right person, built for a European manufacturer.', href: '/case-studies/agentforce-sdr-lead-qualification-european-manufacturer', link: 'Read the case study' },
  { title: 'Account plans', description: 'A relationship map showing who influences a deal, next to a grid of what each customer has bought and what they could buy next.' },
  { title: 'Companies House lookup', description: 'Find a UK company from the account page and bring its details, filings and officers into Salesforce without retyping.' },
];

const integrationFeatures = [
  { icon: icons.pointToPoint, title: 'Point-to-point Integrations', description: 'Direct integrations with external services for seamless data flow.' },
  { icon: icons.middleware, title: 'Middleware Solutions', description: 'Fast to implement and easy to scale middleware-based solutions.' },
];

const partnerTools = [
  { icon: icons.document, title: 'Document Generation', description: 'Document generation and e-signature platforms.' },
  { icon: icons.accounting, title: 'Accounting Connectors', description: 'Accounting system connectors for financial data sync.' },
  { icon: icons.payment, title: 'Payment Processing', description: 'Payment processing and invoicing tools.' },
  { icon: icons.telephony, title: 'Telephony Integration', description: 'Telephony integrations for call management.' },
  { icon: icons.automation, title: 'Automation Middleware', description: 'Middleware for system-to-system automation.' },
];

const whenMakesSense = [
  { title: "You've outgrown spreadsheets or manual workarounds", content: "When manual processes become a bottleneck, it's time to automate. We'll help you move from spreadsheets to structured, scalable solutions." },
  { title: "You're using disconnected tools that make reporting a pain", content: "Scattered data across multiple tools makes reporting difficult and error-prone. We can bring it all together in Salesforce." },
  { title: "You're switching between systems to complete simple tasks", content: "Context switching wastes time and causes errors. We'll streamline your workflows into a single platform." },
  { title: "Your teams or processes don't fit the standard CRM model", content: "Not every business fits into a standard template. We build custom solutions that match how you actually work." },
  { title: "You want to automate something slow, repetitive, or error-prone", content: "Automation reduces errors and frees up your team for higher-value work. We'll identify and automate the right processes." },
];

export default function CustomDevelopment() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PageHero
        badge="Custom Development"
        title="Custom Salesforce development,"
        highlight="built around your business"
        description="We build custom components inside Salesforce using the best AI tooling available, and pass the savings directly on to you. You can do more with less, and end up with a Salesforce that works specifically for you, for a modest investment."
        image="/images/services/custom-development.jpg"
        imageAlt="Custom Salesforce development"
        buttons={[
          { label: 'Discuss Your Project', href: '/contact', primary: true },
        ]}
      />

      <ContentSection
        title="What we mean by custom development"
        subtitle="Our aim is to build systems that your team can rely on and that genuinely support your goals. We've helped clients build:"
        background="white"
      >
        <Accordion items={developmentTypes} defaultOpen={[0]} />
        <ScrollReveal className="mt-8">
          <p className="text-lg text-gray-700 leading-relaxed text-center">
            Some solutions are built entirely within Salesforce. Others involve integrating with third-party platforms to create a joined-up experience.
          </p>
        </ScrollReveal>
      </ContentSection>

      <ContentSection
        title="Examples of what we've built"
        background="gray"
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {examples.map((example) => (
            <div key={example.title} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-card flex flex-col">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{example.title}</h3>
              <p className="text-gray-600 leading-relaxed">{example.description}</p>
              {example.href && (
                <Link href={example.href} className="mt-4 font-semibold text-[#19779b] hover:text-[#14698c]">
                  {example.link}
                </Link>
              )}
            </div>
          ))}
        </div>
      </ContentSection>

      <ContentSection
        title="More for a modest investment"
        background="white"
        centered={false}
      >
        <ScrollReveal>
          <div className="max-w-4xl space-y-4 text-lg text-gray-700 leading-relaxed">
            <p>
              Custom development used to be hard to justify unless you had a large budget. AI has changed that. We are a Salesforce partner that uses it to its fullest extent, which takes much of the time out of building.
            </p>
            <p>
              We pass that saving directly on to our clients. You can do more with less investment, and the result is a customised Salesforce that works specifically for you.
            </p>
          </div>
        </ScrollReveal>
      </ContentSection>

      <ContentSection
        title="Integrations and external services"
        subtitle="Many of the most effective solutions rely on integration. We've delivered:"
        background="gray"
      >
        <FeatureGrid features={integrationFeatures} columns={2} variant="card" />
        <ScrollReveal className="mt-8">
          <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto">
            We also work with trusted partners and AppExchange tools to help you connect what matters without overcomplicating the setup.
          </p>
        </ScrollReveal>
      </ContentSection>

      <ContentSection
        title="Custom development makes sense when:"
        background="white"
      >
        <Accordion items={whenMakesSense} />
      </ContentSection>

      <ContentSection
        title="Trusted partners and proven tools"
        subtitle="We've worked with a range of trusted partners to extend what Salesforce can do:"
        background="gray"
      >
        <FeatureGrid features={partnerTools} columns={3} variant="card" />
        <ScrollReveal className="mt-8">
          <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto">
            We don't just plug things in. We help you choose the right tools, set them up properly, and make sure they work alongside what you've already built.
          </p>
        </ScrollReveal>
      </ContentSection>

      <ContentSection title="Frequently asked questions" background="white">
        <Accordion items={faqItems} />
      </ContentSection>

      <ContentSection background="white">
        <CTABanner
          title="Need something specific?"
          description="Book a call and we'll explore how Salesforce can support more of your business, not just your sales team."
          primaryButton={{ label: 'Book A Call', href: '/contact' }}
          variant="gradient"
        />
      </ContentSection>
    </>
  );
}
