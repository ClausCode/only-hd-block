import { gsap } from "gsap"
import { useEffect, useRef, useState } from "react"

import type { TimePeriod } from "@/types/time-period.type"

type PointProps = {
	index: number
	period: TimePeriod
	x: number
	y: number
	isActive: boolean
	isAnimating: boolean
	onClick: () => void
}

export function Point({
	index,
	period,
	x,
	y,
	isActive,
	isAnimating,
	onClick
}: PointProps) {
	const pointRef = useRef<SVGCircleElement>(null)
	const textRef = useRef<SVGTextElement>(null)
	const titleRef = useRef<SVGTextElement>(null)
	const [isHovered, setIsHovered] = useState(false)

	useEffect(() => {
		if (!pointRef.current) return

		const radius = isActive ? 28 : isHovered ? 8 : 3
		const fill = isActive
			? "transparent"
			: isHovered
				? "transparent"
				: "#42567A"

		gsap.to(pointRef.current, {
			r: radius,
			fill: fill,
			duration: 0.3,
			ease: "power2.out"
		})

		if (textRef.current) {
			gsap.to(textRef.current, {
				opacity: (isActive || isHovered) && !isAnimating ? 1 : 0,
				duration: 0.3,
				ease: "power2.out"
			})
		}

		if (titleRef.current) {
			gsap.to(titleRef.current, {
				opacity: isActive && !isAnimating ? 1 : 0,
				duration: 0.3,
				ease: "power2.out"
			})
		}
	}, [isActive, isHovered, isAnimating])

	const handleMouseEnter = () => {
		setIsHovered(true)
	}

	const handleMouseLeave = () => {
		setIsHovered(false)
	}

	return (
		<g>
			<circle
				ref={pointRef}
				className="point"
				cx={x}
				cy={y}
				r={isActive ? 28 : isHovered ? 8 : 3}
				fill={isActive ? "transparent" : isHovered ? "transparent" : "#42567A"}
				stroke="#42567A"
				strokeWidth={1}
				cursor="pointer"
				onClick={onClick}
				onMouseEnter={handleMouseEnter}
				onMouseLeave={handleMouseLeave}
			/>
			<text
				ref={textRef}
				x={x}
				y={y}
				textAnchor="middle"
				dy="0.3em"
				fontSize="20"
				fill="#42567A"
				opacity={(isActive || isHovered) && !isAnimating ? 1 : 0}
				pointerEvents="none"
			>
				{index}
			</text>
			<text
				ref={titleRef}
				x={x + 40}
				y={y}
				fontSize="20"
				fill="#42567A"
				opacity={isActive && !isAnimating ? 1 : 0}
				pointerEvents="none"
			>
				{period.title}
			</text>
		</g>
	)
}
