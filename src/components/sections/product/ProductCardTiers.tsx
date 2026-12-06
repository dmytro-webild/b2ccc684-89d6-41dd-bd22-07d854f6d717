import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import CardShine, { HaloRings } from "@/components/kit/CardShine";
import HorizontalScrollSection from "@/components/animation/HorizontalScrollSection";
import { useImageReady, useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Highlight = {
  title: string;
  label?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
};

type ProductCardTiersProps = {
  tag?: string;
  title?: string;
  titleDim?: string;
  description?: string;
  items?: Highlight[];
  ariaLabel?: string;
  className?: string;
};

const RINGS = [
  "-right-[30%] -top-[22%]",
  "-left-[34%] top-[8%]",
  "-right-[38%] top-[26%]",
  "-left-[22%] -top-[30%]",
];

const HighlightCard = ({ item, index, trackX }: { item: Highlight; index: number; trackX: MotionValue<number> }) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const ref = useRef<HTMLElement>(null);
  const geo = useRef({ center: 0, half: 1 });
  const inView = useInView(ref, { once: true });
  const ready = useImageReady(ref, inView);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      geo.current = { center: el.offsetLeft + el.offsetWidth / 2, half: Math.max(1, window.innerWidth / 2) };
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const offset = useTransform(trackX, (x) => {
    const { center, half } = geo.current;
    return Math.max(-1, Math.min(1, (center + x - half) / half));
  });
  const rotateY = useTransform(offset, (o) => -12 * Math.sin((o * Math.PI) / 2));
  const scale = useTransform(offset, (o) => 1 - 0.06 * o * o);
  const originX = useTransform(offset, (o) => (o > 0 ? 0 : 1));

  return (
    <motion.article
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={inView && ready ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: kit.base, ease: kit.ease, delay: Math.min(index, 5) * 0.06 }}
      style={reduce ? undefined : { rotateY, scale, originX, transformPerspective: 1400 }}
      className="w-[min(78vw,22rem,calc((100svh-2*var(--section-space)-13rem)*0.8))]"
    >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-card)] border border-foreground/15 bg-deep">
          {item.imageSrc ? (
            <>
              <Media src={item.imageSrc} alt={item.imageAlt ?? ""} loading="lazy" decoding="async" draggable={false} className="absolute inset-0 size-full object-cover opacity-80 saturate-[0.85]" />
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black/70" />
            </>
          ) : (
            <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[linear-gradient(155deg,color-mix(in_srgb,var(--accent)_60%,var(--deep))_0%,color-mix(in_srgb,var(--accent)_22%,var(--deep))_48%,var(--deep)_100%)]">
              <div className="halo-fade absolute inset-0">
                <HaloRings
                  rings={[
                    { inset: "0", className: "text-foreground/20" },
                    { inset: "16% 2% 2% 16%", className: "text-foreground/10" },
                  ]}
                  className={cn("absolute aspect-square w-[110%]", RINGS[index % RINGS.length])}
                />
              </div>
            </div>
          )}
          <CardShine />
          <div className={cn("relative flex h-full flex-col justify-between p-5 lg:p-6", item.imageSrc ? "text-white" : "text-foreground")}>
            {item.label ? <p className={cn("truncate text-[length:var(--text-small)]", item.imageSrc ? "text-white/75" : "text-foreground/75")}>{item.label}</p> : <div />}
            <div className="flex flex-col gap-2">
              <h3 className="text-balance text-[length:var(--text-h3)] leading-[1.05] tracking-[-0.035em] [overflow-wrap:anywhere]">{item.title}</h3>
              {item.description && <p className={cn("line-clamp-3 text-balance text-[length:var(--text-small)] leading-[1.4]", item.imageSrc ? "text-white/75" : "text-foreground/75")}>{item.description}</p>}
            </div>
          </div>
        </div>
    </motion.article>
  );
};

const ProductCardTiers = ({
  tag = "Highlights",
  title = "Made for the way",
  titleDim = "you already work",
  description,
  items = [
    { label: "Everyday", title: "Your daily space", description: "Everything for today in one calm view." },
    { label: "Together", title: "Made for groups", description: "Invite others and work from one place." },
    { label: "On the go", title: "Always with you", description: "Phone, laptop and web, always in sync." },
    { label: "Insight", title: "See the full picture", description: "A short weekly summary in plain words." },
    { label: "Privacy", title: "Safe by default", description: "Encrypted, private and never sold." },
  ],
  ariaLabel,
  className,
}: ProductCardTiersProps) => {
  const ref = useRef<HTMLElement>(null);
  const trackX = useMotionValue(0);

  return (
    <section ref={ref} data-scene aria-label={ariaLabel ?? title} className={cn("relative text-foreground", className)}>
      <HorizontalScrollSection
        compact
        progress={false}
        x={trackX}
        headerClassName="w-[var(--container)] max-w-none px-0 pt-0"
        trackClassName="items-start gap-4 px-[calc((100vw-min(100vw-2*var(--gutter),var(--max-w)))/2)] lg:gap-6"
        header={
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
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
            {description && (
              <BlurReveal as="p" delay={0.1} className="max-w-[30rem] text-balance text-[length:var(--text-body)] leading-[1.4] text-muted-foreground">
                {description}
              </BlurReveal>
            )}
          </div>
        }
      >
        {items.map((item, index) => (
          <HighlightCard key={index} item={item} index={index} trackX={trackX} />
        ))}
      </HorizontalScrollSection>
    </section>
  );
};

export default ProductCardTiers;
