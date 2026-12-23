Using the rules and conventions defined in `sauce-rdc`, generate a new WebdriverIO test for my iOS app that validates the biometrics authentication flow.

The test must include two scenarios:
1. Successful biometric authentication
2. Unsuccessful biometric authentication

Requirements:
- Follow the Page Object Model in this project
- Reference the appropriate biometrics simulation commands located in the Sauce Labs RDC skill `sauce-rdc`
- Use explicit waits.

Test steps:
- Tap `Authenticate` button.
- Initiate success biometrics authentication.
- Must tap the `Lock` button to reset state.
- Initiate unsuccessful biometrics scenario.