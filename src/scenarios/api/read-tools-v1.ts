import { check, sleep } from 'k6';
import { randomIntBetween } from '../../helpers/numbers.ts';
import { QuickPizzaClient } from '../../clients/quickpizza-client.ts';
import { EnvironmentKeys } from '../../utils/environment.ts';

export function ReadToolsV1(environment: EnvironmentKeys) {
    const client = new QuickPizzaClient(environment)
    const res = client.getTools()

    console.log(res)

    check(res, {
        'GET - /tools status is 200': r => r.status === 200
    }, {
        endpoint: 'GET - /tools'
    })

    sleep(randomIntBetween(1, 10))
}