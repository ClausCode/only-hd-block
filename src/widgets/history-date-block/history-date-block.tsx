import { useState } from "react"

import { EventsSlider, Switch, YearsDisplay } from "../../components"
import type { TimePeriod } from "../../types/time-period.type"
import { BlockTitle, Circle } from "../../ui"

import "./history-date-block.scss"

interface HistoryDateBlockProps {
	periods: TimePeriod[]
}

export function HistoryDateBlock({ periods }: HistoryDateBlockProps) {
	const [activePeriod, setActivePeriod] = useState<TimePeriod>(periods[0])
	const [activeIndex, setActiveIndex] = useState(0)

	const handlePeriodChange = (period: TimePeriod) => {
		setActivePeriod(period)
		setActiveIndex(periods.indexOf(period))
	}

	const handleSegmentChange = (segment: number) => {
		// Логика для переключения периодов на основе сегмента
		const periodIndex = segment - 1
		if (periods[periodIndex]) {
			setActivePeriod(periods[periodIndex])
			setActiveIndex(periodIndex)
		}
	}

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

				<div className="history-date-block__cross">
					<div className="history-date-block__cross-line history-date-block__cross-line--horizontal"></div>
					<div className="history-date-block__cross-line history-date-block__cross-line--vertical"></div>
				</div>
			</div>

			<Switch
				totalSegments={periods.length}
				initialSegment={periods.indexOf(activePeriod) + 1}
				onSegmentChange={handleSegmentChange}
			/>

			<div className="history-date-block__slider">
				<EventsSlider activePeriod={activePeriod} />
			</div>
		</div>
	)
}
