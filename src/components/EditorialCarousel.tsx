import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

type EditorialCarouselProps = {
  label: string;
  items: { key: string; content: ReactNode }[];
  itemClassName?: string;
};

export const EditorialCarousel = ({ label, items, itemClassName }: EditorialCarouselProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [count, setCount] = useState(items.length);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setSelected(api.selectedScrollSnap());
      setCount(api.scrollSnapList().length);
    };
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!api || paused || interacting || reducedMotion || !visible || count < 2) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) api.scrollNext();
    }, 7000);
    return () => window.clearInterval(timer);
  }, [api, paused, interacting, reducedMotion, visible, count]);

  return (
    <Carousel
      ref={ref}
      opts={{ align: "start", loop: true, duration: reducedMotion ? 0 : 30 }}
      setApi={setApi}
      aria-label={label}
      tabIndex={0}
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false);
      }}
      className="min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <CarouselContent className="ml-0">
        {items.map((item, index) => (
          <CarouselItem key={item.key} aria-label={`${index + 1} of ${items.length}`} className={`pl-0 pr-6 ${itemClassName ?? ""}`}>
            {item.content}
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="mt-8 flex items-center justify-between gap-4">
        <span className="text-sm tabular-nums text-muted-foreground" aria-live={interacting || paused ? "polite" : "off"}>
          {String(selected + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <div className="flex items-center gap-2">
          {!reducedMotion && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              title={paused ? "Play slideshow" : "Pause slideshow"}
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </Button>
          )}
          <CarouselPrevious title="Previous slide" className="static h-11 w-11 translate-x-0 translate-y-0 rounded-full border-0 bg-card-foreground text-card shadow-none hover:bg-primary hover:text-primary-foreground" />
          <CarouselNext title="Next slide" className="static h-11 w-11 translate-x-0 translate-y-0 rounded-full border-0 bg-card-foreground text-card shadow-none hover:bg-primary hover:text-primary-foreground" />
        </div>
      </div>
    </Carousel>
  );
};