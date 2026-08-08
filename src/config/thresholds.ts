import { EnvironmentKeys } from "../utils/environment.ts";

type ThresholdsConfig = {
    [key in EnvironmentKeys | "common"]: {
        [metricName: string]: string[]
    }
}

export const ThresholdsConfig: ThresholdsConfig = {
    common: {
        checks: ["rate > 0.95"]
    },
    stage: {
        'http_req_duration{endpoint:"GET - /tools"}': ["p(95) < 1000"]
    },
    prod: {
        'http_req_duration{endpoint:"GET - /tools"}': ["p(95) < 500"]
    }
}