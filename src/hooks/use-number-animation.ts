import { useEffect, useRef, useState } from "react"

interface UseNumberAnimationProps {
	value: number
	duration?: number
}

export function useNumberAnimation({
	value,
	duration = 500
}: UseNumberAnimationProps) {
	const [animatedValue, setAnimatedValue] = useState(value)
	const prevValueRef = useRef(value)

	useEffect(() => {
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
