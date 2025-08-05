import { ChevronLeft, ChevronRight } from "lucide-react"
import { useMemo } from "react"
import { Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

import type { TimePeriod } from "../../types/time-period.type"

import "./events-slider.scss"

interface EventsSliderProps {
	activePeriod: TimePeriod
}

/**
 * Конфигурация брейкпоинтов для Swiper
 * Определяет количество слайдов и отступы для разных размеров экрана
 */
const SWIPER_BREAKPOINTS = {
	320: {
		slidesPerView: 1,
		spaceBetween: 20
	},
	768: {
		slidesPerView: 3,
		spaceBetween: 80
	}
} as const

/**
 * Компонент слайдера событий
 * Отображает события активного периода в виде карусели
 */
export function EventsSlider({ activePeriod }: EventsSliderProps) {
	/**
	 * Конфигурация Swiper с мемоизацией
	 * Включает модули навигации и пагинации, а также брейкпоинты
	 */
	const swiperConfig = useMemo(
		() => ({
			modules: [Navigation, Pagination],
			spaceBetween: 80,
			slidesPerView: 3,
			navigation: {
				nextEl: ".swiper-button-next",
				prevEl: ".swiper-button-prev"
			},
			pagination: {
				clickable: true,
				el: ".swiper-pagination"
			},
			breakpoints: SWIPER_BREAKPOINTS
		}),
		[]
	)

	return (
		<div className="events-slider">
			<Swiper {...swiperConfig} className="events-slider__swiper">
				{activePeriod.events.map((event) => (
					<SwiperSlide key={event.id}>
						<div className="events-slider__event">
							<p className="events-slider__event-year">{event.year}</p>
							<p className="events-slider__event-description">
								{event.description}
							</p>
						</div>
					</SwiperSlide>
				))}

				<div className="swiper-button-prev">
					<ChevronLeft size={24} />
				</div>
				<div className="swiper-button-next">
					<ChevronRight size={24} />
				</div>
				<div className="swiper-pagination" />
			</Swiper>
		</div>
	)
}
