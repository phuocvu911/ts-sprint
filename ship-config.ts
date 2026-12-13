interface ShipConfig {
    engineType: string
    maxSpeed: number
    shieldCapacity: number
}

type PartialShipConfig = Partial<ShipConfig>
type ReadonlyShipConfig = Readonly<ShipConfig>

const initialConfig: ShipConfig = { engineType: 'Finland', maxSpeed: 100, shieldCapacity: 1000 }
const configUpdate: PartialShipConfig = { maxSpeed: 210 }
const readOnlyConfig: ReadonlyShipConfig = initialConfig
