#!/bin/bash
RANDOM_EMAIL="test${RANDOM}@example.com"
echo "Registering user: $RANDOM_EMAIL"
RESPONSE=$(curl -s -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"Test User\", \"email\": \"$RANDOM_EMAIL\", \"password\": \"123456\"}")

TOKEN=$(echo $RESPONSE | grep -o '"token":"[^"]*' | cut -d'"' -f4)

if [ -z "$TOKEN" ]; then
  echo "Failed to get token"
  echo $RESPONSE
  exit 1
fi

echo "Token obtained."
echo "Testing GET /api/v1/opportunities"
curl -s -H "Authorization: Bearer $TOKEN" http://localhost:8000/api/v1/opportunities | grep -o '"title":"[^"]*' | head -n 5

echo ""
echo "Doing Onboarding..."
curl -s -X POST http://localhost:8000/api/v1/users/onboarding \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"age": 18, "city": "São Paulo", "state": "SP", "educationLevel": "ENSINO_MEDIO_COMPLETO", "schoolType": "PUBLIC", "interests": ["Tecnologia"], "shortTermGoals": ["Aprender programação"], "challenges": []}' > /dev/null

echo "Testing GET /api/v1/opportunities/recommended"
curl -s -H "Authorization: Bearer $TOKEN" http://localhost:8000/api/v1/opportunities/recommended | grep -o '"title":"[^"]*' | head -n 5
