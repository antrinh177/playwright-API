# Playwright API Testing

A Playwright Test learning project for REST API testing in TypeScript. The suite exercises CRUD operations, authentication, request and response validation, JSON structure checks, response headers, and API-to-UI verification against public demo applications.

## Technology

- Playwright Test
- TypeScript
- Node.js
- Restful Booker API
- Demoblaze API and website

## Project Structure

```text
.
├── tests/
│   ├── APITestingGet.spec.ts
│   ├── APITestingPost.spec.ts
│   ├── APITestingPut.spec.ts
│   ├── APITestingPatch.spec.ts
│   ├── APITestingDelete.spec.ts
│   ├── APITestingAuthentication.spec.ts
│   ├── APITestingResponseHeader.spec.ts
│   ├── APITestingJsonStructureValidation.spec.ts
│   └── APITestingPassReqBodyFromJSON.spec.ts
├── testdata/
│   ├── apidata.json
│   └── jsonStructureValidationData.ts
├── playwright.config.ts
└── package.json
```

## Test Coverage

- HTTP `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` requests
- Request paths, query parameters, request bodies, and custom headers
- Status codes, status text, and `response.ok()`
- JSON response bodies and nested object matching
- JSON structure and value type validation
- JSON request payloads loaded from external test data
- Basic authentication and cookie-based token authentication
- Response header validation
- API response verification in a browser UI

## Test Data

[testdata/apidata.json](testdata/apidata.json) stores reusable POST and PUT request bodies.

[testdata/jsonStructureValidationData.ts](testdata/jsonStructureValidationData.ts) exports Playwright matchers for validating JSON structures and field types.