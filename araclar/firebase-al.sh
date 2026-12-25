#!/bin/bash
# Firebase dosyasını Expo'daki değişkenden okuyup sonraki adımlara GOOGLE_SERVICES_B64 olarak verir (kayda yazılmaz).
set -euo pipefail
eas env:pull --environment production --path /tmp/prism.env --non-interactive > /dev/null
B=$(sed -n 's/^GOOGLE_SERVICES_B64=//p' /tmp/prism.env | tr -d "\"'")
rm -f /tmp/prism.env
[ -n "$B" ] || { echo "::error::GOOGLE_SERVICES_B64 Expo'da yok"; exit 1; }
echo "::add-mask::$B"
P=$(printf '%s' "$B" | base64 -d | jq -r '.client[0].client_info.android_client_info.package_name')
[ "$P" = "com.murat5561.prismorchard" ] || { echo "::error::Firebase dosyasının paketi yanlış"; exit 1; }
echo "GOOGLE_SERVICES_B64=$B" >> "$GITHUB_ENV"
echo "Firebase dosyası hazır: $P"
