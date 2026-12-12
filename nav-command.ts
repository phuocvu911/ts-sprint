type Timestamp = {
    timestamp: Date
}

type Destination = {
    planetName: string
    sector: string
} & Timestamp

type WarpDrive = {
    warpFactor: string
} & Timestamp

type NavigationCommand = Destination | WarpDrive

let destination: Destination = {
    planetName: 'Earth',
    sector: 'plant',
    timestamp: new Date(),
}

let warpDrive: WarpDrive = {
    warpFactor: 'escape enemy',
    timestamp: new Date(),
}

let navigationCommand: NavigationCommand = warpDrive
