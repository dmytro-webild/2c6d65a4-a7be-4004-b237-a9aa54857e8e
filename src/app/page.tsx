"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import TeamCardEleven from '@/components/sections/team/TeamCardEleven';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="mediumLargeSizeLargeTitles"
        background="circleGradient"
        cardStyle="layered-gradient"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Viking Auto Spa"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "plain",
      }}
      title="Unmatched Auto Care for Your Vehicle"
      description="Professional detailing, oil changes, and complete auto repair services at Viking Auto Spa. Bring your car back to life."
      buttons={[
        {
          text: "Book Your Wash",
          href: "#pricing",
        },
        {
          text: "Call Service",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/man-washing-car-carwash-station-wearing-orange-vest_651396-3238.jpg?_wi=1"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Commitment"
      title="Excellence in Every Detail"
      description="At Viking Auto Spa, we combine cutting-edge technology with traditional craftsmanship to ensure your vehicle looks and performs its best."
      subdescription="From express washes to full engine diagnostics, we handle your car with professional care."
      imageSrc="http://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193575.jpg?_wi=1"
      mediaAnimation="slide-up"
      icon={ShieldCheck}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNineteen
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          tag: "Repair",
          title: "Engine Diagnostics & Oil",
          subtitle: "Top tier care",
          description: "High performance oil changes and repair services to keep your engine running smooth.",
          imageSrc: "http://img.b2bpic.net/free-photo/engineer-inspects-car-overhead-lift_482257-76181.jpg?_wi=1",
        },
        {
          tag: "Detail",
          title: "Interior Deep Cleaning",
          subtitle: "Refresh your ride",
          description: "Deep steam cleaning for upholstery, leather conditioning, and total sanitization.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193587.jpg?_wi=1",
        },
        {
          tag: "Protection",
          title: "Ceramic Coating",
          subtitle: "Maximum shine",
          description: "Professional ceramic coating that protects your paint and keeps your car shining like new.",
          imageSrc: "http://img.b2bpic.net/free-photo/headlight-lamp-car_1339-3036.jpg?_wi=1",
        },
      ]}
      title="Comprehensive Auto Services"
      description="State-of-the-art facilities and experienced staff dedicated to your car's longevity."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Essential",
          price: "$49",
          subtitle: "Quick Refresh",
          features: [
            "Exterior Foam Wash",
            "Wheel Deep Clean",
            "Tire Shine",
          ],
        },
        {
          id: "pro",
          badge: "Best Seller",
          price: "$129",
          subtitle: "The Full Detail",
          features: [
            "Basic Wash Features",
            "Interior Vacuuming",
            "Leather Treatment",
            "Dashboard Polish",
          ],
        },
        {
          id: "elite",
          badge: "Luxury",
          price: "$299",
          subtitle: "Master Spa Treatment",
          features: [
            "Full Pro Features",
            "Ceramic Paint Coating",
            "Engine Bay Clean",
            "Odour Removal",
          ],
        },
      ]}
      title="Premium Detailing Packages"
      description="Choose the best plan to revitalize your vehicle."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      groups={[
        {
          id: "g1",
          groupTitle: "Management & Tech",
          members: [
            {
              id: "m1",
              title: "John V.",
              subtitle: "Lead Mechanic",
              detail: "Certified master mechanic with 15+ years experience.",
            },
            {
              id: "m2",
              title: "Sarah D.",
              subtitle: "Detailing Specialist",
              detail: "Expert in ceramic coating and surface protection.",
            },
            {
              id: "m3",
              title: "Mark S.",
              subtitle: "Shop Manager",
              detail: "Dedicated to ensuring the highest quality standard.",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/man-preparing-wash-his-car_23-2148321811.jpg",
          imageAlt: "Man preparing to wash his car",
        },
      ]}
      title="Our Expert Detailers"
      description="Meet the team that keeps your vehicle in top condition."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Alice Johnson",
          date: "2024-01-10",
          title: "Amazing Results",
          quote: "My car looks brand new after the elite detailing package!",
          tag: "Ceramic Coating",
          avatarSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-with-phone-car-showroom_1303-21397.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/man-washing-car-carwash-station-wearing-orange-vest_651396-3238.jpg?_wi=2",
          imageAlt: "happy car owner",
        },
        {
          id: "t2",
          name: "David Smith",
          date: "2024-01-15",
          title: "Very Professional",
          quote: "Quick oil change and fantastic customer service. Highly recommend.",
          tag: "Oil Change",
          avatarSrc: "http://img.b2bpic.net/free-photo/man-gray-sweater-wipes-car-car-wash_1157-35958.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193575.jpg?_wi=2",
          imageAlt: "happy car owner",
        },
        {
          id: "t3",
          name: "Emma Brown",
          date: "2024-02-01",
          title: "Best in Town",
          quote: "Friendly team and my SUV has never looked cleaner.",
          tag: "Exterior Wash",
          avatarSrc: "http://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193151.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/engineer-inspects-car-overhead-lift_482257-76181.jpg?_wi=2",
          imageAlt: "happy car owner",
        },
        {
          id: "t4",
          name: "Chris Wilson",
          date: "2024-02-12",
          title: "Highly Satisfied",
          quote: "Detailed my engine bay perfectly. The best in the city.",
          tag: "Detailing",
          avatarSrc: "http://img.b2bpic.net/free-photo/cheerful-funny-kids-are-trying-fix-broken-car-busy-auto-service_613910-15264.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193587.jpg?_wi=2",
          imageAlt: "happy car owner",
        },
        {
          id: "t5",
          name: "Grace Lee",
          date: "2024-02-20",
          title: "Fast and Reliable",
          quote: "Always professional, always on time. Viking is my go-to.",
          tag: "General Repair",
          avatarSrc: "http://img.b2bpic.net/free-photo/stylish-elegant-woman-car-salon_1157-32014.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/headlight-lamp-car_1339-3036.jpg?_wi=2",
          imageAlt: "happy car owner",
        },
      ]}
      title="What Our Customers Say"
      description="Real feedback from our satisfied car owners."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Do I need to book in advance?",
          content: "Yes, we recommend booking online or via phone to ensure a spot for premium services.",
        },
        {
          id: "q2",
          title: "How long does a full detail take?",
          content: "A full detail typically takes 3 to 5 hours depending on vehicle size and package.",
        },
        {
          id: "q3",
          title: "Do you offer mobile services?",
          content: "Currently, all services are performed at our professional facility for optimal quality control.",
        },
      ]}
      title="Frequently Asked Questions"
      faqsAnimation="slide-up"
      description="Everything you need to know about our services."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      title="Ready for a Spa Day?"
      description="Book your appointment or get in touch with our team today."
      inputPlaceholder="Your email address"
      tag="Get In Touch"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Viking Auto Spa"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
