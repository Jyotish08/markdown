import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/Accordion';

const faqs = [
  {
    q: 'Are my files uploaded to a server?',
    a: 'No. File to Markdown operates entirely client-side. Your files are parsed and converted locally in your browser, ensuring complete privacy.',
  },
  {
    q: 'What formats are currently supported?',
    a: 'We support PDF, DOCX, PPTX, XLSX, HTML, EPUB, TXT, CSV, XML, and JSON. We are continuously adding support for more formats.',
  },
  {
    q: 'Is there a file size limit?',
    a: 'Since processing happens locally, the limit is primarily dictated by your device\'s RAM. However, we recommend splitting extremely large PDFs (>500MB) for optimal performance.',
  },
  {
    q: 'Can I use this offline?',
    a: 'Yes. Once the web application is loaded, it requires no internet connection to perform conversions.',
  },
];

export function FAQ() {
  return (
    <section className="py-24">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-display-lg font-semibold tracking-tight text-text-high text-center mb-12">
          Frequently Asked Questions
        </h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{faq.q}</AccordionTrigger>
              <AccordionContent className="text-text-medium">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
