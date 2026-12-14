interface NavigationLogEntry {
    timestamp: number
    coordinates: [number, number, number]
    speed: number
    event: string
    notes: string
}

type NavigationData = Pick<NavigationLogEntry, 'timestamp' | 'coordinates'>
type LogSummary = Omit<NavigationLogEntry, 'notes'>

const navData: NavigationData = {
    timestamp: 11221133,
    coordinates: [1, 2, 3],
}

const logSmry: LogSummary = {
    timestamp: 11221133,
    coordinates: [1, 2, 3],
    speed: 67,
    event: 'sliding',
}
