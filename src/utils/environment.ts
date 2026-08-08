type ObjectValues<T> = T[keyof T]

export const Environments = {
    stage: 'stage',
    prod: 'prod'
} as const

export type EnvironmentKeys = ObjectValues<typeof Environments>
