// TODO: Create a CrewMember type alias
type CrewMember = { name: string; role: string; id: number }
// TODO: Create a SensorReading type alias
type SensorReading = { type: string; value: number; isCritical?: boolean }
// TODO: Replace type annotation
const crewMember1: CrewMember = {
    name: 'Alice',
    role: 'Captain',
    id: 1,
}

// TODO: Replace type annotation
const sensorReading1: SensorReading = {
    type: 'Temperature',
    value: 25,
    isCritical: false,
}

// TODO: Replace type annotation
const sensorReading2: SensorReading = {
    type: 'Radiation',
    value: 150,
}
