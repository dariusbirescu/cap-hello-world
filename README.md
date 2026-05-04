# CAP Hello World Service

A SAP Cloud Application Programming Model (CAP) Node.js application with three endpoints.

## Endpoints

### 1. Hello (GET)
Returns a greeting with an optional name.

- **Path:** `GET /odata/v4/hello/hello(name='<name>')`
- **Parameter:** `name` (String, optional) — defaults to "World"
- **Response:** `"Hello, <name>!"`

### 2. Hello Moon (POST)
Returns "hello moon" with an optional timestamp appended.

- **Path:** `POST /odata/v4/hello/helloMoon`
- **Body:** `{ "timestamp": "<ISO 8601 timestamp>" }`
- **Response:** `"hello moon <timestamp>"` (or `"hello moon"` if no timestamp provided)

### 3. Weather (POST)
Fetches the current weather for a given location using the Open-Meteo API.

- **Path:** `POST /odata/v4/hello/weather`
- **Body:** `{ "location": "<city name>" }`
- **Response:** `"Weather in <city>: <temp>°C, wind <speed> km/h"`

## Running the App

```bash
npm install
npm run watch
```

The server starts at http://localhost:4004.

## Running Tests

```bash
npm test
```

## Manual Testing

See [test/manual-tests.sh](test/manual-tests.sh) for curl commands to test each endpoint.
