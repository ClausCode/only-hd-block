import { gsap } from "gsap"
import { useEffect, useRef, useState } from "react"

import "./circle.scss"
import type { TimePeriod } from "@/types/time-period.type"

const CENTER_X = 384
const CENTER_Y = 384
const RADIUS = 256
const STROKE_WIDTH = 1

// Константы для радиусов точек
const POINT_RADIUS = {
	INACTIVE: 3,
	HOVER: 28,
	ACTIVE: 28
}

// Константы для заливки точек
const POINT_FILL = {
	INACTIVE: "#42567A",
	HOVER: "white",
	ACTIVE: "white"
}

interface CircleProps {
	periods: TimePeriod[]
	onPeriodChange: (period: TimePeriod) => void
}

export function Circle({ periods, onPeriodChange }: CircleProps) {
	const [activeIndex, setActiveIndex] = useState(0)
	const [rotation, setRotation] = useState(0)
	const [isAnimating, setIsAnimating] = useState(false)
	const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
	const circleRef = useRef<SVGSVGElement>(null)
	const titleRefs = useRef<(SVGTextElement | null)[]>([])

	// ACTIVE_ANGLE зависит от количества отрезков
	const ACTIVE_ANGLE = -Math.PI / periods.length - 0.5

	useEffect(() => {
		if (periods.length === 0) return

		animateToTarget(activeIndex)
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [activeIndex, periods.length])

	// Анимация появления/скрытия названий
	useEffect(() => {
		titleRefs.current.forEach((ref, index) => {
			if (ref) {
				const isActive = index === activeIndex
				gsap.to(ref, {
					opacity: isActive ? 1 : 0,
					duration: 0.3,
					ease: "power2.out",
					delay: isActive ? 0.5 : 0 // Задержка для активного элемента
				})
			}
		})
	}, [activeIndex, isAnimating])

	const calculateRotation = (index: number, total: number) => {
		const angleStep = (2 * Math.PI) / total
		const currentAngle = index * angleStep
		return ACTIVE_ANGLE - currentAngle
	}

	const handlePointClick = (index: number) => {
		setActiveIndex(index)
		onPeriodChange(periods[index])
	}

	const handleMouseEnter = (index: number) => {
		setHoveredIndex(index)
	}

	const handleMouseLeave = () => {
		setHoveredIndex(null)
	}

	// Оптимизированная анимация с минимальным углом
	const animateToTarget = (targetIndex: number) => {
		const currentRotation = rotation
		const targetRotation = calculateRotation(targetIndex, periods.length)

		// Вычисляем разность углов
		let angleDiff = targetRotation - currentRotation

		// Нормализуем угол в диапазон [-π, π]
		while (angleDiff > Math.PI) angleDiff -= 2 * Math.PI
		while (angleDiff < -Math.PI) angleDiff += 2 * Math.PI

		setIsAnimating(true)

		gsap.to(
			{},
			{
				duration: 0.5,
				ease: "power2.out",
				onUpdate: function () {
					const progress = this.progress()
					const currentRotation = rotation + angleDiff * progress
					setRotation(currentRotation)
				},
				onComplete: () => setIsAnimating(false)
			}
		)
	}

	// Функция для определения радиуса точки
	const getPointRadius = (isActive: boolean, isHovered: boolean) => {
		if (isActive) return POINT_RADIUS.ACTIVE
		if (isHovered) return POINT_RADIUS.HOVER
		return POINT_RADIUS.INACTIVE
	}

	// Функция для определения заливки точки
	const getPointFill = (isActive: boolean, isHovered: boolean) => {
		if (isActive) return POINT_FILL.ACTIVE
		if (isHovered) return POINT_FILL.HOVER
		return POINT_FILL.INACTIVE
	}

	return (
		<svg ref={circleRef} width="768" height="768" viewBox="0 0 768 768">
			<g
				transform={`rotate(${(rotation * 180) / Math.PI} ${CENTER_X} ${CENTER_Y})`}
			>
				<circle
					className="circle"
					cx={CENTER_X}
					cy={CENTER_Y}
					r={RADIUS}
					fill="none"
					strokeWidth={STROKE_WIDTH}
				/>

				{periods.map((period, index) => {
					const angleStep = (2 * Math.PI) / periods.length
					const angle = index * angleStep
					const x = CENTER_X + RADIUS * Math.cos(angle)
					const y = CENTER_Y + RADIUS * Math.sin(angle)
					const isActive = index === activeIndex
					const isHovered = hoveredIndex === index

					return (
						<circle
							key={period.id}
							className="point"
							cx={x}
							cy={y}
							r={getPointRadius(isActive, isHovered)}
							fill={getPointFill(isActive, isHovered)}
							stroke="#42567A"
							strokeWidth={1}
							cursor="pointer"
							onClick={() => handlePointClick(index)}
							onMouseEnter={() => handleMouseEnter(index)}
							onMouseLeave={handleMouseLeave}
						/>
					)
				})}
			</g>

			{/* Текст вне вращающейся группы */}
			{periods.map((period, index) => {
				const angleStep = (2 * Math.PI) / periods.length
				const angle = index * angleStep + rotation
				const x = CENTER_X + RADIUS * Math.cos(angle)
				const y = CENTER_Y + RADIUS * Math.sin(angle)
				const isActive = index === activeIndex
				const isHovered = hoveredIndex === index

				return (
					<g key={`text-${period.id}`}>
						<text
							x={x}
							y={y}
							textAnchor="middle"
							dy="0.3em"
							fontSize="20"
							fontWeight="bold"
							fill="#42567A"
							opacity={isActive || isHovered ? 1 : 0}
							pointerEvents="none"
						>
							{index + 1}
						</text>
						<text
							ref={(el) => {
								titleRefs.current[index] = el
							}}
							x={x + 40}
							y={y}
							textAnchor="start"
							dy="0.3em"
							fontSize="20"
							fontWeight="bold"
							fill="#42567A"
							opacity={isActive && !isAnimating ? 1 : 0}
							pointerEvents="none"
						>
							{period.title}
						</text>
					</g>
				)
			})}
		</svg>
	)
}
