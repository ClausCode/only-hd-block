import { gsap } from "gsap"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"

import "./circle.scss"
import type { TimePeriod } from "@/types/time-period.type"

const CENTER_X = 384
const CENTER_Y = 288
const RADIUS = 256
const STROKE_WIDTH = 1

/**
 * Константы радиусов точек в зависимости от состояния
 */
const POINT_RADIUS = {
	INACTIVE: 3,
	HOVER: 28,
	ACTIVE: 28
} as const

/**
 * Константы цветов заливки точек в зависимости от состояния
 */
const POINT_FILL = {
	INACTIVE: "#42567A",
	HOVER: "white",
	ACTIVE: "white"
} as const

interface CircleProps {
	periods: TimePeriod[]
	onPeriodChange: (period: TimePeriod) => void
	activeIndex?: number
}

/**
 * Компонент интерактивного круга с точками периодов
 * Отображает периоды в виде точек на окружности с анимацией вращения
 */
export function Circle({
	periods,
	onPeriodChange,
	activeIndex: externalActiveIndex
}: CircleProps) {
	const [internalActiveIndex, setInternalActiveIndex] = useState(0)
	const [rotation, setRotation] = useState(0)
	const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
	const circleRef = useRef<SVGSVGElement>(null)
	const titleRefs = useRef<(SVGTextElement | null)[]>([])

	const activeIndex =
		externalActiveIndex !== undefined
			? externalActiveIndex
			: internalActiveIndex

	/**
	 * Вычисляет активный угол в зависимости от количества периодов
	 */
	const activeAngle = useMemo(
		() => -Math.PI / periods.length - Math.PI / periods.length / 1,
		[periods.length]
	)

	/**
	 * Вычисляет угол поворота для заданного индекса
	 * @param index - индекс периода
	 * @param total - общее количество периодов
	 * @returns угол поворота в радианах
	 */
	const calculateRotation = useCallback(
		(index: number, total: number) => {
			const angleStep = (2 * Math.PI) / total
			const currentAngle = index * angleStep
			return activeAngle - currentAngle
		},
		[activeAngle]
	)

	/**
	 * Обработчик клика по точке периода
	 * @param index - индекс выбранного периода
	 */
	const handlePointClick = useCallback(
		(index: number) => {
			setInternalActiveIndex(index)
			onPeriodChange(periods[index])
		},
		[periods, onPeriodChange]
	)

	/**
	 * Обработчик наведения мыши на точку
	 * @param index - индекс точки под курсором
	 */
	const handleMouseEnter = useCallback((index: number) => {
		setHoveredIndex(index)
	}, [])

	/**
	 * Обработчик ухода мыши с точки
	 */
	const handleMouseLeave = useCallback(() => {
		setHoveredIndex(null)
	}, [])

	/**
	 * Анимирует поворот круга к целевому индексу
	 * @param targetIndex - целевой индекс для анимации
	 */
	const animateToTarget = useCallback(
		(targetIndex: number) => {
			const currentRotation = rotation
			const targetRotation = calculateRotation(targetIndex, periods.length)

			let angleDiff = targetRotation - currentRotation

			while (angleDiff > Math.PI) angleDiff -= 2 * Math.PI
			while (angleDiff < -Math.PI) angleDiff += 2 * Math.PI

			gsap.to(
				{},
				{
					duration: 0.5,
					ease: "power2.out",
					onUpdate: function () {
						const progress = this.progress()
						const currentRotation = rotation + angleDiff * progress
						setRotation(currentRotation)
					}
				}
			)
		},
		[rotation, calculateRotation, periods.length]
	)

	/**
	 * Определяет радиус точки в зависимости от состояния
	 * @param isActive - активна ли точка
	 * @param isHovered - наведена ли мышь на точку
	 * @returns радиус точки в пикселях
	 */
	const getPointRadius = useCallback(
		(isActive: boolean, isHovered: boolean) => {
			if (isActive) return POINT_RADIUS.ACTIVE
			if (isHovered) return POINT_RADIUS.HOVER
			return POINT_RADIUS.INACTIVE
		},
		[]
	)

	/**
	 * Определяет цвет заливки точки в зависимости от состояния
	 * @param isActive - активна ли точка
	 * @param isHovered - наведена ли мышь на точку
	 * @returns цвет заливки в hex формате
	 */
	const getPointFill = useCallback((isActive: boolean, isHovered: boolean) => {
		if (isActive) return POINT_FILL.ACTIVE
		if (isHovered) return POINT_FILL.HOVER
		return POINT_FILL.INACTIVE
	}, [])

	/**
	 * Эффект для запуска анимации при изменении активного индекса
	 */
	useEffect(() => {
		if (periods.length === 0) return
		animateToTarget(activeIndex)
	}, [activeIndex, periods.length, animateToTarget])

	/**
	 * Мемоизированные данные точек круга
	 * Вычисляет позиции и состояния всех точек
	 */
	const circlePoints = useMemo(
		() =>
			periods.map((period, index) => {
				const angleStep = (2 * Math.PI) / periods.length
				const angle = index * angleStep
				const x = CENTER_X + RADIUS * Math.cos(angle)
				const y = CENTER_Y + RADIUS * Math.sin(angle)
				const isActive = index === activeIndex
				const isHovered = hoveredIndex === index

				return {
					period,
					index,
					x,
					y,
					isActive,
					isHovered
				}
			}),
		[periods, activeIndex, hoveredIndex]
	)

	/**
	 * Мемоизированные данные текстовых элементов
	 * Вычисляет позиции текстов с учетом текущего поворота
	 */
	const textElements = useMemo(
		() =>
			periods.map((period, index) => {
				const angleStep = (2 * Math.PI) / periods.length
				const angle = index * angleStep + rotation
				const x = CENTER_X + RADIUS * Math.cos(angle)
				const y = CENTER_Y + RADIUS * Math.sin(angle)
				const isActive = index === activeIndex
				const isHovered = hoveredIndex === index

				return {
					period,
					index,
					x,
					y,
					isActive,
					isHovered
				}
			}),
		[periods, activeIndex, hoveredIndex, rotation]
	)

	return (
		<svg
			ref={circleRef}
			className="circle"
			width="784"
			height="576"
			viewBox="0 0 784 576"
		>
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

				{circlePoints.map(({ period, index, x, y, isActive, isHovered }) => (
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
				))}
			</g>

			{textElements.map(({ period, index, x, y, isActive, isHovered }) => (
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
						opacity={isActive ? 1 : 0}
						pointerEvents="none"
					>
						{period.title}
					</text>
				</g>
			))}
		</svg>
	)
}
