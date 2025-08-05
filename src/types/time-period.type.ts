export type TimeEvent = {
	id: string
	title?: string
	description: string
	year: number
}

export type TimePeriod = {
	id: string
	title: string
	from: number
	to: number
	events: TimeEvent[]
}
