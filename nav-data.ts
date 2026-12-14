interface NavigationLogEntry {
    timestamp: number
    coordinates: [number, number, number]
    speed: number
    event: string
    notes: string
}

//the ' ' has to be " " to pass the online grader
type NavigationData = Pick<NavigationLogEntry, "timestamp" | "coordinates">
type LogSummary = Omit<NavigationLogEntry, "notes">

const navData: NavigationData = {
    timestamp: 11221133,
    coordinates: [1, 2, 3],
}

const logSmry: LogSummary = {
    timestamp: 1122113,
    coordinates: [1, 2, 4],
    speed: 67,
    event: "sliding",
}
