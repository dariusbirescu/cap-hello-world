#!/bin/bash
# Manual tests for HelloService endpoints
# Start the server first: npm run watch

BASE_URL="http://localhost:4004/odata/v4/hello"

echo "=== 1. Hello World (default) ==="
curl -s "$BASE_URL/hello(name='')"
echo -e "\n"

echo "=== 2. Hello with name ==="
curl -s "$BASE_URL/hello(name='SAP')"
echo -e "\n"

echo "=== 3. Hello Moon with timestamp ==="
curl -s -X POST "$BASE_URL/helloMoon" \
  -H "Content-Type: application/json" \
  -d '{"timestamp": "2026-05-04T10:00:00Z"}'
echo -e "\n"

echo "=== 4. Hello Moon without timestamp ==="
curl -s -X POST "$BASE_URL/helloMoon" \
  -H "Content-Type: application/json" \
  -d '{}'
echo -e "\n"

echo "=== 5. Weather for Berlin ==="
curl -s -X POST "$BASE_URL/weather" \
  -H "Content-Type: application/json" \
  -d '{"location": "Berlin"}'
echo -e "\n"

echo "=== 6. Weather for Bucharest ==="
curl -s -X POST "$BASE_URL/weather" \
  -H "Content-Type: application/json" \
  -d '{"location": "Bucharest"}'
echo -e "\n"

echo "=== 7. Weather with empty location (should fail) ==="
curl -s -X POST "$BASE_URL/weather" \
  -H "Content-Type: application/json" \
  -d '{"location": ""}'
echo -e "\n"
