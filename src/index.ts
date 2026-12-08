export interface BhaskaraResult{
    delta: number
    x1: number | null
    x2: number | null
}
export interface BhaskaraError{
    error: string
}

export default function SolveBhaskara(a: number,b: number,c: number): BhaskaraResult | BhaskaraError{
    //If "a" is or under 0
    if (a <= 0){
        return {error: "aIsInvalid"}
    }

    const delta = (b ** 2)-(4 * a * c)
    if (delta <= 0){
        return {
            delta: delta,
            x1: null,
            x2: null
        }
    }

    const sqrtDelta = Math.sqrt(delta)

    const x1 = (-b + sqrtDelta) / (2*a)
    const x2 = (-b - sqrtDelta) / (2 * a)

    return {
        delta,
        x1,
        x2
    }
}