export interface TimeEvent {
	id: string
	title?: string
	description: string
	year: number
}

export interface TimePeriod {
	id: string
	title: string
	from: number
	to: number
	events: TimeEvent[]
}
