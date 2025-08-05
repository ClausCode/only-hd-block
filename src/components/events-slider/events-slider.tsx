import { ChevronLeft, ChevronRight } from "lucide-react"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

import type { TimePeriod } from "../../types/time-period.type"

import "./events-slider.scss"

interface EventsSliderProps {
	activePeriod: TimePeriod
}

export function EventsSlider({ activePeriod }: EventsSliderProps) {
	return (
		<div className="events-slider">
			<Swiper
				modules={[Navigation]}
				spaceBetween={80}
				slidesPerView={3}
				navigation={{
					nextEl: ".swiper-button-next",
					prevEl: ".swiper-button-prev"
				}}
				className="events-slider__swiper"
			>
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
			</Swiper>
		</div>
	)
}
