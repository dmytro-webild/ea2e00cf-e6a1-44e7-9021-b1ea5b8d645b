"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Share2, TrendingUp, Users, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="largeSizeMediumTitles"
        background="none"
        cardStyle="gradient-bordered"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Trending",
          id: "#features",
        },
        {
          name: "Stats",
          id: "#metrics",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
      ]}
      brandName="ViralPulse"
      button={{
        text: "Join Now",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      background={{
        variant: "radial-gradient",
      }}
      title="See What's Viral Right Now"
      description="Your ultimate hub for the most viral videos across the internet. Discover trending content before everyone else does."
      testimonials={[
        {
          name: "Alice Wang",
          handle: "@alice",
          testimonial: "ViralPulse helps me find top content for my channel daily!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-handsome-middle-aged-man-with-beard-hairstyle-dressed-elegant-formal-suit-textured-dark-background-studio_613910-19909.jpg",
        },
        {
          name: "Bob Smith",
          handle: "@bob",
          testimonial: "The best tool for social media trend tracking. Highly recommended.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beauty-vlogger-adjusting-camera_23-2148916349.jpg",
        },
        {
          name: "Charlie D",
          handle: "@char",
          testimonial: "Unbelievable speed. I never miss a trend anymore.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-organizing-live-shop_23-2149947439.jpg",
        },
        {
          name: "Diana Ross",
          handle: "@diana",
          testimonial: "Simple, powerful, and essential for content creators.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/male-graphic-designer-using-digital-tablet_1170-1092.jpg",
        },
        {
          name: "Evan G",
          handle: "@evan",
          testimonial: "Absolutely love the multi-platform aggregation.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/african-man-black-suit_1157-45552.jpg",
        },
      ]}
      buttons={[
        {
          text: "Get Started",
          href: "#features",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/social-media-concept-composition_23-2150169145.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-handsome-bearded-stylish-male-wearing-elegant-suit-dark-background_613910-11359.jpg",
          alt: "Portrait of handsome bearded stylish male",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-brutal-bearded-macho-male-dressed-suit-dark-grey-background_613910-9486.jpg",
          alt: "Portrait of brutal bearded macho male",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-businessman-with-smartphone-smiling-camera_23-2148112961.jpg",
          alt: "Happy businessman with smartphone",
        },
        {
          src: "http://img.b2bpic.net/free-photo/stylish-handsome-caucasian-man-posing-looking-camera-isolated-dark-background_613910-15062.jpg",
          alt: "A stylish handsome caucasian man",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cheerful-joyful-africa-american-female-poses-selfie-has-broad-smile-listens-favourite-track-headphones-enjoys-recreation-time-sits-cozy-cafeteria-people-entertainment-concept_273609-2772.jpg",
          alt: "Cheerful joyful African American female",
        },
      ]}
      marqueeItems={[
        {
          type: "text-icon",
          text: "Trending Now",
          icon: TrendingUp,
        },
        {
          type: "text",
          text: "Real-time updates",
        },
        {
          type: "text-icon",
          text: "Viral Content",
          icon: Zap,
        },
        {
          type: "text",
          text: "AI Powered",
        },
        {
          type: "text-icon",
          text: "Social Insights",
          icon: Share2,
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyThree
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Real-Time Tracking",
          tags: [
            "AI",
            "Fast",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/line-graph-data-analysis-icon_53876-20801.jpg",
        },
        {
          id: "f2",
          title: "Multi-Platform Sync",
          tags: [
            "Social",
            "Sync",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/securing-digital-world-cyberpunk-vision_23-2151997036.jpg",
        },
        {
          id: "f3",
          title: "Smart Analytics",
          tags: [
            "Insights",
            "Data",
          ],
          imageSrc: "http://img.b2bpic.net/free-vector/space-stream-overlay-game-twitch-ui-frame-border_107791-12143.jpg",
        },
      ]}
      title="Why ViralPulse?"
      description="Powerful features designed to keep you ahead of the curve."
    />
  </div>

  <div id="highlights" data-section="highlights">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Viral Dance Challenge",
          price: "10M+ Views",
          variant: "Instagram",
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-holding-tablet-with-colorful-icons_1232-736.jpg",
        },
        {
          id: "p2",
          name: "Cooking Hack #42",
          price: "5M+ Views",
          variant: "YouTube",
          imageSrc: "http://img.b2bpic.net/free-photo/digital-communication-social-media-graphic-words-icons_53876-122969.jpg",
        },
        {
          id: "p3",
          name: "Tech Review Leak",
          price: "8M+ Views",
          variant: "TikTok",
          imageSrc: "http://img.b2bpic.net/free-photo/blog-online-get-touch-digital-community-media_53876-120166.jpg",
        },
        {
          id: "p4",
          name: "Funny Cat Fails",
          price: "12M+ Views",
          variant: "YouTube",
          imageSrc: "http://img.b2bpic.net/free-photo/social-media-concept-composition_23-2150169165.jpg",
        },
        {
          id: "p5",
          name: "Morning Motivation",
          price: "4M+ Views",
          variant: "Instagram",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-woman-with-2000s-items_23-2149741994.jpg",
        },
        {
          id: "p6",
          name: "Workout Routine",
          price: "6M+ Views",
          variant: "TikTok",
          imageSrc: "http://img.b2bpic.net/free-photo/retro-vhs-packaging-with-neon-light_23-2149854306.jpg",
        },
      ]}
      title="Trending Now"
      description="See the top viral content currently dominating feeds."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          icon: TrendingUp,
          title: "Daily Trends Found",
          value: "500+",
        },
        {
          id: "m2",
          icon: Users,
          title: "Active Creators",
          value: "10k+",
        },
        {
          id: "m3",
          icon: Share2,
          title: "Total Shares Driven",
          value: "1M+",
        },
      ]}
      title="The Numbers Don't Lie"
      description="Join thousands of creators using ViralPulse."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Lee",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-blond-woman-teenage-girl-records-video-her-social-media-account-shows-makeup_1258-254654.jpg",
        },
        {
          id: "t2",
          name: "Mark D",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-office-holding-tablet_23-2148356266.jpg",
        },
        {
          id: "t3",
          name: "Elena K",
          imageSrc: "http://img.b2bpic.net/free-photo/authentic-small-youthful-marketing-agency_23-2150167348.jpg",
        },
        {
          id: "t4",
          name: "Sam W",
          imageSrc: "http://img.b2bpic.net/free-photo/hopeful-cheerful-cute-redhead-girlfriend-rooting-you-believe-win-smiling-supportive-satisfied-sh_1258-143196.jpg",
        },
        {
          id: "t5",
          name: "Jo B",
          imageSrc: "http://img.b2bpic.net/free-photo/male-white-shirt-holds-photo-camera-isolated-grey_613910-463.jpg",
        },
      ]}
      cardTitle="Creator Success"
      cardTag="Stories"
      cardAnimation="slide-up"
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "YouTube",
        "Instagram",
        "TikTok",
        "Facebook",
        "Twitch",
        "X",
        "Reddit",
      ]}
      title="Powered By Your Favorite Platforms"
      description="We aggregate data directly from top social media giants."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "How does it work?",
          content: "Our bots scan platform APIs to aggregate real-time viral trends.",
        },
        {
          id: "q2",
          title: "Is it free?",
          content: "Yes, basic features are free for all users.",
        },
        {
          id: "q3",
          title: "Which platforms are supported?",
          content: "Currently, we support YouTube, Instagram, TikTok, Facebook, and more.",
        },
      ]}
      title="Questions?"
      description="Find answers to common queries here."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Get in Touch"
      title="Ready to go viral?"
      description="Contact us today for custom analytics solutions."
      buttons={[
        {
          text: "Contact Us",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 ViralPulse. All rights reserved."
      bottomRightText="Built for creators."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
