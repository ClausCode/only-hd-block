import { ChevronLeft, ChevronRight } from "lucide-react"
import { useCallback, useState } from "react"

import "./switch.scss"

interface SwitchProps {
	totalSegments?: number
	initialSegment?: number
	onSegmentChange?: (segment: number) => void
}

/**
 * Компонент переключателя периодов
 * Отображает кнопки навигации и счетчик текущего сегмента
 */
export function Switch({
	totalSegments = 6,
	initialSegment = 1,
	onSegmentChange
}: SwitchProps) {
	const [currentSegment, setCurrentSegment] = useState(initialSegment)

	/**
	 * Обработчик нажатия на кнопку "Предыдущий"
	 * Уменьшает номер текущего сегмента на 1
	 */
	const handlePrevious = useCallback(() => {
		if (currentSegment > 1) {
			const newSegment = currentSegment - 1
			setCurrentSegment(newSegment)
			onSegmentChange?.(newSegment)
		}
	}, [currentSegment, onSegmentChange])

	/**
	 * Обработчик нажатия на кнопку "Следующий"
	 * Увеличивает номер текущего сегмента на 1
	 */
	const handleNext = useCallback(() => {
		if (currentSegment < totalSegments) {
			const newSegment = currentSegment + 1
			setCurrentSegment(newSegment)
			onSegmentChange?.(newSegment)
		}
	}, [currentSegment, totalSegments, onSegmentChange])

	const isPreviousDisabled = currentSegment <= 1
	const isNextDisabled = currentSegment >= totalSegments

	return (
		<div className="switch">
			<div className="switch__counter">
				{String(currentSegment).padStart(2, "0")}/
				{String(totalSegments).padStart(2, "0")}
			</div>
			<div className="switch__controls">
				<button
					onClick={handlePrevious}
					disabled={isPreviousDisabled}
					className={`switch__button ${
						isPreviousDisabled
							? "switch__button--disabled"
							: "switch__button--active"
					}`}
				>
					<ChevronLeft size={18} />
				</button>
				<button
					onClick={handleNext}
					disabled={isNextDisabled}
					className={`switch__button ${
						isNextDisabled
							? "switch__button--disabled"
							: "switch__button--active"
					}`}
				>
					<ChevronRight size={18} />
				</button>
			</div>
		</div>
	)
}
