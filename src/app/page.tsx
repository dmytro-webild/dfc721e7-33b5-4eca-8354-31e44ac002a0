"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Database, Layers, Linkedin, Star, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeLargeTitles"
        background="noise"
        cardStyle="solid"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About Us",
          id: "#about",
        },
        {
          name: "Solutions",
          id: "#solutions",
        },
        {
          name: "Offerings",
          id: "#offerings",
        },
        {
          name: "Impact",
          id: "#impact",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Clifnova"
      button={{
        text: "Get Started",
        href: "#contact",
      }}
      animateOnLoad={true}
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplit
      background={{
        variant: "sparkles-gradient",
      }}
      imagePosition="right"
      title="Innovation Moves Tanzania Forward"
      description="Clifnova blends technology and vision to solve tomorrow's challenges today. Experience how we're building Africa's hybrid tech future."
      buttons={[
        {
          text: "Explore Our Story",
          href: "#about",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241207.jpg?_wi=1"
      imageAlt="Futuristic digital dashboard displaying analytics"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/african-american-business-woman-working-computer-bar_1303-10866.jpg",
          alt: "Woman watching business conference",
        },
        {
          src: "http://img.b2bpic.net/free-photo/elegant-businesswoman-summer-city_1157-20207.jpg",
          alt: "Employee examining company performance",
        },
        {
          src: "http://img.b2bpic.net/free-photo/set-designer-work-indoors_23-2149836962.jpg",
          alt: "Student taking notes",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-executive-looking-information_1098-2091.jpg",
          alt: "Hand holding futuristic screen",
        },
        {
          src: "http://img.b2bpic.net/free-photo/technician-making-sure-high-tech-facility-data-center-is-appropriately-equipped_482257-94430.jpg",
          alt: "Adult in nature with 3d geometric shapes",
        },
      ]}
      avatarText="Join over 5,000 innovators"
      marqueeItems={[
        {
          type: "text",
          text: "Innovative Solutions",
        },
        {
          type: "text-icon",
          text: "Data Driven Insights",
          icon: Database,
        },
        {
          type: "text",
          text: "Future-Proof Platforms",
        },
        {
          type: "text-icon",
          text: "Scalable Architecture",
          icon: Layers,
        },
        {
          type: "text",
          text: "Empowering Africa",
        },
      ]}
      marqueeSpeed={40}
      showMarqueeCard={true}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={true}
      heading={[
        {
          type: "text",
          content: "Pioneering the Future of Hybrid Tech in East Africa",
        },
      ]}
      buttons={[
        {
          text: "Our Vision",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/digital-art-inmersive-exhibition_23-2151428453.jpg?_wi=1"
      imageAlt="Abstract representation of interconnected tech ecosystem in Tanzania"
    />
  </div>

  <div id="solutions" data-section="solutions">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Fintech & Digital Finance",
          description: "Revolutionizing transactions with secure, intuitive platforms for growth.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/high-angle-hands-holding-smartphone_23-2150671596.jpg",
            imageAlt: "Fintech app screen",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-friends-reading-cell-phone-messages-car_23-2150104917.jpg",
            imageAlt: "Logistics app screen",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241207.jpg?_wi=2",
          imageAlt: "fintech app ui dark mode transactions",
        },
        {
          title: "AI & Data Transformation",
          description: "Leveraging intelligence to unlock insights and streamline complex operations.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/old-couturier-checking-fashion-sketches-atelier-working-modern-designs-with-laptop-tablet-experienced-designer-searching-handmade-models-online-needlework-handheld-shot_482257-67826.jpg",
            imageAlt: "AI analytics platform screen",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/close-up-worker-fixing-errors-affecting-servers-performance_482257-115381.jpg",
            imageAlt: "Digital transformation platform screen",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/digital-art-inmersive-exhibition_23-2151428453.jpg?_wi=2",
          imageAlt: "fintech app ui dark mode transactions",
        },
        {
          title: "Sustainable Urban Tech",
          description: "Building smarter, greener cities with integrated tech for community well-being.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-students_23-2148913245.jpg",
            imageAlt: "EdTech app screen",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/financial-manager-doing-accounting-work-pc-with-chroma-key-screen_482257-119729.jpg",
            imageAlt: "Smart city app screen",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-network-communications-science-background-with-low-poly-plexus-design_1048-13265.jpg?_wi=1",
          imageAlt: "fintech app ui dark mode transactions",
        },
      ]}
      showStepNumbers={true}
      title="Dynamic Solutions for a Connected Tomorrow"
      description="Clifnova's innovative platforms adapt to market needs, driving efficiency and growth across vital sectors."
    />
  </div>

  <div id="offerings" data-section="offerings">
      <ProductCardOne
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Clifnova FinFlow",
          price: "Custom Pricing",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-network-communications-science-background-with-low-poly-plexus-design_1048-13265.jpg?_wi=2",
          imageAlt: "Financial analytics software icon",
        },
        {
          id: "p2",
          name: "Clifnova LogiTrack",
          price: "Tailored Quote",
          imageSrc: "http://img.b2bpic.net/free-vector/gradient-geometric-business-card_23-2149293094.jpg",
          imageAlt: "AI logistics optimization icon",
        },
        {
          id: "p3",
          name: "Clifnova EnterpriseHub",
          price: "Consultation",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=mpqv97",
          imageAlt: "Digital transformation suite icon",
        },
        {
          id: "p4",
          name: "Clifnova SecureCloud",
          price: "Flexible Plans",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=8dl8y6",
          imageAlt: "Secure cloud infrastructure service icon",
        },
        {
          id: "p5",
          name: "Clifnova SmartSense",
          price: "Volume Based",
          imageSrc: "http://img.b2bpic.net/free-vector/abstract-techno-logo-templates-blue-yellow-colors_23-2147534592.jpg",
          imageAlt: "IoT solution icon",
        },
        {
          id: "p6",
          name: "Clifnova CyberGuard",
          price: "Annual Subscription",
          imageSrc: "http://img.b2bpic.net/free-vector/butterflay-logo-icon_125964-502.jpg",
          imageAlt: "Cybersecurity platform icon",
        },
      ]}
      title="Our Core Innovations"
      description="Explore the range of Clifnova's cutting-edge platforms and services."
    />
  </div>

  <div id="impact" data-section="impact">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Quantifying Our Impact"
      tag="Driven by Data"
      metrics={[
        {
          id: "m1",
          value: "15+",
          description: "Years of Combined Expertise",
        },
        {
          id: "m2",
          value: "200+",
          description: "Successful Deployments",
        },
        {
          id: "m3",
          value: "95%",
          description: "Client Satisfaction",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "http://img.b2bpic.net/free-photo/abstract-light-painting-dark_23-2149627924.jpg",
        "http://img.b2bpic.net/free-vector/logo-template-design_1195-92.jpg",
        "http://img.b2bpic.net/free-photo/cloud-computing-storage-loading_53876-13857.jpg",
        "http://img.b2bpic.net/free-photo/empty-business-card-with-modern-stationery-items_23-2148500521.jpg",
        "http://img.b2bpic.net/free-photo/bipoc-tech-guru-filming-technology-review-mini-rgb-lights-device-illuminating-different-colors-internet-show-host-showing-helpful-video-production-tool-subscribers_482257-74063.jpg",
        "http://img.b2bpic.net/free-vector/set-africa-logo-template_23-2148720489.jpg",
        "http://img.b2bpic.net/free-vector/virtual-currency-erupi-symbol-background-contactless-wallet-payment-vector_1017-46479.jpg",
      ]}
      title="Trusted by Industry Leaders"
      description="Our collaborations drive innovation and create lasting value."
      tag="Partners"
      tagIcon={Star}
      speed={40}
      showCard={true}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Amina Kassim",
          role: "CEO",
          company: "Kesho Finance",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-female-economist-working-office_23-2150167211.jpg",
          imageAlt: "Amina Kassim",
        },
        {
          id: "2",
          name: "Baraka Mchunga",
          role: "CTO",
          company: "LogiPro Solutions",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/executive-assistant-multinational-company-work-big-business-project_482257-113916.jpg",
          imageAlt: "Baraka Mchunga",
        },
        {
          id: "3",
          name: "Neema Juma",
          role: "Marketing Director",
          company: "DigitalFrontier Ltd.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-illustrator-drawing-tablet_23-2150040139.jpg",
          imageAlt: "Neema Juma",
        },
        {
          id: "4",
          name: "Khamis Suleiman",
          role: "Product Lead",
          company: "AI Innovate Hub",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/startup-employee-looking-business-charts-using-ai-software_482257-100453.jpg",
          imageAlt: "Khamis Suleiman",
        },
        {
          id: "5",
          name: "Zahra Ali",
          role: "Founder",
          company: "EcoTech Ventures",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-face-african-american-girl-looking-away_1262-3098.jpg",
          imageAlt: "Zahra Ali",
        },
        {
          id: "6",
          name: "David Njau",
          role: "Head of Partnerships",
          company: "Global Tech Co.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/solar-panel-factory-manager-shaking-hands-with-investor_482257-126190.jpg",
          imageAlt: "David Njau",
        },
      ]}
      kpiItems={[
        {
          value: "98%",
          label: "Project Success",
        },
        {
          value: "2x",
          label: "ROI Achieved",
        },
        {
          value: "5/5",
          label: "Average Rating",
        },
      ]}
      title="What Our Partners Say"
      description="Hear directly from industry leaders benefiting from Clifnova's solutions."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq1",
          title: "What makes Clifnova's 'hybrid tech' approach unique?",
          content: "Our hybrid approach integrates diverse technologies—from AI and IoT to blockchain and sustainable urban tech—to create bespoke solutions that address complex challenges in a holistic manner, combining the best of established and emerging innovations.",
        },
        {
          id: "faq2",
          title: "How does Clifnova ensure data security for enterprises?",
          content: "Data security is paramount. We implement multi-layered encryption, stringent access controls, regular security audits, and compliance with international data protection standards (e.g., GDPR, local regulations) to safeguard all client information and operations.",
        },
        {
          id: "faq3",
          title: "Can Clifnova tailor solutions for specific industry needs?",
          content: "Absolutely. Our expertise spans finance, logistics, urban development, and more. We specialize in custom solutions, working closely with clients to understand their unique requirements and develop platforms that drive specific strategic outcomes.",
        },
        {
          id: "faq4",
          title: "What is Clifnova's vision for East Africa's tech landscape?",
          content: "Our vision is to be a catalyst for technological advancement and digital inclusion in East Africa. We aim to empower businesses and communities with cutting-edge tools, foster local talent, and contribute to a digitally vibrant and economically prosperous region.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/blurred-night-lights_23-2148139330.jpg"
      imageAlt="Abstract lines of code and data algorithms"
      mediaAnimation="slide-up"
      title="Your Questions, Our Answers"
      description="Find quick answers to common inquiries about Clifnova's platform and services."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Connect"
      title="Ready to Transform Your Vision?"
      description="Partner with Clifnova to build tomorrow's solutions, today. Let's discuss your next innovation."
      buttons={[
        {
          text: "Get In Touch",
          href: "mailto:info@clifnova.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Clifnova"
      copyrightText="© 2024 Clifnova. All rights reserved."
      socialLinks={[
        {
          icon: Twitter,
          href: "https://twitter.com/clifnova",
          ariaLabel: "Twitter",
        },
        {
          icon: Linkedin,
          href: "https://linkedin.com/company/clifnova",
          ariaLabel: "LinkedIn",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
