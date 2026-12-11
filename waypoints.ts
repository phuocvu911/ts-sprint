type waypoint = {
    x: number
    y: number
    z: number
}

const waypoints: waypoint[] = []
let one: waypoint = { x: 1, y: 2, z: 3 }
let two: waypoint = { x: 4, y: 2, z: 3 }
let three: waypoint = { x: 7, y: 2, z: 3 }
waypoints.push(one, two, three)
