interface Sensor {
    type: string
    value: number
    isCritical?: boolean
}

const sensorReading1: Sensor = {
    type: 'temperature',
    value: 25,
    isCritical: false,
}

const sensorReading2: Sensor = {
    type: 'radiation',
    value: 150,
}
