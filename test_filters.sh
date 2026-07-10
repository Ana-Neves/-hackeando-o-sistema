#!/bin/bash
# Re-use the existing test_endpoints to get a token
RANDOM_EMAIL="testfilter${RANDOM}@example.com"
RESPONSE=$(curl -s -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"Test User\", \"email\": \"$RANDOM_EMAIL\", \"password\": \"123456\"}")

TOKEN=$(echo $RESPONSE | grep -o '"token":"[^"]*' | cut -d'"' -f4)

if [ -z "$TOKEN" ]; then
  echo "Failed to get token"
  exit 1
fi

echo "Testing category: SCHOLARSHIP"
curl -s -H "Authorization: Bearer $TOKEN" "http://localhost:8000/api/v1/opportunities?category=SCHOLARSHIP" | grep -o '"title":"[^"]*'

echo "Testing category: INTERNSHIP"
curl -s -H "Authorization: Bearer $TOKEN" "http://localhost:8000/api/v1/opportunities?category=INTERNSHIP" | grep -o '"title":"[^"]*'

echo "Testing category: COURSE"
curl -s -H "Authorization: Bearer $TOKEN" "http://localhost:8000/api/v1/opportunities?category=COURSE" | grep -o '"title":"[^"]*'

echo "Testing category: EVENT"
curl -s -H "Authorization: Bearer $TOKEN" "http://localhost:8000/api/v1/opportunities?category=EVENT" | grep -o '"title":"[^"]*'

