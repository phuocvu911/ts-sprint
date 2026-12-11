type Waypoint = {
    x: number
    y: number
    z: number
}

const waypoints: Waypoint[] = []
let one: Waypoint = { x: 1, y: 2, z: 3 }
let two: Waypoint = { x: 4, y: 2, z: 3 }
let three: Waypoint = { x: 7, y: 2, z: 3 }
waypoints.push(one, two, three)
