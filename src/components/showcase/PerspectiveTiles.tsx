import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import Media from "@/components/kit/Media";
import CardShine from "@/components/kit/CardShine";
import { useFullBleed } from "@/components/kit/useFullBleed";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface PerspectiveTileItem {
  image: string;
  title: string;
  subtitle?: string;
  alt?: string;
  href?: string;
}

export interface PerspectiveTilesProps {
  tag?: string;
  title?: string;
  titleDim?: string;
  description?: string;
  items?: PerspectiveTileItem[];
  moveDuration?: number;
  pauseDuration?: number;
  tilt?: number;
  ariaLabel?: string;
  className?: string;
}

const defaultItems: PerspectiveTileItem[] = [
  {
    image: "https://img.b2bpic.net/free-photo/nail-care-manicure-process_23-2149130361.jpg",
    title: "Custom Ombré Art",
    subtitle: "Handcrafted gradient nail designs",
    alt: "Nail care manicure process",
    href: "#pricing",
  },
  {
    image: "https://img.b2bpic.net/free-photo/front-desk-hotel-reception-lobby_482257-76228.jpg",
    title: "Deluxe Spa Pedicure",
    subtitle: "Relaxing foot bath & exfoliation",
    alt: "Front desk hotel reception lobby",
    href: "#pricing",
  },
  {
    image: "https://img.b2bpic.net/free-photo/pink-nail-design-manicured-female-hands-pink-background_127675-2940.jpg",
    title: "Acrylic Full Sets & Fills",
    subtitle: "Long-lasting extensions with custom shape",
    alt: "Pink nail design. Manicured female hands on pink background.",
    href: "#pricing",
  },
  {
    image: "https://img.b2bpic.net/free-photo/close-up-beauty-nail-art-with-flower_23-2149265974.jpg",
    title: "Dip Powder Manicure",
    subtitle: "Lightweight strength & natural shine",
    alt: "Close up on beauty nail art with flower",
    href: "#pricing",
  },
  {
    image: "https://img.b2bpic.net/free-photo/still-life-beauty-products-spreading-out_23-2151345082.jpg",
    title: "Vibrant Gel Polishes",
    subtitle: "High-gloss color palette selection",
    alt: "Still life of beauty products spreading out",
    href: "#pricing",
  },
  {
    image: "https://img.b2bpic.net/free-photo/hardware-manicure-process_343596-1843.jpg",
    title: "Precision Nail Care",
    subtitle: "Detail-oriented shaping & cuticle care",
    alt: "Hardware manicure process",
    href: "#pricing",
  },
  {
    image: "https://img.b2bpic.net/free-photo/nail-care-accessory-tools-pink-background_23-2148766618.jpg",
    title: "Clean Salon Vibe",
    subtitle: "Sanitized tools & patient service",
    alt: "Nail care accessory tools on pink background",
    href: "#pricing",
  },
];

const EASE = CustomEase.create("perspective-tiles", "M0,0 C0.625,0.05 0,1 1,1");

const PerspectiveTiles = ({
  tag = "Salon Showcase",
  title = "Crafted with attention",
  titleDim = "to detail",
  description = "Slide through our showcase of manicures, custom ombré art, long-lasting acrylics, and relaxing spa pedicures.",
  items = defaultItems,
  moveDuration = 1.6,
  pauseDuration = 2.0,
  tilt = 7,
  ariaLabel = "Gallery",
  className,
}: PerspectiveTilesProps) => {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const stageRef = useRef<HTMLElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const goRef = useRef<(step: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const total = items.length;

  useEffect(() => {
    const stage = stageRef.current;
    const ring = ringRef.current;
    const tiles = tileRefs.current.slice(0, total).filter((el): el is HTMLDivElement => !!el);
    if (!stage || !ring || tiles.length < 3) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { progress: 0 };
    let radius = 0;
    let target = 0;
    let move: gsap.core.Tween | null = null;
    let wait: gsap.core.Tween | null = null;

    const render = () => {
      tiles.forEach((tile, i) => {
        const angle = ((i - state.progress) / tiles.length) * Math.PI * 2;
        const depth = (Math.cos(angle) + 1) / 2;
        tile.style.transform = `translate3d(${(Math.sin(angle) * radius).toFixed(2)}px, 0, ${(Math.cos(angle) * radius).toFixed(2)}px) rotateY(${((angle * 180) / Math.PI).toFixed(3)}deg)`;
        tile.style.zIndex = String(Math.round(depth * 1000));
        tile.style.setProperty("--shade", (0.55 * (1 - depth)).toFixed(3));
      });
      setActive(((Math.round(state.progress) % tiles.length) + tiles.length) % tiles.length);
    };

    const turn = (step: number, duration: number, ease: gsap.EaseFunction | string) => {
      move?.kill();
      wait?.kill();
      target += step;
      move = gsap.to(state, {
        progress: target,
        duration: reduce ? 0 : duration,
        ease,
        onUpdate: render,
        onComplete: () => {
          if (!reduce) wait = gsap.delayedCall(pauseDuration, next);
        },
      });
    };
    const next = () => turn(1, moveDuration, EASE);
    goRef.current = (step) => turn(step, 1.1, "power3.out");

    const resize = new ResizeObserver(() => {
      const width = tiles[0].offsetWidth;
      radius = (width * 1.45) / (2 * Math.tan(Math.PI / tiles.length));
      gsap.set(ring, { transformPerspective: radius * 3, z: -radius, transformOrigin: `50% ${width * 0.375}px` });
      render();
    });
    resize.observe(stage);

    const view = new IntersectionObserver(([entry]) => {
      move?.kill();
      wait?.kill();
      target = Math.round(state.progress);
      if (entry.isIntersecting && !reduce) wait = gsap.delayedCall(pauseDuration, next);
    });
    view.observe(stage);

    const canTilt = !reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const tiltX = gsap.quickTo(ring, "rotationX", { duration: 0.6, ease: "power3.out" });
    const tiltY = gsap.quickTo(ring, "rotationY", { duration: 0.6, ease: "power3.out" });
    const onMove = (event: PointerEvent) => {
      const box = stage.getBoundingClientRect();
      tiltX(-((event.clientY - box.top) / box.height - 0.5) * tilt * 0.6);
      tiltY(((event.clientX - box.left) / box.width - 0.5) * tilt * 2);
    };
    const onLeave = () => {
      tiltX(0);
      tiltY(0);
    };
    if (canTilt) {
      stage.addEventListener("pointermove", onMove);
      stage.addEventListener("pointerleave", onLeave);
    }

    return () => {
      move?.kill();
      wait?.kill();
      resize.disconnect();
      view.disconnect();
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(ring);
    };
  }, [total, moveDuration, pauseDuration, tilt]);

  if (!items.length) return null;

  return (
    <section ref={stageRef} aria-label={ariaLabel ?? title} className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-[var(--gap)]">
          <div className="flex flex-col gap-3">
            {tag && (
              <BlurReveal as="p" className="text-[length:var(--text-small)] text-muted-foreground">
                {tag}
              </BlurReveal>
            )}
            <BlurReveal as="h2" delay={0.05} className="max-w-[18ch] text-balance text-[length:var(--text-h1)] font-[family-name:var(--font-heading)]">
              <div>{title}</div>
              {titleDim && <div className="text-foreground/50">{titleDim}</div>}
            </BlurReveal>
            {description && (
              <BlurReveal as="p" delay={0.1} className="max-w-[44ch] text-[length:var(--text-body-lg)] text-muted-foreground">
                {description}
              </BlurReveal>
            )}
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => goRef.current(-1)}
              className="btn-secondary flex !size-11 items-center justify-center rounded-full !p-0 transition-transform active:scale-95"
            >
              <svg viewBox="0 0 10 10" aria-hidden="true" className="size-3.5 rotate-180">
                <path d="M2 5h6M5.5 2.5 8 5 5.5 7.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => goRef.current(1)}
              className="btn-secondary flex !size-11 items-center justify-center rounded-full !p-0 transition-transform active:scale-95"
            >
              <svg viewBox="0 0 10 10" aria-hidden="true" className="size-3.5">
                <path d="M2 5h6M5.5 2.5 8 5 5.5 7.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div ref={bleedRef} className="relative mt-8 md:mt-12 mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none">
          <div className="flex w-full flex-col items-center justify-center gap-8 py-4">
            <div ref={ringRef} className="grid place-items-center [transform-style:preserve-3d] min-h-[22rem] md:min-h-[26rem]">
              {items.map((item, i) => (
                <div
                  key={i}
                  ref={(el) => {
                    tileRefs.current[i] = el;
                  }}
                  aria-hidden={i !== active}
                  className="group flex w-[min(76vw,20rem)] flex-col gap-4 will-change-transform [grid-area:1/1] md:w-[min(34vw,23rem)] cursor-pointer"
                  onClick={() => {
                    if (i !== active) {
                      let diff = i - active;
                      if (diff > total / 2) diff -= total;
                      if (diff < -total / 2) diff += total;
                      goRef.current(diff);
                    }
                  }}
                >
                  <a
                    href={item.href || "#pricing"}
                    className="kit-card relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)] border border-foreground/15 bg-deep shadow-2xl transition-all duration-300 group-hover:border-foreground/35"
                  >
                    <Media
                      src={item.image}
                      alt={item.alt ?? item.title}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-black pointer-events-none transition-opacity duration-300"
                      style={{ opacity: "var(--shade, 0)" }}
                    />
                    <CardShine />
                  </a>
                  <div className="flex flex-col items-center text-center transition-opacity duration-500 group-aria-[hidden=false]:opacity-100 group-aria-[hidden=true]:opacity-30 select-none">
                    <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] text-foreground">
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p className="mt-1 text-[length:var(--text-small)] text-muted-foreground">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 md:hidden z-10">
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => goRef.current(-1)}
                className="btn-secondary flex !size-11 items-center justify-center rounded-full !p-0"
              >
                <svg viewBox="0 0 10 10" aria-hidden="true" className="size-3.5 rotate-180">
                  <path d="M2 5h6M5.5 2.5 8 5 5.5 7.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => goRef.current(1)}
                className="btn-secondary flex !size-11 items-center justify-center rounded-full !p-0"
              >
                <svg viewBox="0 0 10 10" aria-hidden="true" className="size-3.5">
                  <path d="M2 5h6M5.5 2.5 8 5 5.5 7.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerspectiveTiles;
