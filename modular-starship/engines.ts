import type { EngineSystem } from './types.ts'
export class Engines implements EngineSystem {
    constructor(public powerLevel: number) {}

    setPower(powerLevel: number): void {
        this.powerLevel = powerLevel
        console.log('Engine power set to:', this.powerLevel)
    }
}
