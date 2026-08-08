# k6-best-practices-example

The goal of this repository is to create an example for a smoke test using k6 tool using the best practices that Grafana suggests in this [link](https://grafana.com/blog/organizing-your-grafana-k6-performance-testing-suite-best-practices-to-get-started/)

## Requirements

- K6
- Node (optional to use, required for the autocomplete suggestions to work with TypeScript)

## Best practices explanation

The idea behind the Grafana guideline is to create a project that is easier to maintain and easy to expand with new test types or other requirements

1 - The flow starts with the test folder, here is going to have the files related to the test that k6 will execute. So if you want to create an stress test and a avarage load test they will be separeted in different files here. In this example is the `smoke-read-tools-v1.ts`  
Ps: The test file is the shell for the k6 script, so it should only contain the configurations related to k6

2 - After that, the test file will import all the necessary files to create the k6 configuration as the thresholds that are going to be validated and the scenarios. This configuration files are going to be imported based on the environment used in the test

3 - The test file also imports the scenario. The scenario is the code that will be executed by the VUs during the test execution, the idea is to write the script once and reutilize it by different test types without changing the core logic

4 - The test script then uses the client (in case of API scenarios) to make the requests, so the client contains the logic required to make that action, so if the SUT get any changes you only need to change the client code
4.1 - If you have web test, there should have also a folder for the PageObjects representation

## Folder structure

```
src/
  |-  clients/    # folder containing all the clients that will made requests
  |-  config/     # all project configurations with the settings, workloads to apply and the thresholds
  |-  helpers     # helper functions that is used to create data
  |-  scenarios/  # scenario that is going to be tested
  |-  tests/      # the tests that are going to be executed by k6
  |-  utils/      # other utilitary functions and configurations shared with all folders
```

## Execution

```
k6 run -e ENVIRONMENT=[stage|prod] -e API_KEY=[your secret key] src/tests/[file in tests]
```
