"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WHATSAPP = "https://chat.whatsapp.com/GcCHMlJ9WY8Azge2ZgXkIg";
const INSTAGRAM = "https://www.instagram.com/humbleclub.bali/";
const DIRECTIONS = "https://www.google.com/maps/search/?api=1&query=Humble+Club+Kedungu+Bali";

const nav = [
  ["About", "about"],
  ["Offering", "offering"],
  ["Classes", "classes"],
  ["Memberships", "memberships"],
  ["Visit", "visit"],
];

const offerings = [
  {
    id: "gym",
    name: "Gym",
    title: "Train with purpose.",
    copy: "Indoor strength and cardio, outdoor calisthenics, and dedicated spaces for intentional movement.",
    features: ["Air-conditioned strength & cardio", "Outdoor functional gym", "Yoga and Pilates studio", "Group classes"],
    image: "/images/gym3.webp",
    position: "center 42%",
  },
  {
    id: "recovery",
    name: "Recovery",
    title: "Make space to reset.",
    copy: "Heat, cold and guided treatments bring body and mind back into balance.",
    features: ["Traditional rock sauna", "Steam room and jacuzzi", "Ice bath", "Massage treatments"],
    image: "/images/recovery2.webp",
    position: "center",
  },
  {
    id: "cafe",
    name: "Café",
    title: "Good food. Good company.",
    copy: "Health-focused meals and restorative drinks for post-training refuels and slow afternoons.",
    features: ["Wholesome meals and snacks", "Build your own dishes", "Recovery-focused drinks", "Space to unwind and connect"],
    image: "/images/food6.webp",
    position: "center",
  },
  {
    id: "coworking",
    name: "Co-working",
    title: "Deep work, lighter days.",
    copy: "A calm workspace with green views, ocean breeze and everything a focused workday needs.",
    features: ["Dedicated personal desk", "Private call rooms", "Meeting rooms and silent zone", "Ergonomic chairs and monitors"],
    image: "/images/coworking4.webp",
    position: "center",
  },
];

const classGroups = [
  {
    name: "Yoga & Pilates",
    image: "/images/class6.webp",
    classes: [
      ["Soft Vinyasa & Hatha", "A calm, steady practice with breathwork and meditation.", "All levels — 60 min"],
      ["Dynamic Yoga", "Strong sequences, controlled transitions and athletic movement.", "All levels — 60 min"],
      ["Yin Yoga", "Long-held poses for deep release and relaxation.", "All levels — 60 min"],
      ["Mat Pilates", "Low-impact movement for core strength, posture and control.", "All levels — 60 min"],
    ],
  },
  {
    name: "Mobility",
    image: "/images/class5.webp",
    classes: [
      ["Upper Body", "Shoulder freedom, scapular control and stronger overhead movement.", "All levels — 60 min"],
      ["Lower Body", "Healthy hips, stable knees and stronger movement from the ground up.", "All levels — 60 min"],
      ["Spine", "Spinal flexibility, articulation and supportive core control.", "All levels — 60 min"],
    ],
  },
  {
    name: "Strength & Skill",
    image: "/images/strenght2.webp",
    classes: [
      ["Functional Strength", "Strength sets and conditioning with technique at the centre.", "All levels — 45–60 min"],
      ["Calisthenics", "Bodyweight strength, rings basics and progressive skill work.", "All levels — 60 min"],
      ["Handstands", "Balance, alignment and shoulder strength through progressive drills.", "All levels — 60 min"],
      ["Backbends", "Safe spinal extension, chest opening and balanced stability.", "All levels — 60 min"],
    ],
  },
];

type Plan = { name: string; duration: string; price: string; detail: string; tag?: string };
const planGroups: { name: string; note: string; plans: Plan[] }[] = [
  {
    name: "Long term",
    note: "All prices in IDR, plus 10% tax and 5% service charge.",
    plans: [
      { name: "Essential", duration: "4 weeks — facilities", price: "2.1M", detail: "Gym and recovery access, tote bag and 10% café discount." },
      { name: "All In", duration: "4 weeks", price: "2.6M", detail: "Unlimited classes, gym and recovery, guest pass and member benefits." },
      { name: "Practice", duration: "12 weeks", price: "6.7M", detail: "Full access, massage, tote bag, T-shirt and regular guest passes." },
      { name: "Committed", duration: "6 months", price: "12.2M", detail: "Full access, massage, goodie bag and one membership freeze.", tag: "Save 20%" },
      { name: "Full Life", duration: "12 months", price: "22.8M", detail: "A year of full access, massage, goodie bag and extended freeze.", tag: "Save 27%" },
    ],
  },
  {
    name: "Short term",
    note: "Full-access stays include gym, recovery and one class per day.",
    plans: [
      { name: "Drop in", duration: "1 day", price: "350K", detail: "A full day of gym, recovery and one class." },
      { name: "Escape", duration: "3 days", price: "900K", detail: "Three days of full access with one class each day." },
      { name: "Reset", duration: "1 week", price: "1.2M", detail: "Seven days of full access with one class each day." },
      { name: "Recovery", duration: "Day pass", price: "175K", detail: "A day pass for the complete recovery area." },
    ],
  },
  {
    name: "Class passes",
    note: "Class passes are available for purchase at reception.",
    plans: [
      { name: "One Class", duration: "Drop in", price: "175K", detail: "One yoga, Pilates, mobility or strength class." },
      { name: "5 Classes", duration: "Valid 2 months", price: "800K", detail: "Five flexible classes to use at your own pace." },
      { name: "10 Classes", duration: "Valid 2 months", price: "1.5M", detail: "Ten classes for a consistent, flexible practice." },
      { name: "20 Classes", duration: "Valid 2 months", price: "2.5M", detail: "Twenty classes with two months to use them." },
      { name: "Unlimited", duration: "1 month", price: "2.1M", detail: "Unlimited classes for one full month.", tag: "Best value" },
    ],
  },
  {
    name: "Co-working",
    note: "Long-term gym members receive 20% off monthly unlimited co-working.",
    plans: [
      { name: "Day Pass", duration: "Drop in", price: "200K", detail: "One focused workday with full workspace access." },
      { name: "Week Pass", duration: "1 week access", price: "900K", detail: "Seven days of flexible co-working access." },
      { name: "Monthly Unlimited", duration: "Designated desk", price: "1.5M", detail: "Your own desk for a month. 1.2M for long-term gym members." },
    ],
  },
];

const planPerks: Record<string, string[]> = {
  Essential: ["Gym + recovery", "Humble tote bag", "10% café discount"],
  "All In": ["Unlimited classes", "1 guest pass", "20% off co-working"],
  Practice: ["1 massage", "Tote bag + T-shirt", "Regular guest passes"],
  Committed: ["1 massage", "Freeze up to 4 weeks", "Regular guest passes"],
  "Full Life": ["1 massage", "Freeze up to 8 weeks", "Regular guest passes"],
  "Drop in": ["Gym + recovery", "1 class", "Full-day access"],
  Escape: ["Gym + recovery", "1 class per day", "3-day access"],
  Reset: ["Gym + recovery", "1 class per day", "7-day access"],
  Recovery: ["Sauna + steam", "Jacuzzi + ice bath", "Full-day access"],
  "One Class": ["All class categories", "All levels", "Buy at reception"],
  "5 Classes": ["All class categories", "Flexible attendance", "Buy at reception"],
  "10 Classes": ["All class categories", "Flexible attendance", "Buy at reception"],
  "20 Classes": ["All class categories", "Flexible attendance", "Buy at reception"],
  Unlimited: ["All class categories", "Attend any day", "Buy at reception"],
  "Day Pass": ["Green views", "Call rooms", "Full-day access"],
  "Week Pass": ["Green views", "Call rooms", "7-day access"],
  "Monthly Unlimited": ["Designated desk", "Call rooms", "20% member discount"],
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function OriginalVideo({ source, className = "" }: { source: "launch" | "club"; className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const poster = `/media/humble-${source}-poster.webp`;
  const sizes = source === "launch" ? "(max-width: 800px) 82vw, 38vw" : "100vw";

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!videoRef.current) return;
    videoRef.current.playbackRate = 0.5;
    videoRef.current.play().catch(() => {});
  }, [reduceMotion]);

  if (reduceMotion) return <Image src={poster} alt="Humble Club film still" fill sizes={sizes} className={className} />;

  return (
    <video
      ref={videoRef}
      className={`original-video ${className}`}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden="true"
      tabIndex={-1}
      onLoadedMetadata={(event) => { event.currentTarget.playbackRate = 0.5; }}
    >
      <source src={`/media/humble-${source}.mp4`} type="video/mp4" />
    </video>
  );
}

function HeroFilm() {
  return (
    <div className="hero-visual">
      <div className="hero-backplate">
        <Image src="/images/class2.webp" alt="Humble Club training session" fill sizes="(max-width: 800px) 70vw, 30vw" />
      </div>
      <div className="hero-card"><OriginalVideo source="launch" /></div>
    </div>
  );
}

export default function HumbleClub() {
  const footer = useRef<HTMLElement>(null);
  const classPhoto = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [offering, setOffering] = useState(0);
  const [classGroup, setClassGroup] = useState(0);
  const [activeClass, setActiveClass] = useState(0);
  const [planGroup, setPlanGroup] = useState(0);

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      if (footer.current) document.documentElement.style.setProperty("--footer-h", `${footer.current.offsetHeight}px`);
    });
    if (footer.current) observer.observe(footer.current);

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const createSlider = (pinned: boolean) => {
      const track = classPhoto.current?.querySelector(".class-photo-track");
      if (!track) return;
      gsap.to(track, {
        xPercent: -200,
        ease: "none",
        scrollTrigger: {
          trigger: "#classes",
          start: () => `top ${document.querySelector("header")?.offsetHeight ?? 0}px`,
          end: pinned
            ? () => `+=${window.innerHeight * 2}`
            : () => `bottom top+=${document.querySelector("header")?.offsetHeight ?? 0}px`,
          scrub: true,
          pin: pinned,
          pinSpacing: true,
          anticipatePin: 0,
          invalidateOnRefresh: true,
        },
      });
    };
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => createSlider(true));
    media.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => createSlider(false));
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      observer.disconnect();
      window.removeEventListener("load", refresh);
      media.revert();
    };
  }, []);

  const goTo = (id: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMenuOpen(false);
    window.history.replaceState(null, "", id === "home" ? "#home" : `#${id}`);
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const currentOffering = offerings[offering];
  const currentClasses = classGroups[classGroup];
  const currentClass = currentClasses.classes[activeClass] || currentClasses.classes[0];
  const currentPlans = planGroups[planGroup];

  return (
    <div>
      <a className="skip-link" href="#home">Skip to content</a>
      <header className="site-header">
        <a href="#home" className="brand" onClick={goTo("home")} aria-label="Humble Club home">
          <Image src="/images/humble-club-logo-beige-rgb.webp" alt="Humble Club" width={2500} height={711} priority />
        </a>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={goTo(id)}>{label}</a>)}
          <a className="nav-join mobile-only" href={WHATSAPP} target="_blank" rel="noreferrer">Join the club <Arrow /></a>
        </nav>
        <a className="nav-join desktop-only" href={WHATSAPP} target="_blank" rel="noreferrer">Join the club <Arrow /></a>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
      </header>

      <main>
        <section id="home" className="frame hero dark-section">
          <div className="hero-copy">
            <h1>Train<br />Reset<br /><span>Connect</span></h1>
            <p>Movement, recovery, café and co-working.<br />One wellness community in Kedungu.</p>
            <div className="button-row">
              <a className="button button-light" href="#memberships" onClick={goTo("memberships")}>Become a member <Arrow /></a>
              <a className="text-link" href="#offering" onClick={goTo("offering")}>Explore the club <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <HeroFilm />
        </section>

        <section className="frame brand-film dark-section" aria-label="Humble Club film">
          <OriginalVideo source="club" />
        </section>

        <section id="about" className="frame about light-section">
          <div className="about-copy">
            <h2>Wellness,<br />without<br />the ego</h2>
            <p>A space for movement, mindfulness and genuine human connection. Come to train, slow down, work or simply feel at home.</p>
            <a className="text-link dark-link" href="#visit" onClick={goTo("visit")}>Meet us in Kedungu <Arrow /></a>
          </div>
          <div className="about-images">
            <div className="about-image-large"><Image src="/images/community1.webp" alt="Friends sharing food at Humble Club" fill sizes="(max-width: 700px) 200vw, 100vw" /></div>
            <div className="about-image-small"><Image src="/images/community2.webp" alt="The Humble Club community" fill sizes="(max-width: 700px) 200vw, 100vw" /></div>
            <blockquote>“A place to train, reset and meet good people.”</blockquote>
          </div>
        </section>

        <section id="offering" className="frame offering dark-section">
          <div className="section-heading-row">
            <h2>Everything you need<br />All in one club</h2>
            <div className="tab-list offering-tabs" role="tablist" aria-label="Club offerings">
              {offerings.map((item, index) => <button key={item.id} role="tab" aria-selected={offering === index} className={offering === index ? "active" : ""} onClick={() => setOffering(index)}>{item.name}</button>)}
            </div>
          </div>
          <div className="offering-panel" key={currentOffering.id} role="tabpanel">
            <div className="offering-image"><Image src={currentOffering.image} alt={`${currentOffering.name} at Humble Club`} fill sizes="(max-width: 800px) 100vw, 60vw" style={{ objectPosition: currentOffering.position }} /></div>
            <div className="offering-detail">
              <h3>{currentOffering.title.replaceAll(".", "")}</h3>
              <p>{currentOffering.copy}</p>
              <ul>{currentOffering.features.map((feature) => <li key={feature}>{feature}<span aria-hidden="true">↗</span></li>)}</ul>
              <a className="text-link" href="#memberships" onClick={goTo("memberships")}>View memberships <Arrow /></a>
            </div>
          </div>
        </section>

        <section id="classes" className="frame classes light-section">
          <div className="class-photo" ref={classPhoto}>
            <div className="class-photo-track">
              {classGroups.map((group) => (
                <div className="class-slide" key={group.name}>
                  <Image src={group.image} alt={`${group.name} at Humble Club`} fill sizes="(max-width: 700px) 200vw, 100vw" />
                </div>
              ))}
            </div>
          </div>
          <div className="class-content">
            <div className="class-title-row">
              <h2>Daily classes<br />Your pace</h2>
              <p>Move better, build strength and find your focus. Every class is open to all levels.</p>
            </div>
            <div className="tab-list class-tabs" role="tablist" aria-label="Class categories">
              {classGroups.map((group, index) => <button key={group.name} role="tab" aria-selected={classGroup === index} className={classGroup === index ? "active" : ""} onClick={() => { setClassGroup(index); setActiveClass(0); }}>{group.name}</button>)}
            </div>
            <div className="class-browser">
              <div className="class-list">
                {currentClasses.classes.map((item, index) => <button key={item[0]} className={activeClass === index ? "active" : ""} onClick={() => setActiveClass(index)} aria-pressed={activeClass === index}><span>{item[0]}</span><span aria-hidden="true">+</span></button>)}
              </div>
              <div className="class-detail" key={currentClass[0]}>
                <p>{currentClass[1]}</p>
                <span>{currentClass[2]}</span>
                <a className="button button-dark" href="#memberships" onClick={goTo("memberships")}>See class passes <Arrow /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="memberships" className="frame memberships dark-section">
          <div className="section-heading-row membership-heading">
            <h2>Find your way in</h2>
            <div className="tab-list plan-tabs" role="tablist" aria-label="Membership types">
              {planGroups.map((group, index) => <button key={group.name} role="tab" aria-selected={planGroup === index} className={planGroup === index ? "active" : ""} onClick={() => setPlanGroup(index)}>{group.name}</button>)}
            </div>
          </div>
          <div className="plan-rail" style={{ "--plan-columns": currentPlans.plans.length } as React.CSSProperties}>
            {currentPlans.plans.map((plan) => (
              <article className="plan-card" key={plan.name}>
                <div><h3>{plan.name}</h3><span className="plan-duration">{plan.duration}</span></div>
                <p>{plan.detail}</p>
                <ul className="plan-perks">{planPerks[plan.name].map((perk) => <li key={perk}><span aria-hidden="true">✓</span>{perk}</li>)}</ul>
                <div className="plan-price"><strong>{plan.price}</strong><span>IDR</span></div>
                {plan.tag && <span className="plan-tag">{plan.tag}</span>}
                <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label={`Ask about ${plan.name} on WhatsApp`}>Choose {plan.name} <Arrow /></a>
              </article>
            ))}
          </div>
          <div className="membership-foot"><p>{currentPlans.note}</p><a className="text-link" href={WHATSAPP} target="_blank" rel="noreferrer">Ask us what fits <Arrow /></a></div>
        </section>

        <section id="visit" className="frame visit light-section">
          <div className="visit-photo"><Image src="/images/door1.webp" alt="The entrance to Humble Club in Kedungu" fill sizes="(max-width: 800px) 100vw, 45vw" /></div>
          <div className="visit-copy">
            <h2>Come as you are<br />Leave feeling better</h2>
            <div className="visit-info">
              <div><h3>Find us in Kedungu</h3><p>C33V+2J3, Jl. Pantai Kedungu, Belalang,<br />Kec. Kediri, Kabupaten Tabanan, Bali.</p></div>
              <div><h3>Stay in the loop</h3><p>Opening updates, events and early access offers on WhatsApp.</p></div>
            </div>
            <div className="button-row">
              <a className="button button-dark" href={WHATSAPP} target="_blank" rel="noreferrer">Join the community <Arrow /></a>
              <a className="text-link dark-link" href={DIRECTIONS} target="_blank" rel="noreferrer">Get directions <Arrow /></a>
            </div>
          </div>
        </section>
      </main>

      <footer ref={footer} className="site-footer">
        <div className="footer-row">
          <a href="#home" className="footer-brand" onClick={goTo("home")} aria-label="Back to top"><Image src="/images/humble-club-logo-beige-rgb.webp" alt="Humble Club" width={2500} height={711} /></a>
          <nav className="footer-nav" aria-label="Footer navigation">{nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={goTo(id)}>{label}</a>)}</nav>
          <div className="footer-meta">
            <div className="footer-social"><a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram <Arrow /></a><a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp <Arrow /></a></div>
            <span className="footer-copy">© Humble Club</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
