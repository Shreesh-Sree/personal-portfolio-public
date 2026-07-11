"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Custom styles for Swiper can be added here or in a CSS file
// For now we rely on default Swiper CSS + Tailwind classes

/**
 * Represents a carousel item with an optional unique identifier.
 * When items can be reordered, added, or removed, provide a unique `id`
 * to ensure React can properly track and update each item.
 */
interface CarouselItem {
  id?: string | number;
  content: React.ReactNode;
}

/**
 * Props for the Carousel component.
 * 
 * @param items - Array of React nodes or CarouselItem objects with unique IDs.
 *                For static content, pass React nodes directly.
 *                For dynamic content (reordering, adding, removing), use CarouselItem objects with unique IDs.
 * @param className - Optional CSS class name for styling.
 */
interface CarouselProps {
  items: React.ReactNode[] | CarouselItem[];
  className?: string;
}

/**
 * Renders a responsive Swiper-based carousel from an array of slide nodes.
 *
 * The carousel supports navigation, clickable pagination, autoplay (3s delay), and responsive
 * slides-per-view at common breakpoints (1 / 2 / 3). Each entry in `items` is rendered as a slide.
 *
 * @param items - Array of React nodes to render as individual slides
 * @param className - Optional additional CSS classes applied to the carousel container
 * @returns A responsive carousel element that displays the provided slides
 */
export function Carousel({ items, className }: CarouselProps) {
  // Helper function to determine if items are CarouselItem objects
  const isCarouselItemArray = (
    items: React.ReactNode[] | CarouselItem[]
  ): items is CarouselItem[] => {
    return (
      items.length > 0 &&
      items.every(
        (item) =>
          typeof item === "object" &&
          item !== null &&
          "content" in item &&
          ("id" in item || true) // id is optional
      )
    );
  };

  const normalizeItems = (
    items: React.ReactNode[] | CarouselItem[]
  ): CarouselItem[] => {
    return isCarouselItemArray(items)
      ? items
      : items.map((item, index) => ({ id: index, content: item }));
  };

  const carouselItems = normalizeItems(items);

  return (
    <Swiper
      modules={[Navigation, Pagination, A11y, Autoplay]}
      spaceBetween={24}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      breakpoints={{
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
      className={`w-full ${className || ""}`}
    >
      {carouselItems.map((item, index) => (
        <SwiperSlide key={item.id ?? index} className="h-auto">
          {item.content}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}