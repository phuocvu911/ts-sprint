type Thruster = {
    name: string
    powerLevel: number
}

type Thrusters = {
    left: Thruster
    right: Thruster
    main: Thruster
}

const thrusters: Thrusters = {
    left: { name: 'day la Left', powerLevel: 0 },
    right: { name: 'day la Right', powerLevel: 0 },
    main: { name: 'day la Main', powerLevel: 0 },
}

export function setThrusterPower(thruster: string, powerLevel: number): string {
    if (thruster !== 'main' && thruster !== 'left' && thruster !== 'right') {
        throw new Error(`Invalid thruster designation: ${thruster}`)
    }

    if (
        typeof powerLevel !== 'number' ||
        !Number.isFinite(powerLevel) ||
        powerLevel < 0 ||
        powerLevel > 100
    ) {
        throw new Error('Power level out of acceptable range (0-100)')
    }

    thrusters[thruster].powerLevel = powerLevel

    return `${thrusters[thruster].name}: ${powerLevel}% output`
}
