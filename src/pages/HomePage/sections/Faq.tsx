import Accordion from "@/components/ui/Accordion";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";

const faqItems = [
  {
    title: "How long does it take to build and launch an HVAC website?",
    content: "Our typical custom HVAC website design takes 2 to 3 weeks from discovery to launch. We work fast through strategy, custom design, and performance development without delaying your marketing."
  },
  {
    title: "How do your websites drive emergency HVAC service calls?",
    content: "We design dedicated high-conversion dispatch flows with one-tap mobile phone triggers, prominent emergency service banners, and friction-free lead forms optimized for high-intent homeowners."
  },
  {
    title: "Will my website rank on local Google search results?",
    content: "Yes. Every Slate site includes local SEO foundations, HVAC schema markup, geo-targeted service area structures, and mobile page speed optimizations built for local search dominance."
  },
  {
    title: "Can you integrate with ServiceTitan, Housecall Pro, or Jobber?",
    content: "Absolutely. We seamlessly connect your booking buttons, contact forms, and instant quote widgets directly into ServiceTitan, Housecall Pro, Jobber, or your preferred CRM and dispatch tools."
  },
  {
    title: "Do I fully own my website and content after launch?",
    content: "100%. You own all code, assets, branding, and domain rights upon completion. There are zero mandatory lock-in subscriptions or hidden code ownership traps."
  },
  {
    title: "What do I need to provide to get started?",
    content: "Just your logo, list of core services, and service area zip codes/cities. We take care of industry copy, visual layout, responsive development, and final deployment."
  }
];

export default function FaqSection() {
  return (
    <div data-webild-section="faq" id="faq">
      <section className="py-20 bg-background" aria-label="Frequently Asked Questions">
        <div className="w-content-width mx-auto flex flex-col gap-10">
          <div className="flex flex-col items-center gap-2 text-center">
            <div className="px-3 py-1 mb-1 text-sm card rounded w-fit text-foreground">
              <p>Common Questions</p>
            </div>
            <TextAnimation
              text="HVAC Web Design FAQ"
              variant="fade-blur"
              gradientText={true}
              tag="h2"
              className="text-4xl md:text-6xl font-semibold leading-tight text-balance"
            />
            <TextAnimation
              text="Everything you need to know about our process, lead capture, and launch timeline."
              variant="fade-blur"
              gradientText={false}
              tag="p"
              className="text-lg md:text-xl text-accent max-w-2xl text-balance mt-1"
            />
          </div>

          <div className="max-w-3xl mx-auto w-full">
            <ScrollReveal variant="fade-blur">
              <Accordion items={faqItems} />
            </ScrollReveal>
          </div>

          <div className="flex flex-col items-center gap-4 pt-2 text-center">
            <p className="text-base text-accent">Have a specific question about your HVAC company?</p>
            <Button text="Email slatestuido@gmail.com" href="mailto:slatestuido@gmail.com" variant="primary" />
          </div>
        </div>
      </section>
    </div>
  );
}