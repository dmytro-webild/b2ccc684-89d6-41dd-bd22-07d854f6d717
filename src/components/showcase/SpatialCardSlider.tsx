import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import CardShine from "@/components/kit/CardShine";
import Media from "@/components/kit/Media";
import { useFullBleed } from "@/components/kit/useFullBleed";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type SpatialCardItem = {
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt?: string;
  href?: string;
};

export type SpatialCardSliderProps = {
  tag?: string;
  title?: string;
  titleDim?: string;
  description?: string;
  items?: SpatialCardItem[];
  curve?: number;
  autoplay?: number;
  prevLabel?: string;
  nextLabel?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultItems: SpatialCardItem[] = [
  {
    imageSrc: "https://img.b2bpic.net/free-photo/manicure-concept-with-nail-file_23-2149171293.jpg",
    title: "Custom Ombré Art",
    description: "Handcrafted gradient nail designs",
    imageAlt: "Manicure concept with nail file",
    href: "#pricing",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/modern-kitchen-interior-design_23-2151821329.jpg",
    title: "Deluxe Spa Pedicure",
    description: "Relaxing foot bath & exfoliation",
    imageAlt: "Modern kitchen interior design",
    href: "#pricing",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/still-life-tools-nail-art_23-2150321253.jpg",
    title: "Acrylic Full Sets & Fills",
    description: "Long-lasting extensions with custom shape",
    imageAlt: "Still life of tools for nail art",
    href: "#pricing",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/gray-nail-design-female-hand-with-glitter-manicure_127675-2582.jpg",
    title: "Dip Powder Manicure",
    description: "Lightweight strength & natural shine",
    imageAlt: "Gray nail design. Female hand with glitter manicure.",
    href: "#pricing",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-frame-with-beauty-products-copy-space_23-2148299554.jpg",
    title: "Vibrant Gel Polishes",
    description: "High-gloss color palette selection",
    imageAlt: "Top view frame with beauty products and copy-space",
    href: "#pricing",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/nail-hygiene-care-front-view_23-2148766583.jpg",
    title: "Precision Nail Care",
    description: "Detail-oriented shaping & cuticle care",
    imageAlt: "Nail hygiene and care front view",
    href: "#pricing",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-feminine-elements-pink-background-with-copy-space_23-2148418741.jpg",
    title: "Clean Salon Vibe",
    description: "Sanitized tools & patient service",
    imageAlt: "Top view feminine elements on pink background with copy space",
    href: "#pricing",
  },
];

const EASE = CustomEase.create("spatial-card-slider", "M0,0 C0.25,0.1 0,1 1,1");
const MIN_CARDS = 7;

const wrap = (value: number, size: number) => ((value % size) + size) % size;

const SpatialCardSlider = ({
  tag,
  title,
  titleDim,
  description,
  items = defaultItems,
  curve = 30,
  autoplay = 0,
  prevLabel = "Prev",
  nextLabel = "Next",
  ariaLabel = "Gallery Carousel",
  className,
}: SpatialCardSliderProps) => {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const dragMovedRef = useRef(false);
  const goRef = useRef<(delta: number) => void>(() => {});
  const goToRef = useRef<(index: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const total = items.length;
  const count = total ? total * Math.ceil(MIN_CARDS / total) : 0;
  const cards = Array.from({ length: count }, (_, i) => items[i % total]);

  useEffect(() => {
    const stage = stageRef.current;
    const els = cardRefs.current.slice(0, count).filter((el): el is HTMLElement => !!el);
    if (!stage || !els.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { pos: 0 };
    let width = 0;
    let radius = 0;
    let step = 0;
    let shown = -1;
    let visible = false;
    const drag = { on: false, x: 0, start: 0, lx: 0, lt: 0, v: 0 };

    const measure = () => {
      width = els[0].offsetWidth;
      const gap = width * 0.08;
      step = ((window.matchMedia("(max-width: 767px)").matches ? curve * 1.5 : curve) * Math.PI) / 180;
      radius = (width + gap) / (2 * Math.sin(step / 2));
    };

    const render = () => {
      els.forEach((el, i) => {
        let offset = wrap(i - state.pos, count);
        if (offset > count / 2) offset -= count;
        const angle = offset * step;
        const fade = Math.min(Math.max(3 - Math.abs(offset), 0), 1);
        el.style.transform = `translate3d(${(Math.sin(angle) * radius).toFixed(2)}px, 0, ${((1 - Math.cos(angle)) * radius).toFixed(2)}px) rotateY(${((-angle * 180) / Math.PI).toFixed(3)}deg)`;
        el.style.opacity = fade.toFixed(3);
        el.style.visibility = fade > 0 ? "visible" : "hidden";
        el.style.zIndex = String(100 - Math.round(Math.abs(offset) * 10));
      });
      const now = wrap(Math.round(state.pos), total);
      if (now !== shown) {
        shown = now;
        setActive(now);
      }
    };

    let target = 0;
    const tweenTo = (next: number, duration: number) => {
      target = next;
      gsap.killTweensOf(state);
      gsap.to(state, { pos: next, duration: reduce ? 0 : duration, ease: EASE, onUpdate: render });
    };

    goRef.current = (delta) => tweenTo((drag.on ? Math.round(state.pos) : target) + delta, 1);
    goToRef.current = (index) => {
      const base = drag.on ? Math.round(state.pos) : target;
      let delta = wrap(index - base, total);
      if (delta > total / 2) delta -= total;
      tweenTo(base + delta, 1);
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      gsap.killTweensOf(state);
      stage.setPointerCapture(event.pointerId);
      drag.on = true;
      drag.x = drag.lx = event.clientX;
      drag.start = state.pos;
      drag.lt = performance.now();
      drag.v = 0;
      dragMovedRef.current = false;
      stage.dataset.dragging = "true";
    };
    const onMove = (event: PointerEvent) => {
      if (!drag.on) return;
      if (Math.abs(event.clientX - drag.x) > 5) {
        dragMovedRef.current = true;
      }
      const now = performance.now();
      const dt = Math.max(now - drag.lt, 1);
      drag.v = drag.v * 0.6 + ((event.clientX - drag.lx) / dt) * 0.4;
      drag.lx = event.clientX;
      drag.lt = now;
      state.pos = drag.start - (event.clientX - drag.x) / (width * 1.08);
      render();
    };
    const onUp = () => {
      if (!drag.on) return;
      drag.on = false;
      stage.dataset.dragging = "false";
      const fling = performance.now() - drag.lt < 100 ? (-drag.v * 260) / (width * 1.08) : 0;
      tweenTo(Math.round(state.pos + Math.max(Math.min(fling, 3), -3)), 0.9);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    const resize = new ResizeObserver(() => {
      measure();
      render();
    });
    const timer =
      autoplay > 0 && !reduce
        ? window.setInterval(() => {
            if (visible && !drag.on && !gsap.isTweening(state) && !document.hidden) goRef.current(1);
          }, autoplay * 1000)
        : 0;

    measure();
    render();
    observer.observe(stage);
    resize.observe(els[0]);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

    return () => {
      window.clearInterval(timer);
      gsap.killTweensOf(state);
      observer.disconnect();
      resize.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
    };
  }, [count, total, curve, autoplay]);

  return (
    <section aria-label={ariaLabel ?? title ?? "Gallery"} className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}>
      {(tag || title || description) && (
        <div className="mx-auto mb-10 w-[var(--container)]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-[var(--gap)]">
            <div className="flex flex-col gap-4">
              {tag && (
                <BlurReveal as="p" className="text-[length:var(--text-small)] text-muted-foreground">
                  {tag}
                </BlurReveal>
              )}
              {title && (
                <BlurReveal as="h2" delay={0.05} className="max-w-[18ch] text-balance text-[length:var(--text-h1)] font-sans">
                  <div>{title}</div>
                  {titleDim && <div className="text-foreground/50">{titleDim}</div>}
                </BlurReveal>
              )}
            </div>
            {description && (
              <BlurReveal as="p" delay={0.15} className="max-w-[30rem] text-[length:var(--text-body)] leading-[1.4] text-muted-foreground">
                {description}
              </BlurReveal>
            )}
          </div>
        </div>
      )}

      <div ref={bleedRef} className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none">
        <div className="flex w-full flex-col items-center gap-8">
          <div
            ref={stageRef}
            data-demo-stage
            data-dragging="false"
            className="grid w-full cursor-grab touch-pan-y select-none place-items-center [perspective:120em] data-[dragging=true]:cursor-grabbing"
          >
            {cards.map((item, i) => {
              const CardTag = item.href ? "a" : "div";
              return (
                <CardTag
                  key={i}
                  ref={(el: HTMLElement | null) => {
                    cardRefs.current[i] = el;
                  }}
                  href={item.href}
                  target={item.href?.startsWith("http") ? "_blank" : undefined}
                  rel={item.href?.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-hidden={i % total !== active || i >= total ? true : undefined}
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  onClick={(e) => {
                    if (dragMovedRef.current) {
                      e.preventDefault();
                    }
                  }}
                  className="group relative flex w-[16rem] flex-col gap-3 rounded-[var(--radius-card)] border border-border/40 bg-card p-3 pb-4 text-card-foreground shadow-lg transition-colors duration-300 will-change-transform [grid-area:1/1] sm:w-[18rem] md:w-[21rem]"
                >
                  <CardShine />
                  <div className="relative aspect-square w-full overflow-hidden rounded-[var(--radius-image)] bg-muted">
                    <Media
                      src={item.imageSrc}
                      alt={item.imageAlt ?? item.title ?? ""}
                      draggable={false}
                      loading={i < total ? "eager" : "lazy"}
                      decoding="async"
                      className="pointer-events-none absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  </div>
                  <div data-effect-copy className="flex flex-col gap-1 px-1.5 text-left">
                    <h3 className="w-full truncate font-sans text-[length:var(--text-h3)] font-medium leading-snug text-foreground">{item.title}</h3>
                    {item.description && <p className="line-clamp-2 text-[length:var(--text-small)] leading-normal text-muted-foreground">{item.description}</p>}
                  </div>
                </CardTag>
              );
            })}
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => goRef.current(-1)}
              className="btn-secondary inline-flex h-10 cursor-pointer items-center justify-center rounded-[var(--radius-button)] px-5 text-sm font-medium transition-all"
            >
              {prevLabel}
            </button>
            <div className="flex items-center gap-1.5">
              {items.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={item.title}
                  aria-current={i === active ? true : undefined}
                  onClick={() => goToRef.current(i)}
                  className={cn(
                    "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                    i === active ? "w-6 bg-primary" : "w-1.5 bg-foreground/25 hover:bg-foreground/50"
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => goRef.current(1)}
              className="btn-primary inline-flex h-10 cursor-pointer items-center justify-center rounded-[var(--radius-button)] px-5 text-sm font-medium transition-all"
            >
              {nextLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpatialCardSlider;
