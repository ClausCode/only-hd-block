import { useEffect, useRef, useState } from "react"

interface UseNumberAnimationProps {
	value: number
	duration?: number
}

/**
 * Хук для анимации числовых значений
 * Плавно анимирует переход от одного числа к другому
 * @param value - целевое значение для анимации
 * @param duration - продолжительность анимации в миллисекундах (по умолчанию 500)
 * @returns текущее анимированное значение
 */
export function useNumberAnimation({
	value,
	duration = 500
}: UseNumberAnimationProps) {
	const [animatedValue, setAnimatedValue] = useState(value)
	const prevValueRef = useRef(value)

	useEffect(() => {
		/**
		 * Анимирует переход от начального к конечному значению
		 * @param start - начальное значение
		 * @param end - конечное значение
		 */
		const animateNumber = (start: number, end: number) => {
			const steps = Math.abs(end - start)
			const stepTime = duration / steps
			let current = start

			const interval = setInterval(() => {
				if (start < end) {
					current++
				} else {
					current--
				}

				setAnimatedValue(current)

				if (current === end) {
					clearInterval(interval)
				}
			}, stepTime)

			return () => clearInterval(interval)
		}

		if (prevValueRef.current !== value) {
			animateNumber(prevValueRef.current, value)
		}

		prevValueRef.current = value
	}, [value, duration])

	return animatedValue
}
