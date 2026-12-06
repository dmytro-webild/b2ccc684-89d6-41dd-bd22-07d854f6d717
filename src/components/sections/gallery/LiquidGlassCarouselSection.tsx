import PerspectiveTiles, { type PerspectiveTileItem, type PerspectiveTilesProps } from "@/components/showcase/PerspectiveTiles";

export type LiquidGlassItem = PerspectiveTileItem;

export type LiquidGlassCarouselSectionProps = PerspectiveTilesProps;

export default function LiquidGlassCarouselSection(props: LiquidGlassCarouselSectionProps) {
  return <PerspectiveTiles {...props} />;
}
