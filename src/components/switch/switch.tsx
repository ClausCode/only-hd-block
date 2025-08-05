import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

import "./switch.scss"

interface SwitchProps {
	totalSegments?: number
	initialSegment?: number
	onSegmentChange?: (segment: number) => void
}

export function Switch({
	totalSegments = 6,
	initialSegment = 1,
	onSegmentChange
}: SwitchProps) {
	const [currentSegment, setCurrentSegment] = useState(initialSegment)

	const handlePrevious = () => {
		if (currentSegment > 1) {
			const newSegment = currentSegment - 1
			setCurrentSegment(newSegment)
			onSegmentChange?.(newSegment)
		}
	}

	const handleNext = () => {
		if (currentSegment < totalSegments) {
			const newSegment = currentSegment + 1
			setCurrentSegment(newSegment)
			onSegmentChange?.(newSegment)
		}
	}

	return (
		<div className="switch">
			<div className="switch__counter">
				{String(currentSegment).padStart(2, "0")}/
				{String(totalSegments).padStart(2, "0")}
			</div>
			<div className="switch__controls">
				<button
					onClick={handlePrevious}
					disabled={currentSegment <= 1}
					className={`switch__button ${
						currentSegment > 1
							? "switch__button--active"
							: "switch__button--disabled"
					}`}
				>
					<ChevronLeft size={18} />
				</button>
				<button
					onClick={handleNext}
					disabled={currentSegment >= totalSegments}
					className={`switch__button ${
						currentSegment < totalSegments
							? "switch__button--active"
							: "switch__button--disabled"
					}`}
				>
					<ChevronRight size={18} />
				</button>
			</div>
		</div>
	)
}
