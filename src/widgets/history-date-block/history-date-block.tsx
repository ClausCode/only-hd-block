import { useCallback, useState } from "react"

import { EventsSlider, Switch, YearsDisplay } from "../../components"
import type { TimePeriod } from "../../types/time-period.type"
import { BlockTitle, Circle } from "../../ui"

import "./history-date-block.scss"

interface HistoryDateBlockProps {
	periods: TimePeriod[]
}

/**
 * Основной компонент блока исторических дат
 * Отображает интерактивный круг с периодами, слайдер событий и переключатели
 */
export function HistoryDateBlock({ periods }: HistoryDateBlockProps) {
	const [activePeriod, setActivePeriod] = useState<TimePeriod>(periods[0])
	const [activeIndex, setActiveIndex] = useState(0)

	/**
	 * Обработчик изменения активного периода
	 * @param period - выбранный период времени
	 */
	const handlePeriodChange = useCallback(
		(period: TimePeriod) => {
			setActivePeriod(period)
			setActiveIndex(periods.indexOf(period))
		},
		[periods]
	)

	/**
	 * Обработчик изменения сегмента в переключателе
	 * @param segment - номер сегмента (начиная с 1)
	 */
	const handleSegmentChange = useCallback(
		(segment: number) => {
			const periodIndex = segment - 1
			if (periods[periodIndex]) {
				setActivePeriod(periods[periodIndex])
				setActiveIndex(periodIndex)
			}
		},
		[periods]
	)

	return (
		<div className="history-date-block">
			<BlockTitle title="Исторические даты" />

			<div className="history-date-block__circle">
				<Circle
					periods={periods}
					onPeriodChange={handlePeriodChange}
					activeIndex={activeIndex}
				/>
				<YearsDisplay activePeriod={activePeriod} />

				<div className="history-date-block__cross-line history-date-block__cross-line--horizontal" />
			</div>

			<div className="history-date-block__cross-line history-date-block__cross-line--vertical" />

			<Switch
				totalSegments={periods.length}
				initialSegment={periods.indexOf(activePeriod) + 1}
				onSegmentChange={handleSegmentChange}
			/>

			<div className="history-date-block__slider">
				<div className="history-date-block__mobile-line" />
				<EventsSlider activePeriod={activePeriod} />
			</div>
		</div>
	)
}
