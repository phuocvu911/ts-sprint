class System {
    name: string
    status: string
    constructor(name: string, status: string) {
        this.name = name
        this.status = status
    }

    activate(): void {
        console.log(this.name + " system activated!")
        this.status = "active"
    }
}

class Engine extends System {
    powerOutput: number
    private engineEfficiency: number

    constructor(name: string, status: string, powerOutput: number, engineEfficiency: number) {
        super(name, status)
        this.powerOutput = powerOutput
        this.engineEfficiency = engineEfficiency
    }

    increasePower(): void {
        console.log("Increasing engine power! Current output: " + this.powerOutput)
        this.powerOutput += 10
    }

    getEngineEfficiency(): number {
        return this.engineEfficiency
    }

    setEngineEfficiency(input: number): void {
        this.engineEfficiency = input
    }
}

class Shield extends System {
    capacity: number
    protected shieldModulatorFrequency: number
    constructor(name: string, status: string, capacity: number, shieldModulatorFrequency: number) {
        super(name, status)
        this.capacity = capacity
        this.shieldModulatorFrequency = shieldModulatorFrequency
    }

    engageShields(): void {
        console.log("Shields engaged! Capacity: " + this.capacity)
    }
}

class SuperShield extends Shield {
    constructor(name: string, status: string, capacity: number, shieldModulatorFrequency: number) {
        super(name, status, capacity, shieldModulatorFrequency)
    }

    logShieldFrequency(): void {
        console.log(`Current frequency: ${this.shieldModulatorFrequency}`)
    }
}

const engine = new Engine("Main Engine", "standby", 100, 0.8)
engine.activate()
engine.increasePower()

const shield = new Shield("Deflector Shield", "inactive", 500, 3.14)
shield.activate()
shield.engageShields()

const ss = new SuperShield("danny", "inactive", 700, 2)
ss.activate()
ss.logShieldFrequency()
