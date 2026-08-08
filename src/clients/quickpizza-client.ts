import { Settings } from "../config/settings.ts";
import http from 'k6/http'
import { EnvironmentKeys } from "../utils/environment.ts";

export class QuickPizzaClient {
    private readonly baseUrl: string
    private readonly apiKey: string

    constructor(environment: EnvironmentKeys) {
        this.baseUrl = Settings[environment].BASE_URL
        this.apiKey = Settings[environment].API_KEY
    }

    getTools() {
        return http.get(`${this.baseUrl}/tools`, {
            headers: {
                Authorization: `Token ${this.apiKey}`
            },
            tags: {
                endpoint: 'GET - /tools'
            }
        })
    }
}