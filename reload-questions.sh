#!/bin/bash
# تحديث الأسئلة من JSON بدون إعادة build أو deploy
# الاستخدام: ./reload-questions.sh [ADMIN_KEY]

set -e
cd "$(dirname "$0")"

ADMIN_KEY="${1:-$ADMIN_KEY}"
BASE_URL="${2:-http://localhost:3000}"

if [ -z "$ADMIN_KEY" ]; then
  echo "❌ حدد ADMIN_KEY"
  echo "الاستخدام: ./reload-questions.sh ADMIN_KEY [BASE_URL]"
  exit 1
fi

echo "🔄 جاري تحديث الأسئلة من data/questions.json..."

RESPONSE=$(curl -s -X POST "$BASE_URL/api/admin/reload-questions" \
  -H "Authorization: Bearer $ADMIN_KEY" \
  -H "Content-Type: application/json")

echo "$RESPONSE" | python3 -m json.tool 2>/dev/null || echo "$RESPONSE"
