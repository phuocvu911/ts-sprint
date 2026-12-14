import type { NavSystem } from './types.ts'

export class Navigation implements NavSystem {
    public x: number
    public y: number
    public z: number
    constructor(x: number, y: number, z: number) {
        this.x = x
        this.y = y
        this.z = z
    } //shorthand declare and construct from props to match the interface

    setCourse(x: number, y: number, z: number): void {
        this.x = x
        this.y = y
        this.z = z
        console.log('Course set to:', this.x, this.y, this.z)
    }
}
