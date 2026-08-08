import { Environments, EnvironmentKeys } from './../utils/environment.ts';
import { Workloads } from './../config/workload.ts';
import { Options } from "k6/options";
import { ReadToolsV1 } from "../scenarios/api/read-tools-v1.ts";
import { ThresholdsConfig } from "../config/thresholds.ts";

const env = Environments[__ENV.ENVIRONMENT as EnvironmentKeys] || Environments.stage

const thresholds = {
    ...ThresholdsConfig.common,
    ...ThresholdsConfig[env]
}

const scenario = Workloads[env]

export const options: Options = {
    insecureSkipTLSVerify: true,
    thresholds,
    scenarios: {
        smoke: scenario.smoke
    }
}

export default function() {
    ReadToolsV1(env)
}