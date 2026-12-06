import SpatialCardSlider, { type SpatialCardItem, type SpatialCardSliderProps } from "@/components/showcase/SpatialCardSlider";

export type LiquidGlassItem = SpatialCardItem;

export type LiquidGlassCarouselSectionProps = SpatialCardSliderProps;

export default function LiquidGlassCarouselSection(props: LiquidGlassCarouselSectionProps) {
  return <SpatialCardSlider {...props} />;
}
