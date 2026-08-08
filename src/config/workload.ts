import { Scenario } from "k6/options";

interface IWorkloads {
    [environment: string]: {
        smoke: Scenario,
        averageLow?: Scenario,
        averageMedium?: Scenario,
        averageHigh?: Scenario,
        stress?: Scenario,
        peak?:Scenario
    }
}

export const Workloads: IWorkloads = {
    stage: {
        smoke: {
            executor: 'constant-arrival-rate',
            rate: 5,
            timeUnit: '1m',
            startTime: '1s',
            duration: '30s',
            preAllocatedVUs: 2,
            maxVUs: 10
        }
    },
    prod: {
        smoke: {
            executor: 'constant-arrival-rate',
            rate: 20,
            timeUnit: '1m',
            startTime: '1s',
            duration: '30s',
            preAllocatedVUs: 2,
            maxVUs: 10
        }
    }
}