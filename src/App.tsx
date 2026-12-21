import { useRef } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { AttributeStrip } from "./components/AttributeStrip";
import { About } from "./components/About";
import { ProductSection } from "./components/ProductSection";
import { Ingredients } from "./components/Ingredients";
import { HowToUse } from "./components/HowToUse";
import { CreatorVideos } from "./components/CreatorVideos";
import { Reviews } from "./components/Reviews";
import { Faq } from "./components/Faq";
import { ProductInformation } from "./components/ProductInformation";
import { ClosingCta } from "./components/ClosingCta";
import { Footer } from "./components/Footer";
import { StickyBuyBar } from "./components/StickyBuyBar";
import { useInView } from "./lib/useInView";

export default function App() {
  const heroCta = useRef<HTMLDivElement>(null);
  const closing = useRef<HTMLElement>(null);
  const footer = useRef<HTMLElement>(null);
  const productBuy = useRef<HTMLDivElement>(null);

  const hero = useInView(heroCta);
  const closingView = useInView(closing);
  const footerView = useInView(footer);
  const productBuyView = useInView(productBuy);
  // Hide the bar wherever another buy button is already on screen.
  const showBar = hero.above && !productBuyView.inView && !closingView.inView && !footerView.inView;

  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-button)] focus:bg-label focus:px-4 focus:py-3 focus:text-bottle"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero ref={heroCta} />
        <AttributeStrip />
        <About />
        <ProductSection buyRef={productBuy} />
        <Ingredients />
        <HowToUse />
        <CreatorVideos />
        <Reviews />
        <Faq />
        <ProductInformation />
        <ClosingCta ref={closing} />
      </main>
      <Footer ref={footer} />
      <StickyBuyBar visible={showBar} />
    </MotionConfig>
    </LazyMotion>
  );
}
