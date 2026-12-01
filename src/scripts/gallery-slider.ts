// Shared Swiper setup for image galleries: a non-looping slider driven by the gallery's prev/next arrow buttons.
import Swiper from "swiper";
import { A11y, Navigation } from "swiper/modules";
import type { SwiperOptions } from "swiper/types";

export function createGallerySlider(gallery: HTMLElement, options: SwiperOptions = {}) {
	const container = gallery.querySelector<HTMLElement>(".swiper");
	if (!container) return null;

	return new Swiper(container, {
		modules: [Navigation, A11y],
		loop: false,
		speed: 500,
		navigation: {
			prevEl: gallery.querySelector<HTMLElement>("[data-gallery-prev]"),
			nextEl: gallery.querySelector<HTMLElement>("[data-gallery-next]"),
		},
		a11y: { slideLabelMessage: "{{index}} / {{slidesLength}}" },
		...options,
	});
}
