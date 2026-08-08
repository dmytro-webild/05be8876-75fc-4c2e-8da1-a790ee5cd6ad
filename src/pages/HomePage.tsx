import AboutText from '@/components/sections/about/AboutText';
import ContactCta from '@/components/sections/contact/ContactCta';
import FeaturesDetailedCards from '@/components/sections/features/FeaturesDetailedCards';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import HeroBillboardBrand from '@/components/sections/hero/HeroBillboardBrand';
import MetricsMediaCards from '@/components/sections/metrics/MetricsMediaCards';
import PricingMediaCards from '@/components/sections/pricing/PricingMediaCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBillboardBrand
      brand="WEBSITES BUILT FOR HVAC."
      description="High-performance websites designed specifically for HVAC companies to build trust and generate more calls."
      primaryButton={{
        text: "Book A Free Strategy Call",
        href: "#contact",
      }}
      secondaryButton={{
        text: "View Our Work",
        href: "#work",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-ventilation-system_23-2149388966.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="why" data-section="why">
    <SectionErrorBoundary name="why">
          <AboutText
      title="We don't build generic websites. We build growth engines for HVAC firms."
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <FeaturesDetailedCards
      tag="Our Expertise"
      title="Full-Stack HVAC Web Solutions"
      description="Everything you need to convert local searchers into booked calls."
      items={[
        {
          title: "Strategy & SEO",
          description: "Local search optimization tailored for HVAC service areas.",
          tags: [
            "Strategy",
            "SEO",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/3d-geometric-abstract-twist-background_1048-16965.jpg",
        },
        {
          title: "Custom Design",
          description: "Expensive-looking sites that build immediate trust.",
          tags: [
            "Design",
            "UX",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-office-interior-design_23-2151826253.jpg",
        },
        {
          title: "Conversion Engineering",
          description: "Optimized call-to-action flows for mobile emergency calls.",
          tags: [
            "Development",
            "CRO",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-using-smart-home-application-software-touching-screen-turn-light-by-mobile-phone_482257-1934.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="work" data-section="work">
    <SectionErrorBoundary name="work">
          <FeaturesImageBento
      tag="Featured Work"
      title="HVAC Concepts"
      description="Polished, industry-specific web concepts that drive revenue."
      items={[
        {
          title: "Apex HVAC",
          description: "High-end residential demo",
          imageSrc: "http://img.b2bpic.net/free-photo/concentrated-young-colleagues-sitting-office-coworking_171337-17709.jpg",
        },
        {
          title: "Summit Climate",
          description: "Corporate HVAC demo",
          imageSrc: "http://img.b2bpic.net/free-photo/view-3d-buttons_23-2149917533.jpg",
        },
        {
          title: "Nexus Heating",
          description: "Advanced tech demo",
          imageSrc: "http://img.b2bpic.net/free-photo/ideas-concept-laptop-screen_53876-94888.jpg",
        },
        {
          title: "Apex HVAC",
          description: "High-end residential demo",
          imageSrc: "http://img.b2bpic.net/free-photo/business-people-working-laptop_53876-25059.jpg",
        },
        {
          title: "Summit Climate",
          description: "Corporate HVAC demo",
          imageSrc: "http://img.b2bpic.net/free-photo/technical-service-man-showing-wooden-toy-car-grey-t-shirt_176474-11162.jpg",
        },
        {
          title: "Nexus Heating",
          description: "Advanced tech demo",
          imageSrc: "http://img.b2bpic.net/free-photo/ideas-creation-design-process-icon_53876-132253.jpg",
        },
        {
          title: "Apex HVAC",
          description: "High-end residential demo",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-computer-desk_23-2151004325.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="process" data-section="process">
    <SectionErrorBoundary name="process">
          <PricingMediaCards
      tag="The Slate Blueprint"
      title="From Discovery to Launch"
      description="Our proven 5-step framework."
      plans={[
        {
          tag: "Step 1-3",
          price: "Blueprint",
          period: "Launch",
          features: [
            "Discovery Call",
            "Brand Strategy",
            "Wireframing",
          ],
          primaryButton: {
            text: "Start",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/web-design-online-technology-content-concept_53876-123927.jpg",
        },
        {
          tag: "Step 4-5",
          price: "Development",
          period: "Live",
          features: [
            "UI Design",
            "Performance Build",
            "Deployment",
          ],
          primaryButton: {
            text: "Contact",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-graphic-design-office_23-2151345419.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="why-hvac" data-section="why-hvac">
    <SectionErrorBoundary name="why-hvac">
          <MetricsMediaCards
      tag="Industry-Specific"
      title="We Understand HVAC"
      description="Emergency calls, seasonality, and local dominance are our specialties."
      metrics={[
        {
          value: "90%",
          title: "Emergency Ready",
          description: "Optimized paths for urgent customer needs.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-abstract-background-flowing-particles_1048-14872.jpg",
        },
        {
          value: "Local",
          title: "Geo-Optimization",
          description: "Built to rank in your specific service area.",
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-freelancer-working-from-home-using-financial-graphs_482257-119054.jpg",
        },
        {
          value: "High",
          title: "Lead-Gen Focused",
          description: "Every element of your site drives conversion.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-motion-flow-background-with-digital-particles_1048-12441.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Get Started"
      text="Your HVAC business deserves a better first impression."
      primaryButton={{
        text: "Book A Free Strategy Call",
        href: "#",
      }}
      secondaryButton={{
        text: "Get in touch",
        href: "#",
      }}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
