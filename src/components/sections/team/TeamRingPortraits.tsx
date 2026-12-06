import { useEffect, useRef, useState, type PointerEvent } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import CardShine, { CardReveal } from "@/components/kit/CardShine";
import { useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import CoverflowTeam from "@/components/library/scenes/team/CoverflowTeam";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Member = { title: string; description?: string; imageSrc: string; imageAlt?: string };

type TeamRingPortraitsProps = {
  tag?: string;
  title?: string;
  titleDim?: string;
  description?: string;
  items?: Member[];
  compact?: boolean;
  ariaLabel?: string;
  className?: string;
};

const photo = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&w=800`;

const Arrow = ({ flip }: { flip?: boolean }) => (
  <svg viewBox="0 0 10 10" aria-hidden="true" className={cn("size-3", flip && "rotate-180")}>
    <path d="M2 5h6M5.5 2.5 8 5 5.5 7.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Caption = ({ item }: { item: Member }) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <>
      <svg viewBox="0 0 100 100" aria-hidden="true" className="pointer-events-none absolute -bottom-[26%] -right-[24%] aspect-square w-[62%] -rotate-90">
        <motion.circle
          cx="50"
          cy="50"
          r="49"
          fill="none"
          stroke="var(--border)"
          strokeWidth="0.6"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: kit.slow, ease: kit.ease }}
        />
        <motion.circle
          cx="50"
          cy="50"
          r="49"
          fill="none"
          stroke="var(--foreground)"
          strokeOpacity="0.5"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: kit.slow * 2, ease: kit.ease, delay: 0.2 }}
        />
      </svg>
      <div className="relative flex min-w-0 flex-col gap-3 p-[1.125rem] lg:p-[1.625rem]">
        <h3 className="truncate text-[length:var(--text-h3)] leading-[1.1]">{item.title}</h3>
        {item.description && <p className="truncate text-[length:var(--text-small)] text-muted-foreground">{item.description}</p>}
      </div>
    </>
  );
};

const TeamRingPortraits = ({
  tag = "Team",
  title = "The people behind the card",
  titleDim = "in Lisbon and Berlin",
  description,
  items = [
    { title: "Lucia Ferreira", description: "Co-founder and CEO", imageSrc: photo(1239291) },
    { title: "Jonas Reid", description: "Co-founder and CTO", imageSrc: photo(220453) },
    { title: "Priya Nair", description: "Head of design", imageSrc: photo(7006690) },
    { title: "Daniel Okafor", description: "Head of risk", imageSrc: photo(12311564) },
    { title: "Ines Rocha", description: "Customer care", imageSrc: photo(5737830) },
  ],
  compact,
  ariaLabel,
  className,
}: TeamRingPortraitsProps) => {
  const ref = useRef<HTMLElement>(null);
  usePreloadImages(ref, "150%");
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const count = items.length;
  const loop = count > 2;
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const inView = useInView(stageRef, { amount: 0.3 });
  const index = useMotionValue(0);
  const spring = useSpring(index, { stiffness: 120, damping: 22, mass: 0.8 });
  const flow = useTransform(spring, (v) => (loop ? v : count > 1 ? v / (count - 1) : 0.5));
  const drag = useRef<number | null>(null);

  useEffect(() => {
    index.set(active);
  }, [active, index]);

  useEffect(() => {
    if (reduce || !inView || hovered || focused || count < 2) return;
    const id = window.setInterval(() => setActive((a) => (loop ? a + 1 : (a + 1) % count)), 3600);
    return () => window.clearInterval(id);
  }, [reduce, inView, hovered, focused, count, loop]);

  if (!count) return null;

  const go = (dir: number) => setActive((a) => (loop ? a + dir : Math.min(count - 1, Math.max(0, a + dir))));

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    drag.current = null;
    if (start === null) return;
    const dx = event.clientX - start;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  const cards = items.map((item) => ({
    imageSrc: item.imageSrc,
    imageAlt: item.imageAlt ?? item.title,
    caption: (
      <>
        <CardShine />
        <Caption item={item} />
      </>
    ),
  }));

  return (
    <section
      ref={ref}
      aria-label={ariaLabel ?? title}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-[var(--gap)]">
          <div className="flex flex-col gap-4">
            {tag && (
              <BlurReveal as="p" className="text-[length:var(--text-small)] text-muted-foreground">
                {tag}
              </BlurReveal>
            )}
            <BlurReveal as="h2" delay={0.05} className="max-w-[18ch] text-balance text-[length:var(--text-h1)]">
              <div>{title}</div>
              {titleDim && <div className="text-foreground/50">{titleDim}</div>}
            </BlurReveal>
          </div>
          <div className="flex flex-col gap-4 lg:items-end">
            {description && (
              <BlurReveal as="p" delay={0.15} className="max-w-[30rem] text-[length:var(--text-body)] leading-[1.4] text-muted-foreground">
                {description}
              </BlurReveal>
            )}
            {!reduce && count > 1 && (
              <div className="flex gap-2">
                <button type="button" aria-label="Previous person" onClick={() => go(-1)} className="btn-secondary !size-11 !p-0">
                  <Arrow flip />
                </button>
                <button type="button" aria-label="Next person" onClick={() => go(1)} className="btn-secondary !size-11 !p-0">
                  <Arrow />
                </button>
              </div>
            )}
          </div>
        </div>
        {reduce ? (
          <div className="mt-[clamp(2rem,4vw,3.5rem)] grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {items.map((item, i) => (
              <div key={i} className="kit-card relative flex flex-col overflow-hidden p-1.5">
                <CardShine />
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[calc(var(--radius-card)-0.375rem)]">
                  <Media src={item.imageSrc} alt={item.imageAlt ?? item.title} loading="lazy" decoding="async" className="size-full object-cover" />
                </div>
                <Caption item={item} />
              </div>
            ))}
          </div>
        ) : (
          <CardReveal className="mt-[clamp(2rem,4vw,3.5rem)]">
            <div
              ref={stageRef}
              onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
              onPointerLeave={() => setHovered(false)}
              onPointerDown={(event) => (drag.current = event.clientX)}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (drag.current = null)}
              className="cursor-grab touch-pan-y select-none active:cursor-grabbing"
            >
              <CoverflowTeam
                angle={36}
                items={cards}
                flowProgress={flow}
                flowStep={64}
                flowLoop={loop}
                className={cn("[perspective-origin:50%_82%]", compact ? "h-[clamp(21rem,92vw,26rem)] lg:h-[clamp(25rem,32vw,30rem)]" : "h-[clamp(24.5rem,107vw,30.5rem)] lg:h-[clamp(30.5rem,40vw,37rem)]")}
                stageClassName={compact ? "aspect-[3/3.9] h-[94%]" : "aspect-[3/4.4] h-[94%]"}
                cardClassName="kit-card rounded-[var(--radius-card)] bg-secondary p-1.5"
                imageFrameClassName="rounded-[calc(var(--radius-card)-0.375rem)]"
              />
            </div>
          </CardReveal>
        )}
      </div>
    </section>
  );
};

export default TeamRingPortraits;
