import { memo } from "react"

import { useNumberAnimation } from "../../hooks/use-number-animation"
import type { TimePeriod } from "../../types/time-period.type"

import "./years-display.scss"

interface YearsDisplayProps {
	activePeriod: TimePeriod
}

/**
 * Компонент отображения годов периода
 * Показывает начальный и конечный год с анимацией счетчика
 */
export const YearsDisplay = memo(function YearsDisplay({
	activePeriod
}: YearsDisplayProps) {
	const animatedFrom = useNumberAnimation({ value: activePeriod.from })
	const animatedTo = useNumberAnimation({ value: activePeriod.to })

	return (
		<div className="years-display">
			<span className="years-display__from">{animatedFrom}</span>
			<span className="years-display__to">{animatedTo}</span>
		</div>
	)
})
