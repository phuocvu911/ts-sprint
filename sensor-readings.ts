interface sensor {
    type: string
    value: number
    isCritical?: boolean
}

const sensorReading1: sensor = {
    type: 'temperature',
    value: 25,
    isCritical: false,
}

const sensorReading2: sensor = {
    type: 'radiation',
    value: 150,
}
