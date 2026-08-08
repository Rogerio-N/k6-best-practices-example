import { EnvironmentKeys } from "../utils/environment.ts";

type SettingsType = {
    [key in EnvironmentKeys]: ISettingsOptions
}

interface ISettingsOptions {
    BASE_URL: string,
    API_KEY: string
}

export const Settings: SettingsType = {
    stage: {
        BASE_URL: 'https://quickpizza.grafana.com/api',
        API_KEY: __ENV.API_KEY
    },
    prod: {
        BASE_URL: 'https://quickpizza.grafana.com/api',
        API_KEY: __ENV.API_KEY
    },
}
