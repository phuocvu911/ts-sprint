type TelemetryCallback = (data: number, time: number) => void

// TODO: Migrate to TypeScript
const logTelemetry: TelemetryCallback = (data, timestamp) => {
    console.log(`Data: ${data}, Timestamp: ${timestamp}`)
}
