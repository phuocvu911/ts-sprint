type Thruster = {
    name: string
    powerLevel: number
}

type Thrusters = {
    left: Thruster
    right: Thruster
    main: Thruster
}

let thrusters: Thrusters = {
    left: { name: 'day la Left', powerLevel: 0 },
    right: { name: 'day la Right', powerLevel: 0 },
    main: { name: 'day la Main', powerLevel: 0 },
}

//  TODO: Add function parameter and return types
function setThrusterPower(thruster: string, powerLevel: number): string {
    // TODO: Check if the thruster is valid
    if (thruster !== 'main' && thruster !== 'left' && thruster !== 'right') {
        throw new Error(`Invalid thruster designation: ${thruster}`)
    }

    // TODO: Check if the power level is valid
    if (!Number.isFinite(powerLevel) || powerLevel < 0 || powerLevel > 100) {
        throw new Error('Power level out of acceptable range (0-100)')
    }

    // Update the power level
    thrusters[thruster].powerLevel = powerLevel

    // Return the status report
    return `${thrusters[thruster].name}: ${powerLevel}% output`
}

console.log(thrusters)
