export interface NavSystem {
    x: number
    y: number
    z: number
    setCourse(x: number, y: number, z: number): void
}

export interface EngineSystem {
    powerLevel: number
}

export interface WeaponSystem {
    target: string | null
}
