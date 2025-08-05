import { Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

import type { TimePeriod } from "../../types/time-period.type"

import "./events-slider.scss"

interface EventsSliderProps {
	activePeriod: TimePeriod
}

export function EventsSlider({ activePeriod }: EventsSliderProps) {
	return (
		<div className="events-slider">
			<div className="events-slider__period-info">
				<h3 className="events-slider__period-title">{activePeriod.title}</h3>
				<p className="events-slider__period-years">
					{activePeriod.from} - {activePeriod.to}
				</p>
			</div>

			<Swiper
				modules={[Navigation, Pagination]}
				spaceBetween={30}
				slidesPerView={1}
				navigation
				pagination={{ clickable: true }}
				className="events-slider__swiper"
			>
				{activePeriod.events.map((event) => (
					<SwiperSlide key={event.id}>
						<div className="events-slider__event">
							<h4 className="events-slider__event-title">{event.title}</h4>
							<p className="events-slider__event-year">{event.year}</p>
							<p className="events-slider__event-description">
								{event.description}
							</p>
						</div>
					</SwiperSlide>
				))}
			</Swiper>
		</div>
	)
}
