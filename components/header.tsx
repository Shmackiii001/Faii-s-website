"use client";
import Shad from "@/components/three";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, SplitText, CustomEase);
type HeaderProps = { home?: boolean; lifestyle?: boolean; blog?: boolean };

const content = {
  home: {
    label: "LAW · LIFE · THE SPACE BETWEEN",
    title: "Faith Tee",
    subtitle: "A life of purpose, curiosity & becoming.",
    monogram: "F",
  },
  lifestyle: {
    label: "LIFE, IN LITTLE DETAILS",
    title: "Life lately",
    subtitle: "A living scrapbook of what makes a life feel full.",
    monogram: "L",
  },
  blog: {
    label: "THOUGHTS, GATHERED",
    title: "The journal",
    subtitle: "Notes from the work, the learning, the living.",
    monogram: "J",
  },
};

export default function Header({ home, lifestyle }: HeaderProps) {
  useGSAP(() => {
    let split = SplitText.create(".title", { type: "chars" });
    gsap.from(split.chars, {
      ease: CustomEase.create(
        "custom",
        "M0,0,C0.126,0.382,0.282,0.674,0.44,0.822,0.632,1.002,0.818,1.001,1,1",
      ),
      x: "random(-100, 100)",
      y: "random(-100, 100)",
      stagger: 0.1,
      onComplete: () => split.revert(), // <-- restores original innerHTML
    });
  });

  const page = home
    ? content.home
    : lifestyle
      ? content.lifestyle
      : content.blog;
  return (
    <header
      className={`hero ${home ? "hero-home" : lifestyle ? "hero-life" : "hero-journal"}`}
    >
      {home?(<div className="backdrop">

      </div>):""}
      <div className="hero-wrap">
        <div className="hero-wordmark">
          <span className="wordmark-star">✳</span> FK
          <span className="wordmark-dot">.</span>
        </div>
        <div className="hero-text">
          <span className="hero-kicker">{page.label}</span>
          <h1 className="title">{page.title}</h1>
          <p>{page.subtitle}</p>
        </div>
        {home ? (
          <div className="hero-portrait">
            {/* <div
              className="portrait-image"
              role="img"
              aria-label="Portrait of Faith Kepchemboi"
            /> */}
            <Shad />
            <span className="portrait-label">
              LAW · LIFE · PERSPECTIVE <i>✳</i>
            </span>
          </div>
        ) : (
          <div className="hero-letter" aria-hidden="true">
            {page.monogram}
          </div>
        )}
        <div className="hero-bottom-note">
          <span>PERSONAL PORTFOLIO</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
        <span className="hero-star" aria-hidden="true">
          ✳
        </span>
      </div>
    </header>
  );
}
